"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { fetchWithTabCache, getTabCache } from "@/lib/tab-cache";
import { measureClientPerf } from "@/lib/perf";
import {
  Map,
  Code2,
  Calendar,
  Trophy,
  AlertCircle,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Compass,
  Clock,
  Megaphone,
  MessageSquarePlus,
} from "lucide-react";

interface DashboardData {
  user: { name: string; xp: number; streak: number; longestStreak: number; weeklyGoal: number };
  stats: {
    modulesCompleted: number;
    totalModules: number;
    lessonsCompleted: number;
    totalLessons: number;
    questionsAttempted: number;
    questionsSolved: number;
    totalQuestions: number;
    accuracy: number;
    totalStudyMinutes: number;
  };
  moduleProgress: {
    moduleId: string;
    number: number;
    title: string;
    lessonsDone: number;
    lessonsTotal: number;
    completed: boolean;
  }[];
  recommendations: {
    type: string;
    title: string;
    reason: string;
    targetId: string;
    difficulty: string;
  }[];
  dailyChallenge: {
    date: string;
    question: { id: string; title: string; difficulty: string; xpReward: number };
    completed: boolean;
  };
  weakTopics: { topicId: string; topicTitle: string; accuracy: number; attempted: number }[];
  recentQuestions: { questionId: string; title: string; difficulty: string; solved: boolean }[];
  announcements?: { id: string; title: string; description: string; created_at: string }[];
  achievements: { badge_id: string; title: string; description: string }[];
}

