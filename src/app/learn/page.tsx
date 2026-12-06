"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { fetchWithTabCache, getTabCache } from "@/lib/tab-cache";
import { CheckCircle2, Circle, Lock, Unlock, Award, BookOpen, ChevronRight } from "lucide-react";

export default function GuidedLearningPage() {
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(() => {
    const cached =
      typeof window !== "undefined"
        ? getTabCache<{ progress?: { completed: number; lesson_id: string }[] }>("lessons-progress", 120_000)
        : null;
    if (Array.isArray(cached?.progress)) {
      return new Set(cached.progress.filter((p) => p.completed === 1).map((p) => p.lesson_id));
    }
    const dash =
      typeof window !== "undefined"
        ? getTabCache<{ completedLessonIds?: string[] }>("dashboard", 120_000)
        : null;
    return new Set(dash?.completedLessonIds ?? []);
  });
  const [strictProgression, setStrictProgression] = useState(false);
  const [expandedModule, setExpandedModule] = useState<string>("mod-01");

  useEffect(() => {
    fetchWithTabCache<{ progress?: { completed: number; lesson_id: string }[] }>(
      "lessons-progress",
      () => fetch("/api/lessons/progress").then((r) => r.json())
    )
      .then((d) => {
        if (Array.isArray(d.progress)) {
          const done = new Set<string>(
            d.progress.filter((p) => p.completed === 1).map((p) => p.lesson_id)
          );
          setCompletedLessons(done);
        }
      })
      .catch(() => {});
  }, []);

  const isModuleCompleted = (moduleId: string) => {
    const mod = CURRICULUM_MODULES.find((m) => m.id === moduleId);
    if (!mod) return false;
    const topics = mod.chapters.flatMap((c) => c.topics);
    return topics.length > 0 && topics.every((t) => completedLessons.has(t.lessonId));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Guided Learning Roadmap</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Follow all 14 modules sequentially from zero Java knowledge to Multithreaded Programming.
          </p>
        </div>

        {/* Configurable progression rule */}
        <button
          type="button"
          onClick={() => setStrictProgression((s) => !s)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl jp-card text-xs font-medium hover:border-[var(--accent-primary)] transition"
        >
          {strictProgression ? (
            <>
              <Lock className="w-3.5 h-3.5 text-[var(--warning)]" />
              <span>Prerequisite Guard: ON</span>
            </>
          ) : (
            <>
              <Unlock className="w-3.5 h-3.5 text-[var(--success)]" />
              <span>Free Exploration: ON</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-4">
        {CURRICULUM_MODULES.map((mod) => {
          const allTopics = mod.chapters.flatMap((c) => c.topics);
          const doneCount = allTopics.filter((t) => completedLessons.has(t.lessonId)).length;
          const pct = allTopics.length > 0 ? Math.round((doneCount / allTopics.length) * 100) : 0;
          const prereqsMet = mod.prerequisites.every((pid) => isModuleCompleted(pid));
          const locked = strictProgression && !prereqsMet;
          const isExpanded = expandedModule === mod.id;

          return (
            <div
              key={mod.id}
              className="rounded-2xl jp-card overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedModule(isExpanded ? "" : mod.id)}
                className="w-full text-left p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--bg-secondary)]/50 transition"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] text-xs font-bold font-mono">
                      Module {String(mod.number).padStart(2, "0")}
                    </span>
                    <h2 className="text-lg font-bold">{mod.title}</h2>
                    {pct === 100 && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                        <Award className="w-4 h-4" /> Milestone Unlocked
                      </span>
                    )}
                    {locked && (
                      <span className="inline-flex items-center gap-1 text-xs text-amber-400">
                        <Lock className="w-3.5 h-3.5" /> Prereq: {mod.prerequisites.join(", ")}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{mod.description}</p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="w-32">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span>{doneCount}/{allTopics.length} topics</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                      <div className="h-full bg-[#635BFF]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-[var(--text-secondary)] transition-transform ${
                      isExpanded ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-[var(--border-color)] p-5 bg-[var(--bg-secondary)]/40 space-y-5">
                  {mod.chapters.map((ch) => (
                    <div key={ch.id} className="space-y-2.5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                        Chapter {ch.order}: {ch.title}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {ch.topics.map((topic) => {
                          const done = completedLessons.has(topic.lessonId);
                          return (
                            <Link
                              key={topic.id}
                              href={locked ? "#" : `/lessons/${topic.lessonId}`}
                              onClick={(e) => {
                                if (locked) e.preventDefault();
                              }}
                              className={`flex items-center justify-between p-3.5 rounded-xl border transition ${
                                locked
                                  ? "opacity-50 cursor-not-allowed border-[var(--border-color)] bg-[var(--bg-primary)]"
                                  : done
                                    ? "border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/60"
                                    : "border-[var(--border-color)] bg-[var(--bg-card)] hover:border-orange-500/50"
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                {done ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                ) : (
                                  <Circle className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
                                )}
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold truncate">{topic.title}</div>
                                  <div className="text-[11px] text-[var(--text-secondary)]">
                                    {topic.difficulty}
                                  </div>
                                </div>
                              </div>
                              <BookOpen className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
