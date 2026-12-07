import { ImageUrlMutator } from '../image-url-mutator';
import { ImagePreviewHelper } from './helper';
import * as _ from 'lodash';
import core from '../../core';

export interface PreviewPage {
  mediaUrl?: string;
  // og:video URLs sometimes have no file extension to tell them apart
  video?: boolean;
  source?: string;
  title?: string;
  description?: string;
}

export class ExternalImagePreviewHelper extends ImagePreviewHelper {
  protected urlMutator = new ImageUrlMutator(this.parent.debug);

  protected getPageText(
    document: Document,
    selectors: string[]
  ): string | undefined {
    for (const selector of selectors) {
      const element = document.querySelector(selector);
      const text = (
        element?.getAttribute('content') ?? element?.textContent
      )?.trim();

      if (text) return text;
    }

    return undefined;
  }

  // age gates and login walls are usually titled with just the site's name. we don't need to show those
  protected isSiteName(
    title: string,
    document: Document,
    url: string
  ): boolean {
    const name = title.toLowerCase().replace(/[^a-z0-9]/g, '');

    return (
      title === this.getPageText(document, ['meta[property="og:site_name"]']) ||
      new URL(url).hostname
        .split('.')
        .some(label => label.replace(/-/g, '') === name)
    );
  }

  protected getOpenGraphMedia(
    document: Document,
    sourceUrl: string
  ): PreviewPage {
    const videoType = document
      .querySelector('meta[property="og:video:type"]')
      ?.getAttribute('content');
    // * YouTube and others publish an embed page as og:video (type text/html)
    const videoIsMedia = !videoType || videoType.startsWith('video/');
    const videoSelectors = videoIsMedia
      ? [
          'meta[property="og:video:secure_url"]',
          'meta[property="og:video:url"]',
          'meta[property="og:video"]'
        ]
      : [];

    for (const selector of [
      ...videoSelectors,
      'meta[property="og:image"]',
      'meta[name="twitter:image" i]'
    ]) {
      const content = document.querySelector(selector)?.getAttribute('content');

      if (!content) continue;

      try {
        const mediaUrl = new URL(content, sourceUrl);

        if (mediaUrl.protocol === 'http:' || mediaUrl.protocol === 'https:') {
          return {
            mediaUrl: mediaUrl.href,
            video:
              videoSelectors.includes(selector) || this.isVideo(mediaUrl.href)
          };
        }
      } catch (err) {
        if (this.debug) console.warn('imagePreview.url.invalid', content);
      }
    }

    return {};
  }

  private static readonly RESOLVED_CACHE_LIMIT = 200;

  // some links will expire after a certain period of time, so we only hold it in cache for an hour
  private static readonly RESOLVED_CACHE_TTL = 60 * 60 * 1000;

  private resolvedPages = new Map<
    string,
    { page: PreviewPage; time: number }
  >();

  protected async resolvePage(url: string): Promise<PreviewPage> {
    const cached = this.resolvedPages.get(url);

    if (cached) {
      if (
        Date.now() - cached.time <
        ExternalImagePreviewHelper.RESOLVED_CACHE_TTL
      ) {
        return cached.page;
      }

      this.resolvedPages.delete(url);
    }

    // solvers can hand off to another site's page (reddit link posts > redgifs). we need to pass on the referer
    const resolved = await this.urlMutator.resolve(url);
    const page = {
      ...(await this.resolvePreviewPage(resolved)),
      source: this.parent.isMediaUrl(resolved) ? url : resolved
    };

    // a page without media may be behind an age gate or login wall that clears later
    if (!page.mediaUrl) return page;

    if (
      this.resolvedPages.size >= ExternalImagePreviewHelper.RESOLVED_CACHE_LIMIT
    ) {
      const oldest = this.resolvedPages.keys().next().value;

      if (oldest !== undefined) this.resolvedPages.delete(oldest);
    }

    this.resolvedPages.set(url, { page, time: Date.now() });

    return page;
  }

  protected async resolvePreviewPage(url: string): Promise<PreviewPage> {
    if (this.parent.isMediaUrl(url))
      return { mediaUrl: url, video: this.isVideo(url) };

    const document = new DOMParser().parseFromString(
      await core.platform.fetchPreviewPage(url),
      'text/html'
    );

    const title = this.getPageText(document, [
      'meta[property="og:title"]',
      'meta[name="twitter:title" i]',
      'title'
    ]);

    return {
      ...this.getOpenGraphMedia(document, url),
      title:
        title && !this.isSiteName(title, document, url) ? title : undefined,
      description: this.getPageText(document, [
        'meta[property="og:description"]',
        'meta[name="twitter:description" i]',
        'meta[name="description" i]'
      ])
    };
  }

