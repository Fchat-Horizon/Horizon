/**
 * @license MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 *
 * @copyright 2024-2026 Sylvia Roselie & Respective Horizon Contributors
 * @version 1.0
 * @see {@link https://github.com/Fchat-Horizon/Horizon|GitHub repo}
 *
 * Data Manager glue for the device sync section: session lifecycle, QR
 * rendering and mapping server state onto the Vue view model. Runs in the
 * exporter window's renderer, like the other import/export services.
 */

import * as remote from '@electron/remote';
import { ipcRenderer } from 'electron';
import log from 'electron-log';
import * as path from 'path';
import QRCode from 'qrcode';
import { writeText } from '../../../platform/clipboard';
import l, { lp } from '@horizon/client/lib/localize';
import type { ExporterVm } from '../exporter-vm';
import { LogSyncServer } from './server';
import { acquireDataSession } from '../data-session';

interface ActiveSyncSession {
  server?: LogSyncServer;
  starting?: Promise<LogSyncServer>;
  stopping?: Promise<void>;
  cancelled?: boolean;
  release: () => void;
}
let activeSession: ActiveSyncSession | undefined;

function resetSyncViewState(vm: ExporterVm): void {
  vm.syncActive = false;
  vm.syncState = 'idle';
  vm.syncQrDataUrl = undefined;
  vm.syncPayloadText = undefined;
  vm.syncPayloadCopied = false;
  vm.syncAddressText = undefined;
  vm.syncPeerName = undefined;
  vm.syncBatches = 0;
}

function describeError(code: string | undefined): string {
  switch (code) {
    case 'expired':
      return l('sync.error.expired');
    case 'timed-out':
      return l('sync.error.timedOut');
    case 'too-many-auth-failures':
      return l('sync.error.authFailures');
    default:
      return l('sync.error.generic', { reason: code ?? 'unknown' });
  }
}

function buildSummary(server: LogSyncServer): string {
  const peer = server.peerName ?? l('sync.unknownDevice');
  const received = server.mergeStats;
  const sent = server.sentResult;
  const parts: string[] = [];
  if (received !== undefined)
    parts.push(
      l('sync.summary.received', {
        messages: lp('sync.summary.received.messages', received.messagesAdded),
        conversations: lp(
          'sync.summary.received.conversations',
          received.conversationsUpdated + received.conversationsCreated
        ),
        created: lp(
          'sync.summary.received.created',
          received.conversationsCreated
        )
      })
    );
  if (sent !== undefined)
    parts.push(
      l('sync.summary.sent', {
        conversations: lp(
          'sync.summary.sent.conversations',
          sent.conversations
        ),
        characters: lp('sync.summary.sent.characters', sent.characters.length)
      })
    );
  if (received && received.conversationsSkipped > 0)
    parts.push(
      lp('sync.summary.damaged', received.conversationsSkipped, {
        conversations: received.conversationsSkipped
      })
    );
  if (parts.length === 0) parts.push(l('sync.summary.nothing'));
  return l('sync.summary', { device: peer, details: parts.join(' ') });
}

function applyServerState(vm: ExporterVm, server: LogSyncServer): void {
  if (server !== activeSession?.server) return;
  vm.syncState = server.state;
  vm.syncPeerName = server.peerName;
  vm.syncBatches = server.batching
    ? server.sentBatches + server.receivedBatches
    : 0;
  switch (server.state) {
    case 'finished':
      vm.syncSummary = buildSummary(server);
      void endSyncSession(vm, false);
      break;
    case 'error':
      vm.syncError = describeError(server.errorCode);
      void endSyncSession(vm, false);
      break;
    case 'stopped':
      void endSyncSession(vm, false);
      break;
    default:
      break;
  }
}

/**
 * Starts a sync session: spins up the single-use server and shows its QR
 * code. Concurrency is guarded by the authoritative main-process lock, not the
 * renderer-local session: the lock is taken synchronously before the
 * first await below, so a rapid double-click or a second Data Manager window
 * cannot open two servers. Conflicts with other windows or operations are
 * reported to the user.
 */
