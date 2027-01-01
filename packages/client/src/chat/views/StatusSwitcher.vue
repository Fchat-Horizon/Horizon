<template>
  <modal
    :action="l('chat.setStatus')"
    @submit="setStatus"
    @after-leave="reset"
    :disabled="tooLong"
    dialogClass="w-100 modal-70 statusEditor"
    :iconClass="getStatusIcon(status)"
  >
    <div class="mb-3" id="statusSelector">
      <label class="control-label">{{ l('chat.setStatus.status') }}</label>
      <dropdown linkClass="form-select">
        <span slot="title"
          ><span class="fa fa-fw" :class="getStatusIcon(status)"></span
          >{{ l(`status.${status}`) }}</span
        >
        <a
          href="#"
          class="dropdown-item"
          v-for="item in statuses"
          @click.prevent="status = item"
        >
          <span class="fa fa-fw" :class="getStatusIcon(item)"></span
          >{{ l(`status.${item}`) }}
        </a>
      </dropdown>
    </div>
    <div class="mb-3">
      <label class="control-label">{{ l('chat.setStatus.message') }}</label>
      <editor id="text" v-model="text" classes="form-control" maxlength="255">
        <div
          class="bbcode-editor-controls"
          :class="{ 'text-danger-emphasis': tooLong }"
        >
          {{ statusByteLength(text) }} / 255
        </div>
      </editor>
    </div>
    <div class="mb-3 btn-group">
      <button type="button" @click="showStatusPicker" class="btn btn-secondary">
        <i class="fa-solid fa-clock-rotate-left"></i>
        {{ l('statusHistory') }}
      </button>
      <button
        type="button"
        @click="text = ''"
        class="btn btn-secondary"
        :disabled="text === ''"
      >
        <i class="fa-solid fa-eraser"></i>
        {{ l('common.clear') }}
      </button>
    </div>

    <status-picker
      ref="statusPicker"
      :callback="insertStatusMessage"
      :curStatus="text"
    ></status-picker>
  </modal>
</template>

<script lang="ts">
  import CustomDialog from '@horizon/client/components/custom_dialog';
  import Dropdown from '@horizon/client/components/Dropdown.vue';
  import Modal from '@horizon/client/components/Modal.vue';
  import { Editor } from '../core/bbcode';
  import core from '../core/core';
  import { Character, userStatuses } from '../core/interfaces';
  import l from '@horizon/client/lib/localize';
  import { getStatusIcon } from './UserView.vue';
  import StatusPicker, {
    capHistory,
    normalize
  } from '../dialogs/StatusPicker.vue';
  import * as _ from 'lodash';

  const utf8Encoder = new TextEncoder();

  // the server limits status messages to 255 UTF-8 bytes
  const statusByteLength = (text: string): number =>
    utf8Encoder.encode(text).length;

  export default CustomDialog.extend({
    components: {
      modal: Modal,
      editor: Editor,
      dropdown: Dropdown,
      'status-picker': StatusPicker
    },
    data() {
      return {
        selectedStatus: undefined as Character.Status | undefined,
        enteredText: undefined as string | undefined,
        statuses: userStatuses,
        l,
        statusByteLength,
        getStatusIcon
      };
    },
    computed: {
      status: {
        get(): Character.Status {
          return this.selectedStatus !== undefined
            ? this.selectedStatus
            : this.character.status;
        },
        set(status: Character.Status) {
          this.selectedStatus = status;
        }
      },
      text: {
        get(): string {
          return this.enteredText !== undefined
            ? this.enteredText
            : this.character.statusText;
        },
        set(text: string) {
          this.enteredText = text;
        }
      },
      character(): Character {
        return core.characters.ownCharacter;
      },
      tooLong(): boolean {
        return statusByteLength(this.text) > 255;
      }
    },
    methods: {
      setStatus(): void {
        core.connection.send('STA', {
          status: this.status,
          statusmsg: this.text
        });

        this.updateHistory(this.text);
      },
      reset(): void {
        this.selectedStatus = undefined;
        this.enteredText = undefined;
      },
      insertStatusMessage(statusMessage: string): void {
        this.text = statusMessage;
      },
      async updateHistory(statusMessage: string): Promise<void> {
        if (!statusMessage || statusMessage.trim() === '') {
          return;
        }

        const curHistory: string[] =
          (await core.settingsStore.get('statusHistory')) || [];
        const pins: string[] =
          (await core.settingsStore.get('statusPins')) || [];
        const statusMessageClean = normalize(statusMessage);
        const filteredHistory: string[] = _.reject(
          curHistory,
          (c: string) => normalize(c) === statusMessageClean
        );
        const newHistory: string[] = capHistory(
          _.concat([statusMessage], filteredHistory),
          pins
        );

        await core.settingsStore.set('statusHistory', newHistory);
      },
      showStatusPicker(): void {
        (<InstanceType<typeof StatusPicker>>this.$refs['statusPicker']).show();
      }
    }
  });
</script>

<style lang="scss">
  .statusEditor .bbcode-toolbar .color-selector {
  }

  .statusEditor .bbcode-toolbar .eicon-selector {
    top: 30px !important;
  }
</style>
