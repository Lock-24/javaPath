"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, CheckCircle2, Shuffle, Code2, Circle, Clock3 } from "lucide-react";
import { CURRICULUM_MODULES, getAllTopics } from "@/data/curriculum";
import { formatDifficultyLabel, type QuestionSummary } from "@/lib/question-utils";
import { fetchWithTabCache, getTabCache } from "@/lib/tab-cache";
import type { Difficulty, QuestionFormat } from "@/types";

interface TopicStat {
  topicId: string;
  title: string;
  moduleId: string;
  total: number;
  solved: number;
  attempted: number;
  unsolved: number;
}

interface CatalogResponse {
  questions: QuestionSummary[];
  topicStats: TopicStat[];
  solvedQuestionIds: string[];
  attemptedQuestionIds: string[];
}

const PAGE_SIZE = 24;

export default function PracticeModePage() {
  const initialCatalog =
    typeof window !== "undefined" ? getTabCache<CatalogResponse>("questions-catalog", 60_000) : null;

  const [catalog, setCatalog] = useState<CatalogResponse | null>(initialCatalog);
  const [loading, setLoading] = useState(!initialCatalog);
  const [moduleId, setModuleId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "">("");
  const [format, setFormat] = useState<QuestionFormat | "">("");
  const [solvedFilter, setSolvedFilter] = useState<"ALL" | "SOLVED" | "ATTEMPTED" | "UNSOLVED">("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchWithTabCache<CatalogResponse>("questions-catalog", () =>
      fetch("/api/questions", { cache: "no-store" }).then((r) => r.json())
    )
      .then((d) => {
        if (Array.isArray(d?.questions)) setCatalog(d);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const solvedIds = useMemo(
    () => new Set(catalog?.solvedQuestionIds ?? []),
    [catalog]
  );
  const attemptedIds = useMemo(
    () => new Set(catalog?.attemptedQuestionIds ?? []),
    [catalog]
  );

  const topics = useMemo(
    () => getAllTopics().filter((t) => !moduleId || t.moduleId === moduleId),
    [moduleId]
  );

  const summaryStats = useMemo(() => {
    const all = catalog?.questions ?? [];
    const scoped = all.filter((q) => {
      if (moduleId && q.moduleId !== moduleId) return false;
      if (topicId && q.topicId !== topicId) return false;
      return true;
    });
    const total = scoped.length;
    const solved = scoped.filter((q) => solvedIds.has(q.id)).length;
    const attempted = scoped.filter((q) => attemptedIds.has(q.id)).length;
    const unsolved = Math.max(0, total - solved);
    const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
    return { total, solved, attempted, unsolved, pct };
  }, [catalog, moduleId, topicId, solvedIds, attemptedIds]);

  const filtered = useMemo(() => {
    const all = catalog?.questions ?? [];
    const s = search.trim().toLowerCase();
    return all.filter((q) => {
      if (moduleId && q.moduleId !== moduleId) return false;
      if (topicId && q.topicId !== topicId) return false;
      if (difficulty && q.difficulty !== difficulty) return false;
      if (format && q.format !== format) return false;
      if (s) {
        const hay = `${q.title} ${q.description} ${q.relatedConcepts.join(" ")}`.toLowerCase();
        if (!hay.includes(s)) return false;
      }
      if (solvedFilter === "SOLVED") return solvedIds.has(q.id);
      if (solvedFilter === "ATTEMPTED") return attemptedIds.has(q.id) && !solvedIds.has(q.id);
      if (solvedFilter === "UNSOLVED") return !solvedIds.has(q.id);
      return true;
    });
  }, [catalog, moduleId, topicId, difficulty, format, search, solvedFilter, solvedIds, attemptedIds]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedQuestions = useMemo(
    () => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [filtered, currentPage]
  );

  const randomQuestion = filtered[0] ?? catalog?.questions[0];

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
            {catalog ? catalog.questions.length : "680+"} Java challenges across all 68 topics and 14 modules.
          </p>
        </div>

        {randomQuestion && (
          <Link
            href={`/practice/${randomQuestion.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl jp-btn-primary text-sm font-semibold shadow-sm"
          >
            <Shuffle className="w-4 h-4" />
            <span>Start Challenge</span>
          </Link>
        )}
      </div>

      {/* Topic / Scope Progress Summary */}
      <div className="p-5 rounded-2xl jp-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="font-semibold text-[var(--text-primary)]">
            {topicId
              ? `Topic Progress: ${topics.find((t) => t.id === topicId)?.title ?? topicId}`
              : moduleId
                ? `Module Progress: ${CURRICULUM_MODULES.find((m) => m.id === moduleId)?.title ?? moduleId}`
                : "Overall Practice Progress"}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[var(--text-secondary)]">
            <span>
              Total: <strong className="text-[var(--text-primary)]">{summaryStats.total}</strong>
            </span>
            <span>
              Solved: <strong className="text-[var(--success)]">{summaryStats.solved}</strong>
            </span>
            <span>
              Attempted: <strong className="text-[var(--accent-primary)]">{summaryStats.attempted}</strong>
            </span>
            <span>
              Unsolved: <strong className="text-[var(--warning)]">{summaryStats.unsolved}</strong>
            </span>
            <span>({summaryStats.pct}%)</span>
          </div>
        </div>
        <div className="h-2 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#635BFF] transition-all duration-300"
            style={{ width: `${summaryStats.pct}%` }}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="p-5 rounded-2xl jp-card space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search questions or concepts..."
              className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <select
            value={moduleId}
            onChange={(e) => {
              setModuleId(e.target.value);
              setTopicId("");
              setPage(1);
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
            onChange={(e) => {
              setTopicId(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
          >
            <option value="">All {topics.length} Topics</option>
            {topics.map((t) => {
              const stat = catalog?.topicStats.find((ts) => ts.topicId === t.id);
              return (
                <option key={t.id} value={t.id}>
                  {t.title} {stat ? `(${stat.solved}/${stat.total})` : ""}
                </option>
              );
            })}
          </select>

          <div className="flex gap-2">
            <select
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value as Difficulty | "");
                setPage(1);
              }}
              className="flex-1 px-2.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
            >
              <option value="">All Levels</option>
              <option value="BEGINNER">Easy (Beginner)</option>
              <option value="INTERMEDIATE">Medium (Intermediate)</option>
              <option value="ADVANCED">Hard (Advanced)</option>
            </select>
            <select
              value={format}
              onChange={(e) => {
                setFormat(e.target.value as QuestionFormat | "");
                setPage(1);
              }}
              className="flex-1 px-2.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs"
            >
              <option value="">All Formats</option>
              <option value="WRITE_PROGRAM">Write Program</option>
              <option value="COMPLETE_CODE">Complete Code</option>
              <option value="DEBUG_PROGRAM">Debug</option>
              <option value="FIND_ERROR">Find Error</option>
              <option value="REAL_WORLD">Real-World</option>
              <option value="PREDICT_OUTPUT">Predict Output</option>
              <option value="MCQ">MCQ</option>
              <option value="CONCEPTUAL">Conceptual</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-color)]">
          <div className="flex flex-wrap items-center gap-1.5">
            {(["ALL", "UNSOLVED", "ATTEMPTED", "SOLVED"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setSolvedFilter(tab);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  solvedFilter === tab
                    ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                }`}
              >
                {tab === "ALL"
                  ? "All Questions"
                  : tab === "SOLVED"
                    ? "Solved"
                    : tab === "ATTEMPTED"
                      ? "In Progress"
                      : "Unsolved"}
              </button>
            ))}
          </div>

          <div className="text-xs text-[var(--text-secondary)]">
            Showing <strong className="text-[var(--text-primary)]">{filtered.length}</strong> questions
          </div>
        </div>
      </div>

      {/* Question Cards */}
      {loading && !catalog ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-36 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl jp-card text-sm text-[var(--text-secondary)]">
          No questions match your current filters. Try clearing a filter or switching tabs.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paginatedQuestions.map((q) => {
              const solved = solvedIds.has(q.id);
              const attempted = !solved && attemptedIds.has(q.id);
              return (
                <Link
                  key={q.id}
                  href={`/practice/${q.id}`}
                  className="p-5 rounded-2xl jp-card jp-card-hover flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${diffBadge(
                          q.difficulty
                        )}`}
                      >
                        {formatDifficultyLabel(q.difficulty)}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <span>{q.format.replace(/_/g, " ")}</span>
                        {solved ? (
                          <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                        ) : attempted ? (
                          <Clock3 className="w-4 h-4 text-[var(--warning)]" />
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
                    <span className="font-mono">{q.topicId}</span>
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
