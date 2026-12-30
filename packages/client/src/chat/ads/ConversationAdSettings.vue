<template>
  <modal
    :action="l('admgr.actionFor', { name: conversation.name })"
    @submit="submit"
    ref="dialog"
    @open="load()"
    id="conversationAdSettings"
    dialogClass="modal-70"
    :buttonText="l('conversationSettings.save')"
    iconClass="fas fa-rectangle-ad"
  >
    <div class="phased-out-warning">
      <h4>{{ l('admgr.prepareToMove') }}</h4>

      <p>
        <localized-text k="admgr.phasedOut">
          <template #adEditor>
            <button class="btn btn-outline-secondary" @click="openAdEditor()">
              {{ l('admgr.editor') }}
            </button>
          </template>
          <template #postAds>
            <button class="btn btn-outline-secondary" @click="openPostAds()">
              {{ l('ads.post') }}
            </button>
          </template>
        </localized-text>
      </p>

      <p>
        <button class="btn btn-outline-secondary" @click="copyAds()">
          {{ l('admgr.copyChannelAds') }}
        </button>
      </p>
    </div>

    <div class="mb-3">
      <div class="form-check">
        <input
          type="checkbox"
          v-model="randomOrder"
          id="randomOrder"
          class="form-check-input"
        />
        <label class="form-check-label" for="randomOrder">
          {{ l('admgr.randomOrder') }}
        </label>
      </div>
    </div>

    <div class="mb-3 ad-list" v-for="(_, index) in ads">
      <label :for="'ad' + conversation.key + '-' + index" class="control-label"
        >{{ l('admgr.adNumber', { count: index + 1 }) }}
        <a
          v-if="index > 0"
          @click="moveAdUp(index)"
          :title="l('action.move.up')"
          ><i class="fa fa-arrow-up"></i
        ></a>
        <a
          v-if="index < ads.length - 1"
          @click="moveAdDown(index)"
          :title="l('action.move.down')"
          ><i class="fa fa-arrow-down"></i
        ></a>
        <a @click="removeAd(index)" :title="l('admgr.removeAd')"
          ><i class="fas fa-times-circle"></i
        ></a>
      </label>

      <editor
        :id="'ad' + conversation.key + '-' + index"
        v-model="ads[index]"
        :classes="'form-control'"
        :hasToolbar="true"
        :maxlength="core.connection.vars.lfrp_max"
      >
      </editor>
    </div>
    <button class="btn btn-outline-secondary" @click="addAd()">
      {{ l('admgr.addAnother') }}
    </button>
  </modal>
</template>

<script lang="ts">
  import CustomDialog from '@horizon/client/components/custom_dialog';
  import LocalizedText from '@horizon/client/components/localized_text';
  import Modal from '@horizon/client/components/Modal.vue';
  import { Conversation } from '../core/interfaces';
  import l from '@horizon/client/lib/localize';
  import { Editor } from '../core/bbcode';
  import core from '../core/core';
  import _ from 'lodash';

  export default CustomDialog.extend({
    components: {
      modal: Modal,
      editor: Editor,
      'localized-text': LocalizedText
    },
    props: {
      conversation: { type: Object as () => Conversation, required: true }
    },
    data() {
      return {
        l: l,
        setting: Conversation.Setting,
        ads: [] as string[],
        randomOrder: false,
        core: core
      };
    },
    methods: {
      load(): void {
        const settings = this.conversation.settings;

        this.ads = settings.adSettings.ads.slice(0);
        this.randomOrder = !!settings.adSettings.randomOrder;

        if (this.ads.length === 0) {
          this.ads.push('');
        }
      },
      submit(): void {
        this.conversation.settings = {
          ...this.conversation.settings,

          adSettings: {
            ...this.conversation.settings.adSettings,
            ads: this.ads
              .map((ad: string) => ad.trim())
              .filter((ad: string) => ad.length > 0),
            randomOrder: this.randomOrder
          }
        };
      },
      addAd(): void {
        this.ads.push('');
      },
      async removeAd(index: number): Promise<void> {
        if (await core.platform.dialogs.confirm(l('admgr.confirmRemoveAd'))) {
          this.ads.splice(index, 1);
        }
      },
      moveAdUp(index: number): void {
        const ad = this.ads.splice(index, 1);

        this.ads.splice(index - 1, 0, ad[0]);
      },
      moveAdDown(index: number): void {
        const ad = this.ads.splice(index, 1);

        this.ads.splice(index + 1, 0, ad[0]);
      },
      openAdEditor() {
        this.hide();
        const r =
          this.$parent && this.$parent.$parent && this.$parent.$parent.$refs
            ? (this.$parent.$parent.$refs['adCenter'] as
                | InstanceType<typeof CustomDialog>
                | undefined)
            : undefined;
        r?.show();
      },
      openPostAds() {
        this.hide();
        const r =
          this.$parent && this.$parent.$parent && this.$parent.$parent.$refs
            ? (this.$parent.$parent.$refs['adLauncher'] as
                | InstanceType<typeof CustomDialog>
                | undefined)
            : undefined;
        r?.show();
      },
      async copyAds(): Promise<void> {
        await Promise.all(
          _.map(this.ads, async ad => {
            if (core.adCenter.isMissingFromAdCenter(ad)) {
              await core.adCenter.add(ad);
            }
          })
        );

        this.openAdEditor();
      }
    }
  });
</script>

<style lang="scss">
  #conversationAdSettings.w-100 {
    min-width: 70%;
  }

  .form-group.ad-list {
    label {
      font-size: 140%;

      a {
        padding-right: 0.3rem;
        opacity: 0.3;
        font-size: 70%;

        &:hover {
          opacity: 0.6;
        }
      }
    }

    .bbcode-preview {
      margin-top: 0;
      border: 1px solid;
      padding: 5px;
      border-radius: 0 5px 5px 5px;
      background: var(--input-bg);
      border-color: var(--bs-secondary);
    }

    .bbcode-editor {
      border: none;
      background: none;
      height: auto;

      textarea {
        width: 100%;
        color: var(--input-color);
        background-color: var(--input-bg);
        border-radius: 0 5px 5px 5px;
      }
    }
  }

  .phased-out-warning {
    border: 1px solid orange;
    padding: 15px;
    margin-bottom: 2rem;
  }
</style>
