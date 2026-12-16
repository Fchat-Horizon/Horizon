import * as electron from 'electron';
import * as remote from '@electron/remote';
import request from 'request-promise';
import { GeneralSettings } from '../../../../packages/client/src/chat/core/general-settings';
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
  SpellcheckLanguage,
  SystemService
} from '../../../../packages/client/src/platform';
import { formatLanguage } from '../../../../packages/client/src/lib/languages';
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

export default class ElectronPlatformService implements PlatformServices {
  readonly settings = new ElectronSettingsService();
  readonly dialogs = new ElectronDialogService();
  readonly system = new ElectronSystemService();
  readonly previews = new ElectronPreviewService();
  readonly http = new ElectronHttpService();
  readonly shell = new ElectronShellService();
}
