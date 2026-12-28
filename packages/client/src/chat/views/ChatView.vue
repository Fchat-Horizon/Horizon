<template>
  <div
    style="height: 100%; display: flex; position: relative"
    id="chatView"
    @click="userMenuHandle"
    @contextmenu="userMenuHandle"
    @touchstart.passive="userMenuHandle"
    @touchend="userMenuHandle"
  >
    <sidebar id="sidebar" :label="l('chat.menu')" icon="fa-bars">
      <div id="sidebarUserInfo">
        <div
          style="min-height: 65px; overflow: auto"
          class="sidebarUserInfo-character"
        >
          <a
            :href="ownCharacterLink"
            role="button"
            :aria-label="ownCharacter.name + '\'s avatar'"
          >
            <img
              :src="characterImage(ownCharacter.name)"
              id="userInfo-avatar"
              v-if="showAvatars"
              style="width: 60px; height: 60px; margin-right: 5px; float: left"
            />
          </a>
          <div
            @click.prevent="showStatus()"
            class="sidebarUserInfo-user d-flex flex-column"
          >
            <h5
              style="margin: 0; line-height: 1.65rem"
              class="sidebarUserInfo-name"
            >
              {{ ownCharacter.name }}
            </h5>
            <span class="sidebarUserInfo-statusLine">
              <i
                class="fas fa-fw"
                :class="getStatusIcon(ownCharacter.status)"
              ></i>
              {{ l('status.' + ownCharacter.status) }}
            </span>
          </div>
        </div>
        <div>
          <div class="userInfo-buttons-container">
            <button
              href="#"
              role="button"
              class="userInfo-button-item btn btn-outline-secondary"
              :title="l('characterSearch.open')"
              @click.prevent="showSearch()"
            >
              <i class="fa-solid fa-search fa-fw"></i>
            </button>
            <button
              href="#"
              role="button"
              class="userInfo-button-item btn btn-outline-secondary"
              :title="l('admgr.open')"
              @click.prevent="showAdLauncher()"
            >
              <i class="fa-solid fa-rectangle-ad fa-fw"></i
              ><a v-show="adsAreRunning()" role="button" class="adControls">
                <span
                  :title="l('admgr.stopAll')"
                  class="fas fa-fw fa-stop"
                  @click.stop="stopAllAds()"
                ></span>
              </a>
            </button>

            <button
              href="#"
              role="button"
              class="userInfo-button-item btn btn-outline-secondary"
              :title="l('settings.character')"
              @click.prevent="openCharacterSettings()"
            >
              <i class="fa-solid fa-user-gear fa-fw"></i>
            </button>

            <button
              href="#"
              role="button"
              class="userInfo-button-item btn btn-outline-secondary"
              :title="l('chat.logout')"
              @click.prevent="logOut()"
            >
              <i class="fa-solid fa-sign-out-alt fa-fw"></i>
            </button>
          </div>
          <note-status
            v-if="coreState.settings.risingShowUnreadOfflineCount"
          ></note-status>
        </div>
      </div>
      <div id="conversations" class="hidden-scrollbar">
        <div style="padding-top: 8px" class="list-group conversation-nav">
          <a
            :class="getClasses(conversations.consoleTab)"
            href="#"
            @click.prevent="conversations.consoleTab.show()"
            class="list-group-item list-group-item-action"
          >
            {{ conversations.consoleTab.name }}
            <span
              class="badge rounded-pill text-bg-danger conversation-badge-inline-end"
              v-show="shouldShowNotificationBadge(conversations.consoleTab)"
              >{{ conversations.consoleTab.unreadCount }}</span
            >
          </a>
        </div>

        <div style="clear: both" class="conversationList-header d-flex">
          <span class="flex-grow-1">
            <a
              href="#"
              @click.prevent="showAddPmPartner()"
              class="btn btn-link"
            >
              {{ l('chat.pms.short') }}</a
            >
          </span>

          <a
            href="#"
            @click.prevent="showRecent()"
            :title="l('chat.recentConversations')"
            class="btn btn-link"
            ><span class="fas fa-fw fa-history"></span> </a
          ><a
            :class="{
              glowing:
                conversations.privateConversations.length === 0 &&
                privateCanGlow
            }"
            href="#"
            @click.prevent="showQuickJump()"
            :title="l('quickJump.action')"
            class="btn btn-link"
            ><span class="fas fa-fw fa-up-down"></span>
          </a>
        </div>
        <div class="list-group conversation-nav" ref="privateConversations">
          <a
            v-for="conversation in conversations.privateConversations"
            href="#"
            @click.prevent="conversation.show()"
            :class="getClasses(conversation)"
            :data-character="conversation.character.name"
            data-bs-touch="false"
            class="list-group-item list-group-item-action item-private"
            :key="conversation.key"
            @click.middle.prevent.stop="conversation.close()"
          >
            <div class="avatar-wrapper" v-if="showAvatars">
              <img
                :src="
                  characterImage(
                    conversation.character.name,
                    !coreState.settings.horizonMessagePortraitHighQuality
                  )
                "
              />
              <span
                class="badge text-bg-danger"
                v-show="shouldShowNotificationBadge(conversation)"
                >{{ conversation.unreadCount }}</span
              >
            </div>
            <div class="name">
              <span>{{ conversation.character.name }}</span>
              <div class="conversation-meta">
                <span
                  class="fas fa-reply"
                  v-show="needsReply(conversation)"
                ></span>
                <span
                  class="badge rounded-pill text-bg-danger"
                  v-if="!showAvatars"
                  v-show="shouldShowNotificationBadge(conversation)"
                  >{{ conversation.unreadCount }}</span
                >
                <span
                  class="online-status"
                  :class="getOnlineStatusIconClasses(conversation)"
                ></span>
                <span style="flex: 1"></span>
                <span
                  class="pin pin-toggle fas fa-thumbtack"
                  :class="{ pinned: conversation.isPinned }"
                  @click.stop="conversation.isPinned = !conversation.isPinned"
                  :aria-label="l('chat.pinTab')"
                ></span>
                <span
                  class="fas fa-times leave"
                  @click.stop="conversation.close()"
                  :aria-label="l('chat.closeTab')"
                ></span>
              </div>
            </div>
          </a>
        </div>

        <div style="clear: both" class="conversationList-header d-flex">
          <span class="flex-grow-1">
            <a href="#" @click.prevent="showChannels()" class="btn btn-link">
              {{ l('chat.channels') }}</a
            >
          </span>

          <a
            href="#"
            @click.prevent="markAllAsRead()"
            class="btn btn-link"
            :title="l('action.markAsRead')"
            ><span class="fas fa-fw fa-list-check"></span> </a
          ><a
            href="#"
            @click.prevent="showRecent(true)"
            class="btn btn-link"
            :title="l('chat.recentConversations')"
            ><span class="fas fa-fw fa-history"></span> </a
          ><dropdown
            wrap-class="dropdown"
            link-class="btn btn-link"
            icon-class="fas fa-fw fa-plus"
            link-style=""
            :keep-open="false"
          >
            <button class="dropdown-item" type="button" @click="showChannels()">
              <span class="fas fa-fw fa-hashtag"></span>
              {{ l('chat.channelJoin') }}
            </button>
            <button
              class="dropdown-item"
              type="button"
              @click="addChannelGroup()"
            >
              <span class="fas fa-fw fa-folder-plus"></span>
              {{ l('channel.group.add') }}
            </button>
          </dropdown>
        </div>

        <div
          ref="channelGroups"
          :class="
            sortedChannelGroups.length > 1
              ? 'border-bottom pb-2 border-opacity-50'
              : ''
          "
        >
          <channel-group-section
            v-for="group in sortedChannelGroups"
            :key="group.id"
            :group="group"
            :conversations="channelsInGroup(group.id)"
            :all-groups="conversations.channelGroups"
            :start-editing="pendingRenameGroupId === group.id"
            @editing-started="pendingRenameGroupId = null"
            @create-and-rename="id => (pendingRenameGroupId = id)"
          ></channel-group-section>
        </div>

        <div
          class="list-group conversation-nav ungrouped-channels"
          ref="channelConversations"
          :style="sortedChannelGroups.length ? 'margin-top: 6px' : ''"
        >
          <a
            v-for="conversation in ungroupedChannels"
            href="#"
            @click.prevent="conversation.show()"
            :class="getClasses(conversation)"
            class="list-group-item list-group-item-action item-channel"
            :key="conversation.key"
            :data-channel-id="conversation.channel.id"
            @click.middle.prevent.stop="conversation.close()"
          >
            <span class="name">{{ conversation.name }}</span>
            <span class="conversation-actions">
              <span
                class="badge rounded-pill text-bg-danger"
                v-show="shouldShowNotificationBadge(conversation)"
                >{{ conversation.unreadCount }}</span
              >

              <span
                v-if="conversation.hasAutomatedAds()"
                class="fas fa-ad ads"
                :class="{ active: conversation.isSendingAutomatedAds() }"
                :aria-label="l('chat.toggleAds')"
                @click.stop="conversation.toggleAutomatedAds()"
              ></span>
              <span
                class="pin pin-toggle fas fa-thumbtack"
                @click.stop="pinConversation(conversation)"
                :aria-label="l('chat.pin')"
              ></span>
              <span
                class="fas fa-times leave"
                @click.stop="conversation.close()"
                :aria-label="l('chat.closeTab')"
              ></span>
            </span>
          </a>
        </div>
      </div>
    </sidebar>
    <div
      style="
        display: flex;
        flex-direction: column;
        flex: 1;
        min-width: 0;
        padding-bottom: 10px;
      "
    >
      <div
        id="quick-switcher"
        class="list-group"
        :class="{ forced: forceQuickConvoList }"
      >
        <a
          :class="getClasses(conversations.consoleTab)"
          href="#"
          @click.prevent="conversations.consoleTab.show()"
          class="list-group-item list-group-item-action quick-switcher-item"
        >
          <span class="fas fa-home conversation-icon"></span>
          <span
            class="badge text-bg-danger"
            v-if="shouldShowNotificationBadge(conversations.consoleTab)"
          >
            {{ conversations.consoleTab.unreadCount }}
          </span>
          <div class="name">{{ conversations.consoleTab.name }}</div>
        </a>
        <a
          v-for="conversation in conversations.privateConversations"
          href="#"
          @click.prevent="conversation.show()"
          @click.middle.prevent.stop="conversation.close()"
          :data-character="conversation.character.name"
          data-bs-touch="false"
          :class="getClasses(conversation)"
          class="list-group-item list-group-item-action quick-switcher-item"
          :key="conversation.key"
          :title="conversation.character.name"
        >
          <img
            :src="characterImage(conversation.character.name)"
            v-if="showAvatars"
          />
          <span class="far fa-user-circle conversation-icon" v-else></span>
          <span
            class="badge text-bg-danger"
            v-if="shouldShowNotificationBadge(conversation)"
          >
            {{ conversation.unreadCount }}
          </span>
          <div class="name">{{ conversation.character.name }}</div>
        </a>
        <a
          v-for="conversation in orderedChannelConversations"
          href="#"
          @click.prevent="conversation.show()"
          @click.middle.prevent.stop="conversation.close()"
          :class="getClasses(conversation)"
          class="list-group-item list-group-item-action quick-switcher-item"
          :key="conversation.key"
          :title="conversation.name"
        >
          <span
            class="conversation-icon"
            :class="
              !conversation.channel.id.startsWith('adh-')
                ? 'fa fa-star'
                : 'fas fa-hashtag'
            "
          ></span>
          <span
            class="badge text-bg-danger"
            v-if="shouldShowNotificationBadge(conversation)"
          >
            {{ conversation.unreadCount }}
          </span>
          <div class="name">{{ conversation.name }}</div>
        </a>
      </div>
      <conversation :reportDialog="$refs['reportDialog']"></conversation>
    </div>
    <user-list></user-list>
    <channels ref="channelsDialog"></channels>
    <status-switcher ref="statusDialog"></status-switcher>
    <character-search ref="searchDialog"></character-search>
    <adLauncher ref="adLauncher"></adLauncher>
    <adCenter ref="adCenter"></adCenter>
    <report-dialog ref="reportDialog"></report-dialog>
    <user-menu
      ref="userMenu"
      :reportDialog="$refs['reportDialog']"
      @open="onMenuOpen(ContextMenuTypes.User)"
      @close="onMenuClose(ContextMenuTypes.User)"
    ></user-menu>
    <channel-menu
      ref="channelMenu"
      @assign="onChannelAssign"
      @create-group="onChannelCreateGroup"
      @open="onMenuOpen(ContextMenuTypes.Channel)"
      @close="onMenuClose(ContextMenuTypes.Channel)"
    ></channel-menu>
    <channel-group-menu
      ref="channelGroupMenu"
      @rename="onChannelGroupRename"
      @open="onMenuOpen(ContextMenuTypes.ChannelGroup)"
      @close="onMenuClose(ContextMenuTypes.ChannelGroup)"
    ></channel-group-menu>
    <recent-conversations ref="recentDialog"></recent-conversations>
    <image-preview ref="imagePreview"></image-preview>
    <add-pm-partner ref="addPmPartnerDialog"></add-pm-partner>

    <quick-jump ref="quickJump"></quick-jump>
  </div>
