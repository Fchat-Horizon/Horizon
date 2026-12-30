import * as fs from 'fs';
import * as path from 'path';
import * as electron from 'electron';
import * as remote from '@electron/remote';
import request from 'request-promise';
import { GeneralSettings } from '@horizon/client/chat/core/general-settings';
import {
  ConfirmOptions,
  DialogService,
  DirectoryPickerOptions,
  FilePickerOptions,
  HttpRequest,
  HttpResponse,
  HttpService,
  HttpSession,
  PlatformOS,
  PlatformServices,
  PreviewService,
  SettingsService,
  ShellService,
  SoundTheme,
  SpellcheckLanguage,
  SystemService,
  ThemeService
} from '@horizon/client/platform';
import { formatLanguage } from '@horizon/client/lib/languages';
import { Dialog } from './dialog';
import { createPreviewMediaFrame } from './preview-media-frame';

class ElectronSettingsService implements SettingsService {
  async saveGeneralSettings(settings: GeneralSettings): Promise<void> {
    electron.ipcRenderer.send('general-settings-update', settings);
  }

  async updateLogDirectory(directory: string): Promise<void> {
    electron.ipcRenderer.send('log-path-update', directory);
  }

  async reloadSettings(): Promise<void> {
    electron.ipcRenderer.send('request-reload-settings');
  }
}

class ElectronDialogService implements DialogService {
  async selectDirectory(
    options: DirectoryPickerOptions = {}
  ): Promise<string | undefined> {
    const result = await remote.dialog.showOpenDialog({
      defaultPath: options.defaultPath,
      properties: ['openDirectory']
    });

    return result.canceled ? undefined : result.filePaths[0];
  }

  async selectFile(
    _options: FilePickerOptions = {}
  ): Promise<string | undefined> {
    const result = await electron.ipcRenderer.invoke('browser-option-browse');
    return typeof result === 'string' && result.length > 0 ? result : undefined;
  }

  async confirm(
    message: string,
    options: ConfirmOptions = {}
  ): Promise<boolean> {
    return Dialog.confirm(message, options.defaultNo);
  }
}

class ElectronSystemService implements SystemService {
  async openDirectory(directory: string): Promise<void> {
    electron.ipcRenderer.send('open-dir', directory);
  }

  async getSpellcheckLanguages(): Promise<ReadonlyArray<SpellcheckLanguage>> {
    const languages =
      remote.getCurrentWindow().webContents.session
        .availableSpellCheckerLanguages;

    return languages
      .map(code => ({ code, name: formatLanguage(code) }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  getCurrentOS(): PlatformOS {
    switch (process.platform) {
      case 'win32':
        return 'windows';
      case 'darwin':
        return 'macos';
      default:
        return 'linux';
    }
  }
}

class ElectronPreviewService implements PreviewService {
  async fetchPage(url: string): Promise<string> {
    return electron.ipcRenderer.invoke('preview-fetch-page', url);
  }

  async fetchJson(url: string): Promise<unknown> {
    return electron.ipcRenderer.invoke('preview-fetch-json', url);
  }

  createMediaFrame = createPreviewMediaFrame;
}
class ElectronHttpSession implements HttpSession {
  private readonly client = request.defaults({ jar: request.jar() });

  async request(req: HttpRequest): Promise<HttpResponse> {
    const res = await this.client({
      method: req.method,
      uri: req.url,
      form: req.form,
      followRedirect: req.followRedirects !== false,
      // Resolve for every status code; callers check `status` themselves.
      simple: false,
      resolveWithFullResponse: true
    });

    return { status: res.statusCode, body: res.body };
  }
}

class ElectronHttpService implements HttpService {
  createSession(): HttpSession {
    return new ElectronHttpSession();
  }
}

class ElectronShellService implements ShellService {
  setAvatar(character: string, url: string): void {
    const parent =
      remote.getCurrentWindow() || remote.BrowserWindow.getAllWindows()[0];
    parent?.webContents.send('update-avatar-url', character, url);
  }
}

class ElectronThemeService implements ThemeService {
  async getThemes(): Promise<ReadonlyArray<string>> {
    try {
      return fs
        .readdirSync(path.join(__dirname, 'themes'))
        .filter(file => file.endsWith('.css'))
        .map(file => file.slice(0, -4));
    } catch (error) {
      console.error('Error loading themes:', error);
      return [];
    }
  }

  async getSoundThemes(): Promise<ReadonlyArray<SoundTheme>> {
    const themesDir = path.join(__dirname, 'sound-themes');
    try {
      return fs
        .readdirSync(themesDir, { withFileTypes: true })
        .filter(entry => entry.isDirectory())
        .map(entry => this.readSoundTheme(themesDir, entry.name))
        .filter((theme): theme is SoundTheme => theme !== undefined);
    } catch (error) {
      console.error('Error loading sound themes:', error);
      return [];
    }
  }

  // A single broken theme shouldn't take the other ones down with it.
  private readSoundTheme(
    themesDir: string,
    id: string
  ): SoundTheme | undefined {
    try {
      const file = path.join(themesDir, id, 'sound.json');
      return { ...JSON.parse(fs.readFileSync(file, 'utf8')), id };
    } catch (error) {
      console.warn(`Failed to load sound theme "${id}":`, error);
      return undefined;
    }
  }
}

export default class ElectronPlatformService implements PlatformServices {
  readonly settings = new ElectronSettingsService();
  readonly dialogs = new ElectronDialogService();
  readonly system = new ElectronSystemService();
  readonly previews = new ElectronPreviewService();
  readonly http = new ElectronHttpService();
  readonly shell = new ElectronShellService();
  readonly themes = new ElectronThemeService();
}
