import * as electron from 'electron';
import * as path from 'path';
import { ProfileViewerGalleryType } from '../../../../packages/client/src/site/utils';
import {
  GeneralSettings as GeneralSettingsInterface,
  ColorblindMode
} from '../../../../packages/client/src/chat/core/general-settings';

import log from 'electron-log'; //tslint:disable-line:match-default-export-name

log.debug('init.common');

export const defaultHost = 'wss://chat.f-list.net/chat2';

function getDefaultLanguage(): string {
  try {
    return (
      electron.app.getLocale() ||
      process.env.LC_ALL ||
      process.env.LC_MESSAGES ||
      process.env.LANG ||
      process.env.LANGUAGE ||
      'en-GB'
    ).replace(/[.:].*/, '');
  } catch (err) {
    return 'en-GB';
  }
}

export class GeneralSettings implements GeneralSettingsInterface {
  account = '';
  // ^ undefined on older settings files, we guess from account then
  saveLogin: boolean | undefined = undefined;
  closeToTray = true;
  profileViewer = true;
  profileViewerGalleryType: ProfileViewerGalleryType = 'thumbnail';
  profileViewerThumbAnimate = false;
  profileViewerSmallerDefaultAvatars = false;
  proxy: string = '';
  host = defaultHost;
  logDirectory = path.join(electron.app.getPath('userData'), 'data');
  spellcheckLang: string[] | string | undefined = [getDefaultLanguage()];
  displayLanguage: string = 'en-US';
  theme = 'default';
  themeSync: boolean = false;
  themeSyncDark: string = 'dark';
  themeSyncLight: string = 'light';
  version = electron.app.getVersion();
  beta = false;
  updateCheck = true;
  horizonHideAutoUpdater = false;
  horizonAutoDownloadUpdates = true;
  horizonSkippedUpdateVersion = '';
  horizonPendingUpdateTag = '';
  customDictionary: string[] = [];
  hwAcceleration = true;
  reducedMotion = false;
  horizonHighContrast = false;
  horizonHighContrastMatcher = false;
  horizonColorblindMode: ColorblindMode = 'none';
  risingCacheExpiryDays = 30;
  horizonCacheMemoryCount = 350;
  risingSystemLogLevel: log.LevelOption = 'info';
  risingDisableWindowsHighContrast = false;
  browserPath = '';
  browserArgs = '%s';
  horizonAlwaysOpenIncognito: boolean = false;
  zoomLevel = 0.0;
  horizonCustomCss: string = '';
  horizonCustomCssEnabled: boolean = false;
  horizonVanillaTextColors: boolean = false;
  horizonVanillaGenderColors: boolean = false;
  horizonBbcodeGlow: boolean = false;
  horizonShowTips: boolean = true;
  soundTheme = 'default';
  soundThemeSoundVolumes: { [theme: string]: { [sound: string]: number } } = {};
  horizonAutoLogin: boolean = false;
  horizonWindowTitleCharacter: boolean = false;
  horizonRule34ApiKey: string = '';
  use12HourTime: boolean = false;
  showSeconds: boolean = false;
  fuzzyDates: boolean = true;
  flashWindow: boolean = true;
  allowWindowTransparency: boolean = false;
  forceNativeWindowControls: boolean = false;
  nativeWindowShowSingleTab: boolean = false;
  horizonForceAsciiProfiles: boolean = false;
  risingAutoCompareKinks: boolean = true;
  risingAutoExpandCustomKinks: boolean = true;
  hasImportedVanillaLogs: boolean = false;
  hasDismissedVanillaImport: boolean = false;
  vanillaCustomBaseDir: string | undefined = undefined;
  autoBackupEnabled: boolean = false;
  autoBackupTriggers: string[] = ['launch'];
  autoBackupIntervalHours: number = 6;
  autoBackupCronTimes: string[] = ['02:00'];
  autoBackupIncludeGeneralSettings: boolean = true;
  autoBackupIncludeCharacterSettings: boolean = true;
  autoBackupIncludeLogs: boolean = true;
  autoBackupIncludeDrafts: boolean = true;
  autoBackupIncludePinnedConversations: boolean = true;
  autoBackupIncludePinnedEicons: boolean = true;
  autoBackupIncludeRecents: boolean = true;
  autoBackupIncludeHidden: boolean = true;
  autoBackupRetention: number = 5;
  autoBackupDirectory: string = '';
  horizonShowNotificationBadge: boolean = true;
  horizonShowWindowAndChatNotificationBadge: boolean = true;
}

log.debug('init.common.done');
