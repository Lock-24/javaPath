"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bot,
  Send,
  Sparkles,
  AlertTriangle,
  Code2,
  Lightbulb,
  BookOpen,
  Settings,
  Cpu,
  Cloud,
  Database,
  Copy,
  Check,
} from "lucide-react";
import { routeHybridTutorRequest, resolveEffectiveStatus } from "@/lib/ai/router";
import {
  getLocalConversation,
  saveLocalConversation,
} from "@/lib/offline/indexeddb";
import type {
  AiChatMessage,
  AiEngineSource,
  AiEngineStatus,
  TutorAction,
} from "@/lib/ai/types";

interface AiTutorWidgetProps {
  defaultMode?: "GENERAL" | "QUESTION_HELP";
  questionId?: string;
  topicId?: string;
  moduleId?: string;
  userCode?: string;
  compilerError?: string;
}

function MessageContent({ content }: { content: string }) {
  const [copiedBlock, setCopiedBlock] = useState<number | null>(null);
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2 leading-relaxed">
      {parts.map((part, idx) => {
        if (part.startsWith("```") && part.endsWith("```")) {
          const inner = part.slice(3, -3).replace(/^[a-z]+\n/i, "").trim();
          return (
            <div
              key={idx}
              className="rounded-xl overflow-hidden border border-[#242938] bg-[#0d1117] my-1.5"
            >
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#242938] text-[11px] text-slate-400">
                <span>Java</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(inner);
                    setCopiedBlock(idx);
                    setTimeout(() => setCopiedBlock(null), 1500);
                  }}
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  {copiedBlock === idx ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedBlock === idx ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre className="p-3 text-xs font-mono text-slate-100 overflow-x-auto">{inner}</pre>
            </div>
          );
        }
        return (
          <div key={idx} className="whitespace-pre-wrap">
            {part}
          </div>
        );
      })}
    </div>
  );
}

