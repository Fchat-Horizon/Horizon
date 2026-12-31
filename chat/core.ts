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

import Vue, { WatchHandler } from 'vue';
import { CacheManager } from '../learn/cache-manager';
import { Channels, Characters } from '../fchat';
import BBCodeParser from './bbcode';
import { Settings as SettingsImpl } from './common';
import { emptyMap, toMap } from '../fchat/common';
import Conversations from './conversations';
import {
  Channel,
  Character,
  Connection,
  Conversation,
  GlobalExclusions,
  Logs,
  Notifications,
  PartialSettings,
  Settings,
  State as StateInterface
} from './interfaces';
import { AdCoordinatorGuest } from './ads/ad-coordinator-guest';
import { AdCenter } from './ads/ad-center';
import { GeneralSettings } from './general-settings';
import { PlatformServices } from './platform';
import { SiteSession } from '../site/site-session';
import _ from 'lodash';
import { preloadTeamData } from './profile_api';
import { migrateLegacySmartFilters } from '../learn/filter/types';

/**
 * Helper function that converts old (pre horizon 2.5/ vanilla) character settings to a partial settings object.
 * @param characterSettings The character-specific settings.
 * @param globalSettings The global settings.
 * @returns A partial settings object where only the properties that differ from the global settings are included.
 */
function convertToPartialSettings(
  characterSettings: Settings,
  globalSettings: Settings
): PartialSettings {
  const partialSettings = {} as {
    -readonly [K in keyof Settings]?: Settings[K];
  };

  for (const key of Object.keys(globalSettings) as Array<keyof Settings>) {
    if (!_.isEqual(characterSettings[key], globalSettings[key])) {
      Object.assign(partialSettings, { [key]: characterSettings[key] });
    }
  }

  partialSettings.version = 1;
  return partialSettings;
}

// Character overrides add to the global list rather than replacing it, matching
// how the settings UI presents them (and how highlightWords is handled).
// Otherwise an empty override silently re-enables every globally disallowed tag.
export function effectiveList(key: keyof GlobalExclusions): string[] {
  const excluded = state._globalExclusions[key] ?? [];
  return [
    ...(state._globalSettings?.[key] ?? state.settings[key]).filter(
      x => !excluded.includes(x)
    ),
    ...(state._characterSettings[key] ?? [])
  ];
}

function createBBCodeParser(): BBCodeParser {
  const parser = new BBCodeParser();
  const tags = effectiveList('disallowedTags');
  for (const tag of tags) parser.removeTag(tag);
  state.removedBBCodeTags = tags.join();
  return parser;
}

/**
 * Creates a Proxy that merges global settings with character overrides.
 * Character settings take precedence; undefined values fall back to global.
 * @param global The global settings object (from '_' character).
 * @param character The character-specific overrides (partial settings).
 * @returns A Proxy object that provides merged access to settings.
 */
function createMergedSettingsProxy(
  global: Settings,
  character: PartialSettings
): Settings {
  return new Proxy(global, {
    get(target, prop: keyof Settings) {
      if (prop in character && character[prop] !== undefined) {
        return character[prop];
      }
      return target[prop];
    },
    set(_target, prop: keyof Settings, value) {
      // Setting a property updates the character overrides
      (character as any)[prop] = value;
      return true;
    }
  }) as Settings;
}

class State implements StateInterface {
  generalSettings?: GeneralSettings | undefined;
  _settings: Settings | undefined = undefined;
  _globalSettings: Settings | undefined = undefined;
  _characterSettings: PartialSettings = {};
  _globalExclusions: GlobalExclusions = {};
  needsSettingsMigration: boolean = false;
  hiddenUsers: string[] = [];
  favoriteEIcons: Record<string, boolean> = emptyMap();
  recentEIcons: string[] = [];
  removedBBCodeTags = '';

  get settings(): Settings {
    if (this._settings === undefined) throw new Error('Settings load failed.');
    return this._settings;
  }

