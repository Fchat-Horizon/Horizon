//tslint:disable:no-shadowed-variable
import { Connection } from '../fchat';

import { Channel, Character } from '../fchat/interfaces';
import { AdManager } from './ads/ad-manager';
import { SmartFilterSettings } from '../learn/filter/types';
import { GeneralSettings } from './general-settings';
export { type Connection, Channel, type Character } from '../fchat/interfaces';
export const userStatuses: ReadonlyArray<Character.Status> = [
  'online',
  'looking',
  'away',
  'busy',
  'dnd'
];
export const channelModes: ReadonlyArray<Channel.Mode> = [
  'chat',
  'ads',
  'both'
];
import { Ad } from './ads/ad-center';

export namespace Conversation {
  interface BaseMessage {
    readonly id: number;
    readonly type: Message.Type;
    readonly text: string;
    readonly time: Date;

    score: number;
    filterMatch: boolean;
  }

  export interface EventMessage extends BaseMessage {
    readonly type: Message.Type.Event;
  }

  export interface BcastMessage extends BaseMessage {
    readonly type: Message.Type.Bcast;
    readonly sender: Character;
  }

  export interface ChatMessage extends BaseMessage {
    readonly isHighlight: boolean;
    readonly sender: Character;
  }

  export type Message = BcastMessage | EventMessage | ChatMessage;

  export interface SFCMessage extends EventMessage {
    sfc: Connection.ServerCommands['SFC'] & { confirmed?: true };
  }

  export namespace Message {
    export enum Type {
      Message,
      Action,
      Ad,
      Roll,
      Warn,
      Event,
      Bcast
    }
  }

  export type RecentChannelConversation = {
    readonly channel: string;
    readonly name: string;
  };
  export type RecentPrivateConversation = { readonly character: string };

  export type TypingStatus = 'typing' | 'paused' | 'clear';

  interface TabConversation extends Conversation {
    isPinned: boolean;
    readonly maxMessageLength: number;
    close(): Promise<void> | void;
    sort(newIndex: number): Promise<void>;
  }

  export interface PrivateConversation extends TabConversation {
    readonly character: Character;
    readonly typingStatus: TypingStatus;

    sendMessageEx(text: string): Promise<void>;
  }

  export interface ChannelConversation extends TabConversation {
    readonly channel: Channel;
    mode: Channel.Mode;
    readonly nextAd: number;
    isSendingAds: boolean;

    isSendingAutomatedAds(): boolean;
    toggleAutomatedAds(): void;
    hasAutomatedAds(): boolean;

    sendAd(text: string, signal?: AbortSignal): Promise<void>;
  }

  export function isPrivate(
    conversation: Conversation
  ): conversation is PrivateConversation {
    return (<Partial<PrivateConversation>>conversation).character !== undefined;
  }

  export function isChannel(
    conversation: Conversation
  ): conversation is ChannelConversation {
    return (<Partial<ChannelConversation>>conversation).channel !== undefined;
  }

  export interface ChannelGroup {
    id: string;
    name: string;
    collapsed: boolean;
    order: number;
    channels: string[];
  }

  export interface State {
    readonly privateConversations: ReadonlyArray<PrivateConversation>;
    readonly channelConversations: ReadonlyArray<ChannelConversation>;
    readonly consoleTab: Conversation;
    readonly recent: ReadonlyArray<RecentPrivateConversation>;
    readonly recentChannels: ReadonlyArray<RecentChannelConversation>;
    readonly selectedConversation: Conversation;
    readonly newCount: number;
    readonly lastConversation: Conversation;
    byKey(key: string): Conversation | undefined;
    navigateForward(): boolean;
    navigateBack(): boolean;
    removeFromNavigationHistory(conversation: Conversation): void;
    clearRecent(): void;
    clearRecentChannels(): void;

    getPrivate(character: Character): PrivateConversation;
    getPrivate(
      character: Character,
      noCreate: boolean
    ): PrivateConversation | undefined;

    channelGroups: ChannelGroup[];
    channelGroupAssignments: { [channelId: string]: string };
    createChannelGroup(name: string): string;
    deleteChannelGroup(id: string): void;
    renameChannelGroup(id: string, name: string): void;
    setChannelGroup(channelId: string, groupId: string | null): void;
    saveChannelGroups(): Promise<void>;
  }

  export enum Setting {
    True,
    False,
    Default
  }

