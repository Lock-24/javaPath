"use client";

import React, { useEffect, useRef, useState } from "react";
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
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Save,
} from "lucide-react";
import {
  formatDifficultyLabel,
  isCodingFormat,
  type PublicQuestion,
  type TopicQuestionNav,
} from "@/lib/question-utils";
import { enqueueOfflineSyncEvent } from "@/lib/offline/indexeddb";
import { invalidateTabCache } from "@/lib/tab-cache";

const JavaEditor = dynamic(
  () => import("./JavaEditor").then((m) => m.JavaEditor),
  {
    ssr: false,
    loading: () => (
      <div className="h-[380px] rounded-xl border border-[#242938] bg-[#0d1117] animate-pulse" />
    ),
  }
);

const AiTutorWidget = dynamic(
  () => import("./AiTutorWidget").then((m) => m.AiTutorWidget),
  {
    ssr: false,
    loading: () => <div className="h-64 rounded-2xl jp-card animate-pulse" />,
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

interface RevealedSolution {
  optimizedSolution: string;
  detailedExplanation: string;
  correctOption?: string;
  expectedTextAnswer?: string;
}

export function QuestionWorkspace({
  question,
  nav,
  mode = "PRACTICE",
}: {
  question: PublicQuestion;
  nav?: TopicQuestionNav;
  mode?: "GUIDED" | "PRACTICE";
}) {
  const coding = isCodingFormat(question.format);
  const defaultCode =
    question.starterCode ||
    `public class Main {\n    public static void main(String[] args) {\n        \n    }\n}`;

  const [code, setCode] = useState(defaultCode);
  const [draftStatus, setDraftStatus] = useState<"idle" | "saving" | "saved">("idle");
  const draftLoadedRef = useRef(false);
  const [customStdin, setCustomStdin] = useState(coding ? question.sampleInput || "" : "");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [textAnswer, setTextAnswer] = useState("");
  const [hintsRevealed, setHintsRevealed] = useState(0);

  // Explicit gated solution state (never pre-populated from server)
  const [solutionConfirmOpen, setSolutionConfirmOpen] = useState(false);
  const [solutionLoading, setSolutionLoading] = useState(false);
  const [revealedSolution, setRevealedSolution] = useState<RevealedSolution | null>(null);
  const [solutionVisible, setSolutionVisible] = useState(false);
  const [solutionError, setSolutionError] = useState("");

  const [bookmarked, setBookmarked] = useState(false);
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [runOutput, setRunOutput] = useState<{
    stdout?: string;
    stderr?: string;
    compilationError?: string | null;
    runtimeError?: string | null;
    timedOut?: boolean;
    executionTimeMs?: number;
  } | null>(null);

  const [submitResult, setSubmitResult] = useState<{
    isCorrect: boolean;
    status: string;
    xpEarned: number;
    alreadySolved: boolean;
    explanation?: string;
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
    draftLoadedRef.current = false;

    if (coding) {
      fetch(`/api/questions/draft?questionId=${question.id}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.draft?.code) setCode(d.draft.code);
          if (Array.isArray(d?.history)) setHistory(d.history);
        })
        .catch(() => {})
        .finally(() => {
          draftLoadedRef.current = true;
        });
    } else {
      draftLoadedRef.current = true;
    }

    fetch("/api/bookmarks?type=QUESTION")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.bookmarks)) {
          setBookmarked(
            d.bookmarks.some((b: { item_id: string }) => b.item_id === question.id)
          );
        }
      })
      .catch(() => {});
  }, [question.id, coding]);

  // Persist draft debounced (only after initial draft load completes)
  useEffect(() => {
    if (!coding || !draftLoadedRef.current) return;
    const t = setTimeout(() => {
      setDraftStatus("saving");
      fetch("/api/questions/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: question.id, code }),
      })
        .then((r) => {
          if (r.ok) setDraftStatus("saved");
          else setDraftStatus("idle");
        })
        .catch(() => setDraftStatus("idle"));
    }, 800);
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
    } catch {
      setRunOutput({ compilationError: "Network error reaching Java sandbox service." });
    } finally {
      setRunning(false);
    }
  }

  async function handleSubmit() {
    if (submitting) return;
    setSubmitting(true);
    setSubmitResult(null);
    try {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        await enqueueOfflineSyncEvent({
          clientEventId: `attempt-${question.id}-${Date.now()}`,
          type: "QUESTION_ATTEMPT",
          payload: {
            questionId: question.id,
            isCorrect: false,
            hintsUsed: hintsRevealed,
            submittedAnswer:
              question.format === "MCQ"
                ? String(selectedOption)
                : coding
                  ? code
                  : textAnswer,
          },
          createdAt: new Date().toISOString(),
        });
        setSubmitResult({
          isCorrect: false,
          status: "QUEUED_OFFLINE",
          xpEarned: 0,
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
      if (res.ok) {
        invalidateTabCache("dashboard");
        invalidateTabCache("questions-catalog");
      }
      if (coding) {
        const draftRes = await fetch(`/api/questions/draft?questionId=${question.id}`);
        if (draftRes.ok) {
          const draftData = await draftRes.json();
          if (Array.isArray(draftData.history)) setHistory(draftData.history);
        }
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleConfirmShowSolution() {
    if (revealedSolution) {
      setSolutionVisible(true);
      setSolutionConfirmOpen(false);
      return;
    }
    setSolutionLoading(true);
    setSolutionError("");
    try {
      const res = await fetch("/api/questions/solution", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: question.id, confirmReveal: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSolutionError(data.error || "Unable to fetch solution.");
      } else {
        setRevealedSolution(data);
        setSolutionVisible(true);
        setSolutionConfirmOpen(false);
      }
    } catch {
      setSolutionError("Network error while fetching solution.");
    } finally {
      setSolutionLoading(false);
    }
  }

  function handleRetry() {
    setSubmitResult(null);
    setRunOutput(null);
    if (!coding) {
      setSelectedOption(null);
      setTextAnswer("");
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

  const statusLabel = (s: string) => {
    if (s === "ACCEPTED") return "Accepted";
    if (s === "COMPILATION_ERROR") return "Compile Error";
    if (s === "RUNTIME_ERROR") return "Runtime Error";
    if (s === "TIME_LIMIT_EXCEEDED") return "Time Limit Exceeded";
    if (s === "WRONG_ANSWER") return "Wrong Answer";
    return s;
  };

  return (
    <div className="space-y-6">
      {/* Header & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/practice"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Practice Mode
          </Link>

          {nav && nav.totalInTopic > 1 && (
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-[var(--border-color)]">|</span>
              {nav.prevQuestionId ? (
                <Link
                  href={`/practice/${nav.prevQuestionId}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)]"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-color)] opacity-40">
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev
                </span>
              )}
              <span className="px-2 text-[var(--text-secondary)] font-medium">
                {nav.currentIndex} / {nav.totalInTopic} in topic
              </span>
              {nav.nextQuestionId ? (
                <Link
                  href={`/practice/${nav.nextQuestionId}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)]"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-color)] opacity-40">
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
          )}
        </div>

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
        {/* Left Pane: Problem + 3-Stage Hints + Gated Solution */}
        <div className="xl:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl jp-card space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] font-bold">
                {formatDifficultyLabel(question.difficulty)} ({question.difficulty})
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)] font-semibold">
                {question.format.replace(/_/g, " ")}
              </span>
              <span className="text-[var(--accent-primary)] font-semibold ml-auto">
                +{question.xpReward} XP
              </span>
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
                <span className="font-semibold text-[var(--text-secondary)]">Input Format: </span>
                <span>{question.inputFormat}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
                <span className="font-semibold text-[var(--text-secondary)]">Output Format: </span>
                <span>{question.outputFormat}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
                <span className="font-semibold text-[var(--text-secondary)]">Constraints: </span>
                <span>{question.constraints}</span>
              </div>
            </div>

            {/* Only display Sample Input/Output for Coding Questions (never leak MCQ/Predict/Conceptual answers) */}
            {coding && question.sampleOutput && question.sampleOutput !== "N/A" && (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#0d1117] border border-slate-800">
                    <div className="text-slate-400 mb-1">Sample Input</div>
                    <pre className="font-mono text-slate-200 whitespace-pre-wrap">
                      {question.sampleInput && question.sampleInput !== "N/A"
                        ? question.sampleInput
                        : "(none)"}
                    </pre>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#0d1117] border border-slate-800">
                    <div className="text-slate-400 mb-1">Sample Output</div>
                    <pre className="font-mono text-emerald-400 whitespace-pre-wrap">
                      {question.sampleOutput}
                    </pre>
                  </div>
                </div>
                {question.hiddenTestCasesCount > 0 && (
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    Includes {question.totalTestCases} test cases ({question.hiddenTestCasesCount} hidden test cases evaluated on submission).
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 3-Stage Progressive Hints + Gated Solution */}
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

            {/* Gated Solution Reveal */}
            <div className="pt-2 border-t border-[var(--border-color)] space-y-2">
              <button
                type="button"
                onClick={() => {
                  if (solutionVisible) {
                    setSolutionVisible(false);
                  } else if (revealedSolution) {
                    setSolutionVisible(true);
                  } else {
                    setSolutionConfirmOpen((v) => !v);
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{solutionVisible ? "Hide Solution" : "Show Solution"}</span>
              </button>

              {solutionConfirmOpen && !solutionVisible && (
                <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-amber-500/30 space-y-2.5 text-xs">
                  <div className="flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-[var(--text-primary)] leading-relaxed">
                      Are you sure you want to reveal the solution? Trying your own approach or
                      revealing hints first builds deeper mastery.
                    </p>
                  </div>
                  {solutionError && (
                    <div className="text-[var(--error)]">{solutionError}</div>
                  )}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={solutionLoading}
                      onClick={handleConfirmShowSolution}
                      className="px-3 py-1.5 rounded-lg jp-btn-primary text-xs font-semibold disabled:opacity-50"
                    >
                      {solutionLoading ? "Loading Solution..." : "Yes, Reveal Solution"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSolutionConfirmOpen(false)}
                      className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {solutionVisible && revealedSolution && (
                <div className="mt-2 space-y-2.5">
                  {revealedSolution.correctOption && (
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400 font-semibold">
                      Correct Option: {revealedSolution.correctOption}
                    </div>
                  )}
                  {revealedSolution.expectedTextAnswer && (
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400 font-semibold">
                      Expected Answer: {revealedSolution.expectedTextAnswer}
                    </div>
                  )}
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {revealedSolution.detailedExplanation}
                  </p>
                  <pre className="p-3 rounded-xl bg-[#0d1117] text-emerald-300 text-xs font-mono overflow-x-auto">
                    {revealedSolution.optimizedSolution}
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
                  <div className="flex items-center gap-2.5 text-xs text-[var(--text-secondary)]">
                    <span className="font-semibold">
                      Main.java • Shortcut: Ctrl/Cmd + Enter to Run
                    </span>
                    {draftStatus !== "idle" && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-500">
                        <Save className="w-3 h-3" />
                        {draftStatus === "saving" ? "Saving..." : "Draft saved"}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCode(defaultCode);
                        handleRetry();
                      }}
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
                    <span>
                      Console Output{" "}
                      {runOutput.compilationError
                        ? "• Compile Error"
                        : runOutput.timedOut
                          ? "• Time Limit Exceeded"
                          : runOutput.runtimeError
                            ? "• Runtime Error"
                            : "• Executed"}
                    </span>
                    <span>{runOutput.executionTimeMs ?? 0} ms</span>
                  </div>
                  {runOutput.compilationError && (
                    <pre className="text-rose-400 whitespace-pre-wrap">
                      Compilation Error:{"\n"}
                      {runOutput.compilationError}
                    </pre>
                  )}
                  {runOutput.runtimeError && (
                    <pre className="text-amber-300 whitespace-pre-wrap">
                      Runtime Error:{"\n"}
                      {runOutput.runtimeError}
                    </pre>
                  )}
                  {runOutput.stdout !== undefined && !runOutput.compilationError && (
                    <pre className="text-emerald-400 whitespace-pre-wrap">
                      {runOutput.stdout || "(no output)"}
                    </pre>
                  )}
                  {runOutput.stderr && !runOutput.compilationError && !runOutput.runtimeError && (
                    <pre className="text-rose-300 whitespace-pre-wrap">{runOutput.stderr}</pre>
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
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      {submitResult.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-400" />
                      )}
                      <span>
                        {submitResult.isCorrect
                          ? "Accepted — All Test Cases Passed!"
                          : statusLabel(submitResult.status)}
                      </span>
                      {submitResult.evaluation && !submitResult.evaluation.compilationError && (
                        <span className="text-xs font-medium text-[var(--text-secondary)]">
                          ({submitResult.evaluation.passedCount}/{submitResult.evaluation.totalCount} passed)
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {submitResult.xpEarned > 0 && (
                        <span className="text-xs font-bold text-amber-300">
                          +{submitResult.xpEarned} XP Earned
                        </span>
                      )}
                      {!submitResult.isCorrect && (
                        <button
                          type="button"
                          onClick={handleRetry}
                          className="text-xs px-2.5 py-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)]"
                        >
                          Retry
                        </button>
                      )}
                    </div>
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
                              Test Case #{tc.index} {tc.isHidden ? "(Hidden)" : "(Sample)"}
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
                            h.status === "ACCEPTED"
                              ? "text-emerald-400 font-semibold"
                              : "text-rose-400 font-semibold"
                          }
                        >
                          {statusLabel(h.status)}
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
            /* MCQ, Predict Output, Conceptual */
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

              <div className="flex items-center gap-2">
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
                {submitResult && !submitResult.isCorrect && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="px-4 py-2.5 rounded-xl border border-[var(--border-color)] text-sm font-medium hover:border-[var(--accent-primary)]"
                  >
                    Retry
                  </button>
                )}
              </div>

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
                      ? `Accepted! ${submitResult.xpEarned > 0 ? `+${submitResult.xpEarned} XP` : ""}`
                      : "Wrong Answer — review the hints or try again!"}
                  </div>
                  {submitResult.isCorrect && submitResult.explanation && (
                    <p className="text-xs text-[var(--text-secondary)]">{submitResult.explanation}</p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Topic Question Quick Stepper */}
          {nav && nav.topicQuestions.length > 1 && (
            <div className="p-4 rounded-2xl jp-card space-y-2.5">
              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                Questions in This Topic ({nav.totalInTopic})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {nav.topicQuestions.map((tq, idx) => {
                  const active = tq.id === question.id;
                  return (
                    <Link
                      key={tq.id}
                      href={`/practice/${tq.id}`}
                      title={tq.title}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono border transition ${
                        active
                          ? "bg-[var(--accent-soft)] border-[var(--accent-primary)] text-[var(--accent-primary)] font-bold"
                          : "bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]"
                      }`}
                    >
                      Q{idx + 1} • {formatDifficultyLabel(tq.difficulty)[0]}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