  set settings(value: Settings) {
    //For backward compatibility, setting settings updates the merged proxy and saves character settings
    this._settings = value;
    //tslint:disable-next-line:no-floating-promises
    if (data.settingsStore !== undefined)
      data.settingsStore.set('settings', this._characterSettings);
    //Why do we need to this again?
    //It was in the original version, but I'm afraid of removing it in any of the copy-paste setters.
    data.bbCodeParser = createBBCodeParser();
  }

  get globalSettings(): Settings {
    if (this._globalSettings === undefined)
      throw new Error('Global settings load failed.');
    return this._globalSettings;
  }

  set globalSettings(value: Settings) {
    this._globalSettings = value;

    this._settings = createMergedSettingsProxy(value, this._characterSettings);
    //tslint:disable-next-line:no-floating-promises
    if (data.settingsStore !== undefined)
      data.settingsStore.set('settings', value, GLOBAL_SETTINGS_CHARACTER);
    data.bbCodeParser = createBBCodeParser();
  }

  get characterSettings(): PartialSettings {
    return this._characterSettings;
  }

  set characterSettings(value: PartialSettings) {
    this._characterSettings = value;

    if (this._globalSettings !== undefined) {
      this._settings = createMergedSettingsProxy(this._globalSettings, value);
    }
    //tslint:disable-next-line:no-floating-promises
    if (data.settingsStore !== undefined)
      data.settingsStore.set('settings', value);
    data.bbCodeParser = createBBCodeParser();
  }

  get globalExclusions(): GlobalExclusions {
    return this._globalExclusions;
  }

  set globalExclusions(value: GlobalExclusions) {
    this._globalExclusions = value;
    //tslint:disable-next-line:no-floating-promises
    if (data.settingsStore !== undefined)
      data.settingsStore.set('globalExclusions', value);
    data.bbCodeParser = createBBCodeParser();
  }
}

interface VueState {
  readonly channels: Channel.State;
  readonly characters: Character.State;
  readonly conversations: Conversation.State;
  readonly state: StateInterface;
}

const state = new State();

const vue = <Vue & VueState>new Vue({
  data: {
    channels: undefined,
    characters: undefined,
    conversations: undefined,
    state
  }
});

// ! Kept separate from Vue so it stays cheap when the list is huge. (=
// ^ ps from rose: We should probably add some better filtering so people don't
// ^ have to hide thousands of users.
const hiddenUsersSet: Set<string> = new Set();

function rebuildHiddenUsersSet(): void {
  hiddenUsersSet.clear();
  for (const name of state.hiddenUsers) hiddenUsersSet.add(name);
}

function replaceHiddenUsers(users: string[]): void {
  if (
    users.length === state.hiddenUsers.length &&
    users.every((name, index) => name === state.hiddenUsers[index])
  )
    return;

  state.hiddenUsers = users;
  rebuildHiddenUsersSet();
}

export function mergeHiddenUsers(
  lists: ReadonlyArray<ReadonlyArray<string> | undefined>
): string[] {
  const seen = new Set<string>();
  const merged: string[] = [];

  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const name of list) {
      if (typeof name !== 'string') continue;
      const key = name.toLocaleLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(name);
    }
  }

  return merged;
}

