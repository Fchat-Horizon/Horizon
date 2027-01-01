import { SoundTheme } from '@horizon/client/platform';

/** The audio formats we can play, and the file extension each one uses. */
const AUDIO_FORMATS: Record<string, string> = {
  ogg: 'ogg',
  mpeg: 'mp3',
  wav: 'wav'
};

/**
 * Adds a sound's files to an audio element, one source per available format.
 * @param audio The element to add the sources to.
 * @param sound The name of the sound, e.g., `attention`.
 * @param theme The theme to take the sound from. The built-in sound is used if
 * this is left out, or if the theme doesn't have the sound.
 */
export function addSoundSources(
  audio: HTMLAudioElement,
  sound: string,
  theme?: SoundTheme
): void {
  const addSource = (format: string, url: string) => {
    const source = document.createElement('source');
    source.type = `audio/${format}`;
    source.src = url;
    audio.appendChild(source);
  };

  const themedSound = theme?.sounds[sound];
  if (theme && themedSound) {
    for (const format of [theme.formats.preferred, ...theme.formats.fallback]) {
      const extension = AUDIO_FORMATS[format];
      if (extension)
        addSource(
          format,
          `./sound-themes/${theme.id}/${themedSound}.${extension}`
        );
    }
    return;
  }

  for (const [format, extension] of Object.entries(AUDIO_FORMATS)) {
    try {
      addSource(format, require(`../assets/${sound}.${extension}`));
    } catch (error) {
      console.warn(
        `Failed to load fallback sound: ${sound}.${extension}`,
        error
      );
    }
  }
}
