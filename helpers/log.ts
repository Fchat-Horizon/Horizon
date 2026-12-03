/**
 * Logging sink for shared renderer-level modules.
 *
 * Shared code (`chat/`, `learn/`, `site/`, `fchat/`, ...) imports the default
 * {@link log} object from here instead of a platform logger such as
 * electron-log, so it can run in any build target. Each target's entry point
 * passes its own logger to {@link setLogger} as early as possible; until then,
 * everything goes to the console.
 *
 * This is _deliberately_ separate from `core.platform`: the logger has to be
 * available before `core` is set up, and `core` logs as well.
 *
 * @packageDocumentation
 */

/**
 * The type of a logging function.
 *
 * Takes any number of arguments of any type, like `console.log`.
 *
 */
export type LogFunction = (...params: any[]) => void;

/**
 * A logger with one {@link LogFunction} per log level, ordered from most to
 * least severe.
 *
 * These levels are taken from electron-log, so non-Electron build targets
 * will need to map them to their own values.
 */
export interface Logger {
  error: LogFunction;
  warn: LogFunction;
  info: LogFunction;
  verbose: LogFunction;
  debug: LogFunction;
  silly: LogFunction;
}

/**
 * Fallback logger used until a build target calls {@link setLogger}.
 *
 * The console has no verbose/silly levels; both map to `console.debug`.
 */
const consoleLogger: Logger = {
  error: console.error.bind(console),
  warn: console.warn.bind(console),
  info: console.info.bind(console),
  verbose: console.debug.bind(console),
  debug: console.debug.bind(console),
  silly: console.debug.bind(console)
};

/**
 * The shared logger, exported as this module's default.
 *
 * Modules keep a reference to this object from the moment they import it, so
 * it is never replaced; {@link setLogger} overwrites its methods instead.
 */
const log = {} as Logger;

/**
 * Routes all shared-module logging to `logger`.
 *
 * Its methods are bound and copied onto the shared {@link log} object rather
 * than wrapped, so the call site stays the top stack frame and devtools still
 * links to the caller.
 *
 * Call this in a build target's entry point before importing any shared
 * module, so their logging doesn't go to the console fallback.
 *
 * @param logger - The target's logger. Any object with the {@link Logger}
 *  methods works, such as electron-log's default instance.
 *
 */
export function setLogger(logger: Logger): void {
  log.error = logger.error.bind(logger);
  log.warn = logger.warn.bind(logger);
  log.info = logger.info.bind(logger);
  log.verbose = logger.verbose.bind(logger);
  log.debug = logger.debug.bind(logger);
  log.silly = logger.silly.bind(logger);
}

//by default we use the basic bitch JS console logger, in case a logging call is made from the renderer before we can call setLogger in the init script for that build target.
setLogger(consoleLogger);

export default log;
