"use client";

import React, { useEffect, useState } from "react";
import { BarChart3, Trophy, Flame, Clock, Target } from "lucide-react";
import { fetchWithTabCache, getTabCache } from "@/lib/tab-cache";

interface AnalyticsData {
  user: { xp: number; streak: number; longestStreak: number; weeklyGoal: number };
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
  difficultyBreakdown: {
    difficulty: string;
    attempted: number;
    solved: number;
    totalAvailable: number;
  }[];
  moduleProgress: {
    moduleId: string;
    number: number;
    title: string;
    lessonsDone: number;
    lessonsTotal: number;
    questionsSolved: number;
    questionsTotal: number;
  }[];
  topicPerformance: {
    topicId: string;
    topicTitle: string;
    attempted: number;
    solved: number;
    accuracy: number;
  }[];
  studyActivity: {
    activity_date: string;
    minutes_studied: number;
    questions_solved: number;
    xp_earned: number;
  }[];
  achievements: { badge_id: string; title: string; description: string; unlocked_at: string }[];
  mockTests: { id: string; title: string; score: number; total_questions: number; created_at: string }[];
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(() =>
    typeof window !== "undefined" ? getTabCache<AnalyticsData>("dashboard", 120_000) : null
  );

  useEffect(() => {
    fetchWithTabCache<AnalyticsData>("dashboard", () =>
      fetch("/api/dashboard").then((r) => r.json())
    )
      .then((d) => {
        if (d?.stats) setData(d);
      })
      .catch(() => {});
  }, []);

  if (!data) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-14 w-80 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2.5">
          <BarChart3 className="w-6 h-6 text-orange-400" />
          <span>Progress &amp; Performance Analytics</span>
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Real-time metrics computed directly from your lesson completions, coding submissions, and mock tests.
        </p>
      </div>

      {/* Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <div className="text-xs text-[var(--text-secondary)]">Total XP</div>
          <div className="text-xl font-bold text-amber-400 mt-1">{data.user.xp}</div>
        </div>
        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <div className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-orange-400" /> Streak / Best
          </div>
          <div className="text-xl font-bold mt-1">
            {data.user.streak}d <span className="text-xs text-[var(--text-secondary)]">/ {data.user.longestStreak}d</span>
          </div>
        </div>
        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <div className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-emerald-400" /> Accuracy
          </div>
          <div className="text-xl font-bold text-emerald-400 mt-1">{data.stats.accuracy}%</div>
        </div>
        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <div className="text-xs text-[var(--text-secondary)]">Lessons</div>
          <div className="text-xl font-bold mt-1">
            {data.stats.lessonsCompleted}/{data.stats.totalLessons}
          </div>
        </div>
        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <div className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-sky-400" /> Study Time
          </div>
          <div className="text-xl font-bold mt-1">{data.stats.totalStudyMinutes} min</div>
        </div>
      </div>

      {/* Difficulty-wise & Daily Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-4">
          <h2 className="font-bold text-sm">Difficulty-Wise Performance</h2>
          <div className="space-y-3">
            {data.difficultyBreakdown.map((d) => {
              const pct = d.totalAvailable > 0 ? Math.round((d.solved / d.totalAvailable) * 100) : 0;
              return (
                <div key={d.difficulty} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold">{d.difficulty}</span>
                    <span className="text-[var(--text-secondary)]">
                      {d.solved} solved / {d.totalAvailable} total ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-primary)] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        d.difficulty === "BEGINNER"
                          ? "bg-emerald-500"
                          : d.difficulty === "INTERMEDIATE"
                            ? "bg-amber-500"
                            : "bg-rose-500"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-4">
          <h2 className="font-bold text-sm">Recent Daily Activity</h2>
          {data.studyActivity.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)]">No study activity logged yet.</p>
          ) : (
            <div className="space-y-2">
              {data.studyActivity.slice(0, 7).map((act) => (
                <div
                  key={act.activity_date}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--bg-secondary)] text-xs"
                >
                  <span className="font-mono">{act.activity_date}</span>
                  <span>{act.minutes_studied} min</span>
                  <span>{act.questions_solved} solved</span>
                  <span className="text-amber-400 font-semibold">+{act.xp_earned} XP</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Module-wise Progress */}
      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-4">
        <h2 className="font-bold text-sm">Module-Wise Mastery (All 14 Modules)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.moduleProgress.map((m) => {
            const pct = m.lessonsTotal > 0 ? Math.round((m.lessonsDone / m.lessonsTotal) * 100) : 0;
            return (
              <div key={m.moduleId} className="p-3 rounded-xl bg-[var(--bg-secondary)] space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold">
                    {String(m.number).padStart(2, "0")}. {m.title}
                  </span>
                  <span className="text-[var(--text-secondary)]">
                    Lessons {m.lessonsDone}/{m.lessonsTotal} • Solved {m.questionsSolved}/{m.questionsTotal}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--bg-primary)] overflow-hidden">
                  <div className="h-full bg-orange-500" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements */}
      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3">
        <h2 className="font-bold text-sm flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>Unlocked Badges ({data.achievements.length})</span>
        </h2>
        {data.achievements.length === 0 ? (
          <p className="text-xs text-[var(--text-secondary)]">
            Complete lessons and solve challenges to unlock badges!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {data.achievements.map((a) => (
              <div
                key={a.badge_id}
                className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-amber-500/25 text-xs"
              >
                <div className="font-bold text-amber-300">{a.title}</div>
                <div className="text-[var(--text-secondary)] mt-0.5">{a.description}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
