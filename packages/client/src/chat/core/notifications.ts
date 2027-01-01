import { SoundTheme } from '@horizon/client/platform';
import core from './core';
import { Conversation, Notifications as Interface } from './interfaces';
import { addSoundSources } from './sounds';

// Every sound the app can play, named after its entry in a sound theme.
const SOUNDS: ReadonlyArray<string> = [
  'attention',
  'login',
  'logout',
  'modalert',
  'newnote',
  //this isnt really a sound, but it exists so we can play notificatiosn that don't play a sound
  //If this still exists after issue 876 is done, we should be ashamed of ourselves
  'silence'
];

export default class Notifications implements Interface {
  isInBackground = false;
  hasInitialized = false;
  audioElements: HTMLAudioElement[] = [];

  protected shouldNotify(conversation: Conversation): boolean {
    return (
      core.characters.ownCharacter.status !== 'dnd' &&
      (this.isInBackground ||
        conversation !== core.conversations.selectedConversation ||
        core.state.settings.alwaysNotify)
    );
  }

  async notify(
    conversation: Conversation,
    title: string,
    body: string,
    icon: string,
    sound: string
  ): Promise<void> {
    if (!this.shouldNotify(conversation)) return;

    this.playSound(sound);

    if (
      core.state.settings.notifications &&
      window.Notification &&
      Notification.permission === 'granted'
    ) {
      const notification = new Notification(
        title,
        this.getOptions(conversation, body, icon)
      );
      notification.onclick = () => {
        conversation.show();
        window.focus();
        notification.close?.();
      };
      setTimeout(() => notification.close?.(), 5000);
    }
  }

  getOptions(conversation: Conversation, body: string, icon: string) {
    const badge = require(`../assets/ic_notification.png`);

    return {
      body,
      icon: core.state.settings.showAvatars ? icon : undefined,
      badge,
      silent: true,
      data: { key: conversation.key },
      tag: conversation.key,
      renotify: true
    };
  }

  playSound(sound: string): void {
    if (!core.state.settings.playSound) return;

    const audio = document.getElementById(
      `soundplayer-${sound}`
    ) as HTMLAudioElement;
    if (!audio) return;

    // Determine volume override (per-theme per-sound) if present
    const soundTheme = this.getSoundTheme();
    const volume = this.getSoundVolume(soundTheme, sound);

    audio.volume = volume;
    audio.muted = false;
    audio.play().catch(e => console.error(e));
  }

  async initSounds(): Promise<void> {
    const soundTheme = this.getSoundTheme();
    const theme = await this.loadSoundTheme(soundTheme);
    const preloadPromises: Promise<void>[] = [];

    if (this.hasInitialized) {
      //If this isn't the first time we've called this method, we want to clean up our sources.
      this.audioElements.forEach((element: HTMLAudioElement) => {
        element.remove();
      });
      this.audioElements = [];
    }

    for (const sound of SOUNDS) {
      const audio = this.createAudioElement(sound);
      if (!audio) continue;

      addSoundSources(audio, sound, theme);
      // Apply saved volume if available before preloading
      const volume = this.getSoundVolume(soundTheme, sound);
      audio.volume = volume;
      document.body.appendChild(audio);

      preloadPromises.push(this.preloadAudio(audio));
      this.audioElements.push(audio);
    }

    await Promise.all(preloadPromises);
    this.hasInitialized = true;
  }

  alert(message: string): void {
    alert(message);
  }

  private getSoundTheme(): string {
    return core.state.generalSettings?.soundTheme || 'default';
  }

  private async loadSoundTheme(id: string): Promise<SoundTheme | undefined> {
    const themes = await core.platform.themes.getSoundThemes();
    return themes.find(theme => theme.id === id);
  }

  private createAudioElement(sound: string): HTMLAudioElement | null {
    const id = `soundplayer-${sound}`;
    if (document.getElementById(id)) return null;

    const audio = document.createElement('audio');
    audio.preload = 'auto';
    audio.id = id;
    return audio;
  }

  private async preloadAudio(audio: HTMLAudioElement): Promise<void> {
    audio.muted = true;
    try {
      await audio.play();
    } catch (e) {
      console.error('Audio preload failed:', e);
    }
  }

  private getSoundVolume(themeName: string, sound: string): number {
    const volumes = core.state.generalSettings?.soundThemeSoundVolumes;
    const volume = volumes?.[themeName]?.[sound] ?? 1;
    return Math.max(0, Math.min(1, volume));
  }

  async requestPermission(): Promise<void> {
    if (window.Notification) {
      await Notification.requestPermission();
    }
  }
}
