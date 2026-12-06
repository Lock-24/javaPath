"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { measureClientPerf } from "@/lib/perf";
import { fetchWithTabCache, getTabCache, invalidateTabCache } from "@/lib/tab-cache";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  Code2,
  Bot,
  TrendingUp,
  Megaphone,
  MessageSquareWarning,
  Settings,
  LogOut,
  ShieldAlert,
  Search,
  Plus,
  Trash2,
  Ban,
  CheckCircle2,
  Eye,
  EyeOff,
  Menu,
  X,
} from "lucide-react";
import type { UserProfile } from "@/types";
import { initTabFetchInterceptor } from "@/lib/tab-session";
import { useAuth } from "@/components/AuthProvider";

if (typeof window !== "undefined") {
  initTabFetchInterceptor();
}

type AdminTab =
  | "overview"
  | "users"
  | "courses"
  | "lessons"
  | "exercises"
  | "ai"
  | "progress"
  | "announcements"
  | "feedback"
  | "settings";

const ADMIN_NAV: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "users", label: "User Management", icon: Users },
  { id: "courses", label: "Course Management", icon: BookOpen },
  { id: "lessons", label: "Lesson Management", icon: FileText },
  { id: "exercises", label: "Coding Exercises", icon: Code2 },
  { id: "ai", label: "AI Tutor Management", icon: Bot },
  { id: "progress", label: "Student Progress", icon: TrendingUp },
  { id: "announcements", label: "Announcements", icon: Megaphone },
  { id: "feedback", label: "Feedback & Reports", icon: MessageSquareWarning },
  { id: "settings", label: "Platform Settings", icon: Settings },
];

interface ManagedUser extends UserProfile {
  lessonsCompleted: number;
  questionsSolved: number;
}

interface AdminOverviewData {
  admin: UserProfile;
  metrics: Record<string, number>;
  recentUsers: Record<string, unknown>[];
  recentActivity: Record<string, unknown>[];
  studentProgress: Record<string, unknown>[];
  dailyActivityChart: { activity_date: string; solved: number; lessons: number; xp: number }[];
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const { clearSession } = useAuth();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Overview state
  const initialOverview =
    typeof window !== "undefined" ? getTabCache<AdminOverviewData>("admin-overview", 45_000) : null;
  const [authState, setAuthState] = useState<"LOADING" | "ADMIN" | "FORBIDDEN" | "UNAUTHENTICATED">(
    initialOverview ? "ADMIN" : "LOADING"
  );
  const [notice, setNotice] = useState("");
  const [overview, setOverview] = useState<AdminOverviewData | null>(initialOverview);

  // Users state
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [userSearch, setUserSearch] = useState("");
  const [debouncedUserSearch, setDebouncedUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("ALL");
  const [userStatusFilter, setUserStatusFilter] = useState("ALL");
  const [userPage, setUserPage] = useState(1);
  const [userPagination, setUserPagination] = useState({ page: 1, pageSize: 20, total: 0, totalPages: 1 });
  const [selectedUser, setSelectedUser] = useState<ManagedUser | null>(null);
  const [newUserModal, setNewUserModal] = useState(false);
  const [newUserForm, setNewUserForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    role: "USER" as "USER" | "ADMIN",
  });

  // Content state
  const [modules, setModules] = useState<Record<string, unknown>[]>([]);
  const [lessons, setLessons] = useState<Record<string, unknown>[]>([]);
  const [questions, setQuestions] = useState<Record<string, unknown>[]>([]);
  const [contentSearch, setContentSearch] = useState("");
  const [contentPage, setContentPage] = useState(1);
  const contentLoadedRef = useRef(false);
  const announcementsLoadedRef = useRef(false);
  const feedbackLoadedRef = useRef(false);
  const settingsLoadedRef = useRef(false);
  const [newContentForm, setNewContentForm] = useState({
    title: "",
    description: "",
    moduleId: "mod-01",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
  });

