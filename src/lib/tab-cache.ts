"use client";

import { getTabId, getTabToken } from "./tab-session";

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const memoryCache = new Map<string, CacheEntry<unknown>>();
const inflightRequests = new Map<string, Promise<unknown>>();

const STORAGE_PREFIX = "javapath_tab_data_v1_";

function getScopedKey(key: string): string | null {
  if (typeof window === "undefined") return null;
  const token = getTabToken();
  if (!token) return null;
  return `${getTabId()}:${token.slice(0, 12)}:${key}`;
}

export function getTabCache<T>(key: string, maxAgeMs = 60_000): T | null {
  const scoped = getScopedKey(key);
  if (!scoped) return null;

  const mem = memoryCache.get(scoped);
  if (mem && Date.now() - mem.timestamp <= maxAgeMs) {
    return mem.data as T;
  }

  try {
    const raw = window.sessionStorage.getItem(`${STORAGE_PREFIX}${scoped}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry<T>;
    if (Date.now() - parsed.timestamp <= maxAgeMs) {
      memoryCache.set(scoped, parsed);
      return parsed.data;
    }
  } catch {
    // ignore corrupt cache
  }
  return null;
}

export function setTabCache<T>(key: string, data: T): void {
  const scoped = getScopedKey(key);
  if (!scoped) return;
  const entry: CacheEntry<T> = { data, timestamp: Date.now() };
  memoryCache.set(scoped, entry);
  try {
    window.sessionStorage.setItem(`${STORAGE_PREFIX}${scoped}`, JSON.stringify(entry));
  } catch {
    // ignore storage quota errors
  }
}

export function invalidateTabCache(keyPrefix?: string): void {
  if (typeof window === "undefined") return;
  const tabPrefix = `${getTabId()}:`;
  for (const k of Array.from(memoryCache.keys())) {
    if (k.startsWith(tabPrefix) && (!keyPrefix || k.includes(`:${keyPrefix}`))) {
      memoryCache.delete(k);
    }
  }
  for (const k of Array.from(inflightRequests.keys())) {
    if (k.startsWith(tabPrefix) && (!keyPrefix || k.includes(`:${keyPrefix}`))) {
      inflightRequests.delete(k);
    }
  }
  try {
    const removeKeys: string[] = [];
    for (let i = 0; i < window.sessionStorage.length; i++) {
      const storageKey = window.sessionStorage.key(i);
      if (
        storageKey &&
        storageKey.startsWith(`${STORAGE_PREFIX}${tabPrefix}`) &&
        (!keyPrefix || storageKey.includes(`:${keyPrefix}`))
      ) {
        removeKeys.push(storageKey);
      }
    }
    removeKeys.forEach((k) => window.sessionStorage.removeItem(k));
  } catch {
    // ignore
  }
}

/**
 * Fetches data with per-tab caching + request deduplication so navigating across
 * student pages (/dashboard, /practice, /analytics, /revision) never triggers
 * duplicate identical network requests in the same browser tab.
 */
export async function fetchWithTabCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: { ttlMs?: number; force?: boolean } = {}
): Promise<T> {
  const ttlMs = options.ttlMs ?? 45_000;
  const scoped = getScopedKey(key);

  if (!options.force && scoped) {
    const cached = getTabCache<T>(key, ttlMs);
    if (cached !== null) return cached;
  }

  if (scoped && inflightRequests.has(scoped)) {
    return inflightRequests.get(scoped) as Promise<T>;
  }

  const promise = fetcher()
    .then((data) => {
      setTabCache(key, data);
      return data;
    })
    .finally(() => {
      if (scoped) inflightRequests.delete(scoped);
    });

  if (scoped) inflightRequests.set(scoped, promise);
  return promise;
}
