import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { dbAll, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import { ALL_QUESTIONS, getQuestionById } from "@/data/questions";
import { toPublicQuestion } from "@/lib/question-sanitizer";
import { evaluateJavaTestCases } from "@/lib/java-runner";
import { awardXpAndActivity } from "@/lib/progress";


function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export async function GET() {
  return withServerTiming("api/mock-tests#GET", async () => {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const history = await dbAll(
      `SELECT id, scope_type, title, score, total_questions, duration_seconds, time_taken_seconds, created_at
       FROM mock_tests WHERE user_id = ? ORDER BY created_at DESC LIMIT 20`,
      user.id
    );

    return NextResponse.json({ history });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/mock-tests#POST", async () => {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as {
      action: "generate" | "submit";
      scopeType?: "TOPIC" | "MODULE" | "MULTI_MODULE" | "FULL_SYLLABUS";
      scopeIds?: string[];
      count?: number;
      includeCoding?: boolean;
      title?: string;
      questionIds?: string[];
      answers?: Record<string, { selectedOptionIndex?: number; textAnswer?: string; code?: string }>;
      durationSeconds?: number;
      timeTakenSeconds?: number;
    };

    if (body.action === "generate") {
      const scopeType = body.scopeType ?? "FULL_SYLLABUS";
      const scopeIds = body.scopeIds ?? [];
      const count = Math.min(20, Math.max(3, body.count ?? 8));

      let pool = ALL_QUESTIONS;
      if (scopeType === "TOPIC" && scopeIds.length > 0) {
        pool = pool.filter((q) => scopeIds.includes(q.topicId));
      } else if ((scopeType === "MODULE" || scopeType === "MULTI_MODULE") && scopeIds.length > 0) {
        pool = pool.filter((q) => scopeIds.includes(q.moduleId));
      }

      if (body.includeCoding === false) {
        const nonCoding = pool.filter((q) => q.testCases.length === 0);
        if (nonCoding.length > 0) pool = nonCoding;
      }

      const selected = shuffle(pool).slice(0, count).map(toPublicQuestion);
      return NextResponse.json({
        questions: selected,
        durationSeconds: selected.length * 90,
      });
    }

    if (body.action === "submit") {
      const questionIds = body.questionIds ?? [];
      const answers = body.answers ?? {};
      let score = 0;

      const evaluations = await Promise.all(
        questionIds.map(async (qid) => {
          const q = getQuestionById(qid);
          if (!q) return null;
          const ans = answers[qid] ?? {};
          let correct = false;

          if (q.testCases.length > 0) {
            if (ans.code?.trim()) {
              const ev = await evaluateJavaTestCases(ans.code, q.testCases);
              correct = ev.allPassed;
            }
          } else if (q.format === "MCQ") {
            correct = ans.selectedOptionIndex === q.correctOptionIndex;
          } else {
            const a = (ans.textAnswer ?? "").trim().toLowerCase().replace(/\s+/g, " ");
            const e = (q.expectedTextAnswer ?? "").trim().toLowerCase().replace(/\s+/g, " ");
            correct = a.length > 0 && a === e;
          }

          return {
            questionId: q.id,
            title: q.title,
            moduleId: q.moduleId,
            correct,
            explanation: q.detailedExplanation,
          };
        })
      );

      const breakdown = evaluations.filter(Boolean) as {
        questionId: string;
        title: string;
        moduleId: string;
        correct: boolean;
        explanation: string;
      }[];
      for (const b of breakdown) {
        if (b.correct) score++;
      }

      const id = crypto.randomUUID();
      await dbRun(
        `INSERT INTO mock_tests (id, user_id, scope_type, scope_ids, title, question_ids, answers_json, score, total_questions, duration_seconds, time_taken_seconds)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        id,
        user.id,
        body.scopeType ?? "FULL_SYLLABUS",
        JSON.stringify(body.scopeIds ?? []),
        body.title ?? "JavaPath Mock Assessment",
        JSON.stringify(questionIds),
        JSON.stringify(answers),
        score,
        questionIds.length,
        body.durationSeconds ?? 600,
        body.timeTakenSeconds ?? 0
      );

      const xpEarned = score * 15;
      if (xpEarned > 0) {
        await awardXpAndActivity(user.id, xpEarned, {
          minutes: Math.max(1, Math.round((body.timeTakenSeconds ?? 60) / 60)),
        });
      }

      return NextResponse.json({
        id,
        score,
        totalQuestions: questionIds.length,
        percentage: questionIds.length > 0 ? Math.round((score / questionIds.length) * 100) : 0,
        xpEarned,
        breakdown,
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  });
}