const data = {
  platform: <PlatformServices | undefined>undefined,
  connection: <Connection | undefined>undefined,
  logs: <Logs | undefined>undefined,
  settingsStore: <Settings.Store | undefined>undefined,
  state: vue.state,
  bbCodeParser: new BBCodeParser(),
  conversations: <Conversation.State | undefined>undefined,
  channels: <Channel.State | undefined>undefined,
  characters: <Character.State | undefined>undefined,
  notifications: <Notifications | undefined>undefined,
  cache: <CacheManager | undefined>undefined,
  adCoordinator: <AdCoordinatorGuest | undefined>undefined,
  adCenter: <AdCenter | undefined>undefined,
  siteSession: <SiteSession | undefined>undefined,

  isHidden(name: string): boolean {
    return hiddenUsersSet.has(name);
  },
  toggleHidden(name: string): void {
    if (hiddenUsersSet.has(name)) {
      hiddenUsersSet.delete(name);
      const i = state.hiddenUsers.indexOf(name);
      if (i !== -1) state.hiddenUsers.splice(i, 1);
    } else {
      hiddenUsersSet.add(name);
      state.hiddenUsers.push(name);
    }
  },

  register<K extends 'characters' | 'conversations' | 'channels'>(
    module: K,
    subState: VueState[K]
  ): void {
    Vue.set(vue, module, subState);
    (<VueState[K]>data[module]) = subState;
  },
  watch<T>(
    getter: (this: VueState) => T,
    callback: (n: any, o: any) => void
  ): void {
    vue.$watch(getter, callback);
  },
  async loadGlobalSettings(): Promise<boolean> {
    const globalRaw = await core.settingsStore.get(
      'settings',
      GLOBAL_SETTINGS_CHARACTER
    );

    const needsMigration = globalRaw === undefined;
    migrateLegacySmartFilters(globalRaw?.risingFilter);
    const globalSettings = _.mergeWith(
      new SettingsImpl(),
      globalRaw,
      (oVal, sVal) => {
        if (_.isArray(oVal) && _.isArray(sVal)) {
          return sVal;
        }
      }
    );

    state._globalSettings = globalSettings;
    state._characterSettings = {};
    state._settings = createMergedSettingsProxy(globalSettings, {});

    return needsMigration;
  },
  async loadHiddenUsers(): Promise<string[]> {
    // Hidden users became global in 2.5. Keep them beside the other global
    // settings, but merge every legacy per-character list the first time.
    const shared = await core.settingsStore.get(
      'hiddenUsers',
      GLOBAL_SETTINGS_CHARACTER
    );
    if (shared !== undefined) return mergeHiddenUsers([shared]);

    const characters = await core.settingsStore.getAvailableCharacters();
    const characterLists = await Promise.all(
      characters.map(character =>
        core.settingsStore.get('hiddenUsers', character)
      )
    );
    const merged = mergeHiddenUsers(characterLists);
    await core.settingsStore.set(
      'hiddenUsers',
      merged,
      GLOBAL_SETTINGS_CHARACTER
    );
    return merged;
  },
  async reloadSettings(): Promise<void> {
    // Load global settings from '_' character
    const needsMigration = await data.loadGlobalSettings();
    const globalSettings = state._globalSettings!;

    // Load character-specific overrides
    const characterRaw = await core.settingsStore.get('settings');
    let characterSettings: PartialSettings = {};
    if (characterRaw !== undefined) {
      migrateLegacySmartFilters(characterRaw.risingFilter);
      characterSettings = characterRaw as PartialSettings;
      if (!needsMigration) {
        characterSettings = convertToPartialSettings(
          characterSettings as Settings,
          globalSettings
        );
        await core.settingsStore.set('settings', characterSettings);
      }
    }
    state._characterSettings = characterSettings;
    state._globalExclusions =
      (await core.settingsStore.get('globalExclusions')) ?? {};

    // Create merged settings proxy
    state._settings = createMergedSettingsProxy(
      globalSettings,
      characterSettings
    );
    data.bbCodeParser = createBBCodeParser();

    replaceHiddenUsers(await data.loadHiddenUsers());

    const favoriteEIcons = await core.settingsStore.get('favoriteEIcons');
    state.favoriteEIcons = toMap(favoriteEIcons);

    const recentEIcons = await core.settingsStore.get('recentEIcons');
    state.recentEIcons = recentEIcons !== undefined ? recentEIcons : [];

    //If migration needed, check for existing character settings to migrate
    if (needsMigration && characterRaw !== undefined) {
      //Existing character has settings but no global exists...
      //set flag for UI to prompt user for migration choice
      state.needsSettingsMigration = true;
    } else if (needsMigration) {
      //No existing settings at all, just use defaults as global
      await core.settingsStore.set(
        'settings',
        globalSettings,
        GLOBAL_SETTINGS_CHARACTER
      );
      state.needsSettingsMigration = false;
    } else {
      state.needsSettingsMigration = false;
    }
  },

  /**
   * Migrate character settings to global settings.
   * @param useCurrentAsGlobal If true, current character settings become global defaults.
   *                          If false, start fresh with default settings.
   */
  async migrateToGlobalSettings(useCurrentAsGlobal: boolean): Promise<void> {
    if (
      (await core.settingsStore.get('settings', GLOBAL_SETTINGS_CHARACTER)) !==
      undefined
    )
      return data.reloadSettings();
    if (useCurrentAsGlobal) {
      // Use current character's settings as the global settings
      const currentSettings = state._settings!;
      await core.settingsStore.set(
        'settings',
        currentSettings,
        GLOBAL_SETTINGS_CHARACTER
      );
      state._globalSettings = currentSettings;
      // Clear character overrides since they're now global
      state._characterSettings = convertToPartialSettings(
        currentSettings,
        currentSettings
      );
      await core.settingsStore.set('settings', state._characterSettings);
    } else {
      const defaults = new SettingsImpl();
      await core.settingsStore.set(
        'settings',
        defaults,
        GLOBAL_SETTINGS_CHARACTER
      );
      state._globalSettings = defaults;
      state._characterSettings = convertToPartialSettings(
        state._settings!,
        defaults
      );
      await core.settingsStore.set('settings', state._characterSettings);
    }

    state.needsSettingsMigration = false;
    // Recreate merged proxy
    state._settings = createMergedSettingsProxy(
      state._globalSettings!,
      state._characterSettings
    );
    await core.platform.reloadSettings();
  }
};

