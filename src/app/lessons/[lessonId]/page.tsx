"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Copy,
  Check,
  Cpu,
  Code2,
  AlertTriangle,
  Briefcase,
  Lightbulb,
  BookOpen,
} from "lucide-react";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { ALL_LESSONS, getLessonById } from "@/data/lessons";
import { enqueueOfflineSyncEvent } from "@/lib/offline/indexeddb";
import { fetchWithTabCache, invalidateTabCache } from "@/lib/tab-cache";
import type { QuestionSummary } from "@/lib/question-utils";

export default function LessonPage() {
  const params = useParams<{ lessonId: string }>();
  const lesson = getLessonById(params.lessonId);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [questionMap, setQuestionMap] = useState<Map<string, QuestionSummary>>(new Map());
  const [bookmarked, setBookmarked] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!lesson) return;
    fetchWithTabCache<{ progress?: { completed: number; lesson_id: string }[] }>(
      "lessons-progress",
      () => fetch("/api/lessons/progress").then((r) => r.json())
    )
      .then((d) => {
        if (Array.isArray(d.progress)) {
          setCompletedIds(
            new Set(
              d.progress.filter((p) => p.completed === 1).map((p) => p.lesson_id)
            )
          );
        }
      })
      .catch(() => {});

    fetch("/api/bookmarks?type=LESSON")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.bookmarks)) {
          setBookmarked(
            d.bookmarks.some((b: { item_id: string }) => b.item_id === lesson.id)
          );
        }
      })
      .catch(() => {});

    fetchWithTabCache<{ questions?: QuestionSummary[] }>("questions-catalog", () =>
      fetch("/api/questions").then((r) => r.json())
    )
      .then((d) => {
        if (Array.isArray(d?.questions)) {
          setQuestionMap(new Map(d.questions.map((q) => [q.id, q])));
        }
      })
      .catch(() => {});
  }, [lesson]);

  if (!lesson) {
    return (
      <div className="p-12 text-center space-y-3 jp-card rounded-2xl">
        <h1 className="text-xl font-semibold">Lesson Not Found</h1>
        <Link href="/learn" className="text-[var(--accent-primary)] hover:underline text-sm">
          Back to Java Roadmap
        </Link>
      </div>
    );
  }

  const completed = completedIds.has(lesson.id);

  async function toggleComplete() {
    if (!lesson || saving) return;
    setSaving(true);
    const next = !completed;
    try {
      const res = await fetch("/api/lessons/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: lesson.id, completed: next }),
      });
      if (!res.ok) throw new Error("Offline");
      invalidateTabCache("lessons-progress");
      invalidateTabCache("dashboard");
    } catch {
      await enqueueOfflineSyncEvent({
        clientEventId: `lesson-${lesson.id}-${Date.now()}`,
        type: "LESSON_COMPLETE",
        payload: { lessonId: lesson.id, completed: next },
        createdAt: new Date().toISOString(),
      });
    }
    setCompletedIds((prev) => {
      const copy = new Set(prev);
      if (next) copy.add(lesson.id);
      else copy.delete(lesson.id);
      return copy;
    });
    setSaving(false);
  }

  async function toggleBookmark() {
    if (!lesson) return;
    if (bookmarked) {
      await fetch(`/api/bookmarks?itemType=LESSON&itemId=${lesson.id}`, {
        method: "DELETE",
      });
      setBookmarked(false);
    } else {
      await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemType: "LESSON",
          itemId: lesson.id,
          title: lesson.title,
          subtitle: `${lesson.moduleId.toUpperCase()} • ${lesson.difficulty}`,
          content: lesson.quickRevisionNotes.join(" | "),
        }),
      });
      setBookmarked(true);
    }
  }

  function copyCode(text: string, idx: number) {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  }

  const currentModule = CURRICULUM_MODULES.find((m) => m.id === lesson.moduleId);
  const moduleTopics = currentModule?.chapters.flatMap((c) => c.topics) ?? [];
  const modDoneCount = moduleTopics.filter((t) => completedIds.has(t.lessonId)).length;
  const modPct =
    moduleTopics.length > 0 ? Math.round((modDoneCount / moduleTopics.length) * 100) : 0;

  const currentIdx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson =
    currentIdx >= 0 && currentIdx < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentIdx + 1] : null;

  const tocItems = [
    { id: "overview", label: "Overview & Explanation" },
    { id: "syntax", label: "Syntax" },
    { id: "examples", label: "Code Examples" },
    { id: "visual", label: "Visual Explanation" },
    { id: "applications", label: "Real-World & Mistakes" },
    { id: "revision", label: "Interview & Revision" },
    { id: "practice", label: "Practice Questions" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16">
      {/* LEFT: Module & Topic Navigation */}
      <aside className="lg:col-span-3 space-y-4">
        <div className="lg:sticky lg:top-20 rounded-2xl jp-card p-4 space-y-4 max-h-[82vh] overflow-y-auto">
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All 14 Modules
          </Link>

          {currentModule && (
            <div className="space-y-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  Module {String(currentModule.number).padStart(2, "0")}
                </div>
                <div className="font-semibold text-sm mt-0.5">{currentModule.title}</div>
              </div>

              <div className="space-y-1">
                {moduleTopics.map((t) => {
                  const isCurrent = t.lessonId === lesson.id;
                  const isDone = completedIds.has(t.lessonId);
                  return (
                    <Link
                      key={t.id}
                      href={`/lessons/${t.lessonId}`}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition ${
                        isCurrent
                          ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                      }`}
                    >
                      <span className="truncate">{t.title}</span>
                      {isDone && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)] shrink-0" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* CENTER: Distraction-Free Editorial Lesson Content */}
      <article className="lg:col-span-6 space-y-8 min-w-0">
        <header id="overview" className="space-y-3 pb-6 border-b border-[var(--border-color)]">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold">
              {lesson.difficulty}
            </span>
            <span className="text-[var(--text-secondary)]">~{lesson.estimatedMinutes} min read</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight leading-tight">{lesson.title}</h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {lesson.introduction}
          </p>
        </header>

        {/* Concept Explanation Cards */}
        <div className="grid grid-cols-1 gap-4">
          <section className="p-6 rounded-2xl jp-card space-y-2">
            <h2 className="font-semibold text-sm text-[var(--accent-primary)] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> Simple Explanation
            </h2>
            <p className="text-[15px] leading-relaxed">{lesson.simpleExplanation}</p>
          </section>

          <section className="p-6 rounded-2xl jp-card space-y-2">
            <h2 className="font-semibold text-sm text-[var(--success)]">Why This Concept Matters</h2>
            <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {lesson.whyItMatters}
            </p>
          </section>
        </div>

        {/* Syntax */}
        <section id="syntax" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Syntax</h2>
            <button
              type="button"
              onClick={() => copyCode(lesson.syntax, -1)}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)] transition"
            >
              {copiedIdx === -1 ? (
                <Check className="w-3.5 h-3.5 text-[var(--success)]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedIdx === -1 ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="p-5 rounded-2xl bg-[#0d1117] text-slate-100 text-xs sm:text-sm overflow-x-auto font-mono border border-[#242938]">
            {lesson.syntax}
          </pre>
        </section>

        {/* Code Examples */}
        <div id="examples" className="space-y-6">
          {lesson.codeExamples.map((ex, idx) => (
            <section key={idx} className="p-6 rounded-2xl jp-card space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Example: {ex.title}</h2>
                <button
                  type="button"
                  onClick={() => copyCode(ex.code, idx)}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition"
                >
                  {copiedIdx === idx ? (
                    <Check className="w-3.5 h-3.5 text-[var(--success)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedIdx === idx ? "Copied" : "Copy Code"}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-[#0d1117] text-slate-100 text-xs sm:text-sm overflow-x-auto font-mono border border-[#242938]">
                {ex.code}
              </pre>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Line-by-Line Breakdown
                </h3>
                <div className="space-y-2">
                  {ex.lineByLine.map((lbl, li) => (
                    <div
                      key={li}
                      className="p-3 rounded-xl bg-[var(--bg-secondary)] text-xs space-y-1"
                    >
                      <code className="text-[var(--accent-primary)] font-mono font-semibold">
                        {lbl.line}
                      </code>
                      <p className="text-[var(--text-secondary)]">{lbl.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--success)] mb-1.5">
                  Expected Output
                </h3>
                <pre className="p-3.5 rounded-xl bg-[#0d1117] text-emerald-400 text-xs font-mono border border-[#242938]">
                  {ex.expectedOutput}
                </pre>
              </div>
            </section>
          ))}
        </div>

        {/* Visual Explanation */}
        <section id="visual" className="p-6 rounded-2xl jp-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[var(--accent-primary)]" />
              <span>Visual Explanation</span>
            </h2>
            {lesson.visualExplanation.visualizationId && (
              <Link
                href={`/visualizations?id=${lesson.visualExplanation.visualizationId}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] hover:opacity-90"
              >
                <Cpu className="w-3.5 h-3.5" /> Open Interactive Lab
              </Link>
            )}
          </div>
          <p className="text-sm text-[var(--text-secondary)]">{lesson.visualExplanation.summary}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {lesson.visualExplanation.nodes.map((n, ni) => (
              <div key={ni} className="p-3.5 rounded-xl bg-[var(--bg-secondary)] text-xs">
                <div className="font-semibold">{n.label}</div>
                <div className="text-[var(--text-secondary)] mt-0.5">{n.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Real-World & Common Mistakes */}
        <div id="applications" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="p-5 rounded-2xl jp-card space-y-2.5">
            <h2 className="font-semibold text-sm flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[var(--accent-primary)]" />
              <span>Real-World Applications</span>
            </h2>
            <ul className="list-disc list-inside text-sm space-y-1.5 text-[var(--text-secondary)]">
              {lesson.realWorldApplications.map((app, i) => (
                <li key={i}>{app}</li>
              ))}
            </ul>
          </section>

          <section className="p-5 rounded-2xl jp-card space-y-2.5">
            <h2 className="font-semibold text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[var(--error)]" />
              <span>Common Mistakes</span>
            </h2>
            <div className="space-y-2">
              {lesson.commonMistakes.map((cm, i) => (
                <div
                  key={i}
                  className="text-xs p-3 rounded-xl bg-red-500/5 border border-red-500/20"
                >
                  <div className="font-semibold text-[var(--error)]">Mistake: {cm.mistake}</div>
                  <div className="text-[var(--text-secondary)] mt-0.5">Fix: {cm.fix}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Interview & Quick Revision */}
        <div id="revision" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="p-5 rounded-2xl jp-card space-y-2">
            <h2 className="font-semibold text-sm flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-[var(--warning)]" />
              <span>Interview Concepts</span>
            </h2>
            <ul className="list-disc list-inside text-xs sm:text-sm space-y-1.5 text-[var(--text-secondary)]">
              {lesson.interviewConcepts.map((ic, i) => (
                <li key={i}>{ic}</li>
              ))}
            </ul>
          </section>

          <section className="p-5 rounded-2xl jp-card space-y-2">
            <h2 className="font-semibold text-sm text-[var(--success)]">Quick Revision Notes</h2>
            <ul className="list-disc list-inside text-xs sm:text-sm space-y-1.5 text-[var(--text-secondary)]">
              {lesson.quickRevisionNotes.map((rn, i) => (
                <li key={i}>{rn}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Related Questions */}
        <section id="practice" className="p-6 rounded-2xl jp-card space-y-3">
          <h2 className="font-semibold text-sm flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>Practice Related Questions</span>
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {lesson.relatedQuestionIds.map((qid) => {
              const q = questionMap.get(qid);
              return (
                <Link
                  key={qid}
                  href={`/practice/${qid}`}
                  className="px-4 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] text-xs font-semibold transition"
                >
                  {q ? `${q.title} (${q.difficulty})` : qid}
                </Link>
              );
            })}
          </div>
        </section>

        {nextLesson && (
          <div className="flex justify-end pt-2">
            <Link
              href={`/lessons/${nextLesson.id}`}
              className="px-5 py-2.5 rounded-xl jp-btn-primary text-sm font-semibold"
            >
              Next Lesson: {nextLesson.title} →
            </Link>
          </div>
        )}
      </article>

      {/* RIGHT: Table of Contents & Lesson Progress */}
      <aside className="lg:col-span-3 space-y-4">
        <div className="lg:sticky lg:top-20 space-y-4">
          <div className="p-5 rounded-2xl jp-card space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold">Module Progress</span>
                <span className="text-[var(--text-secondary)]">{modPct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                <div className="h-full bg-[#635BFF]" style={{ width: `${modPct}%` }} />
              </div>
            </div>

            <button
              type="button"
              onClick={toggleComplete}
              disabled={saving}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
                completed
                  ? "bg-[var(--success)] text-white"
                  : "jp-btn-primary"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{completed ? "Completed (+25 XP)" : "Mark as Completed"}</span>
            </button>

            <button
              type="button"
              onClick={toggleBookmark}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border text-xs font-medium transition ${
                bookmarked
                  ? "border-amber-500/40 bg-amber-500/10 text-[var(--warning)]"
                  : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{bookmarked ? "Saved to Bookmarks" : "Bookmark Lesson"}</span>
            </button>
          </div>

          <div className="p-5 rounded-2xl jp-card space-y-2.5 hidden lg:block">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              On This Page
            </div>
            <nav className="space-y-1">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </aside>
    </div>
  );
}