export default function DashboardPage() {
  const { user, authInitialized } = useAuth();
  const initialDash = typeof window !== "undefined" ? getTabCache<DashboardData>("dashboard", 120_000) : null;
  const [data, setData] = useState<DashboardData | null>(initialDash);
  const [loading, setLoading] = useState(!initialDash);
  const [loadError, setLoadError] = useState("");
  const [announcements, setAnnouncements] = useState<
    { id: string; title: string; description: string; created_at: string }[]
  >(initialDash?.announcements ?? []);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [fbCategory, setFbCategory] = useState<"FEEDBACK" | "BUG" | "CONTENT">("FEEDBACK");
  const [fbSubject, setFbSubject] = useState("");
  const [fbMessage, setFbMessage] = useState("");
  const [fbSent, setFbSent] = useState(false);

  const dataRef = React.useRef<DashboardData | null>(initialDash);

  const loadDashboard = useCallback(async (force = false) => {
    const cached = !force ? getTabCache<DashboardData>("dashboard", 45_000) : null;
    if (force && !dataRef.current) {
      setLoading(true);
    }
    const t0 = performance.now();
    try {
      const d = await fetchWithTabCache<DashboardData>(
        "dashboard",
        async () => {
          const dashRes = await fetch("/api/dashboard", { cache: "no-store" });
          const payload = await dashRes.json();
          if (!dashRes.ok || !payload?.stats) {
            throw new Error(payload?.error || "Unable to load your dashboard.");
          }
          return payload as DashboardData;
        },
        { ttlMs: 45_000, force }
      );
      measureClientPerf("dashboardFetchMs", performance.now() - t0);
      dataRef.current = d;
      setLoadError("");
      setData(d);
      if (Array.isArray(d.announcements)) {
        setAnnouncements(d.announcements);
      }
      if (!cached) {
        measureClientPerf("dashboardUsableMs", performance.now());
      } else {
        measureClientPerf("dashboardUsableMs", performance.now());
      }
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Network error while loading dashboard.");
      if (!dataRef.current) setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authInitialized || !user) return;
    void Promise.resolve().then(() => loadDashboard(false));
  }, [authInitialized, user, loadDashboard]);

  const { lessonPct, primaryRec, currentModule, currentModPct } = useMemo(() => {
    if (!data) {
      return { lessonPct: 0, primaryRec: undefined, currentModule: undefined, currentModPct: 0 };
    }
    const pct =
      data.stats.totalLessons > 0
        ? Math.round((data.stats.lessonsCompleted / data.stats.totalLessons) * 100)
        : 0;
    const rec = data.recommendations[0];
    const mod =
      data.moduleProgress.find((m) => !m.completed && m.lessonsDone > 0) ??
      data.moduleProgress.find((m) => !m.completed) ??
      data.moduleProgress[0];
    const modPct =
      mod && mod.lessonsTotal > 0 ? Math.round((mod.lessonsDone / mod.lessonsTotal) * 100) : 0;
    return { lessonPct: pct, primaryRec: rec, currentModule: mod, currentModPct: modPct };
  }, [data]);

  if ((loading || !authInitialized) && !data) {
    return (
      <div className="space-y-10 pb-8 animate-pulse">
        <div className="h-64 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-44 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
          <div className="h-44 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-44 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
          ))}
        </div>
      </div>
    );
  }

  if (loadError && !data) {
    return (
      <div className="p-8 rounded-2xl jp-card text-center space-y-3">
        <h2 className="text-lg font-semibold">Could not load dashboard</h2>
        <p className="text-sm text-[var(--text-secondary)]">
          {loadError || "Session data is unavailable."}
        </p>
        <button
          type="button"
          onClick={() => loadDashboard(true)}
          className="px-4 py-2 rounded-xl jp-btn-primary text-xs font-semibold"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-10 pb-8">
      {/* Editorial Welcome Hero */}
      <section className="rounded-3xl jp-card p-7 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Welcome back, {data.user.name}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight leading-tight">
              Build lasting fluency in Java, one concept at a time.
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Follow the structured 14-module curriculum or jump directly into coding challenges
              with our isolated Java compiler and hybrid AI tutor.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={
                primaryRec
                  ? primaryRec.type === "QUESTION"
                    ? `/practice/${primaryRec.targetId}`
                    : `/lessons/${primaryRec.targetId}`
                  : "/learn"
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl jp-btn-primary font-semibold text-sm shadow-sm"
            >
              <span>Continue Learning</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)] font-semibold text-sm transition"
            >
              <Code2 className="w-4 h-4 text-[var(--accent-primary)]" />
              <span>Practice Mode</span>
            </Link>
          </div>
        </div>

        {/* Overall Java Progress */}
        <div className="mt-8 pt-6 border-t border-[var(--border-color)]">
          <div className="flex items-center justify-between text-sm mb-2.5">
            <span className="font-semibold">Overall Java Curriculum</span>
            <span className="text-[var(--text-secondary)]">
              {data.stats.lessonsCompleted} of {data.stats.totalLessons} lessons completed ({lessonPct}%)
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#635BFF] transition-all duration-500"
              style={{ width: `${lessonPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Guided Learning & Practice Mode Entry Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/learn" className="rounded-2xl jp-card jp-card-hover p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold">Guided Learning Mode</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Structured 14-module roadmap with prerequisites, interactive visualizations, and
              topic milestones from Introduction to Multithreading.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)]">
            <span>Explore Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>

        <Link href="/practice" className="rounded-2xl jp-card jp-card-hover p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-[var(--success)] flex items-center justify-center">
              <Code2 className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold">Practice Mode</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Unrestricted access to {data.stats.totalQuestions} coding problems, MCQs, output
              predictions, and debugging challenges with a live Java sandbox.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--success)]">
            <span>Open Question Bank</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </section>

      {/* Key Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl jp-card">
          <div className="text-xs font-medium text-[var(--text-secondary)]">Modules Completed</div>
          <div className="text-2xl font-semibold mt-1.5">
            {data.stats.modulesCompleted}
            <span className="text-sm font-normal text-[var(--text-secondary)]">
              {" "}/ {data.stats.totalModules}
            </span>
          </div>
        </div>
        <div className="p-5 rounded-2xl jp-card">
          <div className="text-xs font-medium text-[var(--text-secondary)]">Problems Solved</div>
          <div className="text-2xl font-semibold mt-1.5">
            {data.stats.questionsSolved}
            <span className="text-sm font-normal text-[var(--text-secondary)]">
              {" "}/ {data.stats.totalQuestions}
            </span>
          </div>
        </div>
        <div className="p-5 rounded-2xl jp-card">
          <div className="text-xs font-medium text-[var(--text-secondary)]">Accuracy Rate</div>
          <div className="text-2xl font-semibold mt-1.5 text-[var(--success)]">
            {data.stats.accuracy}%
          </div>
        </div>
        <div className="p-5 rounded-2xl jp-card">
          <div className="text-xs font-medium text-[var(--text-secondary)] flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Study Time
          </div>
          <div className="text-2xl font-semibold mt-1.5">
            {data.stats.totalStudyMinutes}{" "}
            <span className="text-sm font-normal text-[var(--text-secondary)]">min</span>
          </div>
        </div>
      </section>

      {/* Current Module + Daily Challenge + Recommended Lesson */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Learning Module */}
        {currentModule && (
          <div className="p-6 rounded-2xl jp-card flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                <Map className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                Current Module
              </span>
              <h3 className="text-lg font-semibold">
                {String(currentModule.number).padStart(2, "0")}. {currentModule.title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {currentModule.lessonsDone} of {currentModule.lessonsTotal} lessons completed
              </p>
              <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden mt-2">
                <div
                  className="h-full bg-[#635BFF]"
                  style={{ width: `${currentModPct}%` }}
                />
              </div>
            </div>
            <Link
              href="/learn"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              <span>Resume Module</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Recommended Lesson */}
        <div className="p-6 rounded-2xl jp-card flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Recommended Next
            </span>
            {primaryRec ? (
              <>
                <h3 className="text-lg font-semibold">{primaryRec.title}</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {primaryRec.reason}
                </p>
              </>
            ) : (
              <p className="text-sm text-[var(--text-secondary)]">
                Start Module 1 to receive tailored recommendations.
              </p>
            )}
          </div>
          <Link
            href={
              primaryRec
                ? primaryRec.type === "QUESTION"
                  ? `/practice/${primaryRec.targetId}`
                  : `/lessons/${primaryRec.targetId}`
                : "/learn"
            }
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
          >
            <span>Open Lesson</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Daily Coding Challenge */}
        <div className="p-6 rounded-2xl jp-card flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--warning)] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Daily Challenge
              </span>
              {data.dailyChallenge.completed ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--success)]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Done
                </span>
              ) : (
                <span className="text-xs font-semibold text-[var(--warning)]">+50 Bonus XP</span>
              )}
            </div>
            <h3 className="text-lg font-semibold">{data.dailyChallenge.question.title}</h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {data.dailyChallenge.date} • {data.dailyChallenge.question.difficulty}
            </p>
          </div>
          <Link
            href="/daily-challenge"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--warning)] hover:underline"
          >
            <span>{data.dailyChallenge.completed ? "Review Solution" : "Solve Challenge"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Weak Topics, Recent Activities, Achievements */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl jp-card space-y-3">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[var(--error)]" />
            <span>Weak Topics to Revise</span>
          </h3>
          {data.weakTopics.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              No weak topics detected yet. Attempt questions in Practice Mode for personalized diagnostics.
            </p>
          ) : (
            <div className="space-y-2">
              {data.weakTopics.slice(0, 4).map((wt) => (
                <Link
                  key={wt.topicId}
                  href="/revision"
                  className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] hover:bg-[var(--accent-soft)] text-xs transition"
                >
                  <span className="font-medium truncate pr-2">{wt.topicTitle}</span>
                  <span className="text-[var(--error)] font-semibold shrink-0">{wt.accuracy}%</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl jp-card space-y-3">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>Recent Activities</span>
          </h3>
          {data.recentQuestions.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Your recent practice attempts will appear here once you start solving problems.
            </p>
          ) : (
            <div className="space-y-2">
              {data.recentQuestions.slice(0, 4).map((rq) => (
                <Link
                  key={rq.questionId}
                  href={`/practice/${rq.questionId}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] hover:bg-[var(--accent-soft)] text-xs transition"
                >
                  <span className="font-medium truncate pr-2">{rq.title}</span>
                  <span
                    className={`font-semibold shrink-0 ${
                      rq.solved ? "text-[var(--success)]" : "text-[var(--warning)]"
                    }`}
                  >
                    {rq.solved ? "Solved" : "Attempted"}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl jp-card space-y-3">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[var(--warning)]" />
            <span>Achievement Highlights ({data.achievements.length})</span>
          </h3>
          {data.achievements.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Complete your first lesson or solve a Java challenge to unlock milestone badges.
            </p>
          ) : (
            <div className="space-y-2">
              {data.achievements.slice(0, 4).map((ach) => (
                <div
                  key={ach.badge_id}
                  className="p-3 rounded-xl bg-[var(--bg-secondary)] text-xs"
                >
                  <div className="font-semibold">{ach.title}</div>
                  <div className="text-[var(--text-secondary)] mt-0.5">{ach.description}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {/* Announcements & Feedback Row */}
      {(announcements.length > 0 || true) && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-2xl jp-card space-y-3">
            <h3 className="font-semibold text-sm flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[var(--accent-primary)]" />
              <span>Platform Announcements</span>
            </h3>
            {announcements.length === 0 ? (
              <p className="text-xs text-[var(--text-secondary)]">
                No active announcements right now. Check back for curriculum updates and events.
              </p>
            ) : (
              <div className="space-y-2.5">
                {announcements.slice(0, 3).map((a) => (
                  <div key={a.id} className="p-3.5 rounded-xl bg-[var(--bg-secondary)] text-xs space-y-1">
                    <div className="font-semibold text-sm">{a.title}</div>
                    <p className="text-[var(--text-secondary)]">{a.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 rounded-2xl jp-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <MessageSquarePlus className="w-4 h-4 text-[var(--accent-primary)]" />
                <span>Feedback &amp; Bug Reports</span>
              </h3>
              <button
                type="button"
                onClick={() => setFeedbackOpen((v) => !v)}
                className="text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                {feedbackOpen ? "Close" : "Submit"}
              </button>
            </div>
            {fbSent && (
              <div className="text-xs text-[var(--success)] font-semibold">
                Thank you! Your report was sent to the JavaPath team.
              </div>
            )}
            {feedbackOpen ? (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const r = await fetch("/api/admin/feedback", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      category: fbCategory,
                      subject: fbSubject,
                      message: fbMessage,
                    }),
                  });
                  if (r.ok) {
                    setFbSubject("");
                    setFbMessage("");
                    setFeedbackOpen(false);
                    setFbSent(true);
                    setTimeout(() => setFbSent(false), 3000);
                  }
                }}
                className="space-y-2.5 text-xs"
              >
                <select
                  value={fbCategory}
                  onChange={(e) => setFbCategory(e.target.value as "FEEDBACK" | "BUG" | "CONTENT")}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)]"
                >
                  <option value="FEEDBACK">General Feedback</option>
                  <option value="BUG">Bug Report</option>
                  <option value="CONTENT">Lesson / Question Issue</option>
                </select>
                <input
                  required
                  placeholder="Subject"
                  value={fbSubject}
                  onChange={(e) => setFbSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)]"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Describe your feedback..."
                  value={fbMessage}
                  onChange={(e) => setFbMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)]"
                />
                <button type="submit" className="w-full py-2 rounded-xl jp-btn-primary font-semibold">
                  Send to Admin
                </button>
              </form>
            ) : (
              <p className="text-xs text-[var(--text-secondary)]">
                Spotted an issue or have a feature suggestion? Send a report directly to the
                administrators.
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
