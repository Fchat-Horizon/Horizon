import { ImageUrlMutator } from '../image-url-mutator';
import { ImagePreviewHelper } from './helper';
import * as _ from 'lodash';
import core from '../../core';

export class ExternalImagePreviewHelper extends ImagePreviewHelper {
  protected urlMutator = new ImageUrlMutator(this.parent.debug);

  protected getOpenGraphMediaUrl(
    html: string,
    sourceUrl: string
  ): string | undefined {
    const document = new DOMParser().parseFromString(html, 'text/html');
    const videoType = document
      .querySelector('meta[property="og:video:type"]')
      ?.getAttribute('content');
    // * YouTube and others publish an embed page as og:video (type text/html)
    const videoIsMedia = !videoType || videoType.startsWith('video/');
    const selectors = [
      ...(videoIsMedia
        ? [
            'meta[property="og:video:secure_url"]',
            'meta[property="og:video:url"]',
            'meta[property="og:video"]'
          ]
        : []),
      'meta[property="og:image"]',
      'meta[name="twitter:image"]'
    ];

    for (const selector of selectors) {
      const content = document.querySelector(selector)?.getAttribute('content');

      if (!content) continue;

      try {
        const mediaUrl = new URL(content, sourceUrl);

        if (mediaUrl.protocol === 'http:' || mediaUrl.protocol === 'https:') {
          return mediaUrl.href;
        }
      } catch (err) {
        if (this.debug) console.warn('imagePreview.url.invalid', content);
      }
    }

    return undefined;
  }

  private static readonly RESOLVED_CACHE_LIMIT = 200;

  // some links will expire after a certain period of time, so we only hold it in cache for an hour
  private static readonly RESOLVED_CACHE_TTL = 60 * 60 * 1000;

  private resolvedMediaUrls = new Map<
    string,
    { mediaUrl: string; time: number }
  >();

  protected async resolveMediaUrl(url: string): Promise<string> {
    const cached = this.resolvedMediaUrls.get(url);

    if (cached) {
      if (
        Date.now() - cached.time <
        ExternalImagePreviewHelper.RESOLVED_CACHE_TTL
      ) {
        return cached.mediaUrl;
      }

      this.resolvedMediaUrls.delete(url);
    }

    const mediaUrl = await this.resolvePreviewMediaUrl(
      await this.urlMutator.resolve(url)
    );

    if (
      this.resolvedMediaUrls.size >=
      ExternalImagePreviewHelper.RESOLVED_CACHE_LIMIT
    ) {
      const oldest = this.resolvedMediaUrls.keys().next().value;

      if (oldest !== undefined) this.resolvedMediaUrls.delete(oldest);
    }

    this.resolvedMediaUrls.set(url, { mediaUrl, time: Date.now() });

    return mediaUrl;
  }

  protected async resolvePreviewMediaUrl(url: string): Promise<string> {
    if (this.parent.isMediaUrl(url)) return url;

    const html = await core.platform.fetchPreviewPage(url);
    const mediaUrl = this.getOpenGraphMediaUrl(html, url);

    if (!mediaUrl) {
      throw new Error('No OpenGraph media found');
    }

    return mediaUrl;
  }

  // Media hosts like imgur redirect to their full page when the media URL is loaded as a document
  protected getPreviewPage(mediaUrl: string): string {
    const src = mediaUrl.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    const media = /\.(mp4|webm|mov|m4v|ogv|m3u8)$/i.test(
      new URL(mediaUrl).pathname
    )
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

    try {
      this.ratio = null;

      webview.stop();
      webview.setAudioMuted(true);

      // Broken promise chain on purpose
      // tslint:disable-next-line:no-floating-promises
      void this.resolveMediaUrl(url)
        .then(async (mediaUrl: string) => {
          if (this.url !== url || !this.visible) return;

          if (this.debug)
            console.log(
              'imagePreview.webview.load',
              mediaUrl,
              this.url,
              webview.getURL()
            );

          webview.stop();

          try {
            // CDNs like phncdn and pximg reject media without the source page as Referer
            await webview.loadURL(this.getPreviewPage(mediaUrl), {
              baseURLForDataURL: url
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
