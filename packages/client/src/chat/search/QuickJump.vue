<template>
  <div v-show="visible">
    <div class="quick-jump-overlay" @click="hide">
      <div class="quick-jump-container bg-light" @click.stop>
        <div class="d-flex align-items-center gap-2 px-3 py-2 fw-bold">
          <span class="fas fa-up-down"></span>
          <span>{{ l('quickJump.title') }}</span>
        </div>
        <input
          ref="searchInput"
          v-model="searchQuery"
          autocorrect="off"
          :placeholder="l('quickJump.placeholder')"
          class="form-control form-control-lg border-0 rounded-0 p-3"
          @keydown="onKeyDown"
          @input="onInput"
        />
        <div
          class="list-group list-group-flush rounded-0 overflow-auto"
          v-show="filteredResults.length > 0"
        >
          <div
            v-for="(result, index) in filteredResults"
            :key="`result-${result.key}`"
            class="quick-jump-result list-group-item list-group-item-action d-flex align-items-center gap-3 px-3 py-2"
            :class="{ active: index === selectedIndex }"
            @click="selectResult(result)"
            @mouseenter="selectedIndex = index"
          >
            <span class="fa-fw" :class="getResultIcon(result)"></span>

            <span class="fw-bold flex-shrink-0">{{ result.name }} </span>
            <span v-if="hasMentions(result)" class="badge text-bg-warning">
              <span v-if="showUnreadAmount()">
                {{ result.conversation?.unreadCount }}
              </span>

              <i v-else class="fa-fw fa-solid fa-exclamation"></i
            ></span>
            <span v-else-if="isUnread(result)" class="badge text-bg-danger"
              ><i class="fa-fw fa-solid fa-ellipsis"></i
            ></span>
            <span
              class="small text-truncate text-end ms-auto opacity-75"
              v-if="result.description"
            >
              {{
                isMostRecent(result)
                  ? l('quickJump.lastConversation')
                  : result.description
              }}
            </span>
          </div>
        </div>
        <div
          class="p-3 text-center"
          v-show="filteredResults.length === 0 && searchQuery.length > 0"
        >
          <span class="text-body-secondary">{{
            l('quickJump.noResults')
          }}</span>
        </div>
        <div
          class="list-group list-group-flush rounded-0"
          :class="{ 'px-3 pb-3': filteredResults.length === 0 }"
          v-show="showOpenNewConversation"
        >
          <div
            class="quick-jump-result list-group-item list-group-item-action d-flex align-items-center gap-3 px-3 py-2"
            :class="{ active: selectedIndex === -1 }"
            @click="openNewConversation"
            @mouseenter="selectedIndex = -1"
          >
            <span class="fas fa-fw fa-plus"></span>
            <span class="fw-bold flex-shrink-0">{{
              l('quickJump.openNewConversation', {
                character: searchQuery.trim()
              })
            }}</span>
          </div>
        </div>
      </div>
    </div>
    <div @click="hide" class="show modal-backdrop"></div>
  </div>
</template>

