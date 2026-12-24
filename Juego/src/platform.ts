/**
 * @fileoverview Platform storage, auto-save, and touch-gamepad helpers for
 * Pillowfort Web games.
 *
 * Wraps `window.pillowfort?.storage` (with a safe `localStorage` fallback for
 * local playtests and standalone previews) and `window.pillowfort?.gamepad`
 * so games do not need to re-implement persistence plumbing or read SDK `.d.ts`
 * files on every build.
 */

/** A touch-gamepad button spec matching `pillowfort/gamepad.d.ts`. */
export type GamepadButton = true | string | {label: string; key: string};

/** Touch-gamepad control layout matching `pillowfort/gamepad.d.ts`. */
export interface GamepadControls {
  dpad?: true | 'arrows' | 'wasd';
  a?: GamepadButton;
  b?: GamepadButton;
  x?: GamepadButton;
  y?: GamepadButton;
  look?: (dx: number, dy: number) => void;
  zoom?: true;
}

/** Options for registerAutoSave(), matching `pillowfort/storage.d.ts`. */
export interface AutoSaveOptions {
  /** Periodic save interval in ms (default 10000, min 1000; 0 disables). */
  intervalMs?: number;
  /** When set, persists the callback's return value under this single key. */
  key?: string;
}

/** Callback passed to registerAutoSave(). */
export type AutoSaveCallback = (
  reason: string,
) =>
  | Record<string, unknown>
  | unknown
  | void
  | Promise<Record<string, unknown> | unknown | void>;

interface PillowfortStorage {
  get<T = unknown>(key: string, defaultValue?: T): Promise<T | null>;
  set<T>(key: string, value: T): Promise<T>;
  delete(key: string): Promise<void>;
  onAutoSave(callback: AutoSaveCallback, options?: AutoSaveOptions): () => void;
}

interface PillowfortGlobal {
  storage?: PillowfortStorage;
  gamepad?: {
    setControls(controls: GamepadControls | null): void;
  };
}

/**
 * Max time (ms) to wait for the parent-frame storage bridge before falling back
 * to `localStorage`. Prevents 15s freezes when a game is embedded in an iframe
 * without Pillowfort's storage host (e.g. Zipline SxS or CrowdPix).
 */
const HOST_STORAGE_TIMEOUT_MS = 2000;

/** Storage instances that timed out with no host responder (circuit breaker). */
const timedOutStorages = new WeakSet<PillowfortStorage>();

function getPillowfort(): PillowfortGlobal | undefined {
  return (globalThis as {pillowfort?: PillowfortGlobal}).pillowfort;
}

function callHostStorage<T>(
  storage: PillowfortStorage,
  fn: () => Promise<T>,
): Promise<T> {
  if (timedOutStorages.has(storage)) {
    return Promise.reject(new Error('Host storage timed out'));
  }
  return new Promise<T>((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      timedOutStorages.add(storage);
      console.warn(
        '[web-kit] host storage timed out; falling back to localStorage for this session.',
      );
      reject(new Error('Host storage timed out'));
    }, HOST_STORAGE_TIMEOUT_MS);

    Promise.resolve()
      .then(fn)
      .then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        },
      );
  });
}

function readLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const raw = globalThis.localStorage?.getItem(key);
    if (raw === null || raw === undefined) return defaultValue;
    return JSON.parse(raw) as T;
  } catch {
    return defaultValue;
  }
}

function writeLocalStorage(key: string, value: unknown): void {
  try {
    if (value === undefined) {
      globalThis.localStorage?.removeItem(key);
      return;
    }
    const serialized = JSON.stringify(value);
    if (serialized !== undefined) {
      globalThis.localStorage?.setItem(key, serialized);
    }
  } catch {
    // Opaque blob: iframes and quota errors throw; ignore safely.
  }
}

/**
 * Reads persisted JSON for `key`, falling back to `localStorage` and then
 * `defaultValue` when missing or unreadable.
 */
export async function loadState<T>(key: string, defaultValue: T): Promise<T> {
  const storage = getPillowfort()?.storage;
  if (storage?.get) {
    try {
      const value = await callHostStorage(storage, () =>
        storage.get<T>(key, defaultValue),
      );
      return value === null || value === undefined ? defaultValue : value;
    } catch {
      // Fall through to localStorage fallback.
    }
  }
  return readLocalStorage(key, defaultValue);
}

