import * as _ from 'lodash';
import core from '../chat/core/core';
import {
  ChannelAdEvent,
  ChannelMessageEvent,
  CharacterDataEvent,
  EventBus,
  SelectConversationEvent
} from '../lib/event-bus';
import { Channel, Conversation } from '../chat/core/interfaces';
import { requiresProfileMatching } from '../lib/common';
import { methods } from '../site/character_page/data_store';
import { Character as ComplexCharacter } from '../site/character_page/interfaces';
import { AdCache } from './ad-cache';
import { ChannelConversationCache } from './channel-conversation-cache';
import { CharacterProfiler } from './character-profiler';
import { CharacterCacheRecord, ProfileCache } from './profile-cache';
import {
  ConversationDraftCache,
  ConversationDraftRecord
} from './conversation-draft-cache';
import ChannelConversation = Conversation.ChannelConversation;
import Message = Conversation.Message;
import { Character } from '@horizon/core/fchat/interfaces';
import { emptyMap } from '@horizon/core/fchat/common';
import Bluebird from 'bluebird';
import ChatMessage = Conversation.ChatMessage;
import { GeneralSettings } from '../chat/core/general-settings';
import { Gender } from '@horizon/core/learn/matcher-types';
import { WorkerStore } from './store/worker';
import { PermanentIndexedStore } from './store/types';

import log from '@horizon/core/log';
import { testSmartFilterForPrivateMessage } from '../chat/core/conversations'; //tslint:disable-line:match-default-export-name

export interface ProfileCacheQueueEntry {
  name: string;
  key: string;
  added: Date;
  gender?: Gender;
  score: number;
  channelId?: string;
  retryCount: number;
}

export class CacheManager {
  // @ts-ignore
  private _isVue = true;

  private readonly startTime = new Date();

  static readonly PROFILE_QUERY_DELAY = 400; //1 * 1000;

  adCache: AdCache = new AdCache();
  profileCache: ProfileCache = new ProfileCache();
  channelConversationCache: ChannelConversationCache =
    new ChannelConversationCache();

  conversationDraftCache: ConversationDraftCache = new ConversationDraftCache();

  protected queue: ProfileCacheQueueEntry[] = [];

  protected profileTimer: ReturnType<typeof setTimeout> | null = null;
  protected characterProfiler: CharacterProfiler | undefined;

  protected profileStore?: PermanentIndexedStore;

  protected lastPost: Date = new Date();

  protected lastFetch = Date.now();

  protected fetchLog: Record<string, number> = emptyMap();
  protected ongoingLog: Record<string, true> = emptyMap();

  protected isActiveTab = true;

  private hasStarted = false;

  get hasCacheStarted(): boolean {
    return this.hasStarted;
  }

  setTabActive(isActive: boolean): void {
    this.isActiveTab = isActive;

    if (this.isActiveTab) {
      void this.onSelectConversation({
        conversation: core.conversations.selectedConversation
      });
    } else {
      void this.onSelectConversation({ conversation: null! });
    }
  }

  markLastPostTime(): void {
    this.lastPost = new Date();
  }

  getLastPost(): Date {
    return this.lastPost;
  }

  /**
   * Add a user to the queue for fetching profiles from the server.
   *
   * Use addProfile instead. This should be private.
   * @param name Character name
   * @param skipCacheCheck The cache can be skipped to hard-reload character data
   * @param channelId Provide a channel id to allow dropping this character from the queue if we un-focus the channel. (Useful to mitigate background noise from characters your no longer care about)
   *
   * Comment imported from Frolic; may be inaccurate if significant changes occured.
   */
  async queueForFetching(
    name: string,
    skipCacheCheck: boolean = false,
    channelId?: string
  ): Promise<void> {
    if (!requiresProfileMatching(core.state.settings)) {
      return;
    }

    log.debug('profile.cache.queue', {
      name,
      skipCacheCheck,
      channelId,
      from: core.characters.ownCharacter.name
    });

    if (!skipCacheCheck) {
      const c = await this.profileCache.get(name);

      if (c) {
        this.updateAdScoringForProfile(
          c.character,
          c.match.matchScore,
          c.match.isFiltered
        );
        return;
      }
    }

    const key = ProfileCache.nameKey(name);

    const existing = _.find(
      this.queue,
      (q: ProfileCacheQueueEntry) => q.key === key
    );

    // retag to the newest channel so a channel switch doesn't drop someone the
    // new channel just asked for. untagged entries stay untagged
    if (existing) {
      if (existing.channelId) existing.channelId = channelId;
      return;
    }

    const entry: ProfileCacheQueueEntry = {
      name,
      key,
      channelId,
      added: new Date(),
      score: 0,
      retryCount: 0
    };

    this.queue.push(entry);

    // console.log('Added to queue', entry.name, entry.added.toISOString());
    // console.log('AddProfileForFetching', name, this.queue.length);
  }

