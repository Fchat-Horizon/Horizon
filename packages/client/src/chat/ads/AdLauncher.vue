<template>
  <modal
    :action="l('ads.post')"
    @submit="submit"
    ref="dialog"
    @reopen="load"
    @open="load"
    dialogClass="w-100"
    class="adLauncher"
    :buttonText="l('admgr.startAds')"
    iconClass="fas fa-rectangle-ad"
  >
    <div v-if="hasAds()" style="position: relative">
      <button
        class="btn btn-primary position-absolute top-0 end-0"
        @click="openAdEditor()"
      >
        <i class="fa-solid fa-pencil"></i> {{ l('admgr.setup') }}
      </button>
      <h5>{{ l('admgr.tags') }}</h5>

      <div style="padding-bottom: 1em">
        <div class="mb-3">
          <p>{{ l('admgr.tags.help') }}</p>

          <div class="form-check" v-for="(tag, index) in tags">
            <input
              class="form-check-input"
              type="checkbox"
              v-model="tag.value"
              :id="`adr-tag-${index}`"
            />
            <label class="form-check-label" :for="`adr-tag-${index}`">
              {{ tag.title }}
            </label>
          </div>
        </div>
      </div>

      <h5>{{ l('admgr.channels') }}</h5>
      <div class="mb-3">
        <p>{{ l('admgr.channels.help') }}</p>

        <p v-if="channels.length === 0">
          {{ l('admgr.channels.none') }}
        </p>

        <div class="form-check">
          <input
            class="form-check-input"
            type="checkbox"
            id="ard-all-channels"
            :checked="allChannelsSelected"
            :indeterminate.prop="someChannelsSelected"
            @change="selectAllChannels($event)"
          />
          <label class="form-check-label" for="ard-all-channels">
            <i>{{ l('admgr.channels.selectAll') }}</i>
          </label>
        </div>

        <div class="form-check" v-for="(channel, index) in channels">
          <input
            class="form-check-input"
            type="checkbox"
            v-model="channel.value"
            :id="`adr-channel-${index}`"
          />
          <label class="form-check-label" :for="`adr-channel-${index}`">
            {{ channel.title }}
          </label>
        </div>
      </div>

      <h5>{{ l('admgr.order') }}</h5>
      <div class="mb-3">
        <div class="form-check">
          <input
            class="form-check-input"
            type="radio"
            v-model="adOrder"
            value="random"
            id="adOrderRandom"
          />
          <label class="form-check-label" for="adOrderRandom">
            {{ l('admgr.order.random') }}
          </label>
        </div>
        <div class="form-check">
          <input
            class="form-check-input"
            type="radio"
            v-model="adOrder"
            value="ad-center"
            id="adOrderAdCenter"
          />
          <label class="form-check-label" for="adOrderAdCenter">
            {{ l('admgr.order.adCenter') }}
          </label>
        </div>
      </div>

      <h5>{{ l('admgr.campaign') }}</h5>
      <div class="row">
        <div class="mb-3 col-12 col-sm-6">
          <label class="control-label" for="timeoutMinutes">
            {{ l('admgr.timeout') }}
          </label>
          <select
            class="form-select"
            v-model="timeoutMinutes"
            id="timeoutMinutes"
          >
            <option v-for="timeout in timeoutOptions" :value="timeout.value">
              {{ timeout.title }}
            </option>
          </select>
        </div>
        <div class="mb-3 col-12 col-sm-6">
          <label class="control-label" for="delayMinutes">
            {{ l('admgr.delay') }}</label
          >
          <select class="form-select" v-model="delayMinutes" id="delayMinutes">
            <option v-for="delay in delayOptions" :value="delay.value">
              {{ delay.title }}
            </option>
          </select>
        </div>
      </div>

      <p class="matches">
        <localized-text k="admgr.adsUsed" :count="matchCount">
          <template #count>
            <b>{{ matchCount }}</b>
          </template>
        </localized-text>
      </p>
    </div>
    <div v-else>
      <h5>{{ l('admgr.noAdsToPost') }}</h5>

      <p>
        <localized-text k="admgr.useEditor">
          <template #adEditor>
            <button class="btn btn-outline-secondary" @click="openAdEditor()">
              <i class="fa-solid fa-pencil"></i> {{ l('admgr.editor') }}
            </button>
          </template>
        </localized-text>
      </p>
    </div>
  </modal>
</template>

