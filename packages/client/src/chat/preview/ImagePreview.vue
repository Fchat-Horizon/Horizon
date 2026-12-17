<template>
  <!-- hiding elements instead of using 'v-if' is used here as an optimization -->
  <div
    class="image-preview-wrapper"
    :class="{ interactive: sticky, visible: visible }"
  >
    <div class="image-preview-overlay">
      <div
        class="image-preview-toolbar gap-2 p-2 rounded"
        v-show="sticky || debug"
      >
        <a
          class="btn btn-sm flex-fill"
          @click="toggleDevMode()"
          :class="[
            debug ? 'btn-primary' : 'btn-light',
            { disabled: !debug && !canDebug }
          ]"
          :title="l('imagePreview.debug')"
          ><i class="fa fa-terminal"></i
        ></a>
        <a
          class="btn btn-sm btn-light flex-fill"
          @click="reloadUrl()"
          :title="l('imagePreview.reload')"
          ><i class="fa fa-redo-alt"></i
        ></a>
        <a
          class="btn btn-sm btn-light flex-fill"
          @click="reset()"
          :title="l('imagePreview.reset')"
          ><i class="fa fa-recycle"></i
        ></a>
        <a
          class="btn btn-sm flex-fill"
          @click="toggleStickyMode()"
          :class="sticky ? 'btn-primary' : 'btn-light'"
          :title="l('imagePreview.toggleSticky')"
          ><i class="fa fa-thumbtack"></i
        ></a>
      </div>

      <div
        class="image-preview-status rounded gap-1"
        :class="{ 'image-preview-page p-3 fs-6 text-break': shouldShowError }"
        v-show="shouldShowSpinner || shouldShowError"
      >
        <div class="spinner-border" v-show="shouldShowSpinner"></div>
        <template v-if="shouldShowError">
          <div
            class="image-preview-page-title fs-5 fw-bold"
            v-if="page && page.title"
          >
            {{ page.title }}
          </div>
          <div
            class="image-preview-page-title fs-5 fw-bold"
            v-else-if="!hasPageText"
          >
            <i class="fas fa-times redText"></i>
            {{ l('imagePreview.unavailable') }}
          </div>
          <div
            class="image-preview-page-description opacity-75"
            v-if="page && page.description"
          >
            {{ page.description }}
          </div>
          <div class="image-preview-page-url small opacity-50">{{ url }}</div>
        </template>
      </div>
    </div>

    <!-- ! the platform's media frame puts its stuff in here, don't put anything else inside -->
    <div
      v-if="hasMediaFrame"
      ref="mediaFrameHost"
      class="image-preview-external"
      :class="{ invisible: state === 'error' }"
      :style="previewStyles.ExternalImagePreviewHelper"
    ></div>

    <div
      class="image-preview-local"
      :style="previewStyles.LocalImagePreviewHelper"
    ></div>

    <character-preview
      :style="previewStyles.CharacterPreviewHelper"
      ref="characterPreview"
    ></character-preview>
  </div>
</template>

