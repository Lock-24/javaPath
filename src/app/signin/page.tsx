"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, KeyRound, Mail, Lock } from "lucide-react";
import { initTabFetchInterceptor } from "@/lib/tab-session";
import { useAuth } from "@/components/AuthProvider";

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/dashboard";
  const { user, authInitialized, setSession } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [resetIdentifier, setResetIdentifier] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [resetMessage, setResetMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    initTabFetchInterceptor();
    if (authInitialized && user) {
      router.replace(redirectTarget.startsWith("/") ? redirectTarget : "/dashboard");
    }
  }, [authInitialized, user, redirectTarget, router]);

  async function submitLogin(loginEmail: string, loginPass: string) {
    initTabFetchInterceptor();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "login",
          email: loginEmail,
          password: loginPass,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
      } else {
        setSession(data.user, data.sessionToken);
        router.replace(redirectTarget.startsWith("/") ? redirectTarget : "/dashboard");
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#635BFF] flex items-center justify-center font-bold text-white shadow-sm">
              J
            </div>
            <span className="font-bold text-lg tracking-tight">JavaPath</span>
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight pt-2">Welcome back</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Sign in to continue your Java learning roadmap and coding practice.
          </p>
        </div>

        <div className="p-7 rounded-2xl jp-card space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitLogin(email, password);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold mb-1.5">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm focus:outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold">Password</label>
                <button
                  type="button"
                  onClick={() => setForgotMode((v) => !v)}
                  className="text-xs text-[var(--accent-primary)] hover:underline"
                >
                  {forgotMode ? "Back to Sign In" : "Forgot Password?"}
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm focus:outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
            </div>

            {forgotMode && (
              <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] space-y-2.5 text-xs">
                <div className="font-semibold">Account Password Recovery</div>
                <input
                  type="text"
                  value={resetIdentifier}
                  onChange={(e) => setResetIdentifier(e.target.value)}
                  placeholder="Your email or username"
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]"
                />
                <button
                  type="button"
                  onClick={async () => {
                    const r = await fetch("/api/auth", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ action: "request_reset", email: resetIdentifier }),
                    });
                    const d = await r.json();
                    setResetMessage(
                      d.recoveryToken
                        ? `${d.message} Token: ${d.recoveryToken}`
                        : d.message || d.error
                    );
                    if (d.recoveryToken) setResetToken(d.recoveryToken);
                  }}
                  className="px-3 py-1.5 rounded-lg jp-btn-primary font-semibold"
                >
                  Request Recovery Token
                </button>
                {resetMessage && <div className="text-[var(--accent-primary)]">{resetMessage}</div>}
                {resetToken && (
                  <div className="space-y-2 pt-1">
                    <input
                      type="text"
                      value={resetToken}
                      onChange={(e) => setResetToken(e.target.value)}
                      placeholder="Recovery token"
                      className="w-full px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                    />
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="New password (8+ chars, letter + number)"
                      className="w-full px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        const r = await fetch("/api/auth", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            action: "confirm_reset",
                            resetToken,
                            newPassword,
                          }),
                        });
                        const d = await r.json();
                        setResetMessage(d.message || d.error);
                        if (r.ok) setForgotMode(false);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[var(--success)] text-white font-semibold"
                    >
                      Confirm New Password
                    </button>
                  </div>
                )}
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-[var(--error)]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl jp-btn-primary text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{loading ? "Signing in..." : "Sign In"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-[var(--border-color)]" />
            <span className="shrink mx-3 text-[11px] text-[var(--text-secondary)]">or</span>
            <div className="flex-grow border-t border-[var(--border-color)]" />
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => submitLogin("demo@javapath.dev", "javapath123")}
            className="w-full py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] text-xs font-semibold inline-flex items-center justify-center gap-2 transition"
          >
            <KeyRound className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>Try Demo Account (demo@javapath.dev)</span>
          </button>
        </div>

        <p className="text-center text-xs text-[var(--text-secondary)]">
          Don&apos;t have an account?{" "}
          <Link
            href={`/signup${redirectTarget !== "/dashboard" ? `?redirect=${encodeURIComponent(redirectTarget)}` : ""}`}
            className="font-semibold text-[var(--accent-primary)] hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-sm">Loading...</div>}>
      <SignInForm />
    </Suspense>
  );
}
