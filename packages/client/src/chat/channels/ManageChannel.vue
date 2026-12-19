<template>
  <modal
    ref="dialog"
    :action="l('manageChannel.action', { channel: channel.name })"
    :buttonText="l('manageChannel.submit')"
    @submit="submit"
    dialogClass="modal-70"
    @open="onOpen"
  >
    <div
      class="mb-3"
      v-show="isChannelOwner && channel.id.substr(0, 4) === 'adh-'"
    >
      <div class="form-check">
        <input
          class="form-check-input"
          type="checkbox"
          id="isPublic"
          v-model="isPublic"
        />
        <label class="form-check-label" for="isPublic">
          {{ l('manageChannel.isPublic') }}
        </label>
      </div>
    </div>
    <div class="mb-3" v-show="isChannelOwner">
      <label class="control-label" for="mode">{{
        l('manageChannel.mode')
      }}</label>
      <select v-model="mode" class="form-select" id="mode">
        <option v-for="mode in modes" :value="mode">
          {{ l('channel.mode.' + mode) }}
        </option>
      </select>
    </div>
    <div class="mb-3">
      <label>{{ l('manageChannel.description') }}</label>
      <bbcode-editor
        classes="form-control"
        id="description"
        v-model="description"
        :maxlength="50000"
      >
        <div class="bbcode-editor-controls">
          {{ getByteLength(description) }} / {{ maxLength }}
        </div>
      </bbcode-editor>
    </div>
    <template v-if="isChannelOwner">
      <h4>{{ l('manageChannel.mods') }}</h4>
      <div v-for="(mod, index) in opList">
        <a
          href="#"
          @click.prevent="opList.splice(index, 1)"
          class="btn"
          style="padding: 0; vertical-align: baseline"
        >
          <i class="fas fa-times"></i>
        </a>
        <user-view :character="getCharacter(mod)"></user-view>
      </div>
      <div class="input-group" style="margin-top: 5px">
        <input
          :placeholder="l('manageChannel.modAddName')"
          v-model="modAddName"
          autocorrect="off"
          class="form-control"
        />
        <button
          class="btn btn-secondary"
          @click="modAdd"
          :disabled="!modAddName"
          :title="l('manageChannel.modAdd')"
          :aria-label="l('manageChannel.modAdd')"
        >
          <i class="fas fa-fw fa-user-plus"></i>
        </button>
      </div>
    </template>
  </modal>
</template>

<script lang="ts">
  import CustomDialog from '@horizon/client/components/custom_dialog';
  import Modal from '@horizon/client/components/Modal.vue';
  import { Editor } from '../core/bbcode';
  import { getByteLength } from '@horizon/client/lib/common';
  import core from '../core/core';
  import { Channel, Character, channelModes } from '../core/interfaces';
  import l from '@horizon/client/lib/localize';
  import UserView from '../views/UserView.vue';

  const isPublicChannel = (channel: Channel): boolean =>
    core.channels.openRooms[channel.id] !== undefined;

  export default CustomDialog.extend({
    components: {
      modal: Modal,
      'bbcode-editor': Editor,
      'user-view': UserView
    },
    props: {
      channel: { type: Object as () => Channel, required: true }
    },
    data() {
      return {
        modes: channelModes,
        isPublic: isPublicChannel(this.channel),
        mode: this.channel.mode,
        description: this.channel.description,
        l: l,
        getByteLength: getByteLength,
        modAddName: '',
        opList: this.channel.opList.slice(),
        maxLength: core.connection.vars.cds_max
      };
    },
    computed: {
      isChannelOwner(): boolean {
        return (
          this.channel.owner === core.connection.character ||
          core.characters.ownCharacter.isChatOp
        );
      }
    },
    methods: {
      onOpen(): void {
        this.mode = this.channel.mode;
        this.isPublic = isPublicChannel(this.channel);
        this.description = this.channel.description;
        this.opList = this.channel.opList.slice();
      },
      getCharacter(name: string): Character {
        return core.characters.get(name);
      },
      modAdd(): void {
        this.opList.push(this.modAddName);
        this.modAddName = '';
      },
      submit(): void {
        if (this.description !== this.channel.description)
          core.connection.send('CDS', {
            channel: this.channel.id,
            description: this.description
          });
        if (!this.isChannelOwner) return;
        if (this.isPublic !== isPublicChannel(this.channel))
          core.connection.send('RST', {
            channel: this.channel.id,
            status: this.isPublic ? 'public' : 'private'
          });
        if (this.mode !== this.channel.mode)
          core.connection.send('RMO', {
            channel: this.channel.id,
            mode: this.mode
          });
        for (const op of this.channel.opList) {
          const index = this.opList.indexOf(op);
          if (index !== -1) this.opList.splice(index, 1);
          else
            core.connection.send('COR', {
              channel: this.channel.id,
              character: op
            });
        }
        for (const op of this.opList)
          core.connection.send('COA', {
            channel: this.channel.id,
            character: op
          });
      }
    }
  });
</script>