  /**
   * The solution if `getSync` and `get` fail. An async function that just wraps the character API call and invokes the cacher + matcher on the profile. Theoretically, this should be a total replacement for directly using the character_page API.
   * @param name Character name
   * @param skipCacheCheck The cache can be skipped to hard-reload character data
   * @param channelId Provide a channel id to allow dropping this character from the queue if we un-focus the channel. (Useful to mitigate background noise from characters your no longer care about)
   *
   * Comment imported from Frolic; may be inaccurate if significant changes occured.
   */
  async fetchProfile(name: string): Promise<ComplexCharacter | null> {
    try {
      await methods.fieldsGet();

      const c = await methods.characterData(name, -1, true);
      const r = await this.profileCache.register(c);

      this.updateAdScoringForProfile(c, r.match.matchScore, r.match.isFiltered);

      return c;
    } catch (err) {
      console.error('Failed to fetch profile for cache', name, err);

      return null;
    }
  }

  /**
   * A wasteful function that will probably die when the cache is more orderly.
   * @param c
   * @param score
   * @param isFiltered
   *
   * Comment imported from Frolic; may be inaccurate if significant changes occured.
   */
  updateAdScoringForProfile(
    c: ComplexCharacter,
    score: number,
    isFiltered: boolean
  ): void {
    EventBus.$emit('character-score', {
      character: c,
      score,
      isFiltered
    });

    this.populateAllConversationsWithScore(c.character.name, score, isFiltered);
    void this.respondToPendingRejections(c);
  }

  // Manage rejections in case we didn't have a score at the time we received the message
  async respondToPendingRejections(c: ComplexCharacter): Promise<void> {
    const char = core.characters.get(c.character.name);

    if (char && char.status !== 'offline') {
      const conv = core.conversations.getPrivate(char, true);

      if (
        conv &&
        conv.messages.length > 0 &&
        Date.now() - _.last(conv.messages)!.time.getTime() < 5 * 60 * 1000
      ) {
        const sessionMessages = _.filter(
          conv.messages,
          m => m.time.getTime() >= this.startTime.getTime()
        );

        const allMessagesFromThem = _.every(
          sessionMessages,
          m => 'sender' in m && m.sender.name === conv.character.name
        );

        if (sessionMessages.length > 0 && allMessagesFromThem) {
          await testSmartFilterForPrivateMessage(char);
        }
      }
    }
  }

  /**
   * Fetch a character profile from the server and add it to the cache.
   * If provided a character object, then it runs the secondary processes of
   * turning that character into a fully fleshed-out character.
   *
   * But under what scenarios do we actually need to process without fetching?
   * @param character Character name to fetch, or a character object to finish
   * Comment imported from Frolic; may be inaccurate if significant changes occured.

   * trimmed significantly with the userlist viertualization changes. fromDiskOnly
   * caused every profile to reregister no matter what, introducing extra work.
   * applyOverridesFromStore does the same job without reregistering. 
   */
  async addProfile(
    character: string | ComplexCharacter,
    channelId?: string
  ): Promise<void> {
    if (typeof character === 'string') {
      // console.log('Learn discover', character);

      await this.queueForFetching(character, false, channelId);
      return;
    }

    await this.profileCache.register(character);
  }