  export interface Settings {
    readonly notify: Setting;
    readonly highlight: Setting;
    readonly highlightWords: ReadonlyArray<string>;
    readonly joinMessages: Setting;
    readonly defaultHighlights: boolean;
    readonly adSettings: AdSettings;
    readonly horizonHighlightUsers: ReadonlyArray<string>;
    readonly logMessages: Setting;
    readonly muted: boolean;
  }

  export interface AdSettings {
    readonly ads: string[];
    readonly randomOrder: boolean;
    readonly lastAdTimestamp: number;
  }

  export const enum UnreadState {
    None,
    Unread,
    Mention
  }

  export interface Conversation {
    enteredText: string;
    infoText: string;
    readonly name: string;
    readonly messages: ReadonlyArray<Message>;
    readonly reportMessages: ReadonlyArray<Message>;
    readonly lastRead: Message | undefined;
    errorText: string;
    readonly key: string;
    readonly unread: UnreadState;
    readonly unreadCount: number;
    settings: Settings;
    readonly adManager: AdManager;
    addMessage(message: Message): Promise<void>;
    send(): Promise<void>;
    clear(): void;
    loadLastSent(): void;
    show(): void;
    loadMore(): boolean;
    markRead(): void;
  }
}

export type Conversation = Conversation.Conversation;

export namespace Logs {
  export type Conversation = { readonly key: string; readonly name: string };
  export type CharacterConversation = {
    readonly character: string;
    readonly conversation: Conversation;
  };
}

export interface Logs {
  logMessage(
    conversation: Conversation,
    message: Conversation.Message
  ): Promise<void> | void;
  getBacklog(
    conversation: Conversation
  ): Promise<ReadonlyArray<Conversation.Message>>;
  getConversations(
    character: string
  ): Promise<ReadonlyArray<Logs.Conversation>>;
  getLogs(
    character: string,
    key: string,
    date: Date
  ): Promise<ReadonlyArray<Conversation.Message>>;
  getLogDates(character: string, key: string): Promise<ReadonlyArray<Date>>;
  getAvailableCharacters(): Promise<ReadonlyArray<string>>;
  findConversationsWith(
    target: string
  ): Promise<ReadonlyArray<Logs.CharacterConversation>>;
  canZip: boolean;
}

export type SearchKink = { id: number; name: string; description: string };
export type SearchSpecies = {
  id: number;
  name: string;
  shortName: string;
  details: string;
  keywords: string;
};

export interface SearchData {
  kinks: SearchKink[];
  genders: string[];
  orientations: string[];
  languages: string[];
  furryprefs: string[];
  roles: string[];
  positions: string[];
  bodytypes: string[];
}

export interface ExtendedSearchData extends SearchData {
  species: SearchSpecies[];
}

export type AvailableSort = 'normal' | 'status' | 'gender' | 'compatibility';

export namespace Settings {
  export type Keys = {
    /** Global settings stored under '_' are of the type "Settings",character overrides are of the type "PartialSettings" */
    settings: Settings | PartialSettings;
    pinned: { channels: string[]; private: string[] };
    globalExclusions: GlobalExclusions;
    conversationSettings: { [key: string]: Conversation.Settings | undefined };
    modes: { [key: string]: Channel.Mode | undefined };
    recent: Conversation.RecentPrivateConversation[];
    recentChannels: Conversation.RecentChannelConversation[];
    hiddenUsers: string[];
    favoriteEIcons: Record<string, boolean>;
    recentEIcons: string[];
    statusHistory: string[];
    statusPins: string[];
    searchHistory: (ExtendedSearchData | SearchData)[];
    hideNonMatchingAds: boolean;
    hideProfileComparisonSummary: boolean;
    hideProfileAnalysis: boolean;
    ads: Ad[];
    channelGroups: {
      groups: Conversation.ChannelGroup[];
      assignments?: { [channelId: string]: string };
    };
  };

  export interface Store {
    get<K extends keyof Keys>(
      key: K,
      character?: string
    ): Promise<Keys[K] | undefined>;
    getAvailableCharacters(): Promise<ReadonlyArray<string>>;
    set<K extends keyof Keys>(
      key: K,
      value: Keys[K],
      character?: string
    ): Promise<void>;
  }