  protected isVideo(mediaUrl: string): boolean {
    return /\.(mp4|webm|mov|mkv|m4v|ogv|m3u8)$/i.test(
      new URL(mediaUrl).pathname
    );
  }

  // Media hosts like imgur redirect to their full page when the media URL is loaded as a document
  protected getPreviewPage(mediaUrl: string, video: boolean): string {
    const src = mediaUrl.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    const media = video
      ? `<video src="${src}" autoplay loop muted></video>`
      : `<img src="${src}">`;
    const html =
      '<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src http: https:; media-src http: https:; style-src \'unsafe-inline\'">' +
      '<style>body{margin:0;overflow:hidden}img,video{display:block;max-width:100vw;max-height:100vh}</style>' +
      media;

    return `data:text/html;charset=utf-8,${encodeURIComponent(html)}`;
  }

  hide(): void {
    const wasVisible = this.visible;

    if (this.parent.debug) console.log('imagePreview.webview.hide');

    if (wasVisible) {
      const webview = this.parent.getWebview();

      // tslint:disable-next-line:no-floating-promises
      webview.stop();

      webview.loadURL('about:blank').catch((err: any) => {
        console.warn('imagePreview.webview.hide.loadFailed', err);
      });

      this.visible = false;
    }
  }

  reload(): void {
    if (!this.url) return;

    this.resolvedPages.delete(this.url);
    this.show(this.url);
  }

  getName(): string {
    return 'ExternalImagePreviewHelper';
  }

  reactsToSizeUpdates(): boolean {
    return true;
  }

  shouldTrackLoading(): boolean {
    return true;
  }

  usesWebView(): boolean {
    return true;
  }

  setDebug(debug: boolean): void {
    this.debug = debug;

    this.urlMutator.setDebug(debug);
  }

  show(url: string | undefined): void {
    const webview = this.parent.getWebview();

    if (!this.parent) {
      throw new Error('Empty parent v2');
    }

    if (!webview) {
      throw new Error('Empty webview!');
    }

    if (!url) {
      throw new Error('Empty URL!');
    }

    this.url = url;
    this.visible = true;
    this.parent.page = null;

    try {
      this.ratio = null;

      webview.stop();
      webview.setAudioMuted(true);

      // Broken promise chain on purpose
      // tslint:disable-next-line:no-floating-promises
      void this.resolvePage(url)
        .then(async (page: PreviewPage) => {
          if (this.url !== url || !this.visible) return;

          this.parent.page = page;

          const { mediaUrl, video = false } = page;

          if (!mediaUrl) {
            this.parent.setState('error');
            return;
          }

          if (this.debug)
            console.log(
              'imagePreview.webview.load',
              mediaUrl,
              this.url,
              webview.getURL()
            );

          webview.stop();

          // video controls show their own loading indicator once the page is up
          if (video) {
            webview.addEventListener(
              'dom-ready',
              () => {
                if (
                  this.url === url &&
                  this.visible &&
                  this.parent.state === 'loading'
                )
                  this.parent.setState('loaded');
              },
              { once: true }
            );
          }

          try {
            // CDNs like phncdn and pximg reject media without the source page as Referer
            await webview.loadURL(this.getPreviewPage(mediaUrl, video), {
              baseURLForDataURL: page.source ?? url
            });
          } catch (err) {
            const previewLoaded = this.parent.state === 'loaded';

            if (previewLoaded) {
              console.log('imagePreview.webview.loadCancelled', err);
            } else {
              console.warn('imagePreview.webview.loadFailed', err);
            }

            if (this.url === url && this.visible && !previewLoaded) {
              this.parent.setState('error');
            }

            return;
          }

          webview.setAudioMuted(true);
        })
        .catch((err: any) => {
          console.warn('imagePreview.url.resolveFailed', err);

          if (this.url === url && this.visible) {
            this.parent.setState('error');
          }
        });

      // }
    } catch (err) {
      console.error('imagePreview.webview.reuseFailed', err);
    }
  }

  match(domainName: string | undefined, url: string | undefined): boolean {
    if (!domainName || !url) {
      return false;
    }

    return (
      ImagePreviewHelper.HTTP_TESTER.test(url) &&
      !(domainName === 'f-list.net' || domainName === 'static.f-list.net')
    );
  }

  renderStyle(): Record<string, any> {
    return this.isVisible()
      ? _.merge({ display: 'flex' }, this.determineScalingRatio())
      : { display: 'none' };
  }
}
