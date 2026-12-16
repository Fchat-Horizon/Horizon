/**
 * @license MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 *
 * @copyright 2024-2026 Sylvia Roselie & Respective Horizon Contributors
 * @version 1.0
 * @see {@link https://github.com/Fchat-Horizon/Horizon|GitHub repo}
 */

/**
 * Makes sure only one character posts an ad at a time, w/ at least
 * {@link AdCoordinator.MIN_DISTANCE} between two ads. Posting ads from
 * multiple characters at once used to get them disconnected.
 *
 * We use a Web Lock for this. Every character tab shares the same origin and
 * partition (`persist:fchat`), so they all see the same lock, and if a tab
 * reloads or crashes the browser drops its lock for us.
 * No `navigator.locks`? Then we fall back to a local lock.
 */

import log from '../../../../core/src/log';
import core from '../core/core';

/**
 * Ends the turn. If the ad actually got posted, we hold on to the turn for
 * another {@link AdCoordinator.MIN_DISTANCE} so the next ad keeps its distance.
 */
export type AdTurnDone = (posted: boolean) => void;

type Unlock = () => void;

const LOCK_NAME = 'horizon:ad-turn';

/**
 * Basically `AbortSignal.any`, which iOS only has since 17.4.
 * Call `dispose()` once you're done, so long-lived signals don't pile up
 * listeners.
 */
function anySignal(signals: AbortSignal[]): {
  signal: AbortSignal;
  dispose(): void;
} {
  if ('any' in AbortSignal)
    return { signal: AbortSignal.any(signals), dispose: () => undefined };

  const controller = new AbortController();
  const onAbort = (): void => controller.abort();
  const dispose = (): void => {
    for (const s of signals) s.removeEventListener('abort', onAbort);
  };

  if (signals.some(s => s.aborted)) controller.abort();
  else for (const s of signals) s.addEventListener('abort', onAbort);

  return { signal: controller.signal, dispose };
}

/**
 * Fallback for when there's no `navigator.locks`. First come, first served,
 * and waiters can bail out w/ their abort signal.
 */
class LocalLock {
  private held = false;
  private waiters: ((unlock: Unlock) => void)[] = [];

  async acquire(signal: AbortSignal): Promise<Unlock | undefined> {
    if (signal.aborted) return undefined;

    return new Promise(resolve => {
      const onAbort = (): void => {
        this.waiters = this.waiters.filter(w => w !== grant);
        resolve(undefined);
      };
      const grant = (unlock: Unlock): void => {
        signal.removeEventListener('abort', onAbort);
        resolve(unlock);
      };

      signal.addEventListener('abort', onAbort, { once: true });
      this.waiters.push(grant);
      this.grantNext();
    });
  }

  private grantNext(): void {
    if (this.held) return;

    const grant = this.waiters.shift();
    if (grant === undefined) return;

    this.held = true;
    let released = false;
    grant(() => {
      if (released) return;
      released = true;
      this.held = false;
      this.grantNext();
    });
  }
}

export class AdCoordinator {
  /** Minimum time between two ads, in ms. */
  static readonly MIN_DISTANCE = 7500;

  /**
   * If whoever holds the turn never ends it, we end it ourselves after this.
   */
  static readonly MAX_HOLD = 60 * 1000;

  private controller = new AbortController();
  private readonly localLock = new LocalLock();

  /**
   * Waits until this character is allowed to post an ad.
   * @param signal Aborts the wait, ie when the ad campaign gets stopped.
   * @returns A function to end the turn w/ once the ad is posted (or not).
   * `undefined` if the wait got aborted, in which case don't post the ad.
   */
  async requestTurnToPostAd(
    signal?: AbortSignal
  ): Promise<AdTurnDone | undefined> {
    const requested = Date.now();
    const combined =
      signal === undefined
        ? { signal: this.controller.signal, dispose: () => undefined }
        : anySignal([signal, this.controller.signal]);

    let unlock: Unlock | undefined;
    try {
      unlock = await this.acquire(combined.signal);
    } finally {
      combined.dispose();
    }

    if (unlock === undefined) {
      log.debug('adid.aborted', {
        character: core.characters.ownCharacter?.name,
        waited: Date.now() - requested
      });
      return undefined;
    }

    log.debug('adid.grant', {
      character: core.characters.ownCharacter?.name,
      waited: Date.now() - requested
    });

    let finished = false;
    let safety: ReturnType<typeof setTimeout> | undefined;

    const done: AdTurnDone = posted => {
      if (finished) return;
      finished = true;
      clearTimeout(safety);

      if (posted) setTimeout(unlock, AdCoordinator.MIN_DISTANCE);
      else unlock();
    };

    safety = setTimeout(() => {
      log.warn('adid.hold.timeout', {
        character: core.characters.ownCharacter?.name
      });
      done(true);
    }, AdCoordinator.MAX_HOLD);

    return done;
  }

  /**
   * Drops all turns this character is still waiting for (ie on disconnect).
   * A turn that's already been granted just runs its course.
   */
  clear(): void {
    this.controller.abort();
    this.controller = new AbortController();

    log.debug('adid.clear', {
      character: core.characters.ownCharacter?.name
    });
  }

  private async acquire(signal: AbortSignal): Promise<Unlock | undefined> {
    const locks =
      typeof navigator === 'undefined' ? undefined : navigator.locks;

    if (locks === undefined) return this.localLock.acquire(signal);

    return new Promise(resolve => {
      locks
        .request(
          LOCK_NAME,
          { signal },
          //The lock stays held until this promise resolves, ie until the
          //unlock function gets called.
          async () => new Promise<void>(release => resolve(release))
        )
        .catch((e: unknown) => {
          if (e instanceof DOMException && e.name === 'AbortError') {
            resolve(undefined);
            return;
          }

          //We're not dropping the ad just because the lock broke.
          log.error('adid.lock.error', e);
          resolve(this.localLock.acquire(signal));
        });
    });
  }
}
