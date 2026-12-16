<template>
  <a
    :href="`${Utils.siteDomain}c/${character.name}`"
    target="_blank"
    v-bind:character.prop="character"
    @mouseover.prevent="show()"
    @mouseenter.prevent="show()"
    @mouseleave.prevent="dismiss()"
    @click.middle.prevent.stop="toggleStickyness()"
    @click.right.passive="dismiss()"
    @click.left.passive="dismiss()"
    ><img
      :src="characterImage(character.name, useOriginalAvatar)"
      class="character-avatar icon"
      id="img"
      :title="character.name"
      :alt="character.name"
      @error="onImageError"
  /></a>
</template>

<script lang="ts">
  import Vue, { PropType } from 'vue';
  import { EventBus } from '../lib/event-bus';
  import * as Utils from '../site/utils';
  import { characterImage, normalizeCharacterName } from '../lib/common';
  import { Character } from '../../../core/src/fchat';

  export default Vue.extend({
    props: {
      character: { type: Object as PropType<Character>, required: true },
      useOriginalAvatar: { default: false }
    },
    data() {
      return {
        Utils: Utils,
        characterImage: characterImage
      };
    },
    mounted(): void {
      // do nothing
    },
    beforeDestroy(): void {
      this.dismiss();
    },
    deactivated(): void {
      this.dismiss();
    },
    methods: {
      getCharacterUrl(): string {
        return `flist-character://${normalizeCharacterName(this.character.name)}`;
      },
      dismiss(): void {
        EventBus.$emit('imagepreview-dismiss', {
          url: this.getCharacterUrl()
        });
      },
      show(): void {
        EventBus.$emit('imagepreview-show', { url: this.getCharacterUrl() });
      },
      toggleStickyness(): void {
        EventBus.$emit('imagepreview-toggle-stickyness', {
          url: this.getCharacterUrl()
        });
      },
      onImageError(): void {
        this.character.overrides.avatarUrl = undefined;
      }
    }
  });
</script>
