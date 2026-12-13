import {identify} from './identify';

type Browser = Navigator & {
  userAgentData?: Parameters<typeof identify>[1];
  deviceMemory?: number;
  connection?: {downlink?: number};
};

const failed = '取得不可';
const unsupported = '非対応';

function read<T>(getter: () => T, fallback: T): T {
  try {
    return getter();
  } catch {
    return fallback;
  }
}

function number(value: number | undefined, unit = '') {
  if (value === undefined) return unsupported;
  return Number.isFinite(value) && value >= 0 ? String(value) + unit : failed;
}

function size(width: number, height: number) {
  if (![width, height].every(v => Number.isFinite(v) && v >= 0)) return failed;
  return width + ' × ' + height + ' CSS px';
}

function capacity(bytes?: number) {
  if (bytes === undefined || !Number.isFinite(bytes) || bytes < 0) return failed;
  const mib = bytes / 1048576;
  return mib > 0 && mib < 0.01 ? '0.01 MiB 未満' : mib.toFixed(2) + ' MiB';
}

async function storage(signal: AbortSignal, deadline: number) {
  const missing = {usage: failed, quota: failed};
  let timer: number | undefined;
  let cancel: () => void = () => {};
  try {
    if (!navigator.storage?.estimate) return {usage: unsupported, quota: unsupported};
    const timeout = new Promise<null>(resolve => {
      cancel = () => resolve(null);
      signal.addEventListener('abort', cancel, {once: true});
      timer = window.setTimeout(cancel, deadline - performance.now());
    });
    const result = await Promise.race([navigator.storage.estimate(), timeout]);
    if (!result || performance.now() >= deadline) return missing;
    return {usage: capacity(result.usage), quota: capacity(result.quota)};
  } catch {
    return missing;
  } finally {
    window.clearTimeout(timer);
    signal.removeEventListener('abort', cancel);
  }
}

function timestamp(date: Date) {
  const offset = -date.getTimezoneOffset();
  const pad = (v: number) => String(v).padStart(2, '0');
  const local = new Date(date.getTime() + offset * 60000).toISOString().slice(0, 19);
  return local + (offset < 0 ? '-' : '+') + pad(Math.floor(Math.abs(offset) / 60))
    + ':' + pad(Math.abs(offset) % 60);
}

export async function collect(signal: AbortSignal) {
  const deadline = performance.now() + 5000;
  const capturedAt = timestamp(new Date());
  const n = navigator as Browser;
  const ua = read(() => n.userAgent || failed, failed);
  const identity = identify(ua, read(() => n.userAgentData, undefined));
  const fields = {
    ...identity, ua,
    lang: read(() => n.language || failed, failed),
    zone: read(() => Intl.DateTimeFormat().resolvedOptions().timeZone || failed, failed),
    screen: read(() => size(screen.width, screen.height), failed),
    viewport: read(() => size(window.innerWidth, window.innerHeight), failed),
    dpr: read(() => number(window.devicePixelRatio), failed),
    depth: read(() => number(screen.colorDepth, ' ビット'), failed),
    cpu: read(() => number(n.hardwareConcurrency), failed),
    ram: read(() => number(n.deviceMemory, ' GiB'), failed),
    online: read(() => n.onLine === undefined ? unsupported : n.onLine ? 'オンライン' : 'オフライン', failed),
    speed: read(() => number(n.connection?.downlink, ' Mbps'), failed),
    gl: read(() => window.WebGLRenderingContext ? 'あり' : 'なし', failed),
    gpu: read(() => n.gpu ? 'あり' : 'なし', failed),
    wasm: read(() => window.WebAssembly ? 'あり' : 'なし', failed),
    ...await storage(signal, deadline),
  };
  return {capturedAt, fields};
}

export type Snapshot = Awaited<ReturnType<typeof collect>>;
