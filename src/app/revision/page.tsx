"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { RotateCcw, AlertCircle, Bookmark, CheckCircle2, ClipboardCheck } from "lucide-react";
import { getLessonById, getLessonByTopicId } from "@/data/lessons";
import { fetchWithTabCache, getTabCache } from "@/lib/tab-cache";

interface IncorrectQuestionSummary {
  id: string;
  title: string;
  moduleId: string;
  difficulty: string;
}

export default function RevisionCenterPage() {
  const cachedDash =
    typeof window !== "undefined"
      ? getTabCache<{
          incorrectQuestions?: IncorrectQuestionSummary[];
          incorrectQuestionIds?: string[];
          completedLessonIds?: string[];
          weakTopics?: { topicId: string; topicTitle: string; accuracy: number; attempted: number }[];
        }>("dashboard", 120_000)
      : null;

  const [incorrectQuestions, setIncorrectQuestions] = useState<IncorrectQuestionSummary[]>(
    cachedDash?.incorrectQuestions ?? []
  );
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(
    cachedDash?.completedLessonIds ?? []
  );
  const [weakTopics, setWeakTopics] = useState<
    { topicId: string; topicTitle: string; accuracy: number; attempted: number }[]
  >(cachedDash?.weakTopics ?? []);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<
    { item_id: string; title: string; subtitle: string }[]
  >([]);
  const [loading, setLoading] = useState(!cachedDash);

  useEffect(() => {
    Promise.all([
      fetchWithTabCache<{
        incorrectQuestions?: IncorrectQuestionSummary[];
        incorrectQuestionIds?: string[];
        completedLessonIds?: string[];
        weakTopics?: { topicId: string; topicTitle: string; accuracy: number; attempted: number }[];
      }>("dashboard", () => fetch("/api/dashboard").then((r) => r.json())),
      fetch("/api/bookmarks?type=QUESTION").then((r) => r.json()),
    ])
      .then(([dash, bm]) => {
        if (Array.isArray(dash.incorrectQuestions)) {
          setIncorrectQuestions(dash.incorrectQuestions);
        } else if (Array.isArray(dash.incorrectQuestionIds)) {
          setIncorrectQuestions(
            dash.incorrectQuestionIds.map((id) => ({ id, title: id, moduleId: "", difficulty: "" }))
          );
        }
        if (Array.isArray(dash.completedLessonIds)) setCompletedLessonIds(dash.completedLessonIds);
        if (Array.isArray(dash.weakTopics)) setWeakTopics(dash.weakTopics);
        if (Array.isArray(bm.bookmarks)) setBookmarkedQuestions(bm.bookmarks);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-8 text-sm text-[var(--text-secondary)]">Loading Revision Center...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2.5">
            <RotateCcw className="w-6 h-6 text-orange-400" />
            <span>Revision Center</span>
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Retry missed questions, review weak topics, and reinforce completed concepts.
          </p>
        </div>

        <Link
          href="/mock-tests"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold"
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>Take Mixed-Topic Practice Test</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incorrectly Answered Questions */}
        <section className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3">
          <h2 className="font-bold text-sm flex items-center gap-2 text-rose-400">
            <AlertCircle className="w-4 h-4" />
            <span>Incorrect Questions to Retry ({incorrectQuestions.length})</span>
          </h2>
          {incorrectQuestions.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)]">
              No unresolved incorrect questions! Great accuracy.
            </p>
          ) : (
            <div className="space-y-2">
              {incorrectQuestions.map((q) => (
                <Link
                  key={q.id}
                  href={`/practice/${q.id}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] border border-rose-500/20 hover:border-rose-500/50 text-xs"
                >
                  <span className="font-semibold">{q.title}</span>
                  <span className="text-orange-400 font-semibold">Retry →</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Weak Topics */}
        <section className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3">
          <h2 className="font-bold text-sm flex items-center gap-2 text-amber-400">
            <AlertCircle className="w-4 h-4" />
            <span>Weak Topics ({weakTopics.length})</span>
          </h2>
          {weakTopics.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)]">
              No weak topics detected yet.
            </p>
          ) : (
            <div className="space-y-2">
              {weakTopics.map((wt) => {
                const lesson = getLessonByTopicId(wt.topicId);
                return (
                  <div
                    key={wt.topicId}
                    className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs"
                  >
                    <div>
                      <div className="font-semibold">{wt.topicTitle}</div>
                      <div className="text-[var(--text-secondary)]">Accuracy: {wt.accuracy}%</div>
                    </div>
                    {lesson && (
                      <Link
                        href={`/lessons/${lesson.id}`}
                        className="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-400 font-semibold"
                      >
                        Revise Lesson
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Bookmarked Questions */}
        <section className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3">
          <h2 className="font-bold text-sm flex items-center gap-2 text-amber-300">
            <Bookmark className="w-4 h-4" />
            <span>Bookmarked Questions ({bookmarkedQuestions.length})</span>
          </h2>
          {bookmarkedQuestions.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)]">
              Bookmark questions while practicing to review them here.
            </p>
          ) : (
            <div className="space-y-2">
              {bookmarkedQuestions.map((b) => (
                <Link
                  key={b.item_id}
                  href={`/practice/${b.item_id}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-amber-500/40 text-xs"
                >
                  <span className="font-semibold">{b.title}</span>
                  <span className="text-[var(--text-secondary)]">{b.subtitle}</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Recently Completed Topics */}
        <section className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3">
          <h2 className="font-bold text-sm flex items-center gap-2 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Completed Lessons Revision ({completedLessonIds.length})</span>
          </h2>
          {completedLessonIds.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)]">
              Complete lessons in Guided Learning to build your quick-revision list.
            </p>
          ) : (
            <div className="space-y-2">
              {completedLessonIds.slice(0, 6).map((lid) => {
                const lesson = getLessonById(lid);
                if (!lesson) return null;
                return (
                  <Link
                    key={lid}
                    href={`/lessons/${lid}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-emerald-500/40 text-xs"
                  >
                    <span className="font-semibold">{lesson.title}</span>
                    <span className="text-emerald-400">Review Notes →</span>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
