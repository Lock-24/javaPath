"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldCheck, User, Lock, Eye, EyeOff, ArrowRight, Mail, Loader2 } from "lucide-react";
import { initTabFetchInterceptor } from "@/lib/tab-session";
import { useAuth } from "@/components/AuthProvider";

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/admin/dashboard";
  const { user, authInitialized, setSession } = useAuth();

  const [hasAdmin, setHasAdmin] = useState<boolean | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Initial setup fields (only shown when 0 admins exist in DB)
  const [setupName, setSetupName] = useState("");
  const [setupEmail, setSetupEmail] = useState("");
  const [setupConfirm, setSetupConfirm] = useState("");

  // Forgot password recovery
  const [forgotMode, setForgotMode] = useState(false);
  const [recoveryId, setRecoveryId] = useState("");
  const [recoveryToken, setRecoveryToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [recoveryMsg, setRecoveryMsg] = useState("");

  useEffect(() => {
    initTabFetchInterceptor();
    fetch("/api/admin/setup")
      .then((r) => r.json())
      .then((d) => setHasAdmin(Boolean(d.hasAdmin)))
      .catch(() => setHasAdmin(true));
  }, []);

  useEffect(() => {
    if (authInitialized && user?.role === "ADMIN") {
      router.replace("/admin/dashboard");
    }
  }, [authInitialized, user, router]);

  async function handleAdminLogin(e: React.FormEvent) {
    initTabFetchInterceptor();
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "admin_login",
          username,
          password,
          remember,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid administrator credentials.");
      } else {
        setSession(data.user, data.sessionToken);
        router.replace(redirectTarget.startsWith("/admin") ? redirectTarget : "/admin/dashboard");
      }
    } catch {
      setError("Network error contacting authentication server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleInitialSetup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password !== setupConfirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: setupName,
          username,
          email: setupEmail,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create initial admin account.");
      } else {
        setSession(data.user, data.sessionToken);
        router.replace("/admin/dashboard");
      }
    } catch {
      setError("Network error during initial admin setup.");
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

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] text-xs font-semibold mt-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Administrator Portal</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">
            {hasAdmin === false ? "Initial Admin Setup" : "Admin Sign In"}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {hasAdmin === false
              ? "Create the primary administrator account for JavaPath. This setup locks permanently after creation."
              : "Authorized administrators only. Sign in with your admin username."}
          </p>
        </div>

        <div className="p-7 rounded-2xl jp-card space-y-5">
          {hasAdmin === null ? (
            <div className="flex items-center justify-center py-8 text-sm text-[var(--text-secondary)] gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-primary)]" />
              <span>Verifying admin status...</span>
            </div>
          ) : hasAdmin === false ? (
            <form onSubmit={handleInitialSetup} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Administrator Name</label>
                <input
                  type="text"
                  required
                  value={setupName}
                  onChange={(e) => setSetupName(e.target.value)}
                  placeholder="Platform Admin"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Unique Admin Username</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. javapath_admin"
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Admin Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={setupEmail}
                    onChange={(e) => setSetupEmail(e.target.value)}
                    placeholder="admin@yourdomain.com"
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Password (8+ chars, letter &amp; number)</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Confirm Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={setupConfirm}
                  onChange={(e) => setSetupConfirm(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                />
              </div>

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
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{loading ? "Provisioning Admin..." : "Create Initial Admin & Enter"}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Admin Username</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter admin username"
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
                    {forgotMode ? "Close Recovery" : "Forgot password?"}
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Remember session (30 days)</span>
              </label>

              {forgotMode && (
                <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] space-y-2 text-xs">
                  <div className="font-semibold">Admin Account Recovery</div>
                  <input
                    type="text"
                    value={recoveryId}
                    onChange={(e) => setRecoveryId(e.target.value)}
                    placeholder="Admin username or email"
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      const r = await fetch("/api/auth", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ action: "request_reset", username: recoveryId }),
                      });
                      const d = await r.json();
                      setRecoveryMsg(
                        d.recoveryToken
                          ? `${d.message} Token: ${d.recoveryToken}`
                          : d.message || d.error
                      );
                      if (d.recoveryToken) setRecoveryToken(d.recoveryToken);
                    }}
                    className="px-3 py-1.5 rounded-lg jp-btn-primary font-semibold"
                  >
                    Generate Recovery Token
                  </button>
                  {recoveryMsg && <div className="text-[var(--accent-primary)]">{recoveryMsg}</div>}
                  {recoveryToken && (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={recoveryToken}
                        onChange={(e) => setRecoveryToken(e.target.value)}
                        placeholder="Recovery token"
                        className="w-full px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                      />
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="New strong password"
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
                              resetToken: recoveryToken,
                              newPassword,
                            }),
                          });
                          const d = await r.json();
                          setRecoveryMsg(d.message || d.error);
                          if (r.ok) setForgotMode(false);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[var(--success)] text-white font-semibold"
                      >
                        Reset Admin Password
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
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ShieldCheck className="w-4 h-4" />
                )}
                <span>{loading ? "Authenticating..." : "Secure Admin Sign In"}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-[var(--text-secondary)]">
          Student learner?{" "}
          <Link href="/signin" className="font-semibold text-[var(--accent-primary)] hover:underline">
            Go to Student Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-sm">Loading...</div>}>
      <AdminLoginContent />
    </Suspense>
  );
}
