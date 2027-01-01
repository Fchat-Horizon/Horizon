<template>
  <modal
    :buttons="false"
    :action="l('chat.recentConversations')"
    iconClass="fas fa-clock-rotate-left"
    dialogClass="w-100 modal-lg"
  >
    <tabs
      style="flex-shrink: 0; margin-bottom: 10px"
      v-model="selectedTab"
      :tabs="[
        { id: '0', label: l('chat.pms') },
        { id: '1', label: l('chat.channels') }
      ]"
    ></tabs>
    <div>
      <button
        class="btn btn-outline-secondary position-absolute top-0 end-0 me-3 mt-2"
        @click="clearRecents(selectedTab === '1')"
      >
        <i class="fa-solid fa-trash"></i>
      </button>
      <div v-show="selectedTab === '0'" class="recent-conversations">
        <template v-for="recent in recentPrivate">
          <user-view
            v-if="recent.character"
            :key="`recent-${recent.character}`"
            :character="getCharacter(recent.character)"
            :isMarkerShown="shouldShowMarker"
          ></user-view>
        </template>
      </div>
      <div v-show="selectedTab === '1'" class="recent-conversations">
        <channel-view
          v-for="recent in recentChannels"
          :key="`recent-${recent.channel}`"
          :id="recent.channel"
          :text="recent.name"
        ></channel-view>
      </div>
    </div>
  </modal>
</template>

<script lang="ts">
  import CustomDialog from '@horizon/client/components/custom_dialog';
  import Modal from '@horizon/client/components/Modal.vue';
  import Tabs from '@horizon/client/components/tabs';
  import ChannelView from '../channels/ChannelTagView.vue';
  import core from '../core/core';
  import { Character, Conversation } from '../core/interfaces';
  import l from '@horizon/client/lib/localize';
  import UserView from '../views/UserView.vue';

  export default CustomDialog.extend({
    components: {
      'user-view': UserView,
      'channel-view': ChannelView,
      modal: Modal,
      tabs: Tabs
    },
    data() {
      return {
        l,
        selectedTab: '0'
      };
    },
    computed: {
      recentPrivate(): ReadonlyArray<Conversation.RecentPrivateConversation> {
        return core.conversations.recent;
      },
      recentChannels(): ReadonlyArray<Conversation.RecentChannelConversation> {
        return core.conversations.recentChannels;
      },
      shouldShowMarker(): boolean {
        return (
          core.state.settings.horizonShowGenderMarker ||
          core.state.generalSettings?.horizonColorblindMode === 'achromatopsia'
        );
      }
    },
    methods: {
      getCharacter(name: string): Character {
        return core.characters.get(name);
      },
      setTab(key: string) {
        this.selectedTab = key;
      },
      clearRecents(clearChannels: boolean) {
        if (!clearChannels) {
          core.conversations.clearRecent();
          return;
        }
        core.conversations.clearRecentChannels();
      }
    }
  });
</script>

<style lang="scss">
  .recent-conversations {
    display: flex;
    flex-direction: column;
    max-height: 500px;
    flex-wrap: wrap;
    & > * {
      margin: 3px;
    }
  }
</style>