  // Announcements & Feedback & Settings
  const [announcements, setAnnouncements] = useState<Record<string, unknown>[]>([]);
  const [newAnn, setNewAnn] = useState({ title: "", description: "" });
  const [reports, setReports] = useState<Record<string, unknown>[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});

  const loadOverview = useCallback(async (force = false) => {
    initTabFetchInterceptor();
    const t0 = performance.now();
    const data = await fetchWithTabCache(
      "admin-overview",
      async () => {
        const res = await fetch("/api/admin/overview", { cache: "no-store" });
        if (res.status === 401) throw new Error("UNAUTHORIZED");
        if (res.status === 403) throw new Error("FORBIDDEN");
        return res.json();
      },
      { ttlMs: 45_000, force }
    ).catch((err: Error) => {
      if (err.message === "UNAUTHORIZED") {
        setAuthState("UNAUTHENTICATED");
        router.replace("/admin/login?redirect=/admin/dashboard");
      } else if (err.message === "FORBIDDEN") {
        setAuthState("FORBIDDEN");
      }
      return null;
    });
    if (data) {
      measureClientPerf("adminOverviewFetchMs", performance.now() - t0);
      setOverview(data);
      setAuthState("ADMIN");
    }
  }, [router]);

  const loadUsers = useCallback(async () => {
    const params = new URLSearchParams({
      search: debouncedUserSearch,
      role: userRoleFilter,
      status: userStatusFilter,
      page: String(userPage),
      pageSize: "20",
    });
    const res = await fetch(`/api/admin/users?${params.toString()}`);
    if (res.ok) {
      const d = await res.json();
      setUsers(d.users || []);
      if (d.pagination) setUserPagination(d.pagination);
    }
  }, [debouncedUserSearch, userRoleFilter, userStatusFilter, userPage]);

  async function loadContent(force = false) {
    if (!force && contentLoadedRef.current) return;
    const res = await fetch("/api/admin/content");
    if (res.ok) {
      const d = await res.json();
      setModules(d.modules || []);
      setLessons(d.lessons || []);
      setQuestions(d.questions || []);
      contentLoadedRef.current = true;
    }
  }

  async function loadAnnouncements(force = false) {
    if (!force && announcementsLoadedRef.current) return;
    const res = await fetch("/api/admin/announcements?all=1");
    if (res.ok) {
      const d = await res.json();
      setAnnouncements(d.announcements || []);
      announcementsLoadedRef.current = true;
    }
  }

  async function loadFeedback(force = false) {
    if (!force && feedbackLoadedRef.current) return;
    const res = await fetch("/api/admin/feedback");
    if (res.ok) {
      const d = await res.json();
      setReports(d.reports || []);
      feedbackLoadedRef.current = true;
    }
  }

  async function loadSettings(force = false) {
    if (!force && settingsLoadedRef.current) return;
    const res = await fetch("/api/admin/settings");
    if (res.ok) {
      const d = await res.json();
      setSettings(d.settings || {});
      settingsLoadedRef.current = true;
    }
  }

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedUserSearch(userSearch);
      setUserPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [userSearch]);

  useEffect(() => {
    void Promise.resolve().then(() => loadOverview());
  }, [loadOverview]);

  useEffect(() => {
    if (authState !== "ADMIN") return;
    void Promise.resolve().then(() => {
      if (tab === "users") return loadUsers();
      if (tab === "courses" || tab === "lessons" || tab === "exercises") return loadContent();
      if (tab === "announcements") return loadAnnouncements();
      if (tab === "feedback") return loadFeedback();
      if (tab === "settings" || tab === "ai") return loadSettings();
    });
  }, [authState, tab, loadUsers]);

  async function handleLogout() {
    invalidateTabCache();
    await clearSession();
    router.replace("/admin/login");
  }

  function flash(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3000);
  }

  const CONTENT_PAGE_SIZE = 20;
  const contentList = useMemo(() => {
    const raw = tab === "courses" ? modules : tab === "lessons" ? lessons : questions;
    if (!contentSearch) return raw;
    const s = contentSearch.toLowerCase();
    return raw.filter((item) => `${item.title} ${item.id}`.toLowerCase().includes(s));
  }, [tab, modules, lessons, questions, contentSearch]);
  const contentTotalPages = Math.max(1, Math.ceil(contentList.length / CONTENT_PAGE_SIZE));
  const safeContentPage = Math.min(contentPage, contentTotalPages);
  const paginatedContent = useMemo(
    () =>
      contentList.slice(
        (safeContentPage - 1) * CONTENT_PAGE_SIZE,
        safeContentPage * CONTENT_PAGE_SIZE
      ),
    [contentList, safeContentPage]
  );

  if (authState === "LOADING") {
    return (
      <div className="min-h-screen flex">
        <aside className="hidden lg:block w-64 shrink-0 border-r border-[var(--border-color)] bg-[var(--bg-card)] p-4 space-y-3 animate-pulse">
          <div className="h-10 rounded-xl bg-[var(--bg-secondary)]" />
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-9 rounded-xl bg-[var(--bg-secondary)]" />
          ))}
        </aside>
        <main className="flex-1 p-6 lg:p-8 space-y-6 animate-pulse">
          <div className="h-12 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
            ))}
          </div>
          <div className="h-64 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
        </main>
      </div>
    );
  }

  if (authState === "FORBIDDEN") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full p-8 rounded-2xl jp-card text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-[var(--error)] flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-semibold">403 — Access Denied</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Administrator privileges are required to access `/admin/dashboard`. Student accounts
            cannot perform administrative operations.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link href="/dashboard" className="px-5 py-2.5 rounded-xl jp-btn-primary text-sm font-semibold">
              Return to Student Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (authState === "UNAUTHENTICATED" || !overview) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-[var(--text-secondary)]">
        Redirecting to administrator sign in...
      </div>
    );
  }

  const m = overview.metrics;

  return (
    <div className="min-h-screen flex text-[var(--text-primary)]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Admin Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 flex flex-col border-r border-[var(--border-color)] bg-[var(--bg-card)] transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#635BFF] flex items-center justify-center font-bold text-white">
              J
            </div>
            <div>
              <div className="font-bold text-sm leading-none">JavaPath Admin</div>
              <div className="text-[10px] text-[var(--accent-primary)] font-semibold mt-1">
                Platform Control
              </div>
            </div>
          </div>
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setContentPage(1);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition text-left ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[var(--border-color)] space-y-2">
          <div className="px-3 py-2 rounded-xl bg-[var(--bg-secondary)] text-xs">
            <div className="font-semibold truncate">{overview.admin.name}</div>
            <div className="text-[11px] text-[var(--text-secondary)] truncate">
              @{overview.admin.username} • ADMIN
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-red-500/25 text-[var(--error)] hover:bg-red-500/10 text-xs font-semibold transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8 py-3.5 border-b border-[var(--border-color)] bg-[var(--bg-card)]/90 backdrop-blur">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[var(--border-color)]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-base font-semibold">
              {ADMIN_NAV.find((n) => n.id === tab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <Link
              href="/dashboard"
              className="px-3 py-1.5 rounded-xl border border-[var(--border-color)] hover:border-[var(--accent-primary)] font-medium"
            >
              Student View
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {notice && (
            <div className="p-3.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-primary)]/30 text-xs font-semibold text-[var(--accent-primary)]">
              {notice}
            </div>
          )}

          {/* OVERVIEW TAB */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                {[
                  { label: "Total Users", val: m.totalUsers },
                  { label: "Active Users", val: m.activeUsers },
                  { label: "Java Modules", val: m.totalModules },
                  { label: "Published Lessons", val: m.publishedLessons },
                  { label: "Coding Exercises", val: m.totalExercises },
                  { label: "Total Attempts", val: m.totalAttempts },
                ].map((card) => (
                  <div key={card.label} className="p-4 rounded-2xl jp-card">
                    <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                      {card.label}
                    </div>
                    <div className="text-2xl font-semibold mt-1">{card.val}</div>
                  </div>
                ))}
              </div>

              {/* Activity Chart */}
              <div className="p-6 rounded-2xl jp-card space-y-4">
                <h2 className="font-semibold text-sm">7-Day Platform Learning Activity</h2>
                {overview.dailyActivityChart.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">
                    No student study activity recorded yet.
                  </p>
                ) : (
                  <div className="grid grid-cols-7 gap-3 items-end h-36 pt-4">
                    {overview.dailyActivityChart
                      .slice()
                      .reverse()
                      .map((d) => {
                        const maxXp = Math.max(
                          100,
                          ...overview.dailyActivityChart.map((x) => x.xp || 0)
                        );
                        const hPct = Math.max(10, Math.round(((d.xp || 0) / maxXp) * 100));
                        return (
                          <div key={d.activity_date} className="flex flex-col items-center gap-1.5 h-full justify-end">
                            <div className="text-[10px] font-mono text-[var(--text-secondary)]">
                              {d.xp} XP
                            </div>
                            <div
                              className="w-full max-w-[36px] rounded-t-lg bg-[#635BFF]"
                              style={{ height: `${hPct}%` }}
                            />
                            <div className="text-[10px] font-mono text-[var(--text-secondary)]">
                              {d.activity_date.slice(5)}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent User Registrations */}
                <div className="p-6 rounded-2xl jp-card space-y-3">
                  <h2 className="font-semibold text-sm">Recent User Registrations</h2>
                  <div className="space-y-2">
                    {overview.recentUsers.map((u) => (
                      <div
                        key={String(u.id)}
                        className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] text-xs"
                      >
                        <div>
                          <div className="font-semibold">
                            {String(u.name)}{" "}
                            <span className="text-[var(--text-secondary)]">@{String(u.username)}</span>
                          </div>
                          <div className="text-[var(--text-secondary)]">{String(u.email)}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] font-semibold">
                          {String(u.role)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Platform Activity */}
                <div className="p-6 rounded-2xl jp-card space-y-3">
                  <h2 className="font-semibold text-sm">Recent Platform Activity</h2>
                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {overview.recentActivity.map((act) => (
                      <div
                        key={String(act.id)}
                        className="p-3 rounded-xl bg-[var(--bg-secondary)] text-xs space-y-0.5"
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span className="text-[var(--accent-primary)]">{String(act.action)}</span>
                          <span className="text-[10px] text-[var(--text-secondary)] font-mono">
                            {String(act.created_at)}
                          </span>
                        </div>
                        <div className="text-[var(--text-secondary)]">
                          {String(act.details || act.username || "System event")}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* USER MANAGEMENT TAB */}
          {tab === "users" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl jp-card">
                <div className="flex flex-wrap items-center gap-3 flex-1">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      placeholder="Search name, email, or username..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                    />
                  </div>
                  <select
                    value={userRoleFilter}
                    onChange={(e) => {
                      setUserRoleFilter(e.target.value);
                      setUserPage(1);
                    }}
                    className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                  >
                    <option value="ALL">All Roles</option>
                    <option value="USER">Student (USER)</option>
                    <option value="ADMIN">Admin (ADMIN)</option>
                  </select>
                  <select
                    value={userStatusFilter}
                    onChange={(e) => {
                      setUserStatusFilter(e.target.value);
                      setUserPage(1);
                    }}
                    className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="ACTIVE">Active</option>
                    <option value="SUSPENDED">Suspended</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setNewUserModal((s) => !s)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl jp-btn-primary text-xs font-semibold"
                >
                  <Plus className="w-4 h-4" /> Create Account
                </button>
              </div>

              {newUserModal && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch("/api/admin/users", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(newUserForm),
                    });
                    const d = await res.json();
                    if (!res.ok) {
                      flash(d.error || "Failed to create user");
                    } else {
                      flash(`Created ${newUserForm.role} account @${newUserForm.username}`);
                      setNewUserModal(false);
                      setNewUserForm({ name: "", username: "", email: "", password: "", role: "USER" });
                      loadUsers();
                    }
                  }}
                  className="p-5 rounded-2xl jp-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
                >
                  <input
                    required
                    placeholder="Full Name"
                    value={newUserForm.name}
                    onChange={(e) => setNewUserForm({ ...newUserForm, name: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                  />
                  <input
                    required
                    placeholder="Username"
                    value={newUserForm.username}
                    onChange={(e) => setNewUserForm({ ...newUserForm, username: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    value={newUserForm.email}
                    onChange={(e) => setNewUserForm({ ...newUserForm, email: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                  />
                  <input
                    required
                    type="password"
                    placeholder="Password (8+ chars)"
                    value={newUserForm.password}
                    onChange={(e) => setNewUserForm({ ...newUserForm, password: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                  />
                  <div className="flex gap-2">
                    <select
                      value={newUserForm.role}
                      onChange={(e) =>
                        setNewUserForm({ ...newUserForm, role: e.target.value as "USER" | "ADMIN" })
                      }
                      className="px-2.5 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                    >
                      <option value="USER">USER</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                    <button type="submit" className="flex-1 py-2 rounded-xl jp-btn-primary text-xs font-semibold">
                      Save
                    </button>
                  </div>
                </form>
              )}

              <div className="rounded-2xl jp-card overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                    <tr>
                      <th className="p-3.5 font-semibold">User</th>
                      <th className="p-3.5 font-semibold">Role</th>
                      <th className="p-3.5 font-semibold">Status</th>
                      <th className="p-3.5 font-semibold">Learning Progress</th>
                      <th className="p-3.5 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-color)]">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-[var(--bg-secondary)]/50">
                        <td className="p-3.5">
                          <div className="font-semibold">{u.name}</div>
                          <div className="text-[var(--text-secondary)]">
                            @{u.username} • {u.email}
                          </div>
                        </td>
                        <td className="p-3.5">
                          <select
                            value={u.role}
                            disabled={u.id === overview.admin.id}
                            onChange={async (e) => {
                              const res = await fetch("/api/admin/users", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ userId: u.id, role: e.target.value }),
                              });
                              const d = await res.json();
                              flash(res.ok ? `Role updated for @${u.username}` : d.error);
                              loadUsers();
                            }}
                            className="px-2 py-1 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)]"
                          >
                            <option value="USER">USER</option>
                            <option value="ADMIN">ADMIN</option>
                          </select>
                        </td>
                        <td className="p-3.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-semibold ${
                              u.accountStatus === "ACTIVE"
                                ? "bg-emerald-500/10 text-[var(--success)]"
                                : "bg-red-500/10 text-[var(--error)]"
                            }`}
                          >
                            {u.accountStatus}
                          </span>
                        </td>
                        <td className="p-3.5 text-[var(--text-secondary)]">
                          {u.xp} XP • {u.lessonsCompleted} lessons • {u.questionsSolved} solved
                        </td>
                        <td className="p-3.5">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedUser(u)}
                              className="px-2.5 py-1 rounded-lg border border-[var(--border-color)] hover:border-[var(--accent-primary)]"
                            >
                              Profile
                            </button>
                            {u.id !== overview.admin.id && (
                              <>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    const nextStatus =
                                      u.accountStatus === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
                                    await fetch("/api/admin/users", {
                                      method: "PATCH",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({
                                        userId: u.id,
                                        accountStatus: nextStatus,
                                      }),
                                    });
                                    flash(`${u.username} is now ${nextStatus}`);
                                    loadUsers();
                                  }}
                                  title={u.accountStatus === "ACTIVE" ? "Suspend" : "Reactivate"}
                                  className="p-1.5 rounded-lg border border-[var(--border-color)] hover:border-[var(--warning)]"
                                >
                                  {u.accountStatus === "ACTIVE" ? (
                                    <Ban className="w-3.5 h-3.5 text-[var(--warning)]" />
                                  ) : (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)]" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    if (!confirm(`Delete account @${u.username}?`)) return;
                                    await fetch(`/api/admin/users?userId=${u.id}`, {
                                      method: "DELETE",
                                    });
                                    flash(`Deleted @${u.username}`);
                                    loadUsers();
                                  }}
                                  className="p-1.5 rounded-lg border border-red-500/25 text-[var(--error)] hover:bg-red-500/10"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {userPagination.totalPages > 1 && (
                <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span>
                    Page {userPagination.page} of {userPagination.totalPages} ({userPagination.total} users)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={userPage <= 1}
                      onClick={() => setUserPage((p) => Math.max(1, p - 1))}
                      className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={userPage >= userPagination.totalPages}
                      onClick={() => setUserPage((p) => Math.min(userPagination.totalPages, p + 1))}
                      className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}

              {selectedUser && (
                <div className="p-5 rounded-2xl jp-card flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1 text-xs">
                    <div className="text-sm font-semibold">
                      {selectedUser.name} (@{selectedUser.username})
                    </div>
                    <div className="text-[var(--text-secondary)]">
                      {selectedUser.email} • Joined {selectedUser.createdAt}
                    </div>
                    <div>
                      XP: <strong>{selectedUser.xp}</strong> • Streak:{" "}
                      <strong>{selectedUser.streak}d</strong> • Lessons:{" "}
                      <strong>{selectedUser.lessonsCompleted}</strong> • Solved:{" "}
                      <strong>{selectedUser.questionsSolved}</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedUser(null)}
                    className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] text-xs"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          )}

          {/* COURSE / LESSON / EXERCISES MANAGEMENT */}
          {(tab === "courses" || tab === "lessons" || tab === "exercises") && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl jp-card">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={contentSearch}
                    onChange={(e) => {
                      setContentSearch(e.target.value);
                      setContentPage(1);
                    }}
                    placeholder={`Search ${tab}...`}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                  />
                </div>
              </div>

              {/* Quick Create Form */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const entity =
                    tab === "courses" ? "MODULE" : tab === "lessons" ? "LESSON" : "QUESTION";
                  await fetch("/api/admin/content", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ entity, data: newContentForm }),
                  });
                  flash(`Created new ${entity.toLowerCase()}: ${newContentForm.title}`);
                  setNewContentForm({ ...newContentForm, title: "", description: "" });
                  loadContent(true);
                }}
                className="p-5 rounded-2xl jp-card grid grid-cols-1 md:grid-cols-4 gap-3"
              >
                <input
                  required
                  placeholder={`New ${tab === "courses" ? "module" : tab === "lessons" ? "lesson" : "exercise"} title`}
                  value={newContentForm.title}
                  onChange={(e) => setNewContentForm({ ...newContentForm, title: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                />
                <input
                  placeholder="Short description / prompt"
                  value={newContentForm.description}
                  onChange={(e) =>
                    setNewContentForm({ ...newContentForm, description: e.target.value })
                  }
                  className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                />
                <select
                  value={newContentForm.difficulty}
                  onChange={(e) =>
                    setNewContentForm({ ...newContentForm, difficulty: e.target.value })
                  }
                  className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
                >
                  <option value="BEGINNER">BEGINNER</option>
                  <option value="INTERMEDIATE">INTERMEDIATE</option>
                  <option value="ADVANCED">ADVANCED</option>
                </select>
                <button type="submit" className="py-2 rounded-xl jp-btn-primary text-xs font-semibold">
                  + Add {tab === "courses" ? "Module" : tab === "lessons" ? "Lesson" : "Exercise"}
                </button>
              </form>

              <div className="rounded-2xl jp-card divide-y divide-[var(--border-color)]">
                {paginatedContent.map((item) => {
                    const entity =
                      tab === "courses" ? "MODULE" : tab === "lessons" ? "LESSON" : "QUESTION";
                    const published = Boolean(item.published);
                    return (
                      <div
                        key={String(item.id)}
                        className="p-4 flex flex-wrap items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold truncate">{String(item.title)}</div>
                          <div className="text-[var(--text-secondary)] font-mono text-[11px]">
                            {String(item.id)} {item.difficulty ? `• ${String(item.difficulty)}` : ""}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              await fetch("/api/admin/content", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  entity,
                                  id: item.id,
                                  published: !published,
                                }),
                              });
                              loadContent(true);
                            }}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-semibold ${
                              published
                                ? "bg-emerald-500/10 text-[var(--success)]"
                                : "bg-amber-500/10 text-[var(--warning)]"
                            }`}
                          >
                            {published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                            <span>{published ? "Published" : "Unpublished"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(`/api/admin/content?entity=${entity}&id=${item.id}`, {
                                method: "DELETE",
                              });
                              loadContent(true);
                            }}
                            className="p-1.5 rounded-lg border border-red-500/25 text-[var(--error)]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {contentTotalPages > 1 && (
                <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span>
                    Page {safeContentPage} of {contentTotalPages} ({contentList.length} items)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safeContentPage <= 1}
                      onClick={() => setContentPage((p) => Math.max(1, p - 1))}
                      className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={safeContentPage >= contentTotalPages}
                      onClick={() => setContentPage((p) => Math.min(contentTotalPages, p + 1))}
                      className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STUDENT PROGRESS TAB */}
          {tab === "progress" && (
            <div className="rounded-2xl jp-card overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                  <tr>
                    <th className="p-3.5 font-semibold">Student</th>
                    <th className="p-3.5 font-semibold">XP</th>
                    <th className="p-3.5 font-semibold">Streak</th>
                    <th className="p-3.5 font-semibold">Lessons</th>
                    <th className="p-3.5 font-semibold">Solved / Attempts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {overview.studentProgress.map((s) => (
                    <tr key={String(s.id)}>
                      <td className="p-3.5">
                        <div className="font-semibold">{String(s.name)}</div>
                        <div className="text-[var(--text-secondary)]">@{String(s.username)}</div>
                      </td>
                      <td className="p-3.5 font-semibold text-[var(--accent-primary)]">{String(s.xp)}</td>
                      <td className="p-3.5">{String(s.streak)}d</td>
                      <td className="p-3.5">{String(s.lessons_completed)}</td>
                      <td className="p-3.5">
                        {String(s.questions_solved)} / {String(s.total_attempts)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ANNOUNCEMENTS TAB */}
          {tab === "announcements" && (
            <div className="space-y-5">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await fetch("/api/admin/announcements", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newAnn),
                  });
                  setNewAnn({ title: "", description: "" });
                  flash("Announcement published to students.");
                  loadAnnouncements(true);
                }}
                className="p-5 rounded-2xl jp-card space-y-3"
              >
                <h2 className="font-semibold text-sm">Publish Platform Announcement</h2>
                <input
                  required
                  placeholder="Announcement title"
                  value={newAnn.title}
                  onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Announcement details..."
                  value={newAnn.description}
                  onChange={(e) => setNewAnn({ ...newAnn, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
                />
                <button type="submit" className="px-5 py-2 rounded-xl jp-btn-primary text-xs font-semibold">
                  Publish Announcement
                </button>
              </form>

              <div className="space-y-3">
                {announcements.map((a) => (
                  <div
                    key={String(a.id)}
                    className="p-4 rounded-2xl jp-card flex items-start justify-between gap-4 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="font-semibold text-sm">{String(a.title)}</div>
                      <p className="text-[var(--text-secondary)]">{String(a.description)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/announcements?id=${a.id}`, { method: "DELETE" });
                        loadAnnouncements(true);
                      }}
                      className="p-1.5 rounded-lg border border-red-500/25 text-[var(--error)]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FEEDBACK & REPORTS TAB */}
          {tab === "feedback" && (
            <div className="space-y-3">
              {reports.length === 0 ? (
                <div className="p-8 text-center jp-card rounded-2xl text-xs text-[var(--text-secondary)]">
                  No student feedback or bug reports submitted yet.
                </div>
              ) : (
                reports.map((r) => (
                  <div key={String(r.id)} className="p-5 rounded-2xl jp-card space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-semibold text-sm">{String(r.subject)}</div>
                      <select
                        value={String(r.status)}
                        onChange={async (e) => {
                          await fetch("/api/admin/feedback", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: r.id, status: e.target.value }),
                          });
                          loadFeedback(true);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] font-semibold"
                      >
                        <option value="OPEN">OPEN</option>
                        <option value="REVIEWED">REVIEWED</option>
                        <option value="RESOLVED">RESOLVED</option>
                      </select>
                    </div>
                    <p className="text-[var(--text-secondary)]">{String(r.message)}</p>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      From: {String(r.user_name)} (@{String(r.username)}) • {String(r.category)}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* AI TUTOR & PLATFORM SETTINGS TABS */}
          {(tab === "ai" || tab === "settings") && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch("/api/admin/settings", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ settings }),
                });
                flash("Platform & AI configuration saved.");
              }}
              className="p-6 rounded-2xl jp-card space-y-4 max-w-2xl"
            >
              <h2 className="font-semibold text-base">
                {tab === "ai" ? "AI Tutor Platform Configuration" : "General Platform Settings"}
              </h2>

              <div className="space-y-3 text-sm">
                <label className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--bg-secondary)]">
                  <span>Allow Public Student Registrations</span>
                  <input
                    type="checkbox"
                    checked={settings.allow_registration !== "false"}
                    onChange={(e) =>
                      setSettings({ ...settings, allow_registration: String(e.target.checked) })
                    }
                  />
                </label>

                <label className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--bg-secondary)]">
                  <span>Enable Cloud Gemini AI Tutor</span>
                  <input
                    type="checkbox"
                    checked={settings.ai_gemini_enabled !== "false"}
                    onChange={(e) =>
                      setSettings({ ...settings, ai_gemini_enabled: String(e.target.checked) })
                    }
                  />
                </label>

                <label className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--bg-secondary)]">
                  <span>Allow On-Device WebLLM Offline AI</span>
                  <input
                    type="checkbox"
                    checked={settings.ai_local_enabled !== "false"}
                    onChange={(e) =>
                      setSettings({ ...settings, ai_local_enabled: String(e.target.checked) })
                    }
                  />
                </label>

                <div>
                  <label className="block text-xs font-semibold mb-1">Default Gemini Model</label>
                  <input
                    type="text"
                    value={settings.ai_gemini_model || "gemini-2.0-flash"}
                    onChange={(e) => setSettings({ ...settings, ai_gemini_model: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm font-mono"
                  />
                </div>
              </div>

              <button type="submit" className="px-5 py-2.5 rounded-xl jp-btn-primary text-xs font-semibold">
                Save Configuration
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
