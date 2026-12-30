import { GeneralSettings } from './chat/core/general-settings';
import { MediaFrame, MediaFrameEvents } from './chat/preview/media-frame';

export interface DirectoryPickerOptions {
  defaultPath?: string;
}

export interface FilePickerOptions {
  defaultPath?: string;
  extensions?: string[];
}

/**
 * Options to be passed to a confirmation dialog.
 * This is implemented as a specific interface instead of a single variable,
 * because in the future we might want to selectively override certain fields as well (title?).
 */
export interface ConfirmOptions {
  /**
   * Makes "No" the default button instead of "Yes".
   * Assume this either selects the button by default, or highlights it with a different colour depending on the platform.
   */
  defaultNo?: boolean;
}

export interface SpellcheckLanguage {
  code: string;
  name: string;
}

export type PlatformOS =
  | 'windows'
  | 'linux'
  | 'macos'
  | 'android'
  | 'ios'
  | 'unknown';

/**
 * Persisting and reloading the app-wide (general) settings.
 */
export interface SettingsService {
  /**
   * Saves the provided general settings to the platform-specific storage or configuration.
   * @param settings The general settings to be saved.
   * @returns A promise that resolves when the settings have been successfully saved.
   */
  saveGeneralSettings(settings: GeneralSettings): Promise<void>;
  /**
   * Saves the log directory and restarts the application so the new location is active.
   * @param directory The new log directory.
   * @returns A promise that resolves after the update has been sent to the platform.
   */
  updateLogDirectory(directory: string): Promise<void>;
  /**
   * Reloads the platform-specific settings, typically by requesting the main process to refresh its configuration.
   * @returns A promise that resolves when the settings have been successfully reloaded.
   */
  reloadSettings(): Promise<void>;
}

/**
 * Native pickers that ask the user to choose something.
 */
export interface DialogService {
  /**
   * Opens a directory picker dialog for the user to select a directory.
   * @param options Optional configuration for the directory picker, such as a default path.
   * @returns A promise that resolves to the selected directory path, or undefined if the user cancels the operation.
   */
  selectDirectory(
    options?: DirectoryPickerOptions
  ): Promise<string | undefined>;
  /**
   * Opens a file picker dialog for the user to select a file.
   * @param options Optional configuration for the file picker, such as a default path and allowed file extensions.
   * @returns A promise that resolves to the selected file path, or undefined if the user cancels the operation.
   */
  selectFile(options?: FilePickerOptions): Promise<string | undefined>;
  /**
   * Asks the user a yes/no question.
   * @param message The question to show.
   * @param options Optional configuration, such as which button is the default.
   * @returns A promise that resolves to true if the user chose "Yes", or false if they chose "No" or dismissed the dialog.
   */
  confirm(message: string, options?: ConfirmOptions): Promise<boolean>;
}

/**
 * Integration with the host operating system.
 */
export interface SystemService {
  /**
   * Opens the specified directory in the platform's file explorer or equivalent application.
   * @param directory The path of the directory to be opened.
   * @returns A promise that resolves when the directory has been successfully opened.
   */
  openDirectory(directory: string): Promise<void>;
  /**
   * Returns a list of available spellcheck languages for the current platform.
   * @returns A promise that resolves to an array of SpellcheckLanguage objects, each containing a language code and its corresponding name.
   * If the platform does not support spellcheck or if there are no available languages, the promise resolves to an empty array.
   */
  getSpellcheckLanguages(): Promise<ReadonlyArray<SpellcheckLanguage>>;

  /**
   * Returns a normalised string value representing the current OS.
   */
  getCurrentOS(): PlatformOS;
}

export interface HttpRequest {
  method: 'GET' | 'POST';
  /** Absolute URL to request. */
  url: string;
  /**
   * Fields to send as an `application/x-www-form-urlencoded` body.
   */
  form?: Record<string, string>;
  /**
   * Set to false to get a redirect back as-is, so its status code (e.g., 302)
   * can be inspected, instead of following it.
   */
  followRedirects?: boolean;
}

export interface HttpResponse {
  /** The HTTP status code of the final response. */
  status: number;
  /** The response body, decoded as text. */
  body: string;
}

/**
 * A series of HTTP requests that share their cookies, like a browser session.
 */