export function AiTutorWidget({
  defaultMode = "GENERAL",
  questionId,
  topicId,
  moduleId,
  userCode,
  compilerError,
}: AiTutorWidgetProps) {
  const threadId = questionId ? `q-${questionId}` : topicId ? `t-${topicId}` : "general";
  const [mode, setMode] = useState<"GENERAL" | "QUESTION_HELP">(defaultMode);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [engineStatus, setEngineStatus] = useState<AiEngineStatus>("Gemini Online");
  const [transientPhase, setTransientPhase] = useState<"Loading Local AI" | null>(null);

  const welcomeMessage: AiChatMessage = {
    role: "assistant",
    content:
      defaultMode === "QUESTION_HELP"
        ? "Hi! I'm your JavaPath Hybrid AI Tutor. Ask for a hint, line-by-line review, or error explanation—I won't spoil the full solution unless you ask."
        : "Hi! I'm in General Learning Mode. Ask any Java concept and I'll explain with fresh examples.",
    timestamp: new Date().toISOString(),
  };

  const [messages, setMessages] = useState<AiChatMessage[]>([welcomeMessage]);

  async function refreshStatus(phaseOverride?: "Loading Local AI" | null) {
    const res = await resolveEffectiveStatus(undefined, phaseOverride ?? undefined);
    setEngineStatus(res.status);
  }

  useEffect(() => {
    refreshStatus();
    getLocalConversation(threadId).then((saved) => {
      if (saved.length > 0) setMessages(saved);
    });

    const onOnline = () => refreshStatus();
    const onOffline = () => refreshStatus();
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, [threadId]);

  async function sendTutor(promptText: string, action: TutorAction = "CHAT") {
    if (!promptText.trim() || loading) return;

    const userMsg: AiChatMessage = {
      role: "user",
      content: promptText,
      timestamp: new Date().toISOString(),
    };

    const updatedWithUser = [...messages, userMsg];
    setMessages(updatedWithUser);
    setInput("");
    setLoading(true);

    try {
      const history = updatedWithUser
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await routeHybridTutorRequest(
        {
          mode,
          message: promptText,
          history: history.slice(0, -1),
          questionId,
          topicId,
          moduleId,
          userCode,
          compilerError: action === "EXPLAIN_ERROR" ? compilerError : undefined,
          action,
        },
        (phase) => {
          setTransientPhase(phase);
          if (phase) setEngineStatus(phase);
          else refreshStatus();
        }
      );

      const assistantMsg: AiChatMessage = {
        role: "assistant",
        content: res.reply,
        source: res.source,
        isFallback: res.isFallback,
        fallbackReason: res.fallbackReason,
        recommendedLessonId: res.recommendedLessonId,
        recommendedLessonTitle: res.recommendedLessonTitle,
        timestamp: new Date().toISOString(),
      };

      const finalMessages = [...updatedWithUser, assistantMsg];
      setMessages(finalMessages);
      await saveLocalConversation(threadId, finalMessages);
      await refreshStatus();
    } catch (err) {
      setMessages([
        ...updatedWithUser,
        {
          role: "assistant",
          content: `Unable to respond right now (${
            err instanceof Error ? err.message : "unknown error"
          }). Your message has been preserved.`,
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const statusBadgeColor = (s: AiEngineStatus) => {
    if (s === "Gemini Online") return "bg-emerald-500/10 text-[var(--success)] border-emerald-500/25";
    if (s === "Local AI Ready") return "bg-[var(--accent-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/30";
    if (s === "Downloading Local AI" || s === "Loading Local AI")
      return "bg-amber-500/10 text-[var(--warning)] border-amber-500/25 animate-pulse";
    if (s === "Offline Knowledge Assistant")
      return "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25";
    return "bg-red-500/10 text-[var(--error)] border-red-500/25";
  };

  const sourceLabel = (src?: AiEngineSource) => {
    if (src === "GEMINI") return { text: "Gemini AI", icon: Cloud, cls: "text-[var(--success)]" };
    if (src === "LOCAL_AI") return { text: "Local AI (WebLLM)", icon: Cpu, cls: "text-[var(--accent-primary)]" };
    return { text: "Knowledge Assistant", icon: Database, cls: "text-[var(--text-secondary)]" };
  };

  return (
    <div className="flex flex-col rounded-2xl jp-card overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 border-b border-[var(--border-color)] bg-[var(--bg-card)]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
            <Bot className="w-4 h-4" />
          </div>
          <span className="font-semibold text-sm">AI Java Tutor</span>
          <span
            className={`px-2.5 py-0.5 rounded-full border text-[10px] font-semibold ${statusBadgeColor(
              transientPhase ?? engineStatus
            )}`}
          >
            {transientPhase ?? engineStatus}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl p-0.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs">
            <button
              type="button"
              onClick={() => setMode("GENERAL")}
              className={`px-2.5 py-1 rounded-lg transition ${
                mode === "GENERAL"
                  ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm font-semibold"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              General
            </button>
            {questionId && (
              <button
                type="button"
                onClick={() => setMode("QUESTION_HELP")}
                className={`px-2.5 py-1 rounded-lg transition ${
                  mode === "QUESTION_HELP"
                    ? "bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-sm font-semibold"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                Question Help
              </button>
            )}
          </div>
          <Link
            href="/ai-settings"
            title="AI Engine Settings"
            className="p-1.5 rounded-lg border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Settings className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Suggested Prompts */}
      <div className="flex flex-wrap gap-1.5 px-4 py-2.5 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/60">
        {questionId && (
          <button
            type="button"
            onClick={() => {
              setMode("QUESTION_HELP");
              sendTutor("Give me a hint without spoiling the solution.", "HINT");
            }}
            className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)] transition"
          >
            <Lightbulb className="w-3 h-3 text-[var(--warning)]" /> Hint
          </button>
        )}
        {compilerError && (
          <button
            type="button"
            onClick={() => {
              setMode("QUESTION_HELP");
              sendTutor("Explain my compiler/runtime error.", "EXPLAIN_ERROR");
            }}
            className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--error)] transition"
          >
            <AlertTriangle className="w-3 h-3 text-[var(--error)]" /> Explain Error
          </button>
        )}
        {userCode && (
          <button
            type="button"
            onClick={() => {
              setMode("QUESTION_HELP");
              sendTutor("Explain my code line by line.", "LINE_BY_LINE");
            }}
            className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)] transition"
          >
            <Code2 className="w-3 h-3 text-[var(--accent-primary)]" /> Line-by-Line
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setMode("GENERAL");
            sendTutor("Explain Java String Pool with a fresh example.", "EXPLAIN_CONCEPT");
          }}
          className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)] transition"
        >
          <Sparkles className="w-3 h-3 text-[var(--accent-primary)]" /> String Pool
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 max-h-96 overflow-y-auto p-4 space-y-4 text-sm bg-[var(--bg-primary)]/40">
        {messages.map((m, idx) => {
          const srcInfo = m.source ? sourceLabel(m.source) : null;
          const SrcIcon = srcInfo?.icon;
          return (
            <div
              key={idx}
              className={`flex flex-col jp-fade-in ${
                m.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[92%] rounded-2xl px-4 py-3 ${
                  m.role === "user"
                    ? "bg-[#635BFF] text-white shadow-sm"
                    : "bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] shadow-sm"
                }`}
              >
                <MessageContent content={m.content} />
              </div>

              {m.role === "assistant" && srcInfo && SrcIcon && (
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                  <span className={`inline-flex items-center gap-1 font-semibold ${srcInfo.cls}`}>
                    <SrcIcon className="w-3 h-3" />
                    {srcInfo.text}
                  </span>
                  {m.isFallback && m.fallbackReason && (
                    <span>(Fallback: {m.fallbackReason.slice(0, 60)})</span>
                  )}
                </div>
              )}

              {m.recommendedLessonId && (
                <Link
                  href={`/lessons/${m.recommendedLessonId}`}
                  className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--accent-primary)] hover:underline"
                >
                  <BookOpen className="w-3 h-3" /> Recommended Lesson: {m.recommendedLessonTitle}
                </Link>
              )}
            </div>
          );
        })}
        {loading && (
          <div className="text-xs text-[var(--text-secondary)] animate-pulse">
            {transientPhase ? `${transientPhase}...` : "Hybrid AI Tutor is thinking..."}
          </div>
        )}
      </div>

      {/* Message Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendTutor(input, "CHAT");
        }}
        className="flex items-center gap-2 p-3 border-t border-[var(--border-color)] bg-[var(--bg-card)]"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            mode === "GENERAL"
              ? "Ask any Java concept..."
              : "Ask about this question or your code..."
          }
          className="flex-1 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-primary)]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="p-2.5 rounded-xl jp-btn-primary disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