<script lang="ts">
  import CustomDialog from '@horizon/client/components/custom_dialog';
  import LocalizedText from '@horizon/client/components/localized_text';
  import Modal from '@horizon/client/components/Modal.vue';
  import core from '../core/core';
  import _ from 'lodash';
  import l, { lp } from '@horizon/client/lib/localize';

  export default CustomDialog.extend({
    components: { modal: Modal, 'localized-text': LocalizedText },
    data() {
      return {
        l: l,
        adOrder: 'random' as 'random' | 'ad-center',
        matchCount: 0,
        timeoutMinutes: 180,
        delayMinutes: 10,
        tags: [] as { value: boolean; title: string }[],
        channels: [] as { value: boolean; title: string; id: string }[],
        timeoutOptions: [
          { value: 30, title: lp('time.minutes', 30) },
          { value: 60, title: lp('time.hours', 1) },
          { value: 120, title: lp('time.hours', 2) },
          { value: 180, title: lp('time.hours', 3) }
        ],
        delayOptions: [
          { value: 10, title: lp('time.minutes', 10) },
          { value: 15, title: lp('time.minutes', 15) },
          { value: 20, title: lp('time.minutes', 20) },
          { value: 30, title: lp('time.minutes', 30) },
          { value: 45, title: lp('time.minutes', 45) },
          { value: 60, title: lp('time.hours', 1) }
        ]
      };
    },
    computed: {
      selectedChannelCount(): number {
        return _.filter(this.channels, channel => channel.value).length;
      },
      allChannelsSelected(): boolean {
        return (
          this.channels.length > 0 &&
          this.selectedChannelCount === this.channels.length
        );
      },
      someChannelsSelected(): boolean {
        return (
          this.selectedChannelCount > 0 &&
          this.selectedChannelCount < this.channels.length
        );
      }
    },
    watch: {
      tags: {
        deep: true,
        handler(): void {
          this.matchCount = core.adCenter.getMatchingAds(
            this.getWantedTags()
          ).length;
          this.checkCanSubmit();
        }
      },
      channels: {
        deep: true,
        handler(): void {
          this.checkCanSubmit();
        }
      }
    },
    methods: {
      load() {
        const assignments = core.conversations.channelGroupAssignments;
        const groupOrder = new Map<string, number>(
          core.conversations.channelGroups.map(g => [g.id, g.order])
        );
        const rank = (id: string): number => {
          const groupId = assignments[id];
          return groupId !== undefined
            ? (groupOrder.get(groupId) ?? Number.MAX_SAFE_INTEGER - 1)
            : Number.MAX_SAFE_INTEGER;
        };
        const conversationIndex = (id: string): number =>
          core.conversations.channelConversations.findIndex(
            c => c.channel.id === id
          );

        this.channels = _.map(
          _.filter(
            core.channels.joinedChannels,
            c => c.mode === 'ads' || c.mode === 'both'
          )
            .map((c, i) => ({ c, i }))
            .sort(
              (a, b) =>
                rank(a.c.id) - rank(b.c.id) ||
                conversationIndex(a.c.id) - conversationIndex(b.c.id) ||
                a.i - b.i
            )
            .map(x => x.c),
          c => ({ value: false, title: c.name, id: c.id })
        );

        this.tags = _.map(core.adCenter.getActiveTags(), t => ({
          value: false,
          title: t
        }));

        this.checkCanSubmit();
      },
      hasAds(): boolean {
        return core.adCenter.getActiveAds().length > 0;
      },
      checkCanSubmit() {
        const channelCount = this.selectedChannelCount;
        const tagCount = _.filter(this.tags, tag => tag.value).length;

        this.dialog.forceDisabled(tagCount === 0 || channelCount === 0);
      },
      getWantedTags(): string[] {
        return _.map(
          _.filter(this.tags, t => t.value),
          t => t.title
        );
      },
      getWantedChannels(): string[] {
        return _.map(
          _.filter(this.channels, t => t.value),
          t => t.id
        );
      },
      openAdEditor(): void {
        this.hide();
        const ref =
          this.$parent && this.$parent.$refs
            ? (this.$parent.$refs['adCenter'] as
                | InstanceType<typeof CustomDialog>
                | undefined)
            : undefined;
        if (ref) ref.show();
      },
      selectAllChannels(e: any): void {
        const newValue = e.target.checked;

        e.preventDefault();
        e.stopPropagation();

        _.each(this.channels, c => {
          c.value = newValue;
        });
      },
      submit(e: Event) {
        const tags = this.getWantedTags();
        const channelIds = this.getWantedChannels();

        if (tags.length === 0) {
          e.preventDefault();
          core.notifications.alert(l('ads.selectTagRequired'));
          return;
        }

        if (channelIds.length === 0) {
          e.preventDefault();
          core.notifications.alert(l('ads.selectChannelRequired'));
          return;
        }

        if (
          !_.every(channelIds, channelId => {
            if (core.adCenter.isSafeToOverride(channelId)) {
              return true;
            }

            const chan = core.channels.getChannel(channelId);

            if (!chan) {
              return true;
            }

            return confirm(l('admgr.overwriteWarning', { channel: chan.name }));
          })
        ) {
          e.preventDefault();
          return;
        }

        core.adCenter.schedule(
          tags,
          channelIds,
          this.adOrder,
          this.timeoutMinutes,
          this.delayMinutes * 60
        );

        this.hide();
      }
    }
  });
</script>

<style lang="scss">
  .adLauncher {
    .matches {
      margin: 0;
      margin-top: 2rem;
      color: var(--gray);
    }
  }
</style>
