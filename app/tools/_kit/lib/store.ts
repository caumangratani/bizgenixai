// Versioned device storage. Pure logic takes a tiny adapter so tests need no browser.
// Payloads over 2 MB are marked for IndexedDB; the browser helper below does that move.

export const IDB_BYTES = 2 * 1024 * 1024;

export type StorageAdapter = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

export type SaveResult = { bytes: number; useIndexedDb: boolean };

export function createJsonStore<T>(opts: { prefix: string; version: number; storage: StorageAdapter }) {
  const key = `${opts.prefix}v${opts.version}`;
  return {
    key,
    load(): T | null {
      const raw = opts.storage.getItem(key);
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw) as { v?: number; data?: T; idb?: boolean };
        if (parsed && parsed.v === opts.version && !parsed.idb && 'data' in parsed) return parsed.data ?? null;
        return null;
      } catch {
        return null;
      }
    },
    save(data: T): SaveResult {
      const json = JSON.stringify({ v: opts.version, data });
      const bytes = new TextEncoder().encode(json).length;
      if (bytes > IDB_BYTES) {
        opts.storage.setItem(key, JSON.stringify({ v: opts.version, idb: true }));
        return { bytes, useIndexedDb: true };
      }
      opts.storage.setItem(key, json);
      return { bytes, useIndexedDb: false };
    },
    /** Write straight through, for tests and for the IndexedDB payload mirror. */
    saveRaw(data: T): number {
      const json = JSON.stringify({ v: opts.version, data });
      opts.storage.setItem(key, json);
      return new TextEncoder().encode(json).length;
    },
    clear() {
      opts.storage.removeItem(key);
    },
    exportJson(): string {
      const data = this.load();
      return JSON.stringify({ v: opts.version, exported: new Date().toISOString().slice(0, 10), data }, null, 2);
    },
    importJson(raw: string): T {
      const parsed = JSON.parse(raw) as { v?: number; data?: T };
      if (!parsed || parsed.v !== opts.version || !('data' in parsed)) {
        throw new Error('This file is not a Bizgenix backup for this tool, or it is from a different version.');
      }
      this.saveRaw(parsed.data as T);
      return parsed.data as T;
    },
  };
}

export function memoryStorage(): StorageAdapter & { map: Map<string, string> } {
  const map = new Map<string, string>();
  return {
    map,
    getItem: (key) => (map.has(key) ? map.get(key)! : null),
    setItem: (key, value) => { map.set(key, value); },
    removeItem: (key) => { map.delete(key); },
  };
}

type IdbLike = {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  del(key: string): Promise<void>;
};

function openIdb(): Promise<IdbLike> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available'));
      return;
    }
    const req = indexedDB.open('bgx-store', 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('blobs')) db.createObjectStore('blobs');
    };
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      const db = req.result;
      const run = <R>(mode: IDBTransactionMode, fn: (store: IDBObjectStore) => IDBRequest<R>) => new Promise<R>((res, rej) => {
        const tx = db.transaction('blobs', mode);
        const request = fn(tx.objectStore('blobs'));
        request.onsuccess = () => res(request.result);
        request.onerror = () => rej(request.error);
      });
      resolve({
        get: (key) => run<string | undefined>('readonly', (store) => store.get(key)).then((v) => v ?? null),
        set: (key, value) => run('readwrite', (store) => store.put(value, key)).then(() => undefined),
        del: (key) => run('readwrite', (store) => store.delete(key)).then(() => undefined),
      });
    };
  });
}

/** Browser store under a `bgx-<slug>-` prefix. Large payloads go to IndexedDB. */
export function browserJsonStore<T>(prefix: string, version: number) {
  const storage: StorageAdapter = {
    getItem: (key) => {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    setItem: (key, value) => { localStorage.setItem(key, value); },
    removeItem: (key) => { localStorage.removeItem(key); },
  };
  const store = createJsonStore<T>({ prefix, version, storage });
  return {
    key: store.key,
    async load(): Promise<T | null> {
      const raw = storage.getItem(store.key);
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw) as { v?: number; idb?: boolean; data?: T };
        if (parsed?.v === version && parsed.idb) {
          const blob = await openIdb();
          const json = await blob.get(store.key);
          if (!json) return null;
          const inner = JSON.parse(json) as { data?: T };
          return inner.data ?? null;
        }
      } catch { /* fall through */ }
      return store.load();
    },
    async save(data: T): Promise<SaveResult> {
      const json = JSON.stringify({ v: version, data });
      const bytes = new TextEncoder().encode(json).length;
      if (bytes > IDB_BYTES) {
        const blob = await openIdb();
        await blob.set(store.key, json);
        storage.setItem(store.key, JSON.stringify({ v: version, idb: true }));
        return { bytes, useIndexedDb: true };
      }
      try {
        const existing = storage.getItem(store.key);
        if (existing && JSON.parse(existing).idb) {
          const blob = await openIdb();
          await blob.del(store.key);
        }
      } catch { /* pointer missing is fine */ }
      storage.setItem(store.key, json);
      return { bytes, useIndexedDb: false };
    },
    async clear() {
      try {
        const raw = storage.getItem(store.key);
        if (raw && JSON.parse(raw).idb) {
          const blob = await openIdb();
          await blob.del(store.key);
        }
      } catch { /* already gone */ }
      store.clear();
    },
    async exportJson(): Promise<string> {
      const data = await this.load();
      return JSON.stringify({ v: version, exported: new Date().toISOString().slice(0, 10), data }, null, 2);
    },
    async importJson(raw: string): Promise<T> {
      const parsed = JSON.parse(raw) as { v?: number; data?: T };
      if (!parsed || parsed.v !== version || !('data' in parsed)) {
        throw new Error('This file is not a Bizgenix backup for this tool, or it is from a different version.');
      }
      await this.save(parsed.data as T);
      return parsed.data as T;
    },
  };
}