</template>

<script lang="ts">
  import Sortable from 'sortablejs';

  import Vue from 'vue';
  import { Keys } from '@horizon/core/keys';
  import ChannelList from '../channels/ChannelList.vue';
  import Dropdown from '@horizon/client/components/Dropdown.vue';
  import CharacterSearch from '../search/CharacterSearch.vue';
  import {
    characterImage,
    getKey,
    profileLink
  } from '@horizon/client/lib/common';
  import ConversationView from './ConversationView.vue';
  import core from '../core/core';
  import {
    endChannelDragging,
    endGroupDragging,
    setActiveDropZone,
    startChannelDragging,
    startGroupDragging
  } from '../channels/channelDragDropHighlight';
  import { Character, Connection, Conversation } from '../core/interfaces';
  import l from '@horizon/client/lib/localize';
  import PmPartnerAdder from '../dialogs/PmPartnerAdder.vue';
  import RecentConversations from '../search/RecentConversations.vue';
  import ReportDialog from '../dialogs/ReportDialog.vue';
  import Sidebar from './Sidebar.vue';
  import StatusSwitcher from './StatusSwitcher.vue';
  import { getStatusIcon } from './UserView.vue';
  import UserList from './UserList.vue';
  import UserMenu from './UserMenu.vue';
  import ImagePreview from '../preview/ImagePreview.vue';
  import PrivateConversation = Conversation.PrivateConversation;
  import * as _ from 'lodash';
  import NoteStatus from '@horizon/client/site/NoteStatus.vue';
  import AdCenterDialog from '../ads/AdCenter.vue';
  import AdLauncherDialog from '../ads/AdLauncher.vue';
  import ChannelGroupSection from '../channels/ChannelGroupSection.vue';
  import ChannelGroupMenu from '../channels/ChannelGroupMenu.vue';
  import ChannelMenu from '../channels/ChannelMenu.vue';
  import CustomDialog from '@horizon/client/components/custom_dialog';
  import Modal from '@horizon/client/components/Modal.vue';
  import QuickJump from '../search/QuickJump.vue';
  import { EventBus } from '@horizon/client/lib/event-bus';

  const unreadClasses = {
    [Conversation.UnreadState.None]: '',
    [Conversation.UnreadState.Mention]: 'list-group-item-warning',
    [Conversation.UnreadState.Unread]: 'list-group-item-danger'
  };

  enum ContextMenuTypes {
    User = 'user',
    Channel = 'channel',
    ChannelGroup = 'channelGroup',
    Eicon = 'eicon',
    None = 'none'
  }

  export default Vue.extend({
    components: {
      'user-list': UserList,
      channels: ChannelList,
      'status-switcher': StatusSwitcher,
      'character-search': CharacterSearch,
      conversation: ConversationView,
      'report-dialog': ReportDialog,
      sidebar: Sidebar,
      'user-menu': UserMenu,
      'recent-conversations': RecentConversations,
      'image-preview': ImagePreview,
      'add-pm-partner': PmPartnerAdder,
      'note-status': NoteStatus,
      adCenter: AdCenterDialog,
      adLauncher: AdLauncherDialog,
      modal: Modal,
      'quick-jump': QuickJump,
      'channel-group-section': ChannelGroupSection,
      'channel-group-menu': ChannelGroupMenu,
      'channel-menu': ChannelMenu,
      dropdown: Dropdown
    },
    data() {
      return {
        l: l,
        sidebarExpanded: false,
        characterImage: characterImage,
        conversations: core.conversations,
        getStatusIcon: getStatusIcon,
        coreState: core.state,
        keydownListener: undefined as any as (e: KeyboardEvent) => void,
        focusListener: undefined as any as () => void,
        blurListener: undefined as any as () => void,
        closedListener: undefined as any as () => void,
        unwatchFontSize: undefined as (() => void) | undefined,
        isMac: core.platform.system.getCurrentOS() === 'macos',
        channelConversations: core.conversations.channelConversations,
        privateConversations: core.conversations.privateConversations,
        privateCanGlow: !core.conversations.channelConversations?.length,
        channelCanGlow: !core.conversations.privateConversations?.length,
        historyNavigateHandleForward: undefined as any as (
          e: KeyboardEvent
        ) => boolean,
        historyNavigateHandleBackward: undefined as any as (
          e: KeyboardEvent
        ) => boolean,
        mouseButtonListener: undefined as any as (e: MouseEvent) => void,
        pendingRenameGroupId: null as string | null,
        activeMenuType: 'none' as ContextMenuTypes,
        ContextMenuTypes: ContextMenuTypes
      };
    },
    computed: {
      sortedChannelGroups(): any[] {
        return [...core.conversations.channelGroups].sort(
          (a, b) => a.order - b.order
        );
      },
      ungroupedChannels(): any[] {
        return core.conversations.channelConversations.filter(
          (c: any) => !core.conversations.channelGroupAssignments[c.channel.id]
        );
      },
      orderedChannelConversations(): any[] {
        return [
          ...this.sortedChannelGroups.flatMap((g: any) =>
            this.channelsInGroup(g.id)
          ),
          ...this.ungroupedChannels
        ];
      },
      showAvatars(): boolean {
        return core.state.settings.showAvatars;
      },
      ownCharacter(): Character {
        return core.characters.ownCharacter;
      },
      forceQuickConvoList(): boolean {
        return core.state.settings.forceQuickConvoList;
      },
      ownCharacterLink(): string {
        return profileLink(core.characters.ownCharacter.name);
      }
    },
    mounted(): void {
      this.keydownListener = (e: KeyboardEvent) => this.onKeyDown(e);
      window.addEventListener('keydown', this.keydownListener);
      this.setFontSize(core.state.settings.fontSize);

      this.mouseButtonListener = (e: MouseEvent) => this.onMouseButton(e);
      window.addEventListener('mouseup', this.mouseButtonListener);

      // Views rendered outside ChatView (eg the settings modal in Index.vue) forward their events here
      EventBus.$on('user-menu-event', this.externalUserMenuListener);

      //We do this because it's a massive pain in the 🫏 to read some monstrosity of
      //an if-else statement to compare our platforms and then pick a keyboard shortcut in our keyboard handle event
      this.historyNavigateHandleForward = !this.isMac
        ? (e: KeyboardEvent) => {
            return getKey(e) === Keys.ArrowRight && e.altKey;
          }
        : (e: KeyboardEvent) => {
            return (
              this.isControlOrCommand(e) && getKey(e) === Keys.BracketRight
            );
          };

      this.historyNavigateHandleBackward = !this.isMac
        ? (e: KeyboardEvent) => {
            return getKey(e) === Keys.ArrowLeft && e.altKey;
          }
        : (e: KeyboardEvent) => {
            return this.isControlOrCommand(e) && getKey(e) === Keys.BracketLeft;
          };
      this.$watch('conversations.channelConversations', (newVal: any) => {
        if (newVal?.length) {
          this.channelCanGlow = false;
        }
      });

      this.$watch('conversations.privateConversations', (newVal: any) => {
        if (newVal?.length) {
          this.privateCanGlow = false;
        }
      });
      Sortable.create(<HTMLElement>this.$refs['privateConversations'], {
        animation: 50,
        fallbackTolerance: 5,
        onEnd: async e => {
          if (e.oldIndex === e.newIndex) return;
          return core.conversations.privateConversations[e.oldIndex!].sort(
            e.newIndex!
          );
        }
      });
      Sortable.create(<HTMLElement>this.$refs['channelGroups'], {
        group: { name: 'groups', pull: false, put: false },
        handle: '.channel-group-header',
        animation: 150,
        fallbackTolerance: 5,
        swapThreshold: 0.65,
        invertSwap: true,
        onStart: () => startGroupDragging(),
        onEnd: (e: Sortable.SortableEvent) => {
          endGroupDragging();
          if (e.oldIndex === e.newIndex) return;
          const sorted = [...core.conversations.channelGroups].sort(
            (a, b) => a.order - b.order
          );
          const [moved] = sorted.splice(e.oldIndex!, 1);
          sorted.splice(e.newIndex!, 0, moved);
          sorted.forEach((g, i) => (g.order = i));
          void core.conversations.saveChannelGroups();
        }
      });
      Sortable.create(<HTMLElement>this.$refs['channelConversations'], {
        group: { name: 'channels', pull: true, put: ['channels'] },
        sort: true,
        animation: 150,
        fallbackTolerance: 5,
        onStart: () => startChannelDragging(),
        onMove: (e: any) => setActiveDropZone(e.to as HTMLElement | undefined),
        onEnd: async (e: any) => {
          endChannelDragging();
          if (e.to !== e.from || e.oldIndex === e.newIndex) return;
          const allConvs = core.conversations.channelConversations;
          const ungrouped = allConvs.filter(
            (c: any) =>
              !core.conversations.channelGroupAssignments[c.channel.id]
          );
          const conv = ungrouped[e.oldIndex!];
          const targetConv = ungrouped[e.newIndex!];
          if (!conv || !targetConv) return;
          return conv.sort(allConvs.indexOf(targetConv));
        }
      });
      const ownCharacter = core.characters.ownCharacter;
      let idleTimer: number | undefined,
        idleStatus: Connection.ClientCommands['STA'] | undefined,
        lastUpdate = 0;
      window.addEventListener(
        'focus',
        (this.focusListener = () => {
          core.notifications.isInBackground = false;
          if (idleTimer !== undefined) {
            clearTimeout(idleTimer);
            idleTimer = undefined;
          }
          if (idleStatus !== undefined) {
            const status = idleStatus;
            window.setTimeout(
              () => core.connection.send('STA', status),
              Math.max(
                lastUpdate +
                  core.connection.vars.sta_flood * 1000 +
                  1000 -
                  Date.now(),
                0
              )
            );
            idleStatus = undefined;
          }
        })
      );
      window.addEventListener(
        'blur',
        (this.blurListener = () => {
          core.notifications.isInBackground = true;
          if (idleTimer !== undefined) clearTimeout(idleTimer);
          if (
            core.state.settings.idleTimer > 0 &&
            core.characters.ownCharacter.status !== 'dnd'
          )
            idleTimer = window.setTimeout(() => {
              lastUpdate = Date.now();
              idleStatus = {
                status: ownCharacter.status,
                statusmsg: ownCharacter.statusText
              };
              core.connection.send('STA', {
                status: 'idle',
                statusmsg: ownCharacter.statusText
              });
            }, core.state.settings.idleTimer * 60000);
        })
      );
      core.connection.onEvent(
        'closed',
        (this.closedListener = () => {
          if (idleTimer !== undefined) {
            window.clearTimeout(idleTimer);
            idleTimer = undefined;
          }
        })
      );
      this.unwatchFontSize = core.watch<number>(
        function (): number {
          return this.state.settings.fontSize;
        },
        value => {
          this.setFontSize(value);
        }
      );

      void core.adCenter.load();
    },
    beforeDestroy(): void {
      for (const ref of [
        'privateConversations',
        'channelGroups',
        'channelConversations'
      ])
        Sortable.get(<HTMLElement>this.$refs[ref])?.destroy();
    },
    destroyed(): void {
      window.removeEventListener('keydown', this.keydownListener);
      window.removeEventListener('focus', this.focusListener);
      window.removeEventListener('blur', this.blurListener);
      window.removeEventListener('mouseup', this.mouseButtonListener);
      EventBus.$off('user-menu-event', this.externalUserMenuListener);
      core.connection.offEvent('closed', this.closedListener);
      this.unwatchFontSize?.();
    },
    methods: {
      externalUserMenuListener(data: { event: MouseEvent | TouchEvent }): void {
        this.userMenuHandle(data.event);
      },
      openCharacterSettings(): void {
        EventBus.$emit('open-settings-menu', { mode: 'character' });
      },

      onMouseButton(e: MouseEvent): void {
        // Mouse button 3 = back, 4 = forward
        const navigated =
          e.button === 3
            ? this.conversations.navigateBack()
            : e.button === 4
              ? this.conversations.navigateForward()
              : false;
        if (navigated) e.preventDefault();
      },

      needsReply(conversation: Conversation): boolean {
        if (!core.state.settings.showNeedsReply) return false;
        for (let i = conversation.messages.length - 1; i >= 0; --i) {
          const sender = (<Partial<Conversation.ChatMessage>>(
            conversation.messages[i]
          )).sender;

          // noinspection TypeScriptValidateTypes
          if (sender !== undefined)
            return sender !== core.characters.ownCharacter;
        }
        return false;
      },

      onKeyDown(e: KeyboardEvent): void {
        const selected = this.conversations.selectedConversation;
        const pms = this.conversations.privateConversations;
        const channels = this.orderedChannelConversations;
        const console = this.conversations.consoleTab;
        if (getKey(e) === Keys.ArrowUp) {
          if (e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
            this.navigateChannelUpward(selected, console, channels, pms);
          } else if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey) {
            this.navigateChannelUpward(
              selected,
              console,
              channels.filter(
                channel =>
                  channel.unread != Conversation.UnreadState.None ||
                  channel === selected
              ),
              pms.filter(
                pm =>
                  pm.unread != Conversation.UnreadState.None || pm === selected
              )
            );
          } else if (e.altKey && e.shiftKey && this.isControlOrCommand(e)) {
            this.navigateChannelUpward(
              selected,
              console,
              channels.filter(
                channel =>
                  channel.unread === Conversation.UnreadState.Mention ||
                  channel === selected
              ),
              pms.filter(
                pm =>
                  pm.unread === Conversation.UnreadState.Mention ||
                  pm === selected
              )
            );
          }
        } else if (getKey(e) === Keys.ArrowDown) {
          if (e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
            this.navigateChannelDownward(selected, console, channels, pms);
          } else if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey) {
            this.navigateChannelDownward(
              selected,
              console,
              channels.filter(
                channel =>
                  channel.unread != Conversation.UnreadState.None ||
                  channel === selected
              ),
              pms.filter(
                pm =>
                  pm.unread != Conversation.UnreadState.None || pm === selected
              )
            );
          } else if (e.altKey && e.shiftKey && this.isControlOrCommand(e)) {
            this.navigateChannelDownward(
              selected,
              console,
              channels.filter(
                channel =>
                  channel.unread === Conversation.UnreadState.Mention ||
                  channel === selected
              ),
              pms.filter(
                pm =>
                  pm.unread === Conversation.UnreadState.Mention ||
                  pm === selected
              )
            );
          }
          //"Oh my god, why would you do it this way?"
          // We assign these specific functions in the component's mount handler,
          // because different platforms have different expected keyboard shortcuts for this action.
          //
          // Now we can run only that platform's comparison in our keyboard handler
          // without having to compare our platform every time. Because that'd make
          // this if-else chain a nightmare for human eyes to parse
          //
          // You're welcome.
        } else if (this.historyNavigateHandleBackward(e)) {
          e.preventDefault();
          e.stopPropagation();
          this.conversations.navigateBack();
        } else if (this.historyNavigateHandleForward(e)) {
          e.preventDefault();
          e.stopPropagation();
          this.conversations.navigateForward();
        } else if (
          getKey(e) === Keys.KeyT &&
          this.isControlOrCommand(e) &&
          !e.shiftKey &&
          !e.altKey
        ) {
          e.preventDefault();
          e.stopPropagation();
          this.showQuickJump();
        }
      },

      navigateChannelUpward(
        selected: Conversation,
        console: Conversation,
        channels: readonly Conversation.ChannelConversation[],
        pms: readonly Conversation.PrivateConversation[]
      ): void {
        if (selected === console) {
          if (channels.length > 0) channels[channels.length - 1].show();
          else if (pms.length > 0) pms[pms.length - 1].show();
        } else if (Conversation.isPrivate(selected)) {
          const index = pms.indexOf(selected);
          if (index === 0) console.show();
          else pms[index - 1].show();
        } else {
          const index = channels.indexOf(
            <Conversation.ChannelConversation>selected
          );
          if (index === 0)
            if (pms.length > 0) pms[pms.length - 1].show();
            else console.show();
          else channels[index - 1].show();
        }
      },

      navigateChannelDownward(
        selected: Conversation,
        console: Conversation,
        channels: readonly Conversation.ChannelConversation[],
        pms: readonly Conversation.PrivateConversation[]
      ): void {
        if (selected === console) {
          if (pms.length > 0) pms[0].show();
          else if (channels.length > 0) channels[0].show();
        } else if (Conversation.isPrivate(selected)) {
          const index = pms.indexOf(selected);
          if (index === pms.length - 1) {
            if (channels.length > 0) channels[0].show();
          } else pms[index + 1].show();
        } else {
          const index = channels.indexOf(
            <Conversation.ChannelConversation>selected
          );
          if (index < channels.length - 1) channels[index + 1].show();
          else console.show();
        }
      },

      //Should this be a generic helper function that other components can use too?
      //Right now they indiscriminately use the Ctrl or Meta key, even though it should ideally only be one.
      isControlOrCommand(e: KeyboardEvent): boolean {
        return this.isMac ? e.metaKey : e.ctrlKey;
      },
      setFontSize(fontSize: number): void {
        let overrideEl = <HTMLStyleElement | null>(
          document.getElementById('overrideFontSize')
        );
        if (overrideEl !== null) document.body.removeChild(overrideEl);
        overrideEl = document.createElement('style');
        overrideEl.id = 'overrideFontSize';
        document.body.appendChild(overrideEl);
        const sheet = <CSSStyleSheet>overrideEl.sheet;
        sheet.insertRule(
          `#chatView, .btn, .form-control, .form-label, .custom-select { font-size: ${fontSize}px; }`,
          sheet.cssRules.length
        );
        sheet.insertRule(
          `.form-control, select.form-control { line-height: 1.428571429 }`,
          sheet.cssRules.length
        );
      },

      getOnlineStatusIconClasses(
        conversation: PrivateConversation
      ): Record<string, any> {
        const status = conversation.character.status;

        if (
          conversation.typingStatus === 'typing' ||
          conversation.typingStatus === 'paused'
        ) {
          return {
            'fas fa-comment-dots': conversation.typingStatus === 'typing',
            'far fa-comment': conversation.typingStatus === 'paused'
          };
        }

        const styling = {
          crown: { color: 'online', icon: ['fas', 'fa-crown'] },
          online: { color: 'online', icon: ['fas', 'fa-circle'] },
          looking: { color: 'online', icon: ['fa', 'fa-eye'] },
          offline: { color: 'offline', icon: ['fa', 'fa-ban'] },
          busy: { color: 'away', icon: ['fa', 'fa-cog'] },
          idle: { color: 'away', icon: ['far', 'fa-clock'] },
          dnd: { color: 'dnd', icon: ['fa', 'fa-minus-circle'] },
          away: { color: 'away', icon: ['far', 'fa-circle'] }
        };

        const cls = { [styling[status].color]: true };

        _.forEach(styling[status].icon, (name: string) => (cls[name] = true));

        return cls;
      },

      shouldShowNotificationBadge(conversation: Conversation): boolean {
        return (
          core.state.generalSettings
            ?.horizonShowWindowAndChatNotificationBadge !== false &&
          conversation.unreadCount > 0
        );
      },

      channelsInGroup(groupId: string): any[] {
        return core.conversations.channelConversations.filter(
          (c: any) =>
            core.conversations.channelGroupAssignments[c.channel.id] === groupId
        );
      },

      async logOut(): Promise<void> {
        if (await core.platform.dialogs.confirm(l('chat.confirmLeave')))
          core.connection.close();
      },

      showSearch(): void {
        (<CharacterSearch>this.$refs['searchDialog']).show();
      },

      showRecent(showChannels?: boolean): void {
        (<RecentConversations>this.$refs['recentDialog']).show();

        //Not particularly elegant, but it allows us to open the second tab without changing other function calls
        (<RecentConversations>this.$refs['recentDialog']).setTab(
          showChannels ? '1' : '0'
        );
      },

      markAllAsRead(): void {
        this.conversations.channelConversations.forEach(
          (conversation: Conversation.ChannelConversation) => {
            conversation.markRead();
          }
        );
      },

      showChannels(): void {
        (<ChannelList>this.$refs['channelsDialog']).show();
      },

      showStatus(): void {
        (<StatusSwitcher>this.$refs['statusDialog']).show();
      },

      showAdCenter(): void {
        (<InstanceType<typeof CustomDialog>>this.$refs['adCenter']).show();
      },

      showAdLauncher(): void {
        (<InstanceType<typeof CustomDialog>>this.$refs['adLauncher']).show();
      },

      showProfileAnalyzer(): void {
        (this.$refs.profileAnalysis as any).show();
        void (this.$refs.profileAnalysis as any).$children[0].analyze();
      },

      showAddPmPartner(): void {
        (<PmPartnerAdder>this.$refs['addPmPartnerDialog']).show();
      },

      onMenuOpen(menuType: ContextMenuTypes): void {
        this.activeMenuType = menuType;
      },

      onMenuClose(menuType: ContextMenuTypes): void {
        if (this.activeMenuType === menuType) {
          this.activeMenuType = ContextMenuTypes.None;
        }
      },

      closeAllMenus(): void {
        //i wanna rework this instancetype nonsense in a proper file that exposes types so we don't have to do this dumb casting bullshit anymore
        //but it's out of scope for what i want to do now, so I'll do it when I want to clean up things again
        (this.$refs.userMenu as InstanceType<typeof UserMenu>).close();
        (this.$refs.channelMenu as InstanceType<typeof ChannelMenu>).close();
        (
          this.$refs.channelGroupMenu as InstanceType<typeof ChannelGroupMenu>
        ).close();
      },

      userMenuHandle(e: MouseEvent | TouchEvent): void {
        const userMenu = this.$refs.userMenu as InstanceType<typeof UserMenu>;
        const channelMenu = this.$refs.channelMenu as InstanceType<
          typeof ChannelMenu
        >;
        const channelGroupMenu = this.$refs.channelGroupMenu as InstanceType<
          typeof ChannelGroupMenu
        >;

        if (e.type === 'contextmenu') {
          const channelEl = (e.target as HTMLElement).closest(
            '[data-channel-id]'
          );
          if (channelEl) {
            e.preventDefault();
            const channelId = (channelEl as HTMLElement).dataset.channelId!;
            const conv = core.conversations.channelConversations.find(
              (c: any) => c.channel.id === channelId
            );
            if (conv) {
              this.closeAllMenus();
              channelMenu.handleEvent(
                e,
                conv,
                core.conversations.channelGroups,
                core.conversations.channelGroupAssignments[channelId] ?? null
              );
              return;
            }
          }

          const groupHeaderEl = (e.target as HTMLElement).closest(
            '[data-group-id]'
          );
          if (groupHeaderEl) {
            e.preventDefault();
            const groupId = (groupHeaderEl as HTMLElement).dataset.groupId!;
            const group = core.conversations.channelGroups.find(
              g => g.id === groupId
            );
            if (group) {
              this.closeAllMenus();
              channelGroupMenu.handleEvent(
                e as MouseEvent,
                group,
                core.conversations.channelGroups
              );
              return;
            }
          }
        }

        if (e.type === 'contextmenu' || e.type === 'touchstart') {
          channelMenu.close();
          channelGroupMenu.close();
        }

        userMenu.handleEvent(e);
      },
      onChannelGroupRename(groupId: string): void {
        this.pendingRenameGroupId = groupId;
      },
      pinConversation(conversation: Conversation.ChannelConversation): void {
        let groupId = '';
        if (core.conversations.channelGroups.length < 1) {
          groupId = core.conversations.createChannelGroup(
            l('channel.group.pinned')
          );
        } else {
          groupId = core.conversations.channelGroups[0].id;
        }
        console.log(`id: ${groupId}`);
        this.onChannelAssign(conversation.channel.id, groupId);
      },

      onChannelAssign(channelId: string, groupId: string | null): void {
        core.conversations.setChannelGroup(channelId, groupId);
      },

      addChannelGroup(): void {
        const id = core.conversations.createChannelGroup(this.newGroupName());
        this.pendingRenameGroupId = id;
      },

      onChannelCreateGroup(channelId: string): void {
        const id = core.conversations.createChannelGroup(this.newGroupName());
        core.conversations.setChannelGroup(channelId, id);
        this.pendingRenameGroupId = id;
      },

      newGroupName(): string {
        let newGroupNameCounter = 0;
        while (
          core.conversations.channelGroups.some(
            g =>
              (newGroupNameCounter === 0 &&
                g.name === l('channel.group.newGroup')) ||
              g.name ===
                l('channel.group.newGroup.counter', {
                  count: newGroupNameCounter
                })
          )
        ) {
          newGroupNameCounter++;
        }
        return newGroupNameCounter === 0
          ? l('channel.group.newGroup')
          : l('channel.group.newGroup.counter', { count: newGroupNameCounter });
      },

      showQuickJump(): void {
        (<QuickJump>this.$refs['quickJump']).show();
      },

      getClasses(conversation: Conversation): string {
        return conversation === core.conversations.selectedConversation
          ? ' active'
          : unreadClasses[conversation.unread];
      },

      getImagePreview(): ImagePreview | undefined {
        return this.$refs['imagePreview'] as ImagePreview;
      },

      adsAreRunning(): boolean {
        return core.adCenter.adsAreRunning();
      },

      stopAllAds(): void {
        core.adCenter.stopAllAds();
      }
    }
  });