  /*
   * Preference in order (plan):
   *   + has messaged me
   *   + bookmarked / friend
   *
   *   + genders I like
   *   + looking
   *   + online
   *
   *   - busy
   *   - DND
   *   - away
   */
  consumeNextInQueue(): ProfileCacheQueueEntry | null {
    if (this.queue.length === 0) {
      return null;
    }

    // re-score
    _.each(
      this.queue,
      (e: ProfileCacheQueueEntry) => (e.score = this.calculateScore(e))
    );

    this.queue = _.sortBy(this.queue, 'score');

    // console.log('QUEUE', _.map(this.queue, (q) => `${q.name}: ${q.score}`));

    const entry = this.queue.pop() as ProfileCacheQueueEntry;

    if (entry) {
      // just in case - remove duplicates
      this.queue = _.filter(this.queue, q => q.name !== entry.name);
    }

    // console.log('PopFromQueue', entry.name, this.queue.length);

    return entry;
  }

  calculateScore(e: ProfileCacheQueueEntry): number {
    // adds FIFO ranking so that older calculation attempts are prioritized
    const ageBonus = (Date.now() - e.added.getTime()) / 10000;

    // if ad colorization is off, just check for filtering by FIFO
    if (!core.state.settings.risingAdScore || !this.characterProfiler) {
      return ageBonus;
    }

    return (
      this.characterProfiler.calculateInterestScoreForQueueEntry(e) + ageBonus
    );
  }

  async start(settings: GeneralSettings, skipFlush: boolean): Promise<void> {
    await this.stop();

    const previousStore = this.profileStore;

    this.profileStore = await WorkerStore.open(
      //This might have been used at some point, but for now we don't care.
      //path.join(/*electron.remote.app.getAppPath(),*/ 'storeWorkerEndpoint.js')
      'storeWorkerEndpoint.js'
    ); // await IndexedStore.open();

    this.profileCache.setStore(this.profileStore);
    previousStore?.close();

    if (!skipFlush) {
      const days = Number(settings.risingCacheExpiryDays);
      if (Number.isFinite(days) && days >= 0)
        void this.profileStore
          .flushProfiles(days)
          .catch(err => log.error('character.cache.expire.failed', err));
    }

    this.hasStarted = true;

    this.profileCache.setMaxCacheSize(settings.horizonCacheMemoryCount);

    EventBus.$on('character-data', async (data: CharacterDataEvent) => {
      // this promise is intentionally NOT chained
      // tslint:disable-next-line: no-floating-promises
      this.onCharacterData(data);
    });

    EventBus.$on('channel-message', async (data: ChannelMessageEvent) => {
      // this promise is intentionally NOT chained
      // tslint:disable-next-line: no-floating-promises
      this.onChannelMessage(data);
    });

    EventBus.$on('channel-ad', async (data: ChannelAdEvent) => {
      // this promise is intentionally NOT chained
      // tslint:disable-next-line: no-floating-promises
      this.onChannelAd(data);
    });

    EventBus.$on(
      'select-conversation',
      async (data: SelectConversationEvent) => {
        // this promise is intentionally NOT chained
        // tslint:disable-next-line: no-floating-promises
        this.onSelectConversation(data);
      }
    );

    EventBus.$on(
      'conversation-load-more',
      async (data: SelectConversationEvent) => {
        // this promise is intentionally NOT chained
        // tslint:disable-next-line: no-floating-promises
        this.onLoadMoreConversation(data);
      }
    );

    // EventBus.$on(
    //     'private-message',
    //     (data: any) => {}
    // );

    const scheduleNextFetch = () => {
      const timer = setTimeout(async () => {
        // const d = Date.now();
        const next = this.consumeNextInQueue();

        if (next) {
          // console.log('Next in queue', next.name, (Date.now() - d) / 1000.0);

          try {
            let skipFetch = false;

            if (
              next.name in this.ongoingLog ||
              (next.name in this.fetchLog &&
                Date.now() - this.fetchLog[next.name] < 120000)
            ) {
              skipFetch = true;
            }

            // tslint:disable-next-line: binary-expression-operand-order
            if (false && next) {
              console.log(
                `Fetch '${next!.name}' for channel '${next!.channelId}', gap: ${Date.now() - this.lastFetch}ms`
              );
              this.lastFetch = Date.now();
            }

            if (!skipFetch) {
              this.ongoingLog[next.name] = true;

              await this.fetchProfile(next.name);

              this.fetchLog[next.name] = Date.now();
            }

            // just in case - remove duplicates
            this.queue = _.filter(this.queue, q => q.name !== next.name);
            delete this.ongoingLog[next.name];
          } catch (err) {
            console.error('Profile queue error', err);

            delete this.ongoingLog[next.name];

            next.retryCount += 1;

            if (next.retryCount < 10) {
              this.queue.push(next); // return to queue
            }
          }

          // console.log('Completed', next.name, (Date.now() - d) / 1000.0);
        }

        // stop() or a newer start() may have replaced this chain while we were fetching
        if (this.profileTimer === timer) scheduleNextFetch();
      }, CacheManager.PROFILE_QUERY_DELAY);
      this.profileTimer = timer;
    };

    scheduleNextFetch();
  }

