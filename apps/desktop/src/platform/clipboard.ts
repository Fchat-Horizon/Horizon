import { ipcRenderer } from 'electron';

export function writeText(text: string): Promise<void> {
  return ipcRenderer.invoke('clipboard-write-text', text);
}

export function writeLink(title: string, url: string): Promise<void> {
  return ipcRenderer.invoke('clipboard-write-link', title, url);
}