export async function startSyncSession(vm: ExporterVm): Promise<void> {
  vm.syncError = undefined;
  vm.syncSummary = undefined;

  if (activeSession !== undefined) return;
  const account = String(
    ipcRenderer.sendSync('get-last-successful-account')
  ).trim();
  if (account.length === 0) {
    vm.syncError = l('sync.error.accountMissing');
    return;
  }
  const dataDir = vm.settings.logDirectory;
  if (!dataDir) {
    vm.syncError = l('sync.error.generic', {
      reason: 'no log directory configured'
    });
    return;
  }

  let session: ActiveSyncSession | undefined;
  try {
    session = { release: acquireDataSession() };
    activeSession = session;
    vm.syncActive = true;
    vm.syncState = 'waiting';
    session.starting = LogSyncServer.start({
      dataDir,
      account,
      tempDir: path.join(remote.app.getPath('temp'), 'horizon-sync'),
      onStateChange: changed => applyServerState(vm, changed)
    });
    const server = await session.starting;
    session.server = server;
    if (activeSession !== session || session.cancelled) {
      await server.stop();
      return;
    }

    const payloadText = JSON.stringify(server.payload);
    const qrDataUrl = await QRCode.toDataURL(payloadText, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 280
    });
    if (activeSession !== session || session.cancelled) return;
    vm.syncQrDataUrl = qrDataUrl;
    vm.syncPayloadText = payloadText;
    vm.syncAddressText = server.payload.addrs
      .map(address => `${address}:${server.payload.port}`)
      .join(', ');
    vm.syncActive = true;
    vm.syncState = server.state;
  } catch (error) {
    log.error('sync.session.start.error', error);
    if (
      session !== undefined &&
      (activeSession !== session || session.cancelled)
    )
      return;
    await stopSyncSession(vm);
    vm.syncError = l('sync.error.generic', {
      reason: error instanceof Error ? error.message : String(error)
    });
  }
}

/** Keep the main-process lease until worker exit and temp-file cleanup. */
function endSyncSession(vm: ExporterVm, stopServer: boolean): Promise<void> {
  const session = activeSession;
  if (!session) return Promise.resolve();
  if (session.stopping) return session.stopping;
  session.cancelled = true;
  vm.syncState = 'stopping';
  session.stopping = Promise.resolve().then(async () => {
    try {
      const server = session.server ?? (await session.starting);
      if (stopServer) await server?.stop();
      else await server?.whenIdle();
    } catch (error) {
      log.error('sync.session.stop.error', error);
    } finally {
      session.release();
      if (activeSession === session) {
        activeSession = undefined;
        resetSyncViewState(vm);
      }
    }
  });
  return session.stopping;
}

/** Stops the session after any in-flight file commit has safely completed. */
export function stopSyncSession(vm: ExporterVm): Promise<void> {
  return endSyncSession(vm, true);
}

/**
 * Ends a running session because a character connected mid-sync; merging
 * while logs are being appended to would corrupt them.
 */
export function abortSyncForConnectedCharacter(vm: ExporterVm): void {
  if (activeSession === undefined) return;
  stopSyncSession(vm);
  vm.syncError = l('sync.error.lockedWhileConnected');
}

export function copySyncPayload(vm: ExporterVm): void {
  if (vm.syncPayloadText !== undefined) void writeText(vm.syncPayloadText);
}

/** Localized progress line for the current session state. */
export function describeSyncState(vm: ExporterVm): string {
  const peer = vm.syncPeerName ?? l('sync.unknownDevice');
  switch (vm.syncState) {
    case 'waiting':
      return l('sync.state.waiting');
    case 'paired':
      // A batching peer returns the session to paired between every transfer.
      // Saying "connected" each time would flap once per batch.
      return vm.syncBatches > 0
        ? lp('sync.state.batching', vm.syncBatches, { device: peer })
        : l('sync.state.paired', { device: peer });
    case 'sending':
      return l('sync.state.sending', { device: peer });
    case 'receiving':
      return l('sync.state.receiving', { device: peer });
    case 'merging':
      return l('sync.state.merging');
    case 'stopping':
      return l('sync.state.stopping');
    default:
      return '';
  }
}
