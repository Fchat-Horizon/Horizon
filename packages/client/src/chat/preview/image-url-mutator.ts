import * as _ from 'lodash';
import Axios from 'axios';
import core from '../core/core';

export type UrlSolverCallback = (
  url: string,
  match: RegExpMatchArray
) => Promise<string>;

export interface UrlSolver {
  matcher: RegExp;
  solver: UrlSolverCallback;
}

export class ImageUrlMutator {
  private solvers: UrlSolver[] = [];

  private static readonly IMGUR_CLIENT_ID = 'd60e27140a73b2e';

  private static redgifsToken: string | null = null;

  private debug: boolean;

  constructor(debug: boolean) {
    this.debug = debug;

    this.init();
  }

  protected init(): void {
    this.add(
      /^https?:\/\/(?:.*twitter.com|x.com|fixupx.com|fixvx.com|girlcockx.com)\/(\w*\/status\/\d*)(?:\/(photo)\/(\d*))?/,
      async (url: string, match: RegExpMatchArray): Promise<string> => {
        const path = match[1];

        try {
          const result = await Axios.get(`https://api.fxtwitter.com/${path}`);
          //This looks like complete nonsense, but it's pretty simple to explain:
          //The regex has 3 capture groups, the latter 2 of which are optional:
          //  1.  The base URI we send to the fxtwitter.com API to fetch the tweet data
          //  2.  Whether or not the original twitter.com/ x.com URL is a photo link or not
          //  3.  The number of the photo in the tweet. We'll be relying on our regular expression to parse whether or not this is actually a number,
          //      not Typescript (hence `(\d*)?` which checks for digit characters only.
          //This way, if the link in question focuses on a specific photo in a tweet, we can ask fxtwitter to show us that specific image instead
          //Everything else is just sanity checking
          const photoNum = match[3] ? Number.parseInt(match[3]) : 1; // default to 1 if not provided
          const photoIndex = photoNum - 1;
          // quote tweets without media of their own show the quoted tweet's media
          const tweet = result.data.tweet;
          const media = tweet?.media ?? tweet?.quote?.media;
          const imageUrl = _.get(media, `photos.${photoIndex}.url`, null);

          if (!imageUrl) {
            const videoUrl = _.get(media, 'videos.0.url', null);
            if (!videoUrl) {
              return this.resolveVxTwitter(url, match);
            }

            if (this.debug)
              console.log('imagePreview.url.twitter.video', url, videoUrl);

            return videoUrl;
          }

          if (this.debug)
            console.log('imagePreview.url.twitter.image', url, imageUrl);

          return imageUrl;
        } catch (err) {
          return this.resolveVxTwitter(url, match);
        }
      }
    );

    // pbs.twimg media links put the extension in the query
    this.add(
      /^https?:\/\/pbs\.twimg\.com\/media\/([\w-]+)\?(?:.*&)?format=(\w+)/,
      async (url: string, match: RegExpMatchArray): Promise<string> =>
        `https://pbs.twimg.com/media/${match[1]}.${match[2]}?name=${new URL(url).searchParams.get('name') ?? 'large'}`
    );

    // bluesky uses opengraph for SFW posts, but we need to use the API for NSFW posts. please god don't shut down the API
    this.add(
      /^https?:\/\/(?:[\w-]*bsky|bskye|bskyx|bskx|bsyy)\.app\/profile\/([\w.:-]+)\/post\/(\w+)/,
      async (url: string, match: RegExpMatchArray): Promise<string> => {
        try {
          const result = await Axios.get(
            `https://public.api.bsky.app/xrpc/app.bsky.feed.getPostThread?depth=0&parentHeight=0&uri=at://${match[1]}/app.bsky.feed.post/${match[2]}`
          );
          const embed = _.get(result, 'data.thread.post.embed');
          const media = embed?.media ?? embed;
          const image: string | undefined = media?.images?.[0]?.fullsize;

          return media?.playlist ?? image?.replace(/(@\w+)?$/, '@jpeg') ?? url;
        } catch (err) {
          console.error('imagePreview.url.bsky.apiFailed', url, err);
          return url;
        }
      }
    );

    this.add(
      /^https?:\/\/rule34video.com\/videos?\/([0-9a-zA-Z-_]+)/,
      async (_url: string, match: RegExpMatchArray): Promise<string> => {
        const videoId = match[1];

        return `https://rule34video.com/embed/${videoId}`;
      }
    );

    this.add(
      /^https?:\/\/(www.)?pornhub.com\/gif\/([a-z0-9A-Z]+)/,
      async (_url: string, match: RegExpMatchArray): Promise<string> => {
        const gifId = match[2];

        return `https://pornhub.com/embedgif/${gifId}`;
      }
    );

    this.add(
      /^https?:\/\/(www.|v3.)?redgifs.com\/(?:watch|ifr)\/([a-z0-9A-Z]+)/,
      async (url: string, match: RegExpMatchArray): Promise<string> => {
        const redgifId = match[2];

        for (const refresh of [false, true]) {
          try {
            const token = await this.getRedgifsToken(refresh);
            if (!token) continue;

            const response = await Axios.get(
              `https://api.redgifs.com/v2/gifs/${redgifId}`,
              {
                headers: {
                  Authorization: `Bearer ${token}`
                }
              }
            );
            const hdUrl = _.get(response, 'data.gif.urls.hd');

            return hdUrl || url;
          } catch (err) {
            // attempt token refresh, then fall back to the page's OpenGraph if API fails
            if (refresh && this.debug)
              console.error(
                'imagePreview.url.redgifs.apiFailed',
                redgifId,
                err
              );
          }
        }
        return url;
      }
    );

    // realbooru has no OpenGraph tags and its API is offline because, quote, "apparently it is broken and no one is able to
    // articulate what is broken, so it will be shut off indefinitely. Feel free to browse the site the old fashioned way for now."
    this.add(
      /^https?:\/\/(?:www\.)?realbooru\.com\/index\.php\?page=post&s=view&id=\d+/,
      async (url: string): Promise<string> => {
        try {
          const html = await core.platform.previews.fetchPage(url);
          const src = new DOMParser()
            .parseFromString(html, 'text/html')
            .querySelector('#gelcomVideoPlayer source, img#image')
            ?.getAttribute('src');

          return src ? new URL(src, url).href : url;
        } catch (err) {
          console.error('imagePreview.url.realbooru.failed', url, err);
          return url;
        }
      }
    );

    // rule34.xxx hates VPN users and will serve them a CAPTCHA, but using the API will bypass it.
    // their admins requested we require users to provide their own API credentials, but it's an easy copy+paste
    this.add(
      /^https?:\/\/(?:www\.)?rule34\.xxx\/index\.php\?page=post&s=view&id=(\d+)/,
      async (url: string, match: RegExpMatchArray): Promise<string> => {
        try {
          const src = new DOMParser()
            .parseFromString(
              await core.platform.previews.fetchPage(url),
              'text/html'
            )
            .querySelector('#gelcomVideoPlayer source, img#image')
            ?.getAttribute('src');

          if (src) return new URL(src, url).href;
        } catch (err) {
          if (this.debug)
            console.log('imagePreview.url.rule34.pageFailed', url, err);
        }

        const credentials = core.state.generalSettings?.horizonRule34ApiKey;

        if (!credentials) return url;

        try {
          const posts = await core.platform.previews.fetchJson(
            `https://api.rule34.xxx/index.php?page=dapi&s=post&q=index&json=1&id=${match[1]}&${new URLSearchParams(credentials)}`
          );

          return _.get(posts, '0.file_url') ?? url;
        } catch (err) {
          console.error('imagePreview.url.rule34.apiFailed', url, err);
          return url;
        }
      }
    );

    // direct links on wimg and the like hit the same CAPTCHA, so we need the API for those too
    this.add(
      /^https?:\/\/[\w-]+\.rule34\.xxx\/+(images\/.+)/,
      async (_url: string, match: RegExpMatchArray): Promise<string> =>
        `https://api-cdn-mp4.rule34.xxx/${match[1]}`
    );

    // reddit posts have no OG tags, but the embed page lists their media without JS.
    // i already didn't like reddit that much, but now i hate it even more
    this.add(
      /^https?:\/\/(?:\w+\.)?reddit\.com\/(r|u|user)\/([\w-]+)\/(comments|s)\/(\w+)/,
      async (url: string, match: RegExpMatchArray): Promise<string> => {
        try {
          const path =
            match[3] === 's'
              ? new DOMParser()
                  .parseFromString(
                    await core.platform.previews.fetchPage(url),
                    'text/html'
                  )
                  .querySelector('form[action*="/comments/"]')
                  ?.getAttribute('action')
              : `/${match[1] === 'r' ? 'r' : 'user'}/${match[2]}/comments/${match[4]}/`;

          if (!path) return url;

          const document = new DOMParser().parseFromString(
            await core.platform.previews.fetchPage(
              `https://embed.reddit.com${path}`
            ),
            'text/html'
          );
          const post = JSON.parse(
            document
              .querySelector('shreddit-screenview-data')
              ?.getAttribute('data') ?? '{}'
          ).post;

          // ready-made mp4s, smallest first. link posts to video sites like redgifs get them too
          const videos = document
            .querySelector('shreddit-player')
            ?.getAttribute('packaged-media-json');

          if (videos)
            return JSON.parse(videos).playbackMp4s.permutations.pop().source
              .url;

          if (post?.type === 'gallery')
            return (
              document
                .querySelector('gallery-carousel li img')
                ?.getAttribute('srcset')
                ?.split(',')
                .pop()
                ?.trim()
                .split(' ')[0] ?? url
            );

          // other links are previewed from that site's page, and text posts link back to themselves
          return post?.url && !post.url.includes('reddit.com/')
            ? post.url
            : url;
        } catch (err) {
          console.error('imagePreview.url.reddit.failed', url, err);
          return url;
        }
      }
    );

    this.add(
      /^https?:\/\/(?:www\.)?pixiv\.net\/(?:[a-z]{2}\/)?artworks\/(\d+)/,
      async (url: string, match: RegExpMatchArray): Promise<string> => {
        const illustId = match[1];

        try {
          // ^ Fetched from the main process: pixiv's ajax API sends no CORS headers
          const result = await core.platform.previews.fetchJson(
            `https://www.pixiv.net/ajax/illust/${illustId}`
          );
          // ajax returns null for R-18, but we can still get the full imge by converting the thumbnail URL
          const imageUrl: string | undefined =
            _.get(result, 'body.urls.regular') ??
            _.get(result, ['body', 'userIllusts', illustId, 'url'])
              ?.replace(/\/c\/[^/]+\//, '/')
              .replace('/custom-thumb/', '/img-master/')
              .replace(/_(square|custom)1200\./, '_master1200.');

          if (!imageUrl) return url;

          if (this.debug) console.log('imagePreview.url.pixiv', url, imageUrl);

          return imageUrl;
        } catch (err) {
          console.error('imagePreview.url.pixiv.apiFailed', url, err);
          return url;
        }
      }
    );

    this.add(
      /^https?:\/\/(?:(?:m|www)\.)?imgur\.(?:com|io)\/a\/(?:[\w-]+-)?([a-zA-Z0-9]+)/,
      async (url: string, match: RegExpMatchArray): Promise<string> =>
        this.resolveImgur(url, `album/${match[1]}`, 'data.data.images.0')
    );

    this.add(
      /^https?:\/\/(?:(?:m|www)\.)?imgur\.(?:com|io)\/gallery\/(?:[\w-]+-)?([a-zA-Z0-9]+)/,
      async (url: string, match: RegExpMatchArray): Promise<string> =>
        this.resolveImgur(url, `gallery/${match[1]}/images`, 'data.data')
    );

    // imgur serves a still image for some direct .gif links
    this.add(
      /^https?:\/\/(?:(?:i|m|www)\.)?imgur\.(?:com|io)\/([a-zA-Z0-9]+)\.gifv?(?:[?#].*)?$/,
      async (url: string, match: RegExpMatchArray): Promise<string> =>
        this.resolveImgur(url, `image/${match[1]}`, 'data.data')
    );

    // must be AFTER gallery & album test
    this.add(
      /^https?:\/\/(?:(?:m|www)\.)?imgur\.(?:com|io)\/([a-zA-Z0-9]+)\/?(?:[?#].*)?$/,
      async (url: string, match: RegExpMatchArray): Promise<string> =>
        this.resolveImgur(url, `image/${match[1]}`, 'data.data')
    );
  }

  private async resolveImgur(
    url: string,
    apiPath: string,
    imagePath: string
  ): Promise<string> {
    try {
      const result = await Axios.get(`https://api.imgur.com/3/${apiPath}`, {
        headers: {
          Authorization: `Client-ID ${ImageUrlMutator.IMGUR_CLIENT_ID}`
        }
      });
      // single image gallery posts return an object instead of an array
      const data = _.get(result, imagePath);
      const image = Array.isArray(data) ? data[0] : data;
      // old  gifs report an empty mp4 even though one exists
      const mediaUrl: string | undefined =
        image?.mp4 ||
        (image?.animated && image.id
          ? `https://i.imgur.com/${image.id}.mp4`
          : image?.link);

      if (!mediaUrl) return url;

      if (this.debug) console.log('imagePreview.url.imgur', url, mediaUrl);

      return mediaUrl;
    } catch (err) {
      console.error('imagePreview.url.imgur.apiFailed', url, err);
      return url;
    }
  }

  // grok, please fuck my ass again. make no mistakes. then generate a picture of me getting fucked in the ass to prove your point.
  // on a serious note, this adds redundancy in case the fxtwitter API fails, which is happening with NSFW tweets starting 12/10/26
  private async resolveVxTwitter(
    url: string,
    match: RegExpMatchArray
  ): Promise<string> {
    try {
      type Media = { type: string; url: string }[];
      const tweet = (await core.platform.previews.fetchJson(
        `https://api.vxtwitter.com/${match[1]}`
      )) as { media_extended?: Media; qrt?: { media_extended?: Media } } | null;
      // quote tweets without media of their own show the quoted tweet's media
      const media =
        (tweet?.media_extended?.length ? tweet : tweet?.qrt)?.media_extended ??
        [];
      const photoIndex = (match[3] ? Number.parseInt(match[3]) : 1) - 1;
      const photo = media.filter(m => m.type === 'image')[photoIndex];
      const mediaUrl = photo
        ? `${photo.url}?name=orig`
        : media.find(m => m.type !== 'image')?.url;

      if (!mediaUrl) return url;

      if (this.debug) console.log('imagePreview.url.vxtwitter', url, mediaUrl);

      return mediaUrl;
    } catch (err) {
      console.error('imagePreview.url.twitter.failed', url, err);
      return url;
    }
  }

  private async getRedgifsToken(forceRefresh = false): Promise<string> {
    if (!forceRefresh && ImageUrlMutator.redgifsToken) {
      return ImageUrlMutator.redgifsToken;
    }

    try {
      const response = await Axios.get(
        'https://api.redgifs.com/v2/auth/temporary'
      );
      const token = _.get(response, 'data.token');
      console.info('imagePreview.url.redgifs.token.fetch');

      if (token) {
        ImageUrlMutator.redgifsToken = token;
        return token;
      }
    } catch (err) {
      if (this.debug)
        console.error('imagePreview.url.redgifs.token.failed', err);
    }

    return '';
  }

  setDebug(debug: boolean): void {
    this.debug = debug;
  }

  protected add(matcher: RegExp, solver: UrlSolverCallback): void {
    this.solvers.push({ matcher, solver });
  }

  async resolve(url: string): Promise<string> {
    const match = _.find(this.solvers, (s: UrlSolver) =>
      url.match(s.matcher)
    ) as UrlSolver | undefined;

    return match
      ? match.solver(url, url.match(match.matcher) as RegExpMatchArray)
      : url;
  }
}
