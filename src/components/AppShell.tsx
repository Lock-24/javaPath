"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Compass,
  Code2,
  Cpu,
  Layers,
  Calendar,
  ClipboardCheck,
  RotateCcw,
  Bookmark,
  Bot,
  BarChart3,
  Trophy,
  Settings,
  Sun,
  Moon,
  Flame,
  Zap,
  Menu,
  X,
  UserCheck,
  LogOut,
  Wifi,
  WifiOff,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { registerServiceWorkerAndSync } from "@/lib/offline/sync";
import { initTabFetchInterceptor } from "@/lib/tab-session";
import { useAuth } from "./AuthProvider";

if (typeof window !== "undefined") {
  initTabFetchInterceptor();
}

const PUBLIC_PATHS = new Set(["/", "/signin", "/signup", "/roadmap", "/privacy", "/terms"]);

const NAV_SECTIONS = [
  {
    title: "OVERVIEW",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/learn", label: "Java Roadmap", icon: Map },
    ],
  },
  {
    title: "LEARNING",
    items: [
      { href: "/learn?view=guided", label: "Guided Learning", icon: Compass },
      { href: "/practice", label: "Practice Mode", icon: Code2 },
      { href: "/visualizations", label: "Interactive Visualizer", icon: Cpu },
    ],
  },
  {
    title: "PRACTICE",
    items: [
      { href: "/compiler", label: "Java Sandbox", icon: Layers },
      { href: "/daily-challenge", label: "Daily Challenge", icon: Calendar },
      { href: "/mock-tests", label: "Mock Tests", icon: ClipboardCheck },
      { href: "/revision", label: "Revision Center", icon: RotateCcw },
      { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
    ],
  },
  {
    title: "AI TOOLS",
    items: [{ href: "/tutor", label: "AI Java Tutor", icon: Bot }],
  },
  {
    title: "ACCOUNT",
    items: [
      { href: "/analytics", label: "My Progress", icon: BarChart3 },
      { href: "/analytics#achievements", label: "Achievements", icon: Trophy },
      { href: "/ai-settings", label: "Settings", icon: Settings },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, authInitialized, setSession, clearSession } = useAuth();
  const isStandaloneRoute =
    PUBLIC_PATHS.has(pathname) || pathname.startsWith("/admin");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  function applyTheme(t: "light" | "dark") {
    setTheme(t);
    document.documentElement.classList.toggle("dark", t === "dark");
  }

  useEffect(() => {
    if (user) {
      const savedTheme = localStorage.getItem("javapath_theme") as "light" | "dark" | null;
      applyTheme(savedTheme ?? (user.theme === "dark" ? "dark" : "light"));
    }
  }, [user]);

  useEffect(() => {
    registerServiceWorkerAndSync();
    setIsOnline(typeof navigator !== "undefined" ? navigator.onLine : true);
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  useEffect(() => {
    if (!isStandaloneRoute && authInitialized && !user && isOnline) {
      router.replace(`/signin?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [isStandaloneRoute, authInitialized, user, isOnline, pathname, router]);

  async function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    applyTheme(next);
    localStorage.setItem("javapath_theme", next);
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_preferences", theme: next }),
    }).catch(() => {});
  }

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: authTab,
          name: authTab === "register" ? name : undefined,
          email,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed");
      } else {
        setSession(data.user, data.sessionToken);
        setAuthModalOpen(false);
        setName("");
        setEmail("");
        setPassword("");
        router.refresh();
      }
    } catch {
      setAuthError("Network error");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await clearSession();
    router.replace("/signin");
  }

  const isNavActive = (href: string) => {
    const clean = href.split("?")[0].split("#")[0];
    if (clean === "/dashboard") return pathname === "/dashboard";
    return pathname === clean || pathname.startsWith(clean + "/");
  };

  if (isStandaloneRoute) {
    return <>{children}</>;
  }

  if (authInitialized && !user && isOnline) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-[var(--text-secondary)]">
        Redirecting to sign in...
      </div>
    );
  }

  const isAuthLoading = !authInitialized;

  return (
    <div className="min-h-screen flex text-[var(--text-primary)]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Collapsible Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen shrink-0 flex flex-col border-r border-[var(--border-color)] bg-[var(--bg-card)] transition-all duration-200 ${
          collapsed ? "lg:w-[76px]" : "lg:w-64"
        } w-64 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-[var(--border-color)]">
          <Link href="/dashboard" className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#635BFF] flex items-center justify-center font-bold text-white shadow-sm shrink-0">
              J
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="font-bold tracking-tight text-base leading-none">JavaPath</div>
                <div className="text-[11px] text-[var(--text-secondary)] mt-1 truncate">
                  Learn. Practice. Master.
                </div>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:inline-flex p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-[var(--text-secondary)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {NAV_SECTIONS.map((sec) => (
            <div key={sec.title} className="space-y-1">
              {!collapsed && (
                <div className="px-3 pb-1 text-[10px] font-semibold tracking-wider uppercase text-[var(--text-secondary)]">
                  {sec.title}
                </div>
              )}
              {sec.items.map((item) => {
                const Icon = item.icon;
                const active = isNavActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition ${
                      collapsed ? "justify-center" : ""
                    } ${
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User Footer */}
        {!collapsed && user && (
          <div className="p-3 border-t border-[var(--border-color)]">
            <div className="px-3 py-2.5 rounded-xl bg-[var(--bg-secondary)] flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">{user.name}</div>
                <div className="text-[11px] text-[var(--text-secondary)] truncate">{user.email}</div>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin/dashboard"
                    className="inline-block text-[10px] font-bold text-[var(--accent-primary)] hover:underline mt-0.5"
                  >
                    Open Admin Portal →
                  </Link>
                )}
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="text-[11px] font-semibold text-[var(--accent-primary)] hover:underline shrink-0"
              >
                Switch
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 lg:px-10 py-3.5 border-b border-[var(--border-color)] bg-[var(--bg-card)]/90 backdrop-blur">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[var(--border-color)] text-[var(--text-secondary)]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="hidden sm:inline text-xs font-medium text-[var(--text-secondary)]">
              Learn Java. Practice Daily. Master Programming.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] font-medium ${
                isOnline
                  ? "border-emerald-500/25 bg-emerald-500/10 text-[var(--success)]"
                  : "border-amber-500/25 bg-amber-500/10 text-[var(--warning)]"
              }`}
            >
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              <span>{isOnline ? "Online" : "Offline"}</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span>{user?.xp ?? 0} XP</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-semibold">
              <Flame className="w-3.5 h-3.5 text-[var(--warning)]" />
              <span>{user?.streak ?? 0}d</span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
              className="p-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-xs font-medium hover:border-[var(--accent-primary)] transition"
            >
              <UserCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span className="hidden sm:inline">Account</span>
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 lg:px-10 lg:py-8 max-w-7xl w-full mx-auto jp-fade-in">
          {isAuthLoading ? (
            <div className="space-y-6 animate-pulse">
              <div className="h-44 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-28 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
                ))}
              </div>
            </div>
          ) : (
            children
          )}
        </main>
      </div>

      {/* Account / Auth Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md rounded-2xl jp-card p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">JavaPath Account</h2>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {user && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs">
                <div>
                  <div className="font-semibold">Signed in as {user.name}</div>
                  <div className="text-[var(--text-secondary)]">{user.email}</div>
                </div>
                {user.email !== "demo@javapath.dev" && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-500/10 text-[var(--error)] font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Logout
                  </button>
                )}
              </div>
            )}

            <div className="flex rounded-xl p-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-medium">
              <button
                type="button"
                onClick={() => setAuthTab("login")}
                className={`flex-1 py-1.5 rounded-lg transition ${
                  authTab === "login"
                    ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm font-semibold"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthTab("register")}
                className={`flex-1 py-1.5 rounded-lg transition ${
                  authTab === "register"
                    ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm font-semibold"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authTab === "register" && (
                <div>
                  <label className="block text-xs font-medium mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-medium mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                />
              </div>

              {authError && (
                <div className="text-xs text-[var(--error)] bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-xl jp-btn-primary font-semibold text-sm disabled:opacity-50"
              >
                {authLoading
                  ? "Please wait..."
                  : authTab === "login"
                    ? "Sign In"
                    : "Create Account & Save Progress"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
