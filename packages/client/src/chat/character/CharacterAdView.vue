<template>
  <modal
    :buttons="false"
    ref="dialog"
    @open="onOpen"
    @close="onClose"
    style="width: 98%"
    dialogClass="ads-dialog"
  >
    <template slot="title">
      <localized-text k="characterAd.header">
        <template #character>
          <user :character="character" :isMarkerShown="false">{{
            character.name
          }}</user>
        </template>
      </localized-text>
    </template>

    <div class="row ad-viewer" ref="pageBody" v-if="messages.length > 0">
      <template v-for="message in messages">
        <h3>
          #{{ message.channelName }}
          <span class="message-time">{{ formatTime(message.datePosted) }}</span>
        </h3>
        <div class="border-bottom">
          <bbcode :text="message.message"></bbcode>
        </div>
      </template>
    </div>

    <div class="row ad-viewer" ref="pageBody" v-else>
      <i>{{ l('characterAd.noAds', { character: character.name }) }}</i>
    </div>
  </modal>
</template>

<script lang="ts">
  import * as _ from 'lodash';
  import CustomDialog from '@horizon/client/components/custom_dialog';
  import LocalizedText from '@horizon/client/components/localized_text';
  import Modal from '@horizon/client/components/Modal.vue';
  import { Character } from '@horizon/core/fchat/interfaces';
  import { AdCachedPosting } from '@horizon/client/learn/ad-cache';
  import core from '../core/core';
  import { formatTime } from '@horizon/client/lib/common';
  import UserView from '../views/UserView.vue';
  import { BBCodeView } from '@horizon/client/bbcode/view';
  import l from '@horizon/client/lib/localize';
  import { PropType } from 'vue';

  export default CustomDialog.extend({
    components: {
      modal: Modal,
      user: UserView,
      'localized-text': LocalizedText,
      bbcode: BBCodeView(core.bbCodeParser)
    },
    props: {
      character: { type: Object as PropType<Character>, required: true }
    },
    data() {
      return {
        messages: [] as AdCachedPosting[],
        formatTime: formatTime,
        l: l
      };
    },
    watch: {
      character(): void {
        this.update();
      }
    },
    mounted(): void {
      this.update();
    },
    methods: {
      update(): void {
        if (!this.character) {
          this.messages = [];
          return;
        }

        const cache = core.cache.adCache.get(this.character.name);

        this.messages = (
          cache ? _.takeRight(cache.posts, 10).reverse() : []
        ) as AdCachedPosting[];
      },
      async onOpen(): Promise<void> {
        // empty
        return;
      },
      async onClose(): Promise<void> {
        // empty
        return;
      }
    }
  });
</script>
