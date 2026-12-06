"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ClipboardCheck, Clock, CheckCircle2, XCircle } from "lucide-react";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { isCodingFormat } from "@/data/questions";
import { invalidateTabCache } from "@/lib/tab-cache";
import type { Question } from "@/types";

const JavaEditor = dynamic(
  () => import("@/components/JavaEditor").then((m) => m.JavaEditor),
  {
    ssr: false,
    loading: () => (
      <div className="h-[240px] rounded-xl border border-[#242938] bg-[#0d1117] animate-pulse" />
    ),
  }
);

interface MockHistoryItem {
  id: string;
  title: string;
  scope_type: string;
  score: number;
  total_questions: number;
  time_taken_seconds: number;
  created_at: string;
}

export default function MockTestsPage() {
  const [scopeType, setScopeType] = useState<"FULL_SYLLABUS" | "MODULE" | "MULTI_MODULE">("FULL_SYLLABUS");
  const [selectedModules, setSelectedModules] = useState<string[]>(["mod-01"]);
  const [count, setCount] = useState(5);
  const [includeCoding, setIncludeCoding] = useState(true);

  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<
    Record<string, { selectedOptionIndex?: number; textAnswer?: string; code?: string }>
  >({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const [result, setResult] = useState<{
    score: number;
    totalQuestions: number;
    percentage: number;
    xpEarned: number;
    breakdown: { questionId: string; title: string; correct: boolean; explanation: string }[];
  } | null>(null);

  const [history, setHistory] = useState<MockHistoryItem[]>([]);

  function loadHistory() {
    fetch("/api/mock-tests")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.history)) setHistory(d.history);
      });
  }

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    if (activeQuestions.length === 0 || secondsLeft <= 0) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [activeQuestions.length, secondsLeft]);

  async function startTest() {
    setResult(null);
    const res = await fetch("/api/mock-tests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "generate",
        scopeType,
        scopeIds: scopeType === "FULL_SYLLABUS" ? [] : selectedModules,
        count,
        includeCoding,
      }),
    });
    const data = await res.json();
    const qs: Question[] = data.questions || [];
    const initialAns: Record<string, { code?: string }> = {};
    for (const q of qs) {
      if (isCodingFormat(q.format)) {
        initialAns[q.id] = { code: q.starterCode || "" };
      }
    }
    setAnswers(initialAns);
    setActiveQuestions(qs);
    setDurationSeconds(data.durationSeconds || qs.length * 90);
    setSecondsLeft(data.durationSeconds || qs.length * 90);
  }

  async function submitTest() {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/mock-tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          scopeType,
          scopeIds: scopeType === "FULL_SYLLABUS" ? [] : selectedModules,
          title:
            scopeType === "FULL_SYLLABUS"
              ? "Full Java Syllabus Mock Test"
              : `Module Mock (${selectedModules.join(", ")})`,
          questionIds: activeQuestions.map((q) => q.id),
          answers,
          durationSeconds,
          timeTakenSeconds: durationSeconds - secondsLeft,
        }),
      });
      const data = await res.json();
      setResult(data);
      if (res.ok) invalidateTabCache("dashboard");
      setActiveQuestions([]);
      loadHistory();
    } finally {
      setSubmitting(false);
    }
  }

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2.5">
          <ClipboardCheck className="w-6 h-6 text-orange-400" />
          <span>Mock Test System</span>
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Configure timed assessments across individual modules, multiple modules, or the complete Java syllabus.
        </p>
      </div>

      {/* Test Configurator */}
      {activeQuestions.length === 0 && (
        <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Test Scope</label>
              <select
                value={scopeType}
                onChange={(e) =>
                  setScopeType(e.target.value as "FULL_SYLLABUS" | "MODULE" | "MULTI_MODULE")
                }
                className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
              >
                <option value="FULL_SYLLABUS">Complete Java Syllabus</option>
                <option value="MODULE">Single Module</option>
                <option value="MULTI_MODULE">Multiple Modules</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Questions Count</label>
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
              >
                <option value={5}>5 Questions</option>
                <option value={8}>8 Questions</option>
                <option value={12}>12 Questions</option>
              </select>
            </div>

            <div className="flex items-end">
              <label className="flex items-center gap-2 text-xs font-medium cursor-pointer pb-2">
                <input
                  type="checkbox"
                  checked={includeCoding}
                  onChange={(e) => setIncludeCoding(e.target.checked)}
                />
                <span>Include Coding Challenges</span>
              </label>
            </div>
          </div>

          {scopeType !== "FULL_SYLLABUS" && (
            <div className="space-y-2">
              <div className="text-xs font-semibold">Select Module(s):</div>
              <div className="flex flex-wrap gap-2">
                {CURRICULUM_MODULES.map((m) => {
                  const active = selectedModules.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        if (scopeType === "MODULE") {
                          setSelectedModules([m.id]);
                        } else {
                          setSelectedModules((prev) =>
                            prev.includes(m.id) ? prev.filter((x) => x !== m.id) : [...prev, m.id]
                          );
                        }
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs border transition ${
                        active
                          ? "border-orange-500 bg-orange-500/15 text-orange-300 font-semibold"
                          : "border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {m.number}. {m.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={startTest}
            className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition"
          >
            Start Timed Mock Test
          </button>
        </div>
      )}

      {/* Active Timed Test */}
      {activeQuestions.length > 0 && (
        <div className="space-y-5">
          <div className="sticky top-16 z-20 flex items-center justify-between p-4 rounded-2xl border border-orange-500/30 bg-[var(--bg-card)] shadow-lg">
            <div className="text-sm font-bold">
              Mock Test in Progress ({activeQuestions.length} Questions)
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-amber-400">
                <Clock className="w-4 h-4" /> {formatTimer(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={submitTest}
                disabled={submitting}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold disabled:opacity-50"
              >
                {submitting ? "Grading..." : "Submit Test"}
              </button>
            </div>
          </div>

          {activeQuestions.map((q, idx) => {
            const coding = isCodingFormat(q.format);
            const cur = answers[q.id] ?? {};
            return (
              <div
                key={q.id}
                className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-orange-400">
                    Question {idx + 1} • {q.title}
                  </span>
                  <span className="text-[var(--text-secondary)]">{q.difficulty}</span>
                </div>
                <p className="text-sm">{q.description}</p>
                {q.codeSnippet && (
                  <pre className="p-3 rounded-xl bg-[#0d1117] text-xs font-mono text-slate-200 overflow-x-auto">
                    {q.codeSnippet}
                  </pre>
                )}

                {coding ? (
                  <JavaEditor
                    value={cur.code ?? q.starterCode ?? ""}
                    onChange={(val) =>
                      setAnswers((prev) => ({ ...prev, [q.id]: { ...prev[q.id], code: val } }))
                    }
                    height="240px"
                  />
                ) : q.format === "MCQ" && q.options ? (
                  <div className="space-y-2">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [q.id]: { ...prev[q.id], selectedOptionIndex: oi },
                          }))
                        }
                        className={`w-full text-left p-3 rounded-xl border text-xs transition ${
                          cur.selectedOptionIndex === oi
                            ? "border-orange-500 bg-orange-500/15 font-semibold"
                            : "border-[var(--border-color)] bg-[var(--bg-secondary)]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    type="text"
                    value={cur.textAnswer ?? ""}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: { ...prev[q.id], textAnswer: e.target.value },
                      }))
                    }
                    placeholder="Your answer..."
                    className="w-full p-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] font-mono text-xs"
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="p-6 rounded-2xl border border-emerald-500/30 bg-[var(--bg-card)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">
              Score: {result.score} / {result.totalQuestions} ({result.percentage}%)
            </h2>
            {result.xpEarned > 0 && (
              <span className="text-sm font-bold text-amber-400">+{result.xpEarned} XP</span>
            )}
          </div>
          <div className="space-y-2.5">
            {result.breakdown.map((b) => (
              <div
                key={b.questionId}
                className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs space-y-1"
              >
                <div className="flex items-center gap-2 font-bold">
                  {b.correct ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400" />
                  )}
                  <span>{b.title}</span>
                </div>
                <p className="text-[var(--text-secondary)]">{b.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3">
          <h2 className="font-bold text-sm">Past Mock Assessments</h2>
          <div className="space-y-2">
            {history.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] text-xs"
              >
                <div>
                  <div className="font-semibold">{h.title}</div>
                  <div className="text-[var(--text-secondary)]">{h.created_at}</div>
                </div>
                <div className="font-bold text-emerald-400">
                  {h.score}/{h.total_questions}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
