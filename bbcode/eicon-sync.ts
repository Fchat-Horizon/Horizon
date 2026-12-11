// ^ chromium only advances a gif's timeline while it's painted, so clipped or
// reposted mosaic tiles drift. we decode frames ourselves and run them off one clock

interface Decoded {
  frames: ImageBitmap[];
  starts: number[];
  total: number;
  repetitions: number;
  bytes: number;
}

interface CacheEntry {
  promise: Promise<Decoded | undefined>;
  decoded?: Decoded;
  users: number;
}

interface Instance {
  wrapper: HTMLElement;
  img: HTMLImageElement;
  url: string;
  born: number;
  seenConnected: boolean;
  inflight: boolean;
  intersecting: boolean;
  pinned: boolean;
  entry?: CacheEntry;
  ctx?: CanvasRenderingContext2D;
  lastFrame: number;
}

const MAX_FRAME_SIZE = 200;
const CACHE_BUDGET = 192 * 1024 * 1024;
const DETACHED_GRACE = 30_000;

const cache = new Map<string, CacheEntry>();
let cacheBytes = 0;

const instances = new Map<Element, Instance>();
const visible = new Set<Instance>();
let rafId: number | undefined;
let sweepId: number | undefined;

let observer: IntersectionObserver | undefined;

function getObserver(): IntersectionObserver {
  if (observer) return observer;
  observer = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        const inst = instances.get(e.target);
        if (!inst) continue;
        inst.intersecting = e.isIntersecting;
        if (e.isIntersecting) acquire(inst);
        else hide(inst);
      }
    },
    { rootMargin: '200px 0px' }
  );
  return observer;
}

export function supported(): boolean {
  return (
    typeof ImageDecoder !== 'undefined' &&
    typeof IntersectionObserver !== 'undefined'
  );
}

// $ img must already be inside wrapper; wrapper is what goes into the dom
export function syncEicon(
  wrapper: HTMLElement,
  img: HTMLImageElement,
  url: string
): void {
  const inst: Instance = {
    wrapper,
    img,
    url,
    born: performance.now(),
    seenConnected: false,
    inflight: false,
    intersecting: false,
    pinned: false,
    lastFrame: -1
  };
  wrapper.classList.add('eicon-sync');
  img.classList.add('eicon-pending');
  instances.set(wrapper, inst);
  ensureSweep();
  queueMicrotask(() => start(inst));
}

function start(inst: Instance): void {
  if (!instances.has(inst.wrapper)) return;
  // * a lone eicon has nothing to drift from, so the native gif is fine
  if (mosaicOf(inst).length < 2) {
    release(inst);
    return;
  }
  const entry = cache.get(inst.url);
  if (entry?.decoded) {
    if (entry.decoded.frames.length < 2) {
      release(inst);
      return;
    }
    mount(inst, entry);
  }
  getObserver().observe(inst.wrapper);
}

function mosaicOf(inst: Instance): Instance[] {
  const root = inst.wrapper.closest('.bbcode') ?? inst.wrapper.parentElement;
  if (!root) return [inst];
  const found: Instance[] = [];
  for (const el of root.querySelectorAll('.eicon-sync')) {
    const other = instances.get(el);
    if (other) found.push(other);
  }
  return found;
}

function acquire(inst: Instance): void {
  // * warm the whole mosaic, so tiles clipped by a collapsed ad are ready when it's expanded
  for (const other of mosaicOf(inst))
    if (!cache.has(other.url)) startDecode(other.url);
  const entry = cache.get(inst.url)!;
  if (entry.decoded) {
    if (entry.decoded.frames.length < 2) release(inst);
    else use(inst, entry);
    return;
  }
  if (inst.inflight) return;
  inst.inflight = true;
  entry.promise.then(decoded => {
    inst.inflight = false;
    if (!instances.has(inst.wrapper)) return;
    if (!decoded || decoded.frames.length < 2) release(inst);
    else if (inst.intersecting) acquire(inst);
    else if (!inst.ctx) {
      const settled = cache.get(inst.url);
      if (settled?.decoded) mount(inst, settled);
    }
  });
}

function startDecode(url: string): CacheEntry {
  const created: CacheEntry = { promise: decode(url), users: 0 };
  cache.set(url, created);
  created.promise.then(decoded => {
    if (!decoded) {
      // * let a later sighting retry, e.g. after a network blip
      if (cache.get(url) === created) cache.delete(url);
      return;
    }
    created.decoded = decoded;
    cacheBytes += decoded.bytes;
  });
  return created;
}

function use(inst: Instance, entry: CacheEntry): void {
  if (inst.entry !== entry) {
    unpin(inst);
    inst.entry = entry;
  }
  if (!inst.ctx) mount(inst, entry);
  if (!inst.pinned) {
    entry.users++;
    inst.pinned = true;
  }
  // * bump it to the back of the lru
  cache.delete(inst.url);
  cache.set(inst.url, entry);
  visible.add(inst);
  draw(inst, performance.now());
  if (rafId === undefined) rafId = requestAnimationFrame(tick);
}

