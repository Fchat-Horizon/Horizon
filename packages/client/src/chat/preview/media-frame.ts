/**
 * What a link preview asks a media frame to show.
 */
export interface MediaFrameRequest {
  /** Direct URL of the image or video. */
  mediaUrl: string;
  /** Whether `mediaUrl` is a video. og:video URLs sometimes have no file extension to tell them apart. */
  video: boolean;
  /** The page the media was found on, for hosts that check the referer. */
  referrer: string;
}

/**
 * The platform-specific surface that shows a link preview's media. Everything before
 * it (resolving the link, parsing the page, caching) is shared.
 */
export interface MediaFrame {
  /**
   * Shows the given media, replacing whatever was shown before.
   * @returns A promise that rejects if the load was refused or cancelled.
   */
  load(request: MediaFrameRequest): Promise<void>;
  /** Stops any load in progress and shows nothing. */
  clear(): void;
  /** Removes the frame from its container and stops all reporting. */
  destroy(): void;
  /** Opens developer tools for the frame, where the platform has them. */
  openDevTools?(): void;
}

/**
 * What a media frame reports back about the current load.
 */
export interface MediaFrameEvents {
  /** The media arrived and is showing. */
  loaded(): void;
  /** The media failed to load. */
  error(): void;
  /** The CSS pixel size the media is shown at. */
  size(width: number, height: number): void;
}
