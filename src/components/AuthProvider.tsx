"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { UserProfile } from "@/types";
import { invalidateTabCache } from "@/lib/tab-cache";
import { captureNavigationLoadMetric, measureClientPerf } from "@/lib/perf";
import {
  clearTabToken,
  getCachedTabUser,
  getTabToken,
  initTabFetchInterceptor,
  setCachedTabUser,
  setTabToken,
} from "@/lib/tab-session";

interface AuthContextValue {
  user: UserProfile | null;
  authInitialized: boolean;
  refreshAuth: (force?: boolean) => Promise<UserProfile | null>;
  setSession: (user: UserProfile, sessionToken?: string) => void;
  clearSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const AUTH_FRESH_WINDOW_MS = 10_000;

if (typeof window !== "undefined") {
  initTabFetchInterceptor();
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const initialCachedUser =
    typeof window !== "undefined" && getTabToken() ? getCachedTabUser() : null;

  const [user, setUser] = useState<UserProfile | null>(initialCachedUser);
  const [authInitialized, setAuthInitialized] = useState<boolean>(
    Boolean(initialCachedUser) || (typeof window !== "undefined" && !getTabToken())
  );

  const lastVerifiedAtRef = useRef<number>(0);
  const inflightAuthRef = useRef<Promise<UserProfile | null> | null>(null);

  const refreshAuth = useCallback(async (force = false): Promise<UserProfile | null> => {
    initTabFetchInterceptor();
    const token = getTabToken();
    if (!token) {
      setCachedTabUser(null);
      await Promise.resolve();
      setUser(null);
      setAuthInitialized(true);
      return null;
    }

    const now = Date.now();
    if (!force && lastVerifiedAtRef.current > 0 && now - lastVerifiedAtRef.current < AUTH_FRESH_WINDOW_MS) {
      const cached = getCachedTabUser();
      if (cached) {
        setAuthInitialized(true);
        return cached;
      }
    }

    if (inflightAuthRef.current) {
      return inflightAuthRef.current;
    }

    const t0 = performance.now();
    const promise = (async (): Promise<UserProfile | null> => {
      try {
        const res = await fetch("/api/auth", { cache: "no-store" });
        const elapsed = performance.now() - t0;
        measureClientPerf("profileFetchMs", elapsed);

        if (!res.ok) {
          clearTabToken();
          invalidateTabCache();
          setUser(null);
          return null;
        }
        const data = (await res.json()) as { user?: UserProfile | null };
        const resolved = data.user ?? null;
        if (!resolved) {
          clearTabToken();
          invalidateTabCache();
        } else {
          setCachedTabUser(resolved);
          lastVerifiedAtRef.current = Date.now();
        }
        setUser(resolved);
        return resolved;
      } catch {
        return getCachedTabUser();
      } finally {
        setAuthInitialized(true);
        measureClientPerf("authInitMs", performance.now() - t0);
        inflightAuthRef.current = null;
      }
    })();

    inflightAuthRef.current = promise;
    return promise;
  }, []);

  useEffect(() => {
    captureNavigationLoadMetric();
    const t = Promise.resolve().then(() => refreshAuth(true));
    void t;
  }, [refreshAuth]);

  const setSession = useCallback((nextUser: UserProfile, sessionToken?: string) => {
    initTabFetchInterceptor();
    invalidateTabCache();
    if (sessionToken) {
      setTabToken(sessionToken);
    }
    setCachedTabUser(nextUser);
    lastVerifiedAtRef.current = Date.now();
    setUser(nextUser);
    setAuthInitialized(true);
  }, []);

  const clearSession = useCallback(async () => {
    initTabFetchInterceptor();
    try {
      await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
    } catch {
      // ignore network error on logout
    } finally {
      clearTabToken();
      invalidateTabCache();
      lastVerifiedAtRef.current = 0;
      setUser(null);
      setAuthInitialized(true);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, authInitialized, refreshAuth, setSession, clearSession }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