</script>

<style lang="scss">
  @import '~bootstrap/scss/functions';
  @import '~bootstrap/scss/variables';
  @import '~bootstrap/scss/mixins/breakpoints';

  body {
    user-select: none;
  }

  .platform-darwin #conversations {
    padding-right: 8px;
  }

  .bbcode,
  .message,
  .profile-viewer {
    user-select: text;
  }

  .pm-add {
    font-size: 90%;
    float: right;
    margin-right: 5px;
  }

  .list-group.conversation-nav {
    //padding-top: 8px;

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      min-width: 1.65em;
      padding: 0;
      height: 1.65em;
      line-height: 1;
      box-shadow: 0 0 0 2px var(--bs-body-bg);
    }

    .conversation-badge-inline-end {
      margin-left: auto;
    }

    .conversation-meta {
      display: flex;
      align-items: center;
      gap: 0.2rem;
      line-height: 1;
      min-width: 0;
      margin-top: 0.15rem;
    }

    .conversation-actions {
      display: inline-flex;
      align-items: center;
      gap: 0.2rem;
      flex-shrink: 0;
      margin-left: 0.5rem;
    }

    .list-group-item {
      padding: 5px;
      display: flex;
      align-items: center;
      .name {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        .badge {
          --bs-badge-padding-x: 0.45em;
          --bs-badge-padding-y: 0.25em;
          --bs-badge-font-size: 0.75em;

          .reducedTextShrinking & {
            --bs-badge-font-size: 0.85em;
          }
        }
      }
      .fas {
        font-size: 16px;
        padding: 0 3px;
        &:last-child {
          padding-right: 0;
        }
      }
      &.item-private {
        padding-left: 1px;
        padding-top: 1px;
        padding-bottom: 1px;

        .avatar-wrapper {
          position: relative;
          flex-shrink: 0;
          margin-right: 5px;

          img {
            height: 40px;
            width: 40px;
            object-fit: contain;
            margin: 0;
          }

          .badge {
            position: absolute;
            bottom: 0;
            right: -1px;
            font-size: 0.8em;

            .reducedTextShrinking & {
              font-size: 0.9em;
            }
            min-width: 1.7em;
            height: 1.7em;
            padding: 0 3px;
            margin: 0;
            border-radius: 90px;
            box-shadow: 0 0 0 2px var(--bs-list-group-bg, var(--bs-body-bg));
          }
        }

        .online-status {
          padding-left: 1px;
          font-size: 85%;
        }

        /*.offline,*/
        /*.online,*/
        /*.away {*/
        /*    font-size: 80%;*/
        /*}*/

        .offline {
          color: var(--bs-tertiary-color);
        }

        .online {
          color: var(--bs-success);
        }

        .away {
          color: var(--bs-warning);
        }
        .dnd {
          color: var(--bs-danger);
        }

        .fa-comment,
        .fa-comment-dots {
          color: inherit;
        }

        /*.fa-eye {*/
        /*    // margin-right: 3px;*/
        /*}*/
      }
      img {
        height: 40px;
        width: 40px;
        object-fit: contain;
        margin: -1px 5px -1px -1px;
      }
      &:first-child img,
      &:first-child .avatar-wrapper img {
        border-top-left-radius: 4px;
      }
      &:last-child img,
      &:last-child .avatar-wrapper img {
        border-bottom-left-radius: 4px;
      }
    }
  }

  #quick-switcher {
    margin: 0 45px 5px;
    overflow-x: auto;
    overflow-y: hidden;
    display: none;
    align-items: stretch;
    flex-direction: row;

    @media (max-width: breakpoint-max(md)) {
      display: flex;
    }
    &.forced {
      display: flex;
      @media (min-width: breakpoint-min(md)) {
        margin: 0 5px 5px;
      }
    }

    a {
      width: 50px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      padding: 5px 4px;
      position: relative;
      line-height: 1;
      overflow: hidden;
      flex-shrink: 0;
      &:first-child {
        border-radius: 4px 0 0 4px;
        &:last-child {
          border-radius: 4px;
        }
      }
      &:last-child {
        border-radius: 0 4px 4px 0;
      }
      &.active {
        z-index: 1;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      }
    }

    img {
      width: 32px;
      height: 32px;
      object-fit: contain;
      flex-shrink: 0;
    }

    .conversation-icon {
      font-size: 1.6rem;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .name {
      max-width: 100%;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      font-size: 0.7rem;

      .reducedTextShrinking & {
        font-size: 0.85rem;
      }
    }

    .badge {
      position: absolute;
      top: 2px;
      right: 2px;
      font-size: 0.8em;

      .reducedTextShrinking & {
        font-size: 0.9em;
      }
      min-width: 1.6em;
      height: 1.6em;
      padding: 0 4px;
      border-radius: 9px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
      z-index: 1;
      box-shadow: 0 0 0 2px var(--bs-list-group-bg, var(--bs-body-bg));
    }
  }

  #sidebar {
    .body a.btn {
      padding: 0px 4px;
      text-align: left;
    }
    .conversationList-header {
      display: block;
      margin-top: 10px;
      .btn {
        font-weight: 600;
      }
    }
    @media (min-width: breakpoint-min(md)) {
      .sidebar {
        position: static;
        margin: 0;
        height: 100%;
      }

      .body {
        display: flex;
      }

      .expander {
        display: none;
      }

      > .modal-backdrop {
        display: none;
      }
    }

    .new-conversation,
    .join-channel {
      font-size: 90%;
      margin-left: 0.2em;
      margin-top: 0.25em;
      -webkit-user-drag: none;
      -webkit-app-region: no-drag;
    }

    .glowing {
      animation: noticeme 2.5s alternate;
      animation-iteration-count: 10;
      animation-timing-function: ease-in-out;
    }

    .join-channel.glowing {
      animation-delay: 0.3s !important;
    }

    @keyframes noticeme {
      0% {
        // box-shadow: 0 0 10px -10px #aef4af;
        color: var(--gray-dark);
      }
      80% {
        // box-shadow: 0 0 10px -10px #aef4af;
        color: var(--gray-dark);
      }
      100% {
        // box-shadow: 0 0 10px 10px #aef4af;
        color: var(--yellow);
      }
    }
  }

  // Drag-to-group styles
  // Show collapsed group lists as drop zones while dragging
  #conversations.channel-dragging {
    .channel-group-list,
    .ungrouped-channels {
      display: flex !important;
      min-height: 28px;
      &:empty::before {
        content: 'Drop here!';
        display: block;
        text-align: center;
        font-size: 0.75rem;

        .reducedTextShrinking & {
          font-size: 0.85rem;
        }
        padding: 5px 0;
        opacity: 0.5;
      }
      &.ungrouped-channels:empty::before {
        content: 'Drop here to ungroup';
      }
    }

    .channel-group-list,
    .ungrouped-channels {
      &.sortable-over {
        --bs-border-color: var(--bs-primary);
      }
    }
  }

  // Keep every group a stable, non-zero height while reordering groups so
  // collapsed/empty groups don't collapse toward 0px and destabilise SortableJS
  // hit-testing.
  #conversations.group-dragging {
    .channel-group {
      min-height: 28px;
    }
  }

  // Sortable ghost/chosen states for channels
  .item-channel.sortable-ghost {
    opacity: 0.4;
  }
  .item-channel.sortable-chosen {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  }
</style>
