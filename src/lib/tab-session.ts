"use client";

import type { UserProfile } from "@/types";

const TAB_ID_KEY = "javapath_tab_id";
const TOKEN_PREFIX = "javapath_tab_token_";
const USER_CACHE_PREFIX = "javapath_tab_user_";

let interceptorInstalled = false;
let originalFetch: typeof window.fetch | null = null;

function generateTabId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Returns a unique, refresh-stable ID for the current browser tab via sessionStorage.
 * sessionStorage is isolated per tab by the browser and never shared across tabs.
 */
export function getTabId(): string {
  if (typeof window === "undefined") return "server";
  let id = window.sessionStorage.getItem(TAB_ID_KEY);
  if (!id) {
    id = generateTabId();
    window.sessionStorage.setItem(TAB_ID_KEY, id);
  }
  return id;
}

export function getTabTokenStorageKey(): string {
  return `${TOKEN_PREFIX}${getTabId()}`;
}

export function getTabToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem(getTabTokenStorageKey());
}

export function setTabToken(token: string): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(getTabTokenStorageKey(), token);
}

export function clearTabToken(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(getTabTokenStorageKey());
  window.sessionStorage.removeItem(`${USER_CACHE_PREFIX}${getTabId()}`);
}

export function getCachedTabUser(): UserProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(`${USER_CACHE_PREFIX}${getTabId()}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { tokenPrefix?: string; user?: UserProfile };
    const currentToken = getTabToken();
    if (!currentToken || parsed.tokenPrefix !== currentToken.slice(0, 12)) {
      return null;
    }
    return parsed.user ?? null;
  } catch {
    return null;
  }
}

export function setCachedTabUser(user: UserProfile | null): void {
  if (typeof window === "undefined") return;
  const key = `${USER_CACHE_PREFIX}${getTabId()}`;
  const currentToken = getTabToken();
  if (!user || !currentToken) {
    window.sessionStorage.removeItem(key);
    return;
  }
  try {
    window.sessionStorage.setItem(
      key,
      JSON.stringify({ tokenPrefix: currentToken.slice(0, 12), user })
    );
  } catch {
    // ignore quota errors
  }
}

/**
 * Tab-isolated Storage adapter (e.g., for Supabase client storage if configured).
 * Uses sessionStorage with a per-tab unique key to prevent cross-tab leakage.
 */
export function createTabIsolatedStorage(namespace = "javapath"): Storage | undefined {
  if (typeof window === "undefined") return undefined;
  const tabKeyPrefix = `${namespace}_${getTabId()}_`;
  return {
    get length() {
      return window.sessionStorage.length;
    },
    clear() {
      const toRemove: string[] = [];
      for (let i = 0; i < window.sessionStorage.length; i++) {
        const k = window.sessionStorage.key(i);
        if (k && k.startsWith(tabKeyPrefix)) toRemove.push(k);
      }
      toRemove.forEach((k) => window.sessionStorage.removeItem(k));
    },
    getItem(key: string) {
      return window.sessionStorage.getItem(`${tabKeyPrefix}${key}`);
    },
    key(index: number) {
      return window.sessionStorage.key(index);
    },
    removeItem(key: string) {
      window.sessionStorage.removeItem(`${tabKeyPrefix}${key}`);
    },
    setItem(key: string, value: string) {
      window.sessionStorage.setItem(`${tabKeyPrefix}${key}`, value);
    },
  };
}

/**
 * Installs a lightweight fetch wrapper for same-origin /api/* calls so every request
 * automatically carries this tab's isolated session token without relying on shared cookies.
 */
export function initTabFetchInterceptor(): void {
  if (typeof window === "undefined" || interceptorInstalled) return;
  interceptorInstalled = true;
  originalFetch = window.fetch.bind(window);

  window.fetch = (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const urlStr =
      typeof input === "string"
        ? input
        : input instanceof URL
          ? input.toString()
          : input.url;

    const isSameOriginApi =
      urlStr.startsWith("/api/") ||
      urlStr.startsWith(`${window.location.origin}/api/`);

    if (!isSameOriginApi || !originalFetch) {
      return (originalFetch ?? fetch)(input, init);
    }

    const headers = new Headers(
      init?.headers ?? (input instanceof Request ? input.headers : undefined)
    );
    headers.set("x-javapath-tab-client", "1");
    headers.set("x-javapath-tab-id", getTabId());

    const token = getTabToken();
    if (token && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return originalFetch(input, { ...init, headers });
  };
}