  async onCharacterData(data: CharacterDataEvent): Promise<void> {
    await this.addProfile(data.character);
  }

  async onChannelMessage(data: ChannelMessageEvent): Promise<void> {
    const message = data.message;
    const channel = data.channel;

    this.channelConversationCache.register({
      name: message.sender.name,
      channelName: channel.name,
      datePosted: message.time,
      message: message.text
    });

    // await this.addProfile(message.sender.name);
  }

  async onChannelAd(data: ChannelAdEvent): Promise<void> {
    const message = data.message;
    const channel = data.channel;

    this.adCache.register({
      name: message.sender.name,
      channelName: channel.name,
      datePosted: message.time,
      message: message.text
    });

    if (
      !data.profile &&
      core.conversations.selectedConversation === data.channel &&
      this.isActiveTab
    ) {
      await this.queueForFetching(
        message.sender.name,
        true,
        data.channel.channel.id
      );
    }

    // this.addProfile(message.sender.name);
  }

  async onLoadMoreConversation(data: SelectConversationEvent): Promise<void> {
    await this.onSelectConversation(data);
  }

  async onSelectConversation(data: SelectConversationEvent): Promise<void> {
    const conversation = data.conversation;

    const channel = _.get(conversation, 'channel') as
      | Channel.Channel
      | undefined;
    const channelId = _.get(channel, 'id', '<missing>');

    // Remove unfinished fetches related to other channels
    this.queue = _.reject(
      this.queue,
      q => !!q.channelId && q.channelId !== channelId
    );

    if (channel) {
      const checkedNames: Record<string, boolean> = emptyMap();

      // Add fetchers for unknown profiles in ads
      await Bluebird.each(
        _.filter(conversation!.messages, m => {
          if (m.type !== Message.Type.Ad) {
            return false;
          }

          const chatMessage = m as unknown as ChatMessage;

          if (chatMessage.sender.name in checkedNames) {
            return false;
          }

          checkedNames[chatMessage.sender.name] = true;
          return true;
        }),
        async (m: Message) => {
          const chatMessage: ChatMessage = m as unknown as ChatMessage;

          if (
            chatMessage.score ||
            chatMessage.sender.name === core.characters.ownCharacter.name
          ) {
            return;
          }

          const p = await this.resolveProfileScore(
            false,
            chatMessage.sender,
            conversation as ChannelConversation,
            chatMessage,
            true
          );

          if (!p) {
            await this.queueForFetching(
              chatMessage.sender.name,
              true,
              channel.id
            );
          }
        }
      );
    }
  }

  /**
   * Register the given draft in the draft cache.
   * @function
   * @param {string} key
   * The unique key of the conversation the draft belongs to, e.g. `#adh-...` for a channel or a lowercased character name for a PM.
   * @param {string} message
   * The draft text as it currently exists in the input textbox.
   * @internal
   */
  public registerConversationDraft(key: string, message: string): void {
    this.conversationDraftCache.register({
      key,
      message
    });
  }

  /**
   * Removes any existing draft from the cache for a given conversation.
   * @function
   * @param {string} key
   * The unique key of the conversation the draft belongs to, e.g. `#adh-...` for a channel or a lowercased character name for a PM.
   * @internal
   */
  public deregisterConversationDraft(key: string): void {
    this.conversationDraftCache.deregister(key);
  }

  /**
   * Retrieves the draft message for a given conversation.
   * @function
   * @param {string} key
   * The unique key of the conversation the draft belongs to, e.g. `#adh-...` for a channel or a lowercased character name for a PM.
   * @returns {string}
   * The text of the saved draft in the requested conversation.
   * @internal
   */
  public getConversationDraft(key: string): string {
    const draft: ConversationDraftRecord | null =
      this.conversationDraftCache.get(key);
    return draft?.message || '';
  }