  export interface Settings {
    readonly version: number;
    readonly playSound: boolean;
    readonly clickOpensMessage: boolean;
    readonly disallowedTags: ReadonlyArray<string>;
    readonly notifications: boolean;
    readonly highlight: boolean;
    readonly highlightWords: ReadonlyArray<string>;
    readonly showAvatars: boolean;
    readonly animatedEicons: boolean;
    readonly smoothMosaics: boolean;
    readonly idleTimer: number;
    readonly messageSeparators: boolean;
    readonly eventMessages: boolean;
    readonly joinMessages: boolean;
    readonly alwaysNotify: boolean;
    readonly logMessages: boolean;
    readonly horizonLogChannels: boolean;
    readonly logAds: boolean;
    readonly fontSize: number;
    readonly showNeedsReply: boolean;
    readonly enterSend: boolean;
    readonly colorBookmarks: boolean;
    readonly showPerCharacterFriends: boolean;
    readonly hideNonCharacterFriends: boolean;
    readonly bbCodeBar: boolean;

    readonly risingAdScore: boolean;
    readonly risingLinkPreview: boolean;
    readonly risingCharacterPreview: boolean;
    readonly risingComparisonInUserMenu: boolean;
    readonly risingComparisonInSearch: boolean;

    readonly risingShowUnreadOfflineCount: boolean;
    readonly risingShowPortraitNearInput: boolean;
    readonly risingShowPortraitInMessage: boolean;
    readonly risingShowHighQualityPortraits: boolean;
    readonly horizonMessagePortraitHighQuality: boolean;
    readonly horizonShowCustomCharacterColors: boolean;
    readonly horizonShowDeveloperBadges: boolean;
    readonly horizonShowGenderMarker: boolean;
    readonly horizonAutoGenderFilter: boolean;
    readonly horizonSavedGenderFilters: ReadonlyArray<string>;
    readonly horizonSavedMembersSort: AvailableSort;
    readonly horizonPersistentMemberFilters: boolean;
    readonly horizonGenderMarkerOrigColor: boolean;
    readonly horizonChangeOfflineColor: boolean;
    readonly horizonNotifyFriendSignIn: boolean;
    readonly horizonShowSigninNotifications: boolean;
    readonly horizonShowDuplicateStatusNotifications: boolean;
    readonly horizonHighlightUsers: ReadonlyArray<string>;

    readonly chatLayoutMode: 'classic' | 'modern';
    readonly messageGrouping: boolean;
    readonly forceQuickConvoList: boolean;

    readonly horizonCacheDraftMessages: boolean;
    readonly horizonSaveDraftMessagesToDiskTimer: number;
    readonly horizonUseColorPicker: boolean;

    readonly risingFilter: SmartFilterSettings;

    readonly risingCharacterTheme: string | undefined;
    readonly soundTheme: string;
    readonly soundThemeSoundVolumes: {
      readonly [theme: string]: { readonly [sound: string]: number };
    };
  }

  /**
   * Partial settings used for character-level overrides.
   * Properties set to `undefined` indicate "use global value".
   */
  export type PartialSettings = {
    [K in keyof Settings]?: Settings[K] | undefined;
  };

  // global list entries a character has opted out of, per list setting.
  export type GlobalExclusions = {
    [K in 'highlightWords' | 'horizonHighlightUsers' | 'disallowedTags']?:
      | ReadonlyArray<string>
      | undefined;
  };
}

export type Settings = Settings.Settings;
export type PartialSettings = Settings.PartialSettings;
export type GlobalExclusions = Settings.GlobalExclusions;

export interface Notifications {
  isInBackground: boolean;
  notify(
    conversation: Conversation,
    title: string,
    body: string,
    icon: string,
    sound: string
  ): Promise<void>;
  playSound(sound: string): void;
  requestPermission(): Promise<void>;
  initSounds(sounds: ReadonlyArray<string>): Promise<void>;
  alert(message: string): void;
}

export interface State {
  generalSettings?: GeneralSettings;
  /** Merged settings (global + character overrides). Use this for reading settings in logic. */
  settings: Settings;
  /** Global settings shared across all characters. Stored under character '_'. */
  globalSettings: Settings;
  /** Character-specific overrides. Properties set to undefined use global value. */
  characterSettings: PartialSettings;
  globalExclusions: GlobalExclusions;
  needsSettingsMigration: boolean;
  hiddenUsers: string[];
  favoriteEIcons: Record<string, boolean>;
  recentEIcons: string[];
  removedBBCodeTags: string;
}