export async function init(
  this: any,
  connection: Connection,
  settings: GeneralSettings,
  logsClass: new () => Logs,
  settingsClass: new () => Settings.Store,
  notificationsClass: new () => Notifications,
  platform: PlatformServices
): Promise<void> {
  data.platform = platform;
  data.connection = connection;
  data.logs = new logsClass();
  data.settingsStore = new settingsClass();
  data.notifications = new notificationsClass();
  data.cache = new CacheManager();
  data.adCoordinator = new AdCoordinatorGuest();
  data.adCenter = new AdCenter();
  data.siteSession = new SiteSession();

  (data.state as any).generalSettings = settings;

  data.register('characters', Characters(connection));
  data.register('channels', Channels(connection, core.characters));
  data.register('conversations', Conversations());

  await data.loadGlobalSettings();
  data.bbCodeParser = createBBCodeParser();

  // ^ Debounced: rapid toggles (or bulk imports of large lists) used to kick off
  // a full JSON.stringify + fs.writeFileSync per mutation, which freezes the UI
  // when the list is tens of thousands of entries long.
  const saveHiddenUsers = _.debounce(async (newValue: string[]) => {
    if (data.settingsStore !== undefined) {
      await data.settingsStore.set(
        'hiddenUsers',
        newValue,
        GLOBAL_SETTINGS_CHARACTER
      );
      await data.platform?.reloadSettings();
    }
  }, 500);
  data.watch(
    () => state.hiddenUsers,
    newValue => saveHiddenUsers(newValue.slice())
  );

  connection.onEvent('connecting', async () => {
    await data.reloadSettings();
    preloadTeamData().catch(() => {});
  });
}

export interface Core {
  readonly platform: PlatformServices;
  readonly connection: Connection;
  readonly logs: Logs;
  readonly state: StateInterface;
  readonly settingsStore: Settings.Store;
  readonly conversations: Conversation.State;
  readonly characters: Character.State;
  readonly channels: Channel.State;
  readonly bbCodeParser: BBCodeParser;
  readonly notifications: Notifications;
  readonly cache: CacheManager;
  readonly adCoordinator: AdCoordinatorGuest;
  readonly adCenter: AdCenter;
  readonly siteSession: SiteSession;

  isHidden(name: string): boolean;
  toggleHidden(name: string): void;

  watch<T>(getter: (this: VueState) => T, callback: WatchHandler<T>): void;
  reloadSettings(): Promise<void>;
  migrateToGlobalSettings(useCurrentAsGlobal: boolean): Promise<void>;
}

const core = <Core>(<any>data); /*tslint:disable-line:no-any*/ //hack

/**
 * The "character" name used to store global settings in the settings store.
 * Since F-List does not allow a character named "_", we can safely use this as a reserved name for global settings.
 */
export const GLOBAL_SETTINGS_CHARACTER = '_';

export default core;
