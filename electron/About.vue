<template>
  <div
    class="card-full"
    style="display: flex; flex-direction: column; height: 100%"
    :class="getThemeClass()"
    @auxclick.prevent
  >
    <div class="window-modal modal" :class="getThemeClass()" tabindex="-1">
      <div class="modal-dialog about-dialog" style="height: 100vh">
        <div class="modal-content" style="height: 100vh">
          <div class="modal-header">
            <h5
              class="modal-title about-header-title"
              style="-webkit-app-region: drag"
            >
              <span
                class="about-title-icon"
                :style="aboutIconStyle"
                aria-hidden="true"
              ></span>
              {{ l('action.about') }}
            </h5>
            <a
              type="button"
              class="btn-close"
              :aria-label="l('action.close')"
              v-if="!isMac"
              @click.stop="close()"
            >
              <span class="fas fa-times"></span>
            </a>
          </div>
          <div class="modal-body text-center">
            <div class="about-container d-flex flex-column align-items-center">
              <div class="image-container">
                <div class="image-bg"></div>
                <img
                  class="about-logo"
                  :src="logoSrc"
                  :alt="l('about.logoAlt')"
                />
              </div>
              <h1 class="h5 fw-semibold mb-1 text-body">Horizon</h1>
              <p class="text-muted mb-2">{{ l('about.tagline') }}</p>

              <div class="row g-2 w-100 version-grid">
                <div
                  class="col-6 d-flex justify-content-between align-items-baseline"
                >
                  <span class="text-muted small me-4">{{
                    l('about.version')
                  }}</span>
                  <span class="small text-body">{{ appVersion }}</span>
                </div>
                <div
                  class="col-6 d-flex justify-content-between align-items-baseline"
                >
                  <span class="text-muted small me-4">{{
                    l('about.commit')
                  }}</span>
                  <span class="small text-body about-mono">
                    <a
                      v-if="commitUrl"
                      :href="commitUrl"
                      target="_blank"
                      rel="noopener"
                    >
                      {{ displayCommit }}
                    </a>
                    <span v-else>{{ displayCommit }}</span>
                  </span>
                </div>
                <div
                  class="col-6 d-flex justify-content-between align-items-baseline"
                >
                  <span class="text-muted small me-4">Electron</span>
                  <span class="small text-body">{{ electronVersion }}</span>
                </div>
                <div
                  class="col-6 d-flex justify-content-between align-items-baseline"
                >
                  <span class="text-muted small me-4">Chromium</span>
                  <span class="small text-body">{{ chromiumVersion }}</span>
                </div>
                <div
                  class="col-6 d-flex justify-content-between align-items-baseline"
                >
                  <span class="text-muted small me-4">Node.js</span>
                  <span class="small text-body">{{ nodeVersion }}</span>
                </div>
                <div
                  class="col-6 d-flex justify-content-between align-items-baseline"
                >
                  <span class="text-muted small me-4">{{
                    l('about.platform')
                  }}</span>
                  <span
                    class="small text-body text-end platform-value ms-2"
                    :title="platformDetails"
                  >
                    {{ platformDetails }}
                  </span>
                </div>
              </div>

              <div class="d-flex flex-wrap justify-content-center gap-2 mt-2">
                <button
                  type="button"
                  class="btn btn-sm btn-outline-dark d-inline-flex align-items-center gap-2 text-nowrap report-bug-btn"
                  :title="l('about.opensInBrowser')"
                  @click="reportBug()"
                >
                  <span class="fa fa-bug"></span>
                  <span>{{ l('about.reportBug') }}</span>
                  <span
                    class="fa fa-arrow-up-right-from-square report-bug-external"
                    aria-hidden="true"
                  ></span>
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-dark d-inline-flex align-items-center gap-2 text-nowrap"
                  @click="copyDebugInfo()"
                >
                  <span
                    :class="copySuccess ? 'fa fa-check' : 'fa fa-copy'"
                  ></span>
                  <span>{{
                    copySuccess
                      ? l('action.copy.success')
                      : l('about.copyDebugInfo')
                  }}</span>
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-dark d-inline-flex align-items-center gap-2 text-nowrap"
                  @click="openLogs()"
                >
                  <span class="fa fa-folder-open"></span>
                  <span>{{ l('about.openLogs') }}</span>
                </button>
              </div>

              <div
                class="d-flex flex-wrap justify-content-center mt-2 w-100 gap-2"
              >
                <a
                  class="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-2 text-nowrap"
                  href="https://github.com/Fchat-Horizon/Horizon"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fab fa-github"></span>
                  <span>GitHub</span>
                </a>
                <a
                  class="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-2 text-nowrap"
                  href="https://github.com/Fchat-Horizon/Horizon/blob/main/CONTRIBUTORS.md"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fa fa-users"></span>
                  <span>{{ l('about.contributors') }}</span>
                </a>
                <a
                  class="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-2 text-nowrap"
                  href="https://discord.gg/JYuxqNVNtP"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fab fa-discord"></span>
                  <span>Discord</span>
                </a>
                <a
                  class="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-2 text-nowrap"
                  href="https://ko-fi.com/thehorizonteam"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fa fa-coffee"></span>
                  <span>Ko-Fi</span>
                </a>
              </div>

              <hr class="w-100 my-3" />

              <p class="text-muted small mb-2">
                <localized-text k="about.license">
                  <template #license>
                    <a
                      href="https://mozilla.org/MPL/2.0/"
                      target="_blank"
                      rel="noopener"
                      >Mozilla Public License 2.0</a
                    >
                  </template>
                </localized-text>
              </p>

              <p class="text-muted mb-0">
                <localized-text k="about.madeBy">
                  <template #heart>
                    <span class="heart">❤</span>
                  </template>
                  <template #c1>
                    <a
                      href="https://github.com/CodingWithAnxiety"
                      target="_blank"
                      >CodingWithAnxiety</a
                    >
                  </template>
                  <template #c2>
                    <a href="https://github.com/FatCatClient" target="_blank"
                      >FatCatClient</a
                    >
                  </template>
                  <template #c3>
                    <a href="https://github.com/kawinski" target="_blank"
                      >kawinski</a
                    >
                  </template>
                </localized-text>
                <br />
                {{ l('about.thankYou') }}
              </p>
            </div>

            <div class="modal-footer justify-content-center">
              <button
                type="button"
                class="btn btn-secondary"
                @click.stop="close()"
              >
                {{ l('action.close') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
  import Vue, { PropType } from 'vue';
  import l from '../chat/localize';
  import LocalizedText from '../components/localized_text';
  import type { AboutState, AboutAppearance } from './about/api';
  import { collectAboutDiagnostics } from './about/diagnostics-client';

  // tslint:disable-next-line:no-require-imports
  const logoSrc = require('./build/icon.png').default;
  // tslint:disable-next-line:no-require-imports
  const aboutIconSrc = require('../assets/images/logo.svg').default;

  const PLATFORM_NAMES: Record<string, string> = {
    win32: 'Windows',
    darwin: 'macOS',
    linux: 'Linux'
  };

  // ^ Read from WebGL in-process: getGPUInfo's GL strings are often empty on
  //   Linux under Wayland/EGL/ANGLE.
  function readWebglInfo(): {
    vendor: string;
    renderer: string;
    version: string;
  } {
    const result = { vendor: '', renderer: '', version: '' };
    try {
      const canvas = document.createElement('canvas');
      const gl = (canvas.getContext('webgl') ||
        canvas.getContext(
          'experimental-webgl'
        )) as WebGLRenderingContext | null;
      if (!gl) return result;
      const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugExt) {
        result.vendor = String(
          gl.getParameter(debugExt.UNMASKED_VENDOR_WEBGL) || ''
        );
        result.renderer = String(
          gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) || ''
        );
      }
      if (!result.vendor)
        result.vendor = String(gl.getParameter(gl.VENDOR) || '');
      if (!result.renderer)
        result.renderer = String(gl.getParameter(gl.RENDERER) || '');
      result.version = String(gl.getParameter(gl.VERSION) || '');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    } catch (e) {}
    return result;
  }

  export default Vue.extend({
    components: { 'localized-text': LocalizedText },
    props: {
      initialState: { type: Object as PropType<AboutState>, required: true }
    },
    data() {
      return {
        settings: this.initialState.settings,
        appCommit: this.initialState.appCommit,
        appVersion: this.initialState.appVersion,
        appearance: this.initialState.appearance,
        l,
        platform: this.initialState.platform,
        isMac: this.initialState.platform === 'darwin',
        logoSrc,
        aboutIconSrc,
        electronVersion: this.initialState.versions.electron,
        chromiumVersion: this.initialState.versions.chrome,
        nodeVersion: this.initialState.versions.node,
        copySuccess: false,
        copySuccessTimeout: undefined as number | undefined,
        unsubscribeAppearance: undefined as (() => void) | undefined
      };
    },
    watch: {
      'appearance.css': {
        immediate: true,
        handler(css: string): void {
          const style = document.getElementById('about-theme');
          if (style) style.textContent = css;
        }
      }
    },
    computed: {
      displayCommit(): string {
        return this.appCommit && this.appCommit !== 'unknown'
          ? this.appCommit
          : 'N/A';
      },
      commitUrl(): string | undefined {
        if (!this.appCommit || this.appCommit === 'unknown') return undefined;
        return `https://github.com/Fchat-Horizon/Horizon/commit/${this.appCommit}`;
      },
      platformDetails(): string {
        const platformName = PLATFORM_NAMES[this.platform] || this.platform;
        const archLabel = (() => {
          switch (this.initialState.arch) {
            case 'x64':
              return '64-bit';
            case 'ia32':
              return '32-bit';
            case 'arm64':
              return 'ARM64';
            default:
              return this.initialState.arch;
          }
        })();
        const release = this.initialState.release;
        return `${platformName} ${archLabel}${release ? ` (${release})` : ''}`;
      },
      aboutIconStyle(): Record<string, string> {
        return {
          maskImage: `url(${this.aboutIconSrc})`,
          WebkitMaskImage: `url(${this.aboutIconSrc})`
        };
      }
    },
    async mounted(): Promise<void> {
      this.unsubscribeAppearance = window.horizonAbout.onAppearanceChanged(
        this.applyAppearance
      );
      window.addEventListener('keyup', this.onKeyUp);
      window.addEventListener('keydown', this.onKeyDown);
      // Subscribe first, then refresh so startup cannot miss a theme change.
      try {
        this.applyAppearance(await window.horizonAbout.getAppearance());
      } catch (error) {
        console.warn('Failed to refresh About theme', error);
      }
    },
    beforeDestroy(): void {
      this.unsubscribeAppearance?.();
      window.removeEventListener('keyup', this.onKeyUp);
      window.removeEventListener('keydown', this.onKeyDown);
      window.clearTimeout(this.copySuccessTimeout);
    },
    methods: {
      applyAppearance(appearance: AboutAppearance): void {
        // Async theme reads can finish out of order.
        if (appearance.revision >= this.appearance.revision) {
          this.appearance = appearance;
        }
      },
      onKeyUp(event: KeyboardEvent): void {
        if (event.key === 'Escape') this.close();
      },
      onKeyDown(event: KeyboardEvent): void {
        if (this.isMac && event.metaKey && event.key === 'w') {
          event.preventDefault();
          this.close();
        }
      },
      close(): void {
        window.horizonAbout.close();
      },
      async openLogs(): Promise<void> {
        try {
          await window.horizonAbout.revealLogs();
        } catch (error) {
          console.warn('Failed to open logs', error);
        }
      },
      async reportBug(): Promise<void> {
        let info = '';
        try {
          info = await this.buildDebugInfo();
        } catch (e) {
          console.warn('Failed to build debug info', e);
        }
        try {
          await window.horizonAbout.reportBug(info);
        } catch (e) {
          console.warn('Failed to open issue page', e);
        }
      },
      async copyDebugInfo(): Promise<void> {
        let text: string;
        try {
          text = await this.buildDebugInfo();
        } catch (e) {
          console.warn('Failed to build debug info', e);
          text = `Version: ${this.appVersion || 'N/A'}\nCommit: ${this.displayCommit}`;
        }
        try {
          await window.horizonAbout.copyText(text);
          this.copySuccess = true;
          window.clearTimeout(this.copySuccessTimeout);
          this.copySuccessTimeout = window.setTimeout(() => {
            this.copySuccess = false;
          }, 1500);
        } catch (error) {
          console.warn('Failed to copy debug info', error);
        }
      },
      async buildDebugInfo(): Promise<string> {
        const webgl = readWebglInfo();
        const diagnostics = await collectAboutDiagnostics();

        // ! Scrub the home dir for privacy; deliberately not the bare username,
        // ! which collides with real values (e.g. theme "wilted-rose").
        const home = diagnostics.homedir;
        const scrub = (value: string): string =>
          home ? String(value).split(home).join('~') : String(value);

        const section = (
          title: string,
          rows: [string, string][]
        ): string | null => {
          const filtered = rows.filter(
            ([, v]) => v != null && String(v).trim() !== ''
          );
          if (!filtered.length) return null;
          return (
            `[${title}]\n` +
            filtered.map(([k, v]) => `${k}: ${scrub(String(v))}`).join('\n')
          );
        };

        const versions: [string, string][] = [
          ['Version', this.appVersion || 'N/A'],
          ['Commit', this.displayCommit],
          ['Electron', this.electronVersion],
          ['Chromium', this.chromiumVersion],
          ['Node.js', this.nodeVersion],
          ['V8', diagnostics.v8 || 'N/A']
        ];

        // ! Allow-listed: account, proxy value and on-disk paths are excluded
        // ! so this never carries personal data.
        const s = this.settings;
        const config: [string, string][] = [];
        if (s) {
          config.push(
            ['Release channel', s.beta ? 'beta' : 'stable'],
            ['Hardware acceleration', String(s.hwAcceleration)],
            [
              'Theme',
              s.themeSync
                ? `sync (light: ${s.themeSyncLight}, dark: ${s.themeSyncDark})`
                : s.theme
            ],
            ['Display language', s.displayLanguage],
            ['Zoom level', String(s.zoomLevel)],
            ['Reduced motion', String(s.reducedMotion)],
            ['Window transparency', String(s.allowWindowTransparency)],
            ['Native window controls', String(s.forceNativeWindowControls)],
            ['Custom CSS', s.horizonCustomCssEnabled ? 'enabled' : 'disabled'],
            ['Sound theme', s.soundTheme],
            ['Log level', String(s.risingSystemLogLevel)],
            ['Proxy', s.proxyConfigured ? 'configured' : 'none']
          );
          if (s.customHost) config.push(['Host', s.customHost]);
        }

        const cpuModel = diagnostics.cpuModel;
        const totalMemGb =
          diagnostics.totalMem === null
            ? ''
            : `${(diagnostics.totalMem / 1024 ** 3).toFixed(1)} GB`;
        const locale = diagnostics.locale;
        const kernel = diagnostics.kernel;
        const osVersion = diagnostics.osVersion;
        // getSystemVersion means different things per OS: the kernel on Linux,
        // the build on Windows, the product version on macOS (where os.release
        // is separately the Darwin kernel). Label each so none reads as "Kernel"
        // on Windows.
        const versionRowsByOs: Record<string, [string, string][]> = {
          darwin: [
            ['OS version', osVersion],
            ['Kernel', kernel]
          ],
          linux: [['Kernel', kernel]]
        };
        const versionRows = versionRowsByOs[this.platform] || [
          ['OS version', osVersion || kernel]
        ];
        const system: [string, string][] = [
          ['OS', PLATFORM_NAMES[this.platform] || this.platform],
          ...versionRows,
          ['Arch', diagnostics.arch],
          ['Distro', diagnostics.distro],
          [
            'CPU',
            cpuModel ? `${cpuModel} (${diagnostics.cpuThreads} threads)` : ''
          ],
          ['Memory', totalMemGb],
          ['Locale', locale],
          ['Color scheme', diagnostics.isDark ? 'dark' : 'light'],
          ['Chat logs folder', s ? s.logDirectory : '']
        ];

        const linux: [string, string][] = [];
        if (this.platform === 'linux') {
          linux.push(...diagnostics.linuxEnv);
          linux.push(['Packaging', diagnostics.packaging]);
        }

        const gpu: [string, string][] = [];
        const vendor = webgl.vendor || diagnostics.gpu.glVendor;
        const renderer = webgl.renderer || diagnostics.gpu.glRenderer;
        const glVersion = webgl.version || diagnostics.gpu.glVersion;
        if (vendor) gpu.push(['Vendor', vendor]);
        if (renderer) gpu.push(['Renderer', renderer]);
        if (glVersion) gpu.push(['GL Version', glVersion]);
        const devices = diagnostics.gpu.devices;
        devices.forEach((d, i) => {
          if (d.vendorId == null && d.deviceId == null) return;
          const parts = [
            d.vendorId != null && `vendor 0x${d.vendorId.toString(16)}`,
            d.deviceId != null && `device 0x${d.deviceId.toString(16)}`,
            d.active && 'active'
          ].filter(Boolean);
          gpu.push([
            devices.length > 1 ? `Device ${i + 1}` : 'Device',
            parts.join(', ')
          ]);
        });
        for (const [k, v] of Object.entries(diagnostics.gpuFeatureStatus)) {
          gpu.push([k, String(v)]);
        }

        const displays: [string, string][] = diagnostics.displays.map(d => [
          `Display ${d.index + 1}${d.primary ? ' (primary)' : ''}`,
          `${d.width}x${d.height} @ ${d.scaleFactor}x, ${d.colorDepth}-bit`
        ]);

        return [
          section('Horizon', versions),
          section('Horizon Config', config),
          section('System', system),
          section('Linux Desktop', linux),
          section('GPU', gpu),
          section('Displays', displays)
        ]
          .filter(Boolean)
          .join('\n\n');
      },
      getThemeClass() {
        try {
          if (this.platform === 'win32') {
            if (this.settings?.risingDisableWindowsHighContrast) {
              document
                .querySelector('html')
                ?.classList.add('disableWindowsHighContrast');
            } else {
              document
                .querySelector('html')
                ?.classList.remove('disableWindowsHighContrast');
            }
          }

          return {
            ['platform-' + this.platform]: true,
            horizonHighContrast: this.settings?.horizonHighContrast || false,
            bbcodeGlow: this.settings?.horizonBbcodeGlow || false,
            disableWindowsHighContrast:
              this.settings?.risingDisableWindowsHighContrast || false
          };
        } catch (err) {
          return {
            ['platform-' + this.platform]: true
          };
        }
      }
    }
  });
