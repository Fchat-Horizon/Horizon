<template>
  <div class="character-preview">
    <div v-if="character" class="row">
      <div class="col-2">
        <img :src="getAvatarUrl()" class="character-avatar" />
      </div>

      <div class="col-10">
        <h1 class="user-view">
          <span
            class="character-name"
            :class="(statusClasses || {}).userClass"
            >{{ character.character.name }}</span
          >
          <span
            v-if="statusClasses && statusClasses.matchScore === 'perfect'"
            :class="(statusClasses || {}).matchClass"
            >Perfect</span
          >
        </h1>
        <h3>{{ getOnlineStatus() }}</h3>

        <div class="summary">
          <span class="uc">
            <span v-if="age" :class="byScore(TagId.Age)"
              >{{ age }}-years-old
            </span>
            <span v-if="sexualOrientation" :class="byScore(TagId.Orientation)"
              >{{ sexualOrientation }}
            </span>
            <span v-if="gender" :class="byScore(TagId.Gender)"
              >{{ gender }}
            </span>
            <span v-if="species" :class="byScore(TagId.Species)"
              >{{ species }}
            </span>
          </span>

          <span v-if="furryPref" :class="byScore(TagId.FurryPreference)"
            ><br /><span class="uc">{{ furryPref }}</span></span
          >
          <span v-if="subDomRole" :class="byScore(TagId.SubDomRole)"
            ><br /><span class="uc">{{ subDomRole }}</span></span
          >
        </div>

        <match-tags v-if="match" :match="match"></match-tags>

        <div class="filter-matches" v-if="smartFilterIsFiltered">
          <span class="matched-tags">
            <span
              v-for="filterName in smartFilterDetails"
              class="mismatch smart-filter-tag"
              :class="filterName"
              ><i class="fas fa-solid fa-filter"></i>
              {{ (smartFilterLabels[filterName] || {}).name }}</span
            >
          </span>
        </div>

        <!--        <div v-if="customs">-->
        <!--          <span v-for="c in customs" :class="Score.getClasses(c.score)">{{c.name}}</span>-->
        <!--        </div>-->

        <div class="memo" v-if="memo">
          <h4>Memo</h4>
          <div>{{ memo }}</div>
        </div>

        <div class="status-message" v-if="statusMessage">
          <h4>
            Status
            <span v-if="latestAd && statusMessage === latestAd.message"
              >&amp; Latest Ad</span
            >
          </h4>
          <bbcode :text="statusMessage"></bbcode>
        </div>

        <div
          class="conversation"
          :class="getMessageWrapperClasses()"
          v-if="conversation && conversation.length > 0"
        >
          <h4>Latest Messages</h4>

          <div class="getMessageWrapperClasses()">
            <template v-for="(message, i) in conversation">
              <message-view
                :message="message"
                :key="message.id"
                :previous="conversation[i - 1]"
              >
              </message-view>
            </template>
          </div>
        </div>

        <div
          class="latest-ad-message"
          v-if="latestAd && latestAd.message !== statusMessage"
        >
          <h4>
            Latest Ad
            <span class="message-time">{{
              formatTime(latestAd.datePosted)
            }}</span>
          </h4>
          <bbcode :text="latestAd.message"></bbcode>
        </div>
      </div>
    </div>
    <div class="row w-100" v-else>
      <div class="col-2">
        <div
          class="throbber w-100 h-100"
          style="border-radius: 4px; max-height: 90%"
        ></div>
      </div>
      <div class="col-10">
        <div class="w-100 mb-1" style="height: 2.5rem">
          <div class="w-25 throbber h-100"></div>
        </div>
        <div class="w-100 mb-1" style="height: 2rem">
          <div class="w-25 throbber h-100"></div>
        </div>
        <div class="w-100 mb-1" style="height: 1.8rem">
          <div class="w-50 throbber h-100"></div>
        </div>
        <div class="w-100 mb-1" style="height: 1.8rem">
          <div class="w-50 throbber h-100"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
  import Vue from 'vue';
  import core from '../core/core';
  import { methods } from '@horizon/client/site/character_page/data_store';
  import { Character as ComplexCharacter } from '@horizon/client/site/character_page/interfaces';
  import {
    CharacterAnalysis,
    Matcher,
    MatchReport,
    Score
  } from '@horizon/core/learn/matcher';
  import { Character as CharacterStatus } from '@horizon/core/fchat';
  import { getStatusClasses, StatusClasses } from '../views/UserView.vue';
  import * as _ from 'lodash';
  import { AdCachedPosting } from '@horizon/client/learn/ad-cache';
  import { ProfileCache } from '@horizon/client/learn/profile-cache';
  import { formatTime } from '@horizon/client/lib/common';
  import * as Utils from '@horizon/client/site/utils';
  import MatchTags from './MatchTags.vue';
  import {
    furryPreferenceMapping,
    Gender,
    kinkMapping,
    Orientation,
    Species,
    SubDomRole,
    TagId
  } from '@horizon/core/learn/matcher-types';
  import { truncateBBCode } from '@horizon/client/bbcode/parser';
  import { BBCodeView } from '@horizon/client/bbcode/view';
  import { EventBus } from '@horizon/client/lib/event-bus';
  import { Character, CustomKink } from '@horizon/core/interfaces';
  import {
    matchesSmartFilters,
    testSmartFilters
  } from '@horizon/core/learn/filter/smart-filter';
  import { smartFilterTypes } from '@horizon/core/learn/filter/types';
  import { Conversation } from '../core/interfaces';
  import MessageView from '../core/message_view';

  interface CustomKinkWithScore extends CustomKink {
    score: number;
    name: string;
  }

  export default Vue.extend({
    components: {
      'match-tags': MatchTags,
      bbcode: BBCodeView(core.bbCodeParser),
      'message-view': MessageView
    },
    props: {
      id: {}
    },
    data() {
      return {
        characterName: undefined as string | undefined,
        character: undefined as ComplexCharacter | undefined,
        match: undefined as MatchReport | undefined,
        ownCharacter: undefined as ComplexCharacter | undefined,
        onlineCharacter: undefined as CharacterStatus | undefined,
        statusClasses: undefined as StatusClasses | undefined,
        latestAd: undefined as AdCachedPosting | undefined,
        statusMessage: undefined as string | undefined,
        memo: undefined as string | undefined,
        smartFilterIsFiltered: undefined as boolean | undefined,
        smartFilterDetails: undefined as string[] | undefined,
        smartFilterLabels: {
          ...smartFilterTypes,
          ageMin: { name: 'Min age' },
          ageMax: { name: 'Max age' }
        } as Record<string, { name: string }>,
        age: undefined as string | undefined,
        sexualOrientation: undefined as string | undefined,
        species: undefined as string | undefined,
        gender: undefined as string | undefined,
        furryPref: undefined as string | undefined,
        subDomRole: undefined as string | undefined,
        formatTime: formatTime,
        TagId: TagId,
        Score: Score,
        scoreWatcher: null as ((event: any) => void) | null,
        customs: undefined as CustomKinkWithScore[] | undefined,
        conversation: undefined as Conversation.Message[] | undefined
      };
    },
    mounted(): void {
      // tslint:disable-next-line no-unsafe-any no-any
      this.scoreWatcher = (event: {
        character: Character;
        score: number;
      }): void => {
        if (
          event.character &&
          this.characterName &&
          event.character.name === this.characterName
        ) {
          this.load(this.characterName, true);
        }
      };

      EventBus.$on('character-score', this.scoreWatcher);
    },
    beforeDestroy(): void {
      if (this.scoreWatcher) {
        EventBus.$off('character-score', this.scoreWatcher);

        this.scoreWatcher = null;
      }
    },
    methods: {
      getAvatarUrl(): string {
        if (
          this.onlineCharacter &&
          this.onlineCharacter.overrides.avatarUrl &&
          core.state.settings.risingShowHighQualityPortraits
        ) {
          return this.onlineCharacter.overrides.avatarUrl;
        }

        return Utils.avatarURL(
          this.characterName || this.character?.character.name || ''
        );
      },
      load(characterName: string, force: boolean = false): void {
        if (
          this.characterName === characterName &&
          !force &&
          this.character &&
          this.ownCharacter &&
          this.ownCharacter.character.name ===
            core.characters.ownProfile.character.name
        ) {
          this.updateOnlineStatus();
          this.updateAdStatus();
          return;
        }

        this.characterName = characterName;

        this.match = undefined;
        this.character = undefined;
        this.customs = undefined;
        this.memo = undefined;
        this.ownCharacter = core.characters.ownProfile;

        this.conversation = undefined;

        this.smartFilterIsFiltered = false;
        this.smartFilterDetails = [];

        this.updateOnlineStatus();
        this.updateAdStatus();

        setTimeout(async () => {
          const character = await this.getCharacterData(characterName);

          if (this.characterName !== characterName) return;

          this.character = character;
          this.match = ProfileCache.match(character) ?? undefined;

          void this.updateConversationStatus();

          this.updateSmartFilterReport();
          this.updateCustoms();
          this.updateDetails();
          this.updateMemo();
        }, 0);
      },
      updateSmartFilterReport() {
        if (!this.character) {
          return;
        }

        this.smartFilterIsFiltered = matchesSmartFilters(
          this.character.character,
          core.state.settings.risingFilter
        );
        this.smartFilterDetails = [];

        if (!this.smartFilterIsFiltered) {
          return;
        }

        const results = testSmartFilters(
          this.character.character,
          core.state.settings.risingFilter
        );

        if (!results) {
          return;
        }

        this.smartFilterDetails = [
          ..._.map(
            _.filter(_.toPairs(results.ageCheck), v => v[1]),
            v => v[0]
          ),
          ..._.map(
            _.filter(_.toPairs(results.filters), v => v[1]?.isFiltered),
            (v: any) => v[0]
          )
        ];
      },
      async updateConversationStatus(): Promise<void> {
        const ownName = core.characters.ownCharacter.name;
        const logKey = this.characterName!.toLowerCase();
        const logDates = await core.logs.getLogDates(ownName, logKey);

        if (logDates.length === 0) {
          return;
        }

        const messages = await core.logs.getLogs(
          ownName,
          logKey,
          _.last(logDates) as Date
        );
        const matcher = /\[AUTOMATED MESSAGE]/;

        this.conversation = _.map(
          _.takeRight(
            _.filter(messages, m => !matcher.exec(m.text)),
            3
          ),
          m => ({
            ...m,
            text: truncateBBCode(core.bbCodeParser, m.text, 512)
          })
        );
      },
      updateOnlineStatus(): void {
        this.onlineCharacter = core.characters.get(this.characterName!);

        if (!this.onlineCharacter) {
          this.statusClasses = undefined;
          return;
        }

        this.statusMessage = this.onlineCharacter.statusText;
        this.statusClasses = getStatusClasses(
          this.onlineCharacter,
          undefined,
          true,
          false,
          true,
          true
        );
      },
      updateAdStatus(): void {
        const cache = core.cache.adCache.get(this.characterName!);

        if (
          !cache ||
          cache.posts.length === 0 ||
          Date.now() -
            cache.posts[cache.posts.length - 1].datePosted.getTime() >
            45 * 60 * 1000
        ) {
          this.latestAd = undefined;
          return;
        }

        this.latestAd = cache.posts[cache.posts.length - 1];
      },
      updateMemo(): void {
        this.memo = this.character?.memo?.memo;
      },
      updateCustoms(): void {
        this.customs = _.orderBy(
          _.map(
            _.reject(
              Object.values(this.character!.character.customs ?? {}),
              c => _.isUndefined(c)
            ) as CustomKink[],
            (c: CustomKink) => {
              const val: CustomKinkWithScore = _.assign({}, c, {
                score: kinkMapping[c.choice] as number,
                name: c.name.trim().replace(/^\W+/, '').replace(/\W+$/, '')
              }) as CustomKinkWithScore;

              return val;
            }
          ),
          ['score', 'name'],
          ['desc', 'asc']
        );
      },
      updateDetails(): void {
        if (!this.character) {
          this.age = undefined;
          this.species = undefined;
          this.gender = undefined;
          this.furryPref = undefined;
          this.subDomRole = undefined;
          this.sexualOrientation = undefined;
          return;
        }

        const a = this.match
          ? this.match.them.yourAnalysis
          : new CharacterAnalysis(this.character.character);
        const c = a.character;

        const rawSpecies = Matcher.getTagValue(TagId.Species, c);
        const rawAge = Matcher.getTagValue(TagId.Age, c);

        if (a.orientation && !Orientation[a.orientation]) {
          console.error('Missing Orientation', a.orientation, c.name);
        }

        this.age = a.age
          ? this.readable(`${a.age}`)
          : (rawAge && /[0-9]/.test(rawAge.string || '') && rawAge.string) ||
            undefined;
        this.species = a.species
          ? this.readable(Species[a.species])
          : (rawSpecies && rawSpecies.string) || undefined;
        this.gender =
          a.gender && a.gender !== Gender.None
            ? this.readable(Gender[a.gender])
            : undefined;
        this.furryPref = a.furryPreference
          ? this.readable(furryPreferenceMapping[a.furryPreference])
          : undefined;
        this.subDomRole = a.subDomRole
          ? this.readable(SubDomRole[a.subDomRole])
          : undefined;
        this.sexualOrientation = a.orientation
          ? this.readable(Orientation[a.orientation])
          : undefined;
      },
      readable(s: string): string {
        return s
          .replace(/([A-Z])/g, ' $1')
          .trim()
          .toLowerCase()
          .replace(/(always|usually) (submissive|dominant)/, '$2')
          .replace(/bi (fe)?male preference/, 'bisexual');
      },
      byScore(_tagId: any): string {
        return '';
      },
      getOnlineStatus(): string {
        if (!this.onlineCharacter) {
          return 'Offline';
        }

        const s = this.onlineCharacter.status as string;

        return `${s.substr(0, 1).toUpperCase()}${s.substr(1)}`;
      },
      async getCharacterData(characterName: string): Promise<ComplexCharacter> {
        const cache = await core.cache.profileCache.get(characterName);

        if (cache) {
          return cache.character;
        }

        return methods.characterData(characterName, this.id, false);
      },
      getMessageWrapperClasses(): any {
        const classes: any = {};
        const layout = core.state.settings.chatLayoutMode || 'classic';
        classes['layout-' + layout] = true;
        return classes;
      }
    }
  });