<script lang="ts">
  import * as _ from 'lodash';
  import Vue from 'vue';
  import core from '../core/core';
  import { normalizeCharacterName } from '@horizon/client/lib/common';
  import { EventBus, EventBusEvent } from '@horizon/client/lib/event-bus';
  import { domain } from '@horizon/client/bbcode/core';

  import {
    ExternalImagePreviewHelper,
    LocalImagePreviewHelper,
    PreviewManager,
    CharacterPreviewHelper,
    RenderStyle
  } from './helper';

  import CharacterPreview from './CharacterPreview.vue';
  import l from '@horizon/client/lib/localize';
  import { PreviewPage } from './helper/external';
  import { MediaFrame } from './media-frame';

  type TimerHandle = ReturnType<typeof setTimeout>;

  const FLIST_PROFILE_MATCH = _.cloneDeep(
    /https?:\/\/(www.)?f-list.net\/c\/([a-zA-Z0-9+%_.!~*'()-]+)\/?/
  );

  function createPreviewManager(parent: any): PreviewManager {
    return new PreviewManager(parent, [
      ...(core.platform.previews.createMediaFrame
        ? [new ExternalImagePreviewHelper(parent)]
        : []),
      new LocalImagePreviewHelper(parent),
      new CharacterPreviewHelper(parent)
      // new ChannelPreviewHelper(this)
    ]);
  }

  export default Vue.extend({
    components: {
      'character-preview': CharacterPreview
    },
    data() {
      return {
        l: l,
        MinTimePreviewVisible: 100,
        visible: false,
        previewManager: createPreviewManager(this),
        url: null as string | null,
        domain: undefined as string | undefined,
        sticky: false,
        debug: false,
        state: 'hidden',
        page: null as PreviewPage | null,
        shouldShowSpinner: false,
        shouldShowError: true,
        canDebug: false,
        interval: null as TimerHandle | null,
        exitInterval: null as TimerHandle | null,
        tickInterval: null as ReturnType<typeof setInterval> | null,
        exitUrl: null as string | null,
        initialMouseMoveToken: null as number | null,
        mouseMoveToken: 0,
        pointerMoveListener: null as EventListener | null,
        shouldDismiss: false,
        hoverSource: null as Element | null,
        visibleSince: 0,
        previewStyles: {} as Record<string, RenderStyle>,
        mediaFrame: null as Readonly<MediaFrame> | null
      };
    },
    async mounted(): Promise<void> {
      console.info('imagePreview.mounted');

      const host = this.$refs.mediaFrameHost as HTMLElement | undefined;

      if (host && core.platform.previews.createMediaFrame) {
        // ^ frozen so vue doesn't try to make it reactive
        this.mediaFrame = Object.freeze(
          core.platform.previews.createMediaFrame(host, {
            loaded: () => this.onMediaLoaded(),
            error: () => this.onMediaError(),
            size: (width, height) => this.onMediaSize(width, height)
          })
        );
      }

      EventBus.$on('imagepreview-dismiss', (eventData: EventBusEvent) => {
        this.dismiss(this.negotiateUrl((eventData.url as string) || ''));
      });

      EventBus.$on('imagepreview-show', (eventData: EventBusEvent) => {
        const url = this.negotiateUrl((eventData.url as string) || '');
        const isInternalPreview =
          CharacterPreviewHelper.FLIST_CHARACTER_PROTOCOL_TESTER.test(url);

        if (
          (!core.state.settings.risingCharacterPreview && isInternalPreview) ||
          (!core.state.settings.risingLinkPreview && !isInternalPreview)
        ) {
          return;
        }

        this.show(url);

        if (this.url === url) {
          const hovered = document.querySelectorAll(':hover');
          this.hoverSource = hovered[hovered.length - 1] ?? null;
        }
      });

      EventBus.$on(
        'imagepreview-toggle-stickyness',
        (eventData: EventBusEvent) => {
          if (!core.state.settings.risingLinkPreview) {
            return;
          }

          const eventUrl = this.negotiateUrl((eventData.url as string) || '');

          if (
            (eventData.force === true || this.url === eventUrl) &&
            this.visible
          ) {
            this.sticky = !this.sticky;

            if (eventData.force) {
              this.hide();
            }
          }
        }
      );

      this.tickInterval = setInterval(() => {
        // i could only replicate #1097 twice intentionally, but this seems to fix it
        if (
          this.url &&
          this.hoverSource &&
          this.hasMouseMovedSince() &&
          !this.hoverSource.matches(':hover')
        )
          this.dismiss(this.url);

        if (
          (this.visible && !this.exitInterval && !this.shouldDismiss) ||
          this.interval
        )
          this.initialMouseMoveToken = this.mouseMoveToken;

        if (
          this.visible &&
          this.shouldDismiss &&
          this.hasMouseMovedSince() &&
          !this.exitInterval &&
          !this.interval
        ) {
          this.debugLog('imagePreview.hide.interval');

          this.hide();
        }

        this.shouldShowSpinner = this.testSpinner();
        this.shouldShowError = this.testError();
      }, 50);

      this.pointerMoveListener = () => {
        this.mouseMoveToken += 1;
      };

      window.addEventListener('pointermove', this.pointerMoveListener, {
        passive: true
      });
    },
    computed: {
      hasMediaFrame(): boolean {
        return !!core.platform.previews.createMediaFrame;
      },
      hasPageText(): boolean {
        return !!(this.page && (this.page.title || this.page.description));
      }
    },
    beforeDestroy(): void {
      this.cancelExitTimer();
      this.cancelTimer();
      if (this.tickInterval) clearInterval(this.tickInterval);
      this.tickInterval = null;
      this.mediaFrame?.destroy();
      this.mediaFrame = null;

      if (!this.pointerMoveListener) {
        return;
      }

      window.removeEventListener('pointermove', this.pointerMoveListener);
      this.pointerMoveListener = null;
    },
    methods: {
      setMouseMovementBaseline(): void {
        this.initialMouseMoveToken = this.mouseMoveToken;
      },
      reRenderStyles(): void {
        this.previewStyles = this.previewManager.renderStyles();
      },
      negotiateUrl(url: string): string {
        const match = url.match(FLIST_PROFILE_MATCH);

        if (!match) {
          return url;
        }

        const characterName = decodeURIComponent(
          match[2].replace(/\+/g, '%20')
        );
        return `flist-character://${normalizeCharacterName(characterName)}`;
      },
      isMediaUrl(url: string): boolean {
        const cleanUrl = url.split('?')[0].toLowerCase();
        const mediaExtensions = [
          '.jpg',
          '.jpeg',
          '.png',
          '.gif',
          '.webp',
          '.avif',
          '.svg',
          '.bmp',
          '.ico',
          '.mp4',
          '.webm',
          '.mov',
          '.mkv',
          '.m4v',
          '.ogv',
          '.m3u8',
          '@jpeg'
        ];

        return (
          mediaExtensions.some(ext => cleanUrl.endsWith(ext)) ||
          cleanUrl.includes('blob:') ||
          cleanUrl.includes('data:image') ||
          cleanUrl.includes('data:video')
        );
      },
      updatePreviewSize(width: number, height: number): void {
        const helper = this.previewManager.getVisiblePreview();

        if (!helper || !helper.reactsToSizeUpdates()) {
          return;
        }

        if (width && height) {
          this.debugLog(
            'imagePreview.size.update',
            width,
            height,
            width / height
          );

          helper.setRatio(width / height);
          this.reRenderStyles();
        }
      },
      hide(): void {
        this.cancelExitTimer();

        this.url = null;
        this.hoverSource = null;
        this.visible = false;

        this.previewManager.hide();

        this.exitUrl = null;
        this.exitInterval = null;

        this.shouldDismiss = false;

        this.sticky = false;

        this.setState('hidden');

        this.reRenderStyles();
      },
      dismiss(initialUrl: string): void {
        const url = initialUrl;

        this.debugLog('imagePreview.dismiss', url);

        if (this.url !== url) return; // simply ignore

        // if (this.debug)
        //    return;

        if (this.sticky) return;

        const due = this.visible
          ? this.MinTimePreviewVisible -
            Math.min(this.MinTimePreviewVisible, Date.now() - this.visibleSince)
          : 0;

        this.cancelTimer();

        if (this.exitInterval) return;

        this.exitUrl = this.url;
        this.shouldDismiss = true;

        this.debugLog(
          'imagePreview.dismiss.execute',
          due,
          this.previewManager.getVisibilityStatus(),
          url
        );

        // This timeout makes the preview window disappear with a slight delay, which helps UX
        // when dealing with situations such as quickly scrolling text that moves the cursor away
        // from the link
        // tslint:disable-next-line no-unnecessary-type-assertion
        this.exitInterval = setTimeout(() => this.hide(), due) as TimerHandle;
      },
      show(initialUrl: string): void {
        const url = initialUrl;

        this.debugLog(
          'imagePreview.show',
          this.previewManager.getVisibilityStatus(),
          this.visible,
          this.hasMouseMovedSince(),
          !!this.interval,
          this.sticky,
          url
        );

        if (this.visible && !this.exitInterval && !this.hasMouseMovedSince()) {
          this.debugLog('imagePreview.show.cancel.visible', 'pointer unmoved');
          return;
        }

        if (this.url === url && (this.visible || this.interval)) {
          this.debugLog('imagePreview.show.cancel.sameUrl', url, this.url);
          return;
        }

        if (this.url && this.sticky && this.visible) {
          this.debugLog('imagePreview.show.cancel.sticky', url);
          return;
        }

        this.debugLog('imagePreview.show.execute', url);

        const due = url === this.exitUrl && this.exitInterval ? 0 : 200;

        this.url = url;
        this.domain = domain(url);

        this.cancelExitTimer();
        this.cancelTimer();

        // This timer makes sure that just by accidentally brushing across a link won't show (blink) the preview
        // -- you actually have to pause on it
        // tslint:disable-next-line no-unnecessary-type-assertion
        this.interval = setTimeout(() => {
          this.debugLog('imagePreview.show.timeout', this.url);

          const helper = this.previewManager.show(
            this.url || undefined,
            this.domain
          );

          this.interval = null;
          this.visible = true;
          this.visibleSince = Date.now();
          this.shouldDismiss = false;

          this.setMouseMovementBaseline();

          this.reRenderStyles();

          if (helper) {
            this.setState(helper.shouldTrackLoading() ? 'loading' : 'loaded');
          } else {
            this.setState('loaded');
          }
        }, due) as TimerHandle;
      },
      hasMouseMovedSince(): boolean {
        if (this.initialMouseMoveToken === null) return true;

        return this.mouseMoveToken !== this.initialMouseMoveToken;
      },
      cancelTimer(): void {
        if (this.interval) clearTimeout(this.interval);

        this.interval = null;
      },
      cancelExitTimer(): void {
        if (this.exitInterval) clearTimeout(this.exitInterval);

        this.exitInterval = null;
      },
      isVisible(): boolean {
        return this.visible;
      },
      getUrl(): string | null {
        return this.url;
      },
      /* isExternalUrl(): boolean {
              // 'f-list.net' is tested here on purpose, because keeps the character URLs from being previewed
              return !((this.domain === 'f-list.net') || (this.domain === 'static.f-list.net'));
          }

          isInternalUrl(): boolean {
              return !this.isExternalUrl();
          }*/
      toggleDevMode(): void {
        this.debug = !this.debug;

        this.previewManager.setDebug(this.debug);

        if (this.debug) {
          const helper = this.previewManager.getVisiblePreview();

          if (helper && helper.usesMediaFrame()) {
            this.getMediaFrame()?.openDevTools?.();
          }
        }
      },
      debugLog(...args: any[]): void {
        if (this.debug) {
          console.log(...args);
        }
      },
      toggleStickyMode(): void {
        this.sticky = !this.sticky;

        if (!this.sticky) this.hide();
      },
      reloadUrl(): void {
        const helper = this.previewManager.getVisiblePreview();

        if (!(helper instanceof ExternalImagePreviewHelper)) {
          return;
        }

        // reloading does a full lookup in case a stale URL was cached and needs to be refetched
        this.setState('loading');
        helper.reload();
      },
      getMediaFrame(): MediaFrame | undefined {
        return this.mediaFrame ?? undefined;
      },
      onMediaLoaded(): void {
        if (this.visible && this.state === 'loading') this.setState('loaded');
      },
      onMediaError(): void {
        if (this.visible) this.setState('error');
      },
      onMediaSize(width: number, height: number): void {
        if (!this.visible) return;

        this.previewStyles = {
          ...this.previewStyles,
          ExternalImagePreviewHelper: {
            ...this.previewStyles.ExternalImagePreviewHelper,
            width: `${width}px`,
            height: `${height}px`
          }
        };
      },
      getCharacterPreview(): any {
        return this.$refs.characterPreview as any;
      },
      reset(): void {
        this.previewManager = createPreviewManager(this);

        this.url = null;
        this.domain = undefined;

        this.sticky = false;
        this.debug = false;

        this.cancelExitTimer();
        this.cancelTimer();

        this.exitUrl = null;

        this.initialMouseMoveToken = null;
        this.mouseMoveToken = 0;
        this.shouldDismiss = false;
        this.visibleSince = 0;
        this.shouldShowSpinner = false;
        this.shouldShowError = false;

        this.setState('hidden');

        this.reRenderStyles();
      },
      setState(state: string): void {
        this.debugLog(
          'imagePreview.state.update',
          state,
          this.visibleSince > 0
            ? `${(Date.now() - this.visibleSince) / 1000}s`
            : ''
        );

        this.state = state;
        this.shouldShowSpinner = this.testSpinner();
        this.shouldShowError = this.testError();
        this.canDebug = this.testDebug();
      },
      testSpinner(): boolean {
        return this.visibleSince > 0
          ? this.state === 'loading' && Date.now() - this.visibleSince > 250
          : false;
      },
      testError(): boolean {
        const helper = this.previewManager.getVisiblePreview();

        if (!helper || !helper.usesMediaFrame()) {
          return false;
        }

        return this.state === 'error';
      },
      testDebug(): boolean {
        const helper = this.previewManager.getVisiblePreview();

        return (
          !!helper &&
          helper.usesMediaFrame() &&
          !!this.getMediaFrame()?.openDevTools
        );
      }
    }
  });
</script>

<style lang="scss">
  @import '~bootstrap/scss/functions';
  @import '~bootstrap/scss/variables';
  @import '~bootstrap/scss/mixins/breakpoints';

  .image-preview-wrapper {
    z-index: 10000;
    display: none;
    position: absolute;
    left: 1rem;
    top: 1rem;
    width: 50%;
    height: 70%;
    pointer-events: none;
    overflow: visible;

    &.visible {
      display: block;
    }

    &.interactive {
      pointer-events: none;

      .image-preview-toolbar,
      .image-preview-external,
      .image-preview-local,
      .character-preview {
        pointer-events: auto;
      }
    }

    .image-preview-external {
      /* position: absolute;
            width: 50%;
            height: 70%;
            top: 0;
            left: 0; */
      width: 100%;
      height: 100%;
      // pointer-events: none;
    }

    .image-preview-local {
      /* position: absolute;
            width: 50%;
            height: 70%;
            top: 0;
            left: 0; */
      width: 100%;
      height: 100%;
      // pointer-events: none;
      background-size: contain;
      background-position: top left;
      background-repeat: no-repeat;
      // background-color: black;
    }

    .image-preview-overlay {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      position: absolute;
      left: 0;
      top: 0;
      margin: 0.5rem;
      width: 20rem;
      z-index: 1000;
    }

    .image-preview-toolbar,
    .image-preview-status {
      -webkit-backdrop-filter: blur(10px);
      backdrop-filter: blur(10px);
      box-shadow: var(--bs-box-shadow-sm);
    }

    .image-preview-toolbar {
      display: flex;
    }

    .image-preview-status {
      height: 7rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: var(--bs-body-color);

      &.image-preview-page {
        height: auto;
        align-items: stretch;
      }

      .image-preview-page-title,
      .image-preview-page-description,
      .image-preview-page-url {
        display: -webkit-box;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .image-preview-page-title,
      .image-preview-page-url {
        -webkit-line-clamp: 2;
      }

      .image-preview-page-description {
        -webkit-line-clamp: 4;
      }

      .spinner-border {
        width: 3.5rem;
        height: 3.5rem;
      }
    }
  }
</style>
