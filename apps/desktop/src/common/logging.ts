/**
 * Connects electron-log to the shared logging sink (helpers/log.ts).
 *
 * Import this before any other module in every Electron entry point
 * (main, renderers and workers), so shared modules write to electron-log
 * from the start instead of falling back to the console.
 */
import log from 'electron-log'; //tslint:disable-line:match-default-export-name

import { setLogger } from '../../../../packages/core/src/log';

setLogger(log);

export const defaultLogLevel: log.LogLevel =
  process.env.NODE_ENV === 'production' ? 'info' : 'silly';

/** Applies the user's log level setting to both electron-log transports. */
export function setLogLevel(level: log.LevelOption): void {
  log.transports.file.level = level;
  log.transports.console.level = level;
}

/**
 * Initial transport setup for a process: the configured level (or the
 * build's default when none is set) and the log file's rotation size.
 */
export function initLogLevel(level: log.LevelOption | undefined): void {
  setLogLevel(level || defaultLogLevel);
  log.transports.file.maxSize = 5 * 1024 * 1024;
}