function mount(inst: Instance, entry: CacheEntry): void {
  const frame = entry.decoded!.frames[0];
  const canvas = document.createElement('canvas');
  canvas.className = 'eicon-frame';
  canvas.width = frame.width;
  canvas.height = frame.height;
  canvas.title = inst.img.title;
  canvas.dataset.eicon = inst.img.alt;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', inst.img.alt);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    release(inst);
    return;
  }
  inst.entry = entry;
  inst.ctx = ctx;
  inst.wrapper.appendChild(canvas);
  inst.img.classList.remove('eicon-pending');
  inst.img.classList.add('eicon-synced');
  draw(inst, performance.now());
}

function hide(inst: Instance): void {
  visible.delete(inst);
  unpin(inst);
  evict();
}

function unpin(inst: Instance): void {
  if (!inst.pinned) return;
  inst.entry!.users--;
  inst.pinned = false;
}

function tick(now: number): void {
  for (const inst of visible) draw(inst, now);
  rafId = visible.size > 0 ? requestAnimationFrame(tick) : undefined;
}

function draw(inst: Instance, now: number): void {
  // * an evicted entry has no frames; the canvas just keeps its last one until it's re-decoded
  const decoded = inst.entry?.decoded;
  if (!decoded || !inst.ctx) return;
  const index = frameAt(decoded, now, inst.born);
  if (index === inst.lastFrame) return;
  inst.lastFrame = index;
  const ctx = inst.ctx;
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.drawImage(decoded.frames[index], 0, 0);
}

function frameAt(decoded: Decoded, now: number, born: number): number {
  // ^ looping gifs run off the page clock so every copy agrees; finite ones
  // play from when they showed up, like the browser does
  let elapsed = now;
  if (decoded.repetitions !== Infinity) {
    elapsed = now - born;
    if (elapsed >= decoded.total * (decoded.repetitions + 1))
      return decoded.frames.length - 1;
  }
  const t = elapsed % decoded.total;
  const starts = decoded.starts;
  let lo = 0;
  let hi = starts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (starts[mid] <= t) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function ensureSweep(): void {
  if (sweepId !== undefined) return;
  sweepId = window.setInterval(sweep, 5000);
}

function sweep(): void {
  const now = performance.now();
  for (const inst of instances.values()) {
    if (inst.wrapper.isConnected) {
      inst.seenConnected = true;
      continue;
    }
    if (inst.seenConnected || now - inst.born > DETACHED_GRACE) release(inst);
  }
  if (instances.size === 0) {
    window.clearInterval(sweepId);
    sweepId = undefined;
  }
  evict();
}

function release(inst: Instance): void {
  observer?.unobserve(inst.wrapper);
  instances.delete(inst.wrapper);
  visible.delete(inst);
  unpin(inst);
  inst.ctx?.canvas.remove();
  inst.img.classList.remove('eicon-pending', 'eicon-synced');
  inst.entry = undefined;
  inst.ctx = undefined;
}

function evict(): void {
  if (cacheBytes <= CACHE_BUDGET) return;
  for (const [url, entry] of cache) {
    if (cacheBytes <= CACHE_BUDGET) break;
    if (!entry.decoded || entry.users > 0) continue;
    for (const frame of entry.decoded.frames) frame.close();
    cacheBytes -= entry.decoded.bytes;
    entry.decoded = undefined;
    cache.delete(url);
  }
}

const staticEicon: Decoded = {
  frames: [],
  starts: [],
  total: 0,
  repetitions: 0,
  bytes: 0
};

async function decode(url: string): Promise<Decoded | undefined> {
  let decoder: ImageDecoder | undefined;
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`eicon sync: fetch failed (${res.status})`, url);
      return undefined;
    }
    const type =
      res.headers.get('content-type')?.split(';')[0].trim() || 'image/gif';
    if (!(await ImageDecoder.isTypeSupported(type))) {
      console.warn(`eicon sync: can't decode ${type}`, url);
      return undefined;
    }
    decoder = new ImageDecoder({ type, data: await res.arrayBuffer() });
    await decoder.tracks.ready;
    await decoder.completed;
    const track = decoder.tracks.selectedTrack;
    if (!track) {
      console.warn('eicon sync: no image track', url);
      return undefined;
    }
    if (track.frameCount < 2) return staticEicon;

    const frames: ImageBitmap[] = [];
    const starts: number[] = [];
    let total = 0;
    let bytes = 0;
    try {
      for (let i = 0; i < track.frameCount; i++) {
        const { image } = await decoder.decode({ frameIndex: i });
        try {
          const ms = (image.duration ?? 0) / 1000;
          starts.push(total);
          total += ms <= 10 ? 100 : ms;
          const scale = Math.min(
            1,
            MAX_FRAME_SIZE / Math.max(image.displayWidth, image.displayHeight)
          );
          const bitmap = await createImageBitmap(image, {
            resizeWidth: Math.max(1, Math.round(image.displayWidth * scale)),
            resizeHeight: Math.max(1, Math.round(image.displayHeight * scale)),
            resizeQuality: 'high'
          });
          frames.push(bitmap);
          bytes += bitmap.width * bitmap.height * 4;
        } finally {
          image.close();
        }
      }
    } catch (e) {
      for (const frame of frames) frame.close();
      throw e;
    }
    return {
      frames,
      starts,
      total,
      repetitions: track.repetitionCount,
      bytes
    };
  } catch (e) {
    console.warn('eicon sync: decode failed', url, e);
    return undefined;
  } finally {
    decoder?.close();
  }
}
