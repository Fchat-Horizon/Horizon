import * as electron from 'electron';
import * as remote from '@electron/remote';
import { GeneralSettings } from '../chat/general-settings';
import {
  ConfirmOptions,
  DialogService,
  DirectoryPickerOptions,
  FilePickerOptions,
  PlatformOS,
  PlatformServices,
  PreviewService,
  SettingsService,
  SpellcheckLanguage,
  SystemService
} from '../chat/platform';
import { formatLanguage } from '../chat/languages';
import { Dialog } from './dialog';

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

  onMediaResponse(
    listener: (webContentsId: number, ok: boolean) => void
  ): void {
    electron.ipcRenderer.on(
      'preview-media-response',
      (_event, webContentsId: number, ok: boolean) =>
        listener(webContentsId, ok)
    );
  }

  onMediaSize(
    listener: (webContentsId: number, width: number, height: number) => void
  ): void {
    electron.ipcRenderer.on(
      'preview-media-size',
      (_event, webContentsId: number, width: number, height: number) =>
        listener(webContentsId, width, height)
    );
  }
}

export default class ElectronPlatformService implements PlatformServices {
  readonly settings = new ElectronSettingsService();
  readonly dialogs = new ElectronDialogService();
  readonly system = new ElectronSystemService();
  readonly previews = new ElectronPreviewService();
}
