import { ImagePreviewHelper } from './helper';

export class LocalImagePreviewHelper extends ImagePreviewHelper {
  hide(): void {
    this.visible = false;
    this.url = undefined;
    this.ratio = null;
  }

  getName(): string {
    return 'LocalImagePreviewHelper';
  }

  show(url: string | undefined): void {
    this.visible = true;
    this.url = url;
    this.ratio = null;

    if (url) {
      const img = new Image();
      img.onload = () => {
        if (this.url === url && img.naturalWidth && img.naturalHeight) {
          this.parent.updatePreviewSize(img.naturalWidth, img.naturalHeight);
        }
      };
      img.src = url;
    }
  }

  reactsToSizeUpdates(): boolean {
    return true;
  }

  shouldTrackLoading(): boolean {
    return false;
  }

  usesMediaFrame(): boolean {
    return false;
  }

  match(domainName: string | undefined, url: string | undefined): boolean {
    if (!domainName || !url) {
      return false;
    }

    return (
      ImagePreviewHelper.HTTP_TESTER.test(url) &&
      (domainName === 'f-list.net' || domainName === 'static.f-list.net')
    );
  }

  renderStyle(): Record<string, any> {
    return this.isVisible()
      ? {
          backgroundImage: `url(${this.getUrl()})`,
          display: 'block',
          ...this.determineScalingRatio()
        }
      : { display: 'none' };
  }
}