export interface HttpSession {
  /**
   * Sends a request within this session.
   * Cookies set by earlier responses in this session are sent along,
   * and cookies set by this response are stored for later requests.
   * @param request The request to send.
   * @returns A promise that resolves to the response for any HTTP status code.
   * It only rejects when no response could be received at all (e.g., a network error),
   * so callers must check `status` themselves.
   */
  request(request: HttpRequest): Promise<HttpResponse>;
}

/**
 * Making HTTP requests that need more than a plain one-off fetch, such as
 * logging into the F-List website and keeping its session cookies.
 */
export interface HttpService {
  /**
   * Starts a new session. Where the platform keeps cookie jars itself,
   * the new session gets an empty jar that no other session shares.
   * @returns The new session.
   */
  createSession(): HttpSession;
}

/**
 * Fetching and loading for link previews.
 */
export interface PreviewService {
  /**
   * Fetches the HTML of a public web page for a link preview, bypassing the renderer's CORS restrictions.
   * @param url The page to fetch.
   * @returns A promise that resolves to the page's HTML.
   */
  fetchPage(url: string): Promise<string>;
  /**
   * Fetches a public JSON resource for a link preview, bypassing the renderer's CORS restrictions.
   * @param url The resource to fetch.
   * @returns A promise that resolves to the parsed JSON.
   */
  fetchJson(url: string): Promise<unknown>;
  /**
   * Creates the frame that shows a link preview's media inside `container`.
   * Targets without one get character and F-List image previews, but no external link previews.
   * @param container The element the frame fills; it must contain nothing else.
   * @param events Callbacks for the frame's current load.
   */
  createMediaFrame?(
    container: HTMLElement,
    events: MediaFrameEvents
  ): MediaFrame;
}

/**
 * The app's frame around the chat, like the character tabs in Electron.
 * Targets without one (ie a single-character mobile app) can just ignore these.
 */
export interface ShellService {
  /**
   * Shows `url` as this character's avatar in the shell, ie on its tab.
   * @param character The character the avatar belongs to.
   * @param url The avatar image to show.
   */
  setAvatar(character: string, url: string): void;
}

/**
 * A sound theme's metadata, along with the sounds it provides.
 */
export interface SoundTheme {
  /** Identifies the theme in the settings and in its asset URLs. */
  id: string;
  /**
   * Human-readable name of the theme, for displaying in UI.
   */
  name: string;
  /**
   * Version number of the theme.
   */
  version: string;
  /**
   * Human-readable description of the theme, for displaying in UI.
   */
  description: string;
  /**
   * The author of the theme, for displaying in UI.
   */
  author: string;
  /**
   * The license of the theme, for displaying in UI.
   */
  license?: string;
  /** Maps each sound's name to its file within the theme, without the extension. */
  sounds: Record<string, string>;
  /** The audio formats the sounds come in, e.g., `ogg` or `mpeg`. */
  formats: {
    /**
     * The preferred format for this theme, which should be used if the platform supports it.
     * If the platform does not support it, the fallback formats are tried in order.
     * If none of the formats are supported, the theme's sounds cannot be played.
     */
    preferred: string;
    /**
     * The fallback formats for this theme, which are tried in order if the preferred format is not supported.
     */
    fallback: string[];
  };
}

/**
 * Finding the CSS and sound themes that come with the app.
 */
export interface ThemeService {
  /**
   * Returns the names of the available CSS themes.
   * @returns A promise that resolves to an array of theme names.
   * If the platform does not support choosing a theme, the promise resolves to an empty array.
   */
  getThemes(): Promise<ReadonlyArray<string>>;
  /**
   * Returns the available sound themes, including their metadata.
   * @returns A promise that resolves to an array of SoundTheme objects.
   * If the platform does not support sound themes, the promise resolves to an empty array.
   */
  getSoundThemes(): Promise<ReadonlyArray<SoundTheme>>;
}

/**
 * The platform-specific services a build target (e.g., Electron, web, etc.) provides to the shared chat code.
 * Each target builds one object implementing this interface and passes it to core at init.
 * Services are split into groups by the capability they provide; add new functionality to the group it fits,
 * or add a new group, rather than putting methods directly on this interface.
 */
export interface PlatformServices {
  readonly settings: SettingsService;
  readonly dialogs: DialogService;
  readonly system: SystemService;
  readonly previews: PreviewService;
  readonly http: HttpService;
  readonly shell: ShellService;
  readonly themes: ThemeService;
}