</script>

<style lang="scss">
  .card-full .window-modal {
    position: relative;
    display: block;
  }

  .window-modal .modal-dialog {
    margin: 0px;
    max-width: 100%;
  }

  .modal-title {
    width: 100%;
  }

  .about-header-title {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .about-title-icon {
    width: 18px;
    height: 18px;
    display: inline-block;
    background-color: currentColor;
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: contain;
  }

  .about-container {
    width: 100%;
    max-width: 440px;
  }

  .image-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 120px;
    height: 120px;
    margin: 4px auto 8px auto;
  }

  .image-bg {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    background-image: linear-gradient(
      -2deg,
      #9e3054 5%,
      #b63f53 19%,
      #d45c53 50%,
      #ed9660 75%,
      #eebe6e 100%
    );
    z-index: 0;
    filter: blur(20px);
  }

  .about-logo {
    width: 80px;
    height: 80px;
    z-index: 1;
  }

  .platform-value {
    max-width: 170px;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .report-bug-btn {
    position: relative;
  }

  // Corner glyph marking the external (browser) action; absolute so it adds
  // no width to the button.
  .report-bug-external {
    position: absolute;
    top: 2px;
    right: 3px;
    font-size: 0.5em;
    opacity: var(--horizon-muted-opacity, 0.65);
    pointer-events: none;
  }

  .about-mono {
    font-family:
      ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono',
      'Courier New', monospace;
  }

  .version-grid a {
    text-decoration: underline;
  }

  .version-grid .col-6 {
    min-width: 0;
  }

  .heart {
    animation: heartbeat 1.5s ease-in-out infinite;
    display: inline-block;
  }

  @keyframes heartbeat {
    0% {
      transform: scale(1);
    }

    14% {
      transform: scale(1.3);
    }

    28% {
      transform: scale(1);
    }

    42% {
      transform: scale(1.3);
    }

    70% {
      transform: scale(1);
    }
  }

  .platform-darwin {
    .modal-header,
    .modal-footer {
      display: none;
    }
  }
</style>
