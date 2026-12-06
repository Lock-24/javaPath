"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { UserProfile } from "@/types";
import {
  clearTabToken,
  getTabToken,
  initTabFetchInterceptor,
  setTabToken,
} from "@/lib/tab-session";

interface AuthContextValue {
  user: UserProfile | null;
  authInitialized: boolean;
  refreshAuth: () => Promise<UserProfile | null>;
  setSession: (user: UserProfile, sessionToken?: string) => void;
  clearSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

if (typeof window !== "undefined") {
  initTabFetchInterceptor();
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authInitialized, setAuthInitialized] = useState(false);

  const refreshAuth = useCallback(async (): Promise<UserProfile | null> => {
    initTabFetchInterceptor();
    const token = getTabToken();
    if (!token) {
      setUser(null);
      setAuthInitialized(true);
      return null;
    }

    try {
      const res = await fetch("/api/auth", { cache: "no-store" });
      if (!res.ok) {
        setUser(null);
        return null;
      }
      const data = (await res.json()) as { user?: UserProfile | null };
      const resolved = data.user ?? null;
      if (!resolved) {
        clearTabToken();
      }
      setUser(resolved);
      return resolved;
    } catch {
      return null;
    } finally {
      setAuthInitialized(true);
    }
  }, []);

  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  const setSession = useCallback((nextUser: UserProfile, sessionToken?: string) => {
    initTabFetchInterceptor();
    if (sessionToken) {
      setTabToken(sessionToken);
    }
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