</script>

<style lang="scss">
  .character-preview {
    padding: 10px;
    padding-right: 15px;
    background-color: var(--input-bg);
    max-height: 100%;
    overflow: hidden;
    opacity: var(--horizon-muted-opacity, 0.95);
    border-radius: 0 5px 5px 5px;
    border: 1px solid var(--bs-secondary);

    .perfect {
      margin-left: 8px;
    }

    .summary {
      font-size: 125%;

      .uc {
        display: inline-block;

        &::first-letter {
          text-transform: capitalize;
        }
      }

      .match {
        color: var(--scoreMatchFg);
        background-color: var(--scoreMatchBg);
        border: solid 1px var(--scoreMatchBorder);
      }

      .weak-match {
        color: var(--scoreWeakMatchFg);
        background-color: var(--scoreWeakMatchBg);
        border: 1px solid var(--scoreWeakMatchBorder);
      }

      .weak-mismatch {
        color: var(--scoreWeakMismatchFg);
        background-color: var(--scoreWeakMismatchBg);
        border: 1px solid var(--scoreWeakMismatchBorder);
      }

      .mismatch {
        color: var(--scoreMismatchFg);
        background-color: var(--scoreMismatchBg);
        border: 1px solid var(--scoreMismatchBorder);
      }
    }

    .matched-tags {
      margin-top: 1rem;
    }

    h1 {
      line-height: 100%;
      margin-bottom: 0;
      font-size: 2em;
    }

    h3 {
      font-size: 1.1rem;
      color: var(--dark);
    }

    h4 {
      font-size: 1.25rem;
      margin-bottom: 0;

      .message-time {
        font-size: 80%;
        font-weight: normal;
        color: var(--messageTimeFgColor);
        margin-left: 2px;
      }
    }

    .status-message,
    .latest-ad-message,
    .conversation,
    .memo {
      display: block;
      background-color: rgba(0, 0, 0, 0.2);
      padding: 10px;
      border-radius: 5px;
      margin-top: 1.3rem;
    }

    .filter-matches {
      margin-top: 0.75em;
    }

    .character-avatar {
      width: 100%;
      height: auto;
    }
  }
</style>