<script lang="ts">
  import Vue from 'vue';
  import { getKey } from '@horizon/client/lib/common';
  import core from '../core/core';
  import { Conversation } from '../core/interfaces';
  import { Keys } from '@horizon/core/keys';
  import l, { lp } from '@horizon/client/lib/localize';

  interface SearchResult {
    key: string;
    name: string;
    type: 'channel' | 'private' | 'friend' | 'bookmark' | 'recent' | 'console';
    conversation?: Conversation;
    description?: string;
  }

  export default Vue.extend({
    data() {
      return {
        l,
        visible: false,
        searchQuery: '',
        selectedIndex: 0,
        allResults: [] as SearchResult[]
      };
    },
    computed: {
      filteredResults(): SearchResult[] {
        if (this.searchQuery.length === 0) {
          return this.allResults.slice(0, 10); // Show recent results when no query
        }

        const query = this.searchQuery.toLowerCase();
        return this.allResults
          .filter(result => result.name.toLowerCase().includes(query))
          .slice(0, 10); // Limit to 10 results
      },
      showOpenNewConversation(): boolean {
        //We want to be able to open a DM with an entered name, even if we have search results.
        //Ie entering "Jim" when one of our bookmarks is called "Jimmy"
        const query = this.searchQuery.trim().toLowerCase();
        if (query.length === 0) return false;
        return !this.filteredResults.some(
          result =>
            result.type !== 'channel' &&
            result.type !== 'console' &&
            result.name.toLowerCase() === query
        );
      }
    },
    watch: {
      visible(newValue: boolean): void {
        if (newValue) {
          // Update results when showing
          this.updateResults();
        }
      }
    },
    methods: {
      show(): void {
        this.visible = true;
        this.updateResults();
        this.searchQuery = '';
        this.selectedIndex = 0;
        this.$nextTick(() => {
          const input = this.$refs.searchInput as HTMLInputElement;
          if (input) {
            input.focus();
          }
        });
      },
      hide(): void {
        this.visible = false;
        this.searchQuery = '';
        this.selectedIndex = 0;
      },
      updateResults(): void {
        const results: SearchResult[] = [];

        // Add console tab
        results.push({
          key: 'console',
          name: core.conversations.consoleTab.name,
          type: 'console',
          conversation: core.conversations.consoleTab,
          description: l('quickJump.consoleDescription')
        });

        // Add private conversations
        for (const conversation of core.conversations.privateConversations) {
          results.push({
            key: conversation.key,
            name: conversation.name,
            type: 'private',
            conversation,
            description: l('quickJump.privateConversation')
          });
        }

        // Add channel conversations
        for (const conversation of core.conversations.channelConversations) {
          results.push({
            key: conversation.key,
            name: conversation.name,
            type: 'channel',
            conversation,
            description: lp(
              'quickJump.members',
              conversation.channel.sortedMembers.length
            )
          });
        }

        //we filter: active conversations
        for (const friend of core.characters.friends
          .slice()
          .filter(x => core.conversations.getPrivate(x, true) === undefined)) {
          results.push({
            key: friend.name,
            name: friend.name,
            type: 'friend',
            description: l('user.friend')
          });
        }

        //we filter: online friends, and active conversations
        for (const bookmark of core.characters.bookmarks
          .slice()
          .filter(x => core.characters.friends.indexOf(x) === -1)
          .filter(x => core.conversations.getPrivate(x, true) === undefined)) {
          results.push({
            key: bookmark.name,
            name: bookmark.name,
            type: 'bookmark',
            description: l('user.bookmark')
          });
        }

        //We filter: online friends, online bookmarks, and active conversations
        for (const recent of core.conversations.recent
          .slice()
          .filter(
            x =>
              !core.characters.bookmarks.some(
                bookmark => bookmark.name === x.character
              )
          )
          .filter(
            x =>
              !core.characters.friends.some(
                friend => friend.name === x.character
              )
          )
          .filter(
            x =>
              core.conversations.getPrivate(
                core.characters.get(x.character),
                true
              ) === undefined
          )) {
          results.push({
            key: recent.character,
            name: recent.character,
            type: 'recent',
            description: l('quickJump.recent')
          });
        }
        // Sort by recent activity (unread first, then by last message time)
        results.sort((a, b) => {
          if (!a.conversation || !b.conversation) return 0;

          //First we want pings
          if (
            a.conversation.unread === Conversation.UnreadState.Mention &&
            b.conversation.unread !== Conversation.UnreadState.Mention
          ) {
            return -1;
          }
          if (
            b.conversation.unread === Conversation.UnreadState.Mention &&
            a.conversation.unread !== Conversation.UnreadState.Mention
          ) {
            return 1;
          }

          if (
            a.conversation === core.conversations.lastConversation &&
            b.conversation !== core.conversations.lastConversation
          ) {
            return -1;
          }
          if (
            b.conversation === core.conversations.lastConversation &&
            a.conversation !== core.conversations.lastConversation
          ) {
            return 1;
          }

          //Any other unread states (currently only UnreadState.Unread) that aren't None get prioritized after
          if (
            a.conversation.unread !== Conversation.UnreadState.None &&
            b.conversation.unread === Conversation.UnreadState.None
          ) {
            return -1;
          }
          if (
            b.conversation.unread !== Conversation.UnreadState.None &&
            a.conversation.unread === Conversation.UnreadState.None
          ) {
            return 1;
          }

          // Then sort by last message time (most recent first)
          const aLastMessage =
            a.conversation.messages[a.conversation.messages.length - 1];
          const bLastMessage =
            b.conversation.messages[b.conversation.messages.length - 1];

          if (aLastMessage && bLastMessage) {
            return bLastMessage.time.getTime() - aLastMessage.time.getTime();
          }
          if (aLastMessage && !bLastMessage) return -1;
          if (!aLastMessage && bLastMessage) return 1;

          return a.name.localeCompare(b.name);
        });

        this.allResults = results;
      },
      onInput(): void {
        this.selectedIndex = 0;
        // Auto-focus the "open new conversation" option when it's the only option
        this.$nextTick(() => {
          if (
            this.filteredResults.length === 0 &&
            this.showOpenNewConversation
          ) {
            this.selectedIndex = -1;
          }
        });
      },
      onKeyDown(e: KeyboardEvent): void {
        const key = getKey(e);

        switch (key) {
          case Keys.Escape:
            e.preventDefault();
            this.hide();
            break;

          case Keys.ArrowUp:
            e.preventDefault();
            if (this.filteredResults.length === 0) {
              // Only the "open new conversation" option (if any) is available
              this.selectedIndex = this.showOpenNewConversation ? -1 : 0;
            } else if (this.selectedIndex === -1) {
              // From "open new conversation" to last result
              this.selectedIndex = this.filteredResults.length - 1;
            } else if (this.selectedIndex > 0) {
              this.selectedIndex--;
            } else {
              // From first result, go to "open new conversation" if available, otherwise wrap to last
              if (this.showOpenNewConversation) {
                this.selectedIndex = -1;
              } else {
                this.selectedIndex = this.filteredResults.length - 1;
              }
            }
            break;

          case Keys.ArrowDown:
            e.preventDefault();
            if (this.filteredResults.length === 0) {
              // Only the "open new conversation" option (if any) is available
              this.selectedIndex = this.showOpenNewConversation ? -1 : 0;
            } else if (this.selectedIndex === -1) {
              // From "open new conversation" to first result
              this.selectedIndex = 0;
            } else if (this.selectedIndex < this.filteredResults.length - 1) {
              this.selectedIndex++;
            } else {
              // From last result, go to "open new conversation" if available, otherwise wrap to first
              if (this.showOpenNewConversation) {
                this.selectedIndex = -1;
              } else {
                this.selectedIndex = 0;
              }
            }
            break;

          case Keys.Enter:
            e.preventDefault();
            if (this.selectedIndex === -1 && this.showOpenNewConversation) {
              // Open new conversation
              this.openNewConversation();
            } else if (this.filteredResults[this.selectedIndex]) {
              this.selectResult(this.filteredResults[this.selectedIndex]);
            }
            break;
        }
      },
      selectResult(result: SearchResult): void {
        if (result.conversation) {
          result.conversation.show();
        } else {
          //We don't have a conversation for this result, but since one was selected we open it
          const character = core.characters.get(result.name);
          const conversation = core.conversations.getPrivate(character);
          conversation.show();
        }
        this.hide();
      },
      hasMentions(result: SearchResult): boolean {
        return (
          result.conversation !== undefined &&
          result.conversation.unread === Conversation.UnreadState.Mention
        );
      },
      showUnreadAmount(): boolean {
        return (
          core.state.generalSettings
            ?.horizonShowWindowAndChatNotificationBadge === true
        );
      },
      isUnread(result: SearchResult): boolean {
        return (
          result.conversation !== undefined &&
          result.conversation.unread !== Conversation.UnreadState.None
        );
      },
      isMostRecent(result: SearchResult): boolean {
        return (
          result.conversation !== undefined &&
          result.conversation === core.conversations.lastConversation
        );
      },
      openNewConversation(): void {
        if (this.searchQuery.trim().length === 0) return;

        // Create a character object for the username
        const character = core.characters.get(this.searchQuery.trim());

        // Create and show the conversation
        const conversation = core.conversations.getPrivate(character);
        conversation.show();

        this.hide();
      },
      getResultIcon(result: SearchResult) {
        switch (result.type) {
          case 'console':
            return 'fas fa-home';
          case 'private':
            return 'fas fa-comment';
          case 'channel':
            return 'fas fa-hashtag';
          case 'friend':
            return 'fas fa-user-group';
          case 'bookmark':
            return 'fas fa-bookmark';
          case 'recent':
            return 'fas fa-clock-rotate-left';
          default:
            return 'fas fa-comment';
        }
      }
    }
  });
</script>

<style lang="scss" scoped>
  .quick-jump-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    //1 above the bootstrap 5 modal z-index (which used to be 1040)
    z-index: 1051;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: 10vh;

    .quick-jump-container {
      width: 90%;
      max-width: 600px;
      overflow: hidden;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }

    .quick-jump-result {
      cursor: pointer;

      // borders are zeroed globally, so BS's -1px overlap on .active only jitters
      & + .quick-jump-result.active {
        margin-top: 0;
      }
    }
  }
</style>
