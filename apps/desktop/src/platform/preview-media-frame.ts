import * as electron from 'electron';
import {
  MediaFrame,
  MediaFrameEvents,
  MediaFrameRequest
} from '../../../../packages/client/src/chat/preview/media-frame';

interface DidFailLoadEvent extends Event {
  errorCode: number;
  errorDescription: string;
  isMainFrame: boolean;
}

const ERR_ABORTED = -3;

// Media hosts like imgur redirect to their full page when the media URL is loaded as a document
function buildPage(mediaUrl: string, video: boolean): string {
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

export function createPreviewMediaFrame(
  container: HTMLElement,
  events: MediaFrameEvents
): MediaFrame {
  const webview = document.createElement('webview');

  // ! these have to be set before it's attached, electron ignores them after
  webview.setAttribute('src', 'about:blank');
  webview.setAttribute(
    'webpreferences',
    'contextIsolation,sandbox,disableDialogs,webSecurity,javascript=no'
  );
  webview.setAttribute('partition', 'persist:adblocked');
  webview.style.width = '100%';
  webview.style.height = '100%';

  let active = false;
  let generation = 0;
  let video = false;

  const isOwnContents = (webContentsId: number): boolean => {
    try {
      return webContentsId === webview.getWebContentsId();
    } catch {
      // * this throws until the webview is attached
      return false;
    }
  };

  webview.addEventListener('did-finish-load', () => {
    // ! clear()'s about:blank can finish after the next load() already started
    if (active && webview.getURL().startsWith('data:')) events.loaded();
  });

  // video controls show their own loading indicator once the page is up
  webview.addEventListener('dom-ready', () => {
    if (active && video && webview.getURL().startsWith('data:'))
      events.loaded();
  });

  webview.addEventListener('did-fail-load', (event: Event) => {
    const e = event as DidFailLoadEvent;

    if (active && e.isMainFrame && e.errorCode !== ERR_ABORTED) events.error();
  });

  const onMediaResponse = (
    _event: electron.IpcRendererEvent,
    webContentsId: number,
    ok: boolean
  ): void => {
    if (!active || !isOwnContents(webContentsId)) return;

    if (ok) events.loaded();
    else events.error();
  };

  const onMediaSize = (
    _event: electron.IpcRendererEvent,
    webContentsId: number,
    width: number,
    height: number
  ): void => {
    if (active && isOwnContents(webContentsId)) events.size(width, height);
  };

  electron.ipcRenderer.on('preview-media-response', onMediaResponse);
  electron.ipcRenderer.on('preview-media-size', onMediaSize);
  container.appendChild(webview);

  return {
    async load({ mediaUrl, video: isVideo, referrer }: MediaFrameRequest) {
      const current = ++generation;

      active = true;
      video = isVideo;
      webview.stop();
      webview.setAudioMuted(true);

      try {
        // CDNs like phncdn and pximg reject media without the source page as Referer
        await webview.loadURL(buildPage(mediaUrl, isVideo), {
          baseURLForDataURL: referrer
        });
      } catch (err) {
        if (generation !== current) return;

        throw err;
      }

      webview.setAudioMuted(true);
    },
    clear(): void {
      generation++;
      active = false;
      webview.stop();
      webview.loadURL('about:blank').catch(() => undefined);
    },
    destroy(): void {
      generation++;
      active = false;
      electron.ipcRenderer.removeListener(
        'preview-media-response',
        onMediaResponse
      );
      electron.ipcRenderer.removeListener('preview-media-size', onMediaSize);
      webview.remove();
    },
    openDevTools(): void {
      webview.openDevTools();
    }
  };
}
