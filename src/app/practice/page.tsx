"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, CheckCircle2, Shuffle, Code2, Circle } from "lucide-react";
import { CURRICULUM_MODULES, getAllTopics } from "@/data/curriculum";
import { ALL_QUESTIONS, filterQuestions } from "@/data/questions";
import { fetchWithTabCache, getTabCache } from "@/lib/tab-cache";
import type { Difficulty, QuestionFormat } from "@/types";

const PAGE_SIZE = 24;

export default function PracticeModePage() {
  const [moduleId, setModuleId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "">("");
  const [format, setFormat] = useState<QuestionFormat | "">("");
  const [solvedFilter, setSolvedFilter] = useState<"ALL" | "SOLVED" | "UNSOLVED">("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => {
    const cached = typeof window !== "undefined" ? getTabCache<{ solvedQuestionIds?: string[] }>("dashboard", 120_000) : null;
    return new Set(cached?.solvedQuestionIds ?? []);
  });

  useEffect(() => {
    fetchWithTabCache<{ solvedQuestionIds?: string[] }>("dashboard", () =>
      fetch("/api/dashboard").then((r) => r.json())
    )
      .then((d) => {
        if (Array.isArray(d.solvedQuestionIds)) {
          setSolvedIds(new Set(d.solvedQuestionIds));
        }
      })
      .catch(() => {});
  }, []);

  const topics = useMemo(
    () => getAllTopics().filter((t) => !moduleId || t.moduleId === moduleId),
    [moduleId]
  );

  const filtered = useMemo(() => {
    const baseFiltered = filterQuestions({
      moduleId: moduleId || undefined,
      topicId: topicId || undefined,
      difficulty: difficulty || undefined,
      format: format || undefined,
      search: search || undefined,
    });
    return baseFiltered.filter((q) => {
      if (solvedFilter === "SOLVED") return solvedIds.has(q.id);
      if (solvedFilter === "UNSOLVED") return !solvedIds.has(q.id);
      return true;
    });
  }, [moduleId, topicId, difficulty, format, search, solvedFilter, solvedIds]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedQuestions = useMemo(
    () => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [filtered, currentPage]
  );

  const randomQuestion = filtered.length > 0 ? filtered[0] : ALL_QUESTIONS[0];

  const diffBadge = (d: Difficulty) => {
    if (d === "BEGINNER") return "bg-emerald-500/10 text-[var(--success)] border-emerald-500/25";
    if (d === "INTERMEDIATE") return "bg-amber-500/10 text-[var(--warning)] border-amber-500/25";
    return "bg-red-500/10 text-[var(--error)] border-red-500/25";
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight flex items-center gap-3">
            <Code2 className="w-7 h-7 text-[var(--accent-primary)]" />
            <span>Practice Mode</span>
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1.5">
            Unrestricted access to {ALL_QUESTIONS.length} Java challenges across all 14 modules.
          </p>
        </div>

        <Link
          href={`/practice/${randomQuestion.id}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl jp-btn-primary text-sm font-semibold shadow-sm"
        >
          <Shuffle className="w-4 h-4" />
          <span>Mixed-Topic Challenge</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="p-5 rounded-2xl jp-card space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions or concepts..."
              className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <select
            value={moduleId}
            onChange={(e) => {
              setModuleId(e.target.value);
              setTopicId("");
            }}
            className="px-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
          >
            <option value="">All 14 Modules</option>
            {CURRICULUM_MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {String(m.number).padStart(2, "0")}. {m.title}
              </option>
            ))}
          </select>

          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
          >
            <option value="">All Subtopics</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty | "")}
              className="flex-1 px-2.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
            >
              <option value="">All Levels</option>
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="ADVANCED">Advanced</option>
            </select>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as QuestionFormat | "")}
              className="flex-1 px-2.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
            >
              <option value="">All Formats</option>
              <option value="WRITE_PROGRAM">Write Program</option>
              <option value="MCQ">MCQ</option>
              <option value="PREDICT_OUTPUT">Predict Output</option>
              <option value="FIND_ERROR">Find Error</option>
              <option value="DEBUG_PROGRAM">Debug</option>
              <option value="COMPLETE_CODE">Complete Code</option>
              <option value="REAL_WORLD">Real-World</option>
              <option value="CONCEPTUAL">Conceptual</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-color)]">
          <div className="flex items-center gap-1.5">
            {(["ALL", "UNSOLVED", "SOLVED"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSolvedFilter(tab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  solvedFilter === tab
                    ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                }`}
              >
                {tab === "ALL" ? "All Questions" : tab === "SOLVED" ? "Solved" : "Unsolved"}
              </button>
            ))}
          </div>

          <div className="text-xs text-[var(--text-secondary)]">
            Showing <strong className="text-[var(--text-primary)]">{filtered.length}</strong> questions
          </div>
        </div>
      </div>

      {/* Question Cards */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl jp-card text-sm text-[var(--text-secondary)]">
          No questions match your current filters. Try clearing a filter or switching tabs.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paginatedQuestions.map((q) => {
              const solved = solvedIds.has(q.id);
              return (
                <Link
                  key={q.id}
                  href={`/practice/${q.id}`}
                  className="p-5 rounded-2xl jp-card jp-card-hover flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${diffBadge(q.difficulty)}`}>
                        {q.difficulty}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <span>{q.format.replace("_", " ")}</span>
                        {solved ? (
                          <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                        ) : (
                          <Circle className="w-4 h-4 text-[var(--border-color)]" />
                        )}
                      </div>
                    </div>
                    <h2 className="font-semibold text-base">{q.title}</h2>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                      {q.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] pt-3 border-t border-[var(--border-color)]">
                    <span className="font-mono">{q.moduleId.toUpperCase()}</span>
                    <span className="text-[var(--accent-primary)] font-semibold">+{q.xpReward} XP</span>
                  </div>
                </Link>
              );
            })}
          </div>
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-2 text-xs text-[var(--text-secondary)]">
              <span>
                Page {currentPage} of {totalPages} ({filtered.length} questions)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
