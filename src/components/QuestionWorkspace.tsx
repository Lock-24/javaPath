"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Play,
  Send,
  RotateCcw,
  Lightbulb,
  Bookmark,
  CheckCircle2,
  XCircle,
  Eye,
  History,
  ArrowLeft,
} from "lucide-react";
import type { Question } from "@/types";
import { isCodingFormat } from "@/data/questions";
import { enqueueOfflineSyncEvent } from "@/lib/offline/indexeddb";
import { invalidateTabCache } from "@/lib/tab-cache";

const JavaEditor = dynamic(
  () => import("./JavaEditor").then((m) => m.JavaEditor),
  {
    ssr: false,
    loading: () => (
      <div className="h-[360px] rounded-xl border border-[#242938] bg-[#0d1117] animate-pulse" />
    ),
  }
);

const AiTutorWidget = dynamic(
  () => import("./AiTutorWidget").then((m) => m.AiTutorWidget),
  {
    ssr: false,
    loading: () => (
      <div className="h-64 rounded-2xl jp-card animate-pulse" />
    ),
  }
);

interface SubmissionHistoryItem {
  id: string;
  status: string;
  execution_time_ms: number;
  test_cases_passed: number;
  test_cases_total: number;
  created_at: string;
}

export function QuestionWorkspace({
  question,
  mode = "PRACTICE",
}: {
  question: Question;
  mode?: "GUIDED" | "PRACTICE";
}) {
  const coding = isCodingFormat(question.format);
  const defaultCode =
    question.starterCode ||
    `public class Main {\n    public static void main(String[] args) {\n        \n    }\n}`;

  const [code, setCode] = useState(defaultCode);
  const [customStdin, setCustomStdin] = useState(question.sampleInput || "");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [textAnswer, setTextAnswer] = useState("");
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [runOutput, setRunOutput] = useState<{
    stdout?: string;
    stderr?: string;
    compilationError?: string | null;
    runtimeError?: string | null;
    executionTimeMs?: number;
  } | null>(null);

  const [submitResult, setSubmitResult] = useState<{
    isCorrect: boolean;
    status: string;
    xpEarned: number;
    alreadySolved: boolean;
    evaluation?: {
      passedCount: number;
      totalCount: number;
      compilationError: string | null;
      results: {
        index: number;
        passed: boolean;
        isHidden: boolean;
        input: string;
        expectedOutput: string;
        actualOutput: string;
        error?: string;
      }[];
    };
  } | null>(null);

  const [history, setHistory] = useState<SubmissionHistoryItem[]>([]);

  useEffect(() => {
    if (coding) {
      fetch(`/api/questions/draft?questionId=${question.id}`)
        .then((r) => r.json())
        .then((d) => {
          if (d.draft?.code) setCode(d.draft.code);
          if (Array.isArray(d.history)) setHistory(d.history);
        });
    }
    fetch("/api/bookmarks?type=QUESTION")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.bookmarks)) {
          setBookmarked(
            d.bookmarks.some((b: { item_id: string }) => b.item_id === question.id)
          );
        }
      });
  }, [question.id, coding]);

  // Persist draft debounced
  useEffect(() => {
    if (!coding) return;
    const t = setTimeout(() => {
      fetch("/api/questions/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: question.id, code }),
      });
    }, 1000);
    return () => clearTimeout(t);
  }, [code, question.id, coding]);

  async function handleRunCode() {
    if (running) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setRunOutput({
        compilationError:
          "You are currently offline. The sandboxed Java compiler requires server connectivity, but you can continue editing code and using the Offline AI Tutor.",
      });
      return;
    }
    setRunning(true);
    setRunOutput(null);
    try {
      const res = await fetch("/api/compiler/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, stdin: customStdin }),
      });
      const data = await res.json();
      setRunOutput(data);
    } finally {
      setRunning(false);
    }
  }

  async function handleSubmit() {
    if (submitting) return;
    setSubmitting(true);
    setSubmitResult(null);
    try {
      if (typeof navigator !== "undefined" && !navigator.onLine && !coding) {
        let isCorrect = false;
        if (question.format === "MCQ") {
          isCorrect = selectedOption === question.correctOptionIndex;
        } else {
          const a = textAnswer.trim().toLowerCase().replace(/\s+/g, " ");
          const e = (question.expectedTextAnswer ?? "").trim().toLowerCase().replace(/\s+/g, " ");
          isCorrect = a.length > 0 && a === e;
        }
        await enqueueOfflineSyncEvent({
          clientEventId: `attempt-${question.id}-${Date.now()}`,
          type: "QUESTION_ATTEMPT",
          payload: {
            questionId: question.id,
            isCorrect,
            hintsUsed: hintsRevealed,
            submittedAnswer: question.format === "MCQ" ? String(selectedOption) : textAnswer,
          },
          createdAt: new Date().toISOString(),
        });
        setSubmitResult({
          isCorrect,
          status: isCorrect ? "ACCEPTED (QUEUED OFFLINE)" : "WRONG_ANSWER (QUEUED OFFLINE)",
          xpEarned: isCorrect ? question.xpReward : 0,
          alreadySolved: false,
        });
        return;
      }

      const res = await fetch("/api/questions/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: question.id,
          mode,
          hintsUsed: hintsRevealed,
          code: coding ? code : undefined,
          selectedOptionIndex: question.format === "MCQ" ? selectedOption : undefined,
          textAnswer: !coding && question.format !== "MCQ" ? textAnswer : undefined,
        }),
      });
      const data = await res.json();
      setSubmitResult(data);
      if (res.ok) invalidateTabCache("dashboard");
      if (coding) {
        const draftRes = await fetch(`/api/questions/draft?questionId=${question.id}`);
        const draftData = await draftRes.json();
        if (Array.isArray(draftData.history)) setHistory(draftData.history);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleBookmark() {
    if (bookmarked) {
      await fetch(`/api/bookmarks?itemType=QUESTION&itemId=${question.id}`, { method: "DELETE" });
      setBookmarked(false);
    } else {
      await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemType: "QUESTION",
          itemId: question.id,
          title: question.title,
          subtitle: `${question.difficulty} • ${question.format}`,
          content: question.description,
        }),
      });
      setBookmarked(true);
    }
  }

  const activeError =
    runOutput?.compilationError ||
    runOutput?.runtimeError ||
    submitResult?.evaluation?.compilationError ||
    undefined;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/practice"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Practice Mode
        </Link>

        <button
          type="button"
          onClick={toggleBookmark}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition ${
            bookmarked
              ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
              : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>{bookmarked ? "Bookmarked" : "Bookmark"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Pane: Problem + 3-Stage Hints + Solution */}
        <div className="xl:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl jp-card space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] font-bold">
                {question.difficulty}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)] font-semibold">
                {question.format.replace("_", " ")}
              </span>
              <span className="text-[var(--accent-primary)] font-semibold ml-auto">+{question.xpReward} XP</span>
            </div>

            <h1 className="text-xl font-bold">{question.title}</h1>
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
              {question.description}
            </p>

            {question.codeSnippet && (
              <pre className="p-3.5 rounded-xl bg-[#0d1117] text-slate-200 text-xs font-mono overflow-x-auto">
                {question.codeSnippet}
              </pre>
            )}

            <div className="grid grid-cols-1 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
                <span className="font-semibold text-[var(--text-secondary)]">Input: </span>
                <span>{question.inputFormat}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
                <span className="font-semibold text-[var(--text-secondary)]">Output: </span>
                <span>{question.outputFormat}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
                <span className="font-semibold text-[var(--text-secondary)]">Constraints: </span>
                <span>{question.constraints}</span>
              </div>
            </div>

            {question.sampleOutput !== "N/A" && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#0d1117] border border-slate-800">
                  <div className="text-slate-400 mb-1">Sample Input</div>
                  <pre className="font-mono text-slate-200 whitespace-pre-wrap">
                    {question.sampleInput || "(none)"}
                  </pre>
                </div>
                <div className="p-2.5 rounded-xl bg-[#0d1117] border border-slate-800">
                  <div className="text-slate-400 mb-1">Sample Output</div>
                  <pre className="font-mono text-emerald-400 whitespace-pre-wrap">
                    {question.sampleOutput}
                  </pre>
                </div>
              </div>
            )}
          </div>

          {/* 3-Stage Progressive Hints */}
          <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-sm flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <span>3-Stage Progressive Hints ({hintsRevealed}/3)</span>
              </h2>
              {hintsRevealed < 3 && (
                <button
                  type="button"
                  onClick={() => setHintsRevealed((h) => Math.min(3, h + 1))}
                  className="text-xs px-3 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 font-semibold"
                >
                  Reveal Hint {hintsRevealed + 1}
                </button>
              )}
            </div>

            {hintsRevealed === 0 && (
              <p className="text-xs text-[var(--text-secondary)]">
                Stuck? Reveal Hint 1 for conceptual direction without spoiling the answer.
              </p>
            )}
            {hintsRevealed >= 1 && (
              <div className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-amber-500/20 text-xs">
                <strong className="text-amber-300">Hint 1 (Concept): </strong>
                {question.hints.hint1}
              </div>
            )}
            {hintsRevealed >= 2 && (
              <div className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-amber-500/20 text-xs">
                <strong className="text-amber-300">Hint 2 (Approach): </strong>
                {question.hints.hint2}
              </div>
            )}
            {hintsRevealed >= 3 && (
              <div className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-amber-500/20 text-xs">
                <strong className="text-amber-300">Hint 3 (Guidance): </strong>
                {question.hints.hint3}
              </div>
            )}

            <div className="pt-2 border-t border-[var(--border-color)]">
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:underline"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{showSolution ? "Hide Solution & Explanation" : "Show Complete Solution"}</span>
              </button>

              {showSolution && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-[var(--text-secondary)]">
                    {question.detailedExplanation}
                  </p>
                  <pre className="p-3 rounded-xl bg-[#0d1117] text-emerald-300 text-xs font-mono overflow-x-auto">
                    {question.optimizedSolution}
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* AI Tutor */}
          <AiTutorWidget
            defaultMode="QUESTION_HELP"
            questionId={question.id}
            topicId={question.topicId}
            userCode={coding ? code : undefined}
            compilerError={activeError}
          />
        </div>

        {/* Right Pane: Editor / Answer Area + Console + Test Cases */}
        <div className="xl:col-span-7 space-y-4">
          {coding ? (
            <>
            <div className="p-5 rounded-2xl jp-card space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  Main.java • Shortcut: Ctrl/Cmd + Enter to Run
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCode(defaultCode)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[var(--border-color)] text-xs hover:border-[var(--accent-primary)]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                  <button
                    type="button"
                    onClick={handleRunCode}
                    disabled={running}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl jp-btn-primary text-xs font-semibold disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{running ? "Running..." : "Run Code"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[var(--success)] hover:opacity-90 text-white text-xs font-semibold disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? "Evaluating..." : "Submit Code"}</span>
                  </button>
                </div>
              </div>

                <JavaEditor
                  value={code}
                  onChange={setCode}
                  height="380px"
                  onRunShortcut={handleRunCode}
                />

                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Custom Standard Input (stdin)
                  </label>
                  <textarea
                    rows={2}
                    value={customStdin}
                    onChange={(e) => setCustomStdin(e.target.value)}
                    placeholder="Enter stdin for Run Code..."
                    className="w-full p-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] font-mono text-xs"
                  />
                </div>
              </div>

              {/* Run Output Console */}
              {runOutput && (
                <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[#0d1117] space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-slate-400">
                    <span>Console Output</span>
                    <span>{runOutput.executionTimeMs ?? 0} ms</span>
                  </div>
                  {runOutput.compilationError && (
                    <pre className="text-rose-400 whitespace-pre-wrap">
                      Compilation Error:\n{runOutput.compilationError}
                    </pre>
                  )}
                  {runOutput.runtimeError && (
                    <pre className="text-rose-400 whitespace-pre-wrap">
                      Runtime Error:\n{runOutput.runtimeError}
                    </pre>
                  )}
                  {runOutput.stdout !== undefined && !runOutput.compilationError && (
                    <pre className="text-emerald-400 whitespace-pre-wrap">
                      {runOutput.stdout || "(no output)"}
                    </pre>
                  )}
                </div>
              )}

              {/* Submit Evaluation */}
              {submitResult && (
                <div
                  className={`p-5 rounded-2xl border space-y-3 ${
                    submitResult.isCorrect
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-rose-500/40 bg-rose-500/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      {submitResult.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-400" />
                      )}
                      <span>
                        {submitResult.isCorrect ? "All Test Cases Passed!" : submitResult.status}
                      </span>
                    </div>
                    {submitResult.xpEarned > 0 && (
                      <span className="text-xs font-bold text-amber-300">
                        +{submitResult.xpEarned} XP Earned
                      </span>
                    )}
                  </div>

                  {submitResult.evaluation?.compilationError && (
                    <pre className="p-3 rounded-xl bg-[#0d1117] text-rose-400 text-xs font-mono whitespace-pre-wrap">
                      {submitResult.evaluation.compilationError}
                    </pre>
                  )}

                  {submitResult.evaluation?.results && submitResult.evaluation.results.length > 0 && (
                    <div className="space-y-2">
                      {submitResult.evaluation.results.map((tc) => (
                        <div
                          key={tc.index}
                          className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
                        >
                          <div className="flex items-center justify-between font-semibold mb-1">
                            <span>
                              Test Case #{tc.index} {tc.isHidden ? "(Hidden)" : ""}
                            </span>
                            <span className={tc.passed ? "text-emerald-400" : "text-rose-400"}>
                              {tc.passed ? "PASSED" : "FAILED"}
                            </span>
                          </div>
                          {!tc.isHidden && (
                            <div className="grid grid-cols-3 gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
                              <div>In: {tc.input || "(none)"}</div>
                              <div>Exp: {tc.expectedOutput}</div>
                              <div>Got: {tc.error || tc.actualOutput}</div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Submission History */}
              {history.length > 0 && (
                <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-2">
                  <h3 className="text-xs font-bold flex items-center gap-1.5 text-[var(--text-secondary)]">
                    <History className="w-3.5 h-3.5" /> Recent Submissions
                  </h3>
                  <div className="space-y-1.5">
                    {history.slice(0, 5).map((h) => (
                      <div
                        key={h.id}
                        className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-[var(--bg-secondary)]"
                      >
                        <span
                          className={
                            h.status === "ACCEPTED" ? "text-emerald-400 font-semibold" : "text-rose-400"
                          }
                        >
                          {h.status}
                        </span>
                        <span className="text-[var(--text-secondary)]">
                          {h.test_cases_passed}/{h.test_cases_total} cases • {h.execution_time_ms}ms
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            /* MCQ or Short Answer */
            <div className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-4">
              {question.format === "MCQ" && question.options ? (
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-[var(--text-secondary)]">
                    Select the best answer:
                  </div>
                  {question.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm transition ${
                        selectedOption === idx
                          ? "border-orange-500 bg-orange-500/15 font-medium"
                          : "border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-slate-500"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    Your Answer
                  </label>
                  <input
                    type="text"
                    value={textAnswer}
                    onChange={(e) => setTextAnswer(e.target.value)}
                    placeholder="Type exact output or answer..."
                    className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] font-mono text-sm"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={
                  submitting ||
                  (question.format === "MCQ" ? selectedOption === null : !textAnswer.trim())
                }
                className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold disabled:opacity-50"
              >
                {submitting ? "Checking..." : "Submit Answer"}
              </button>

              {submitResult && (
                <div
                  className={`p-4 rounded-xl border text-sm space-y-1.5 ${
                    submitResult.isCorrect
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-300"
                  }`}
                >
                  <div className="font-bold">
                    {submitResult.isCorrect
                      ? `Correct! ${submitResult.xpEarned > 0 ? `+${submitResult.xpEarned} XP` : ""}`
                      : "Incorrect — review the hints or try again!"}
                  </div>
                  {submitResult.isCorrect && (
                    <p className="text-xs text-[var(--text-secondary)]">
                      {question.detailedExplanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