/**
 * Persists JSON-serializable `value` under `key` via platform storage, falling
 * back to `localStorage`. Never throws on storage unavailability.
 */
export async function saveState<T>(key: string, value: T): Promise<T> {
  const storage = getPillowfort()?.storage;
  if (storage?.set) {
    try {
      return await callHostStorage(storage, () => storage.set(key, value));
    } catch {
      // Fall through to localStorage fallback.
    }
  }
  writeLocalStorage(key, value);
  return value;
}

/** Deletes `key` from platform storage (or `localStorage` fallback). */
export async function deleteState(key: string): Promise<void> {
  const storage = getPillowfort()?.storage;
  if (storage?.delete) {
    try {
      await callHostStorage(storage, () => storage.delete(key));
      return;
    } catch {
      // Fall through to localStorage fallback.
    }
  }
  try {
    globalThis.localStorage?.removeItem(key);
  } catch {
    // Ignore in opaque iframes.
  }
}

function mirrorAutoSaveToLocalStorage(
  data: unknown,
  options: AutoSaveOptions,
): void {
  if (data === undefined || data === null) return;
  if (options.key) {
    writeLocalStorage(options.key, data);
  } else if (typeof data === 'object' && !Array.isArray(data)) {
    for (const [k, v] of Object.entries(data as Record<string, unknown>)) {
      if (v !== undefined) writeLocalStorage(k, v);
    }
  }
}

async function persistAutoSaveResult(
  data: unknown,
  options: AutoSaveOptions,
): Promise<void> {
  if (data === undefined || data === null) return;
  if (options.key) {
    await saveState(options.key, data);
  } else if (typeof data === 'object' && !Array.isArray(data)) {
    await Promise.all(
      Object.entries(data as Record<string, unknown>)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => saveState(k, v)),
    );
  }
}

/**
 * Registers an auto-save callback using `pillowfort.storage.onAutoSave` when
 * available, or falls back to `visibilitychange`, `pagehide`, and a periodic
 * timer writing through `saveState`. Returns `unsubscribe()`.
 */
export function registerAutoSave(
  callback: AutoSaveCallback,
  options: AutoSaveOptions = {},
): () => void {
  const storage = getPillowfort()?.storage;
  if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
    return storage.onAutoSave(async (reason) => {
      const data = await callback(reason);
      if (timedOutStorages.has(storage)) {
        await persistAutoSaveResult(data, options);
        return undefined;
      }
      // Mirror to localStorage (caught no-op in real Pillowfort game iframes)
      // so hostless iframes still persist if no earlier read timed out, while
      // returning `data` preserves storage.js's setBatch + flushImmediate.
      mirrorAutoSaveToLocalStorage(data, options);
      return data;
    }, options);
  }

  let disposed = false;
  const run = async (reason: string) => {
    if (disposed) return;
    try {
      const data = await callback(reason);
      await persistAutoSaveResult(data, options);
    } catch (error) {
      console.error('[web-kit] auto-save:', error);
    }
  };

  const abort = new AbortController();
  const listenerOpts = {signal: abort.signal};
  const doc = (globalThis as {document?: Document}).document;
  const win = (globalThis as {window?: Window}).window;
  doc?.addEventListener(
    'visibilitychange',
    () => {
      if (doc?.visibilityState === 'hidden') void run('visibilitychange');
    },
    listenerOpts,
  );
  win?.addEventListener('pagehide', () => void run('pagehide'), listenerOpts);

  const rawInterval = options.intervalMs ?? 10000;
  let timer: ReturnType<typeof setInterval> | null = null;
  if (Number.isFinite(rawInterval) && rawInterval > 0) {
    const clampedMs = Math.max(1000, rawInterval);
    timer = setInterval(() => void run('interval'), clampedMs);
  }

  return () => {
    disposed = true;
    abort.abort();
    if (timer !== null) clearInterval(timer);
  };
}

/**
 * Shows or updates touch controls on phones, or hides them when `null`.
 * Safe no-op when the touch-gamepad script is not loaded.
 */
export function setTouchControls(controls: GamepadControls | null): boolean {
  try {
    const host=getPillowfort()?.gamepad;
    if(!host?.setControls)return false;
    host.setControls(controls);
    return true;
  } catch {return false}
}
