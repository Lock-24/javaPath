"use client";

import React, { useEffect, useState } from "react";
import { Calendar, CheckCircle2, Trophy } from "lucide-react";
import type { PublicQuestion } from "@/lib/question-utils";
import { QuestionWorkspace } from "@/components/QuestionWorkspace";
import { fetchWithTabCache, getTabCache } from "@/lib/tab-cache";

export default function DailyChallengePage() {
  const cachedDash =
    typeof window !== "undefined"
      ? getTabCache<{
          dailyChallenge?: { date: string; question: PublicQuestion; completed: boolean; xpAwarded: number };
          dailyHistory?: { challenge_date: string; question_id: string; completed: number; xp_awarded: number }[];
        }>("dashboard", 120_000)
      : null;

  const [challenge, setChallenge] = useState<{
    date: string;
    question: PublicQuestion;
    completed: boolean;
    xpAwarded: number;
  } | null>(cachedDash?.dailyChallenge ?? null);
  const [history, setHistory] = useState<
    { challenge_date: string; question_id: string; completed: number; xp_awarded: number }[]
  >(cachedDash?.dailyHistory ?? []);
  const [loading, setLoading] = useState(!cachedDash?.dailyChallenge);

  useEffect(() => {
    fetchWithTabCache<{
      dailyChallenge?: { date: string; question: PublicQuestion; completed: boolean; xpAwarded: number };
      dailyHistory?: { challenge_date: string; question_id: string; completed: number; xp_awarded: number }[];
    }>("dashboard", () => fetch("/api/dashboard").then((r) => r.json()))
      .then((d) => {
        if (d.dailyChallenge) setChallenge(d.dailyChallenge);
        if (Array.isArray(d.dailyHistory)) setHistory(d.dailyHistory);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading || !challenge) {
    return <div className="p-8 text-sm text-[var(--text-secondary)]">Loading today&apos;s challenge...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-[var(--bg-card)] to-amber-950/20 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>Personalized Daily Challenge • {challenge.date}</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            Difficulty adapts to your performance. Solve today&apos;s problem for +50 Bonus XP!
          </p>
        </div>

        <div className="flex items-center gap-2">
          {challenge.completed ? (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" /> Completed (+{challenge.xpAwarded} Bonus XP)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <Trophy className="w-4 h-4" /> +50 Bonus XP Available
            </span>
          )}
        </div>
      </div>

      <QuestionWorkspace key={challenge.question.id} question={challenge.question} mode="PRACTICE" />

      {history.length > 0 && (
        <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3">
          <h2 className="font-bold text-sm">Challenge History</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {history.map((h) => (
              <div
                key={h.challenge_date}
                className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-between text-xs"
              >
                <span className="font-mono">{h.challenge_date}</span>
                <span className={h.completed ? "text-emerald-400 font-semibold" : "text-[var(--text-secondary)]"}>
                  {h.completed ? `Solved (+${h.xp_awarded} XP)` : "Pending"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