  /**
   * Migrate any pre-key draft stored under a conversation's display name to the conversation's unique key.
   * @function
   * @param {string} name
   * The display name of the conversation, which pre-key drafts were stored under.
   * @param {string} key
   * The unique key of the conversation the draft belongs to, e.g. `#adh-...` for a channel or a lowercased character name for a PM.
   * @internal
   */
  public migrateConversationDraft(name: string, key: string): void {
    this.conversationDraftCache.migrateLegacyDraft(name, key);
  }

  /**
   * Match a character, score their message (if provided), and return their scored Character.
   * @param skipStore Don't store profile in cache; just retrieve scoring info
   * @param char Character who posted the message
   * @param conv Conversation message is posted in
   * @param msg Message to be scored
   * @param populateAll (Default: true) Spread score to all conversations?
   * @returns CharacterCache if relevant
   *
   * Comment imported from Frolic; may be inaccurate if significant changes occured.
   */
  async resolveProfileScore(
    skipStore: boolean,
    char: Character.Character,
    conv: ChannelConversation,
    msg?: Message,
    populateAll: boolean = true
  ): Promise<CharacterCacheRecord | undefined> {
    if (!core.characters.ownProfile) {
      return undefined;
    }

    // this is done here so that the message will be rendered correctly when cache is hit
    let p: CharacterCacheRecord | undefined;

    p =
      (await core.cache.profileCache.get(
        char.name,
        skipStore,
        conv.channel.name
      )) || undefined;

    if (p && msg) {
      // if (p.matchScore === 0) {
      //     console.log(`Fetched score 0 for character ${char.name}`);
      //
      //     p.matchScore = ProfileCache.score(p.character);
      //
      //     await core.cache.profileCache.register(p.character, false);
      //
      //     console.log(`Re-scored character ${char.name} to ${p.matchScore}`);
      // }

      msg.score = p.match.matchScore;
      msg.filterMatch = p.match.isFiltered;

      if (populateAll) {
        this.populateAllConversationsWithScore(
          char.name,
          p.match.matchScore,
          p.match.isFiltered
        );
      }
    }

    return p;
  }

  // tslint:disable-next-line: prefer-function-over-method
  public populateAllConversationsWithScore(
    characterName: string,
    score: number,
    isFiltered: boolean
  ): void {
    _.each(
      core.conversations.channelConversations,
      (ch: ChannelConversation) => {
        _.each(ch.messages, (m: Conversation.Message) => {
          if (
            m.type === Message.Type.Ad &&
            m.sender &&
            m.sender.name === characterName &&
            m.sender.name !== core.characters.ownCharacter.name
          ) {
            // console.log('Update score', score, ch.name, m.sender.name, m.text, m.id);

            m.score = score;
            m.filterMatch = isFiltered;
          }
        });
      }
    );
  }

  // refreshes the filtered and matching status for any profiles that were no longer in memory
  // should help cases where your filters changed in a way that'd change their match status
  async rematchStaleAdsInConversations(): Promise<void> {
    const ownName = core.characters.ownCharacter.name;
    const seen = new Set<string>();

    for (const conv of core.conversations.channelConversations) {
      for (const m of conv.messages) {
        if (m.type !== Message.Type.Ad || !m.sender) continue;

        const name = m.sender.name;
        if (name === ownName || seen.has(name)) continue;
        seen.add(name);

        if (this.profileCache.getSync(name)) continue;

        // loads profile from disk store, then recalculates filter status
        const p = await this.resolveProfileScore(false, m.sender, conv, m);
        if (!p) await this.queueForFetching(name, false, conv.channel.id);
      }
    }
  }

  async stop(): Promise<void> {
    if (this.profileTimer) {
      clearTimeout(this.profileTimer);
      this.profileTimer = null;
    }

    if (this.profileStore) {
      await this.profileStore.stop();
    }

    this.hasStarted = false;

    // should do some $off here?
  }

  setProfile(c: ComplexCharacter): void {
    this.characterProfiler = new CharacterProfiler(c, this.adCache);
  }
}
