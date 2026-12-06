import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getQuestionById, isCodingFormat } from "@/data/questions";
import { evaluateJavaTestCases } from "@/lib/java-runner";
import { awardXpAndActivity, todayIsoDate } from "@/lib/progress";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as {
      questionId: string;
      mode?: "GUIDED" | "PRACTICE";
      hintsUsed?: number;
      timeSpentSeconds?: number;
      code?: string;
      selectedOptionIndex?: number;
      textAnswer?: string;
    };

    const question = getQuestionById(body.questionId);
    if (!question) {
      return NextResponse.json({ error: "Question not found." }, { status: 404 });
    }

    const db = getDb();
    const attemptId = crypto.randomUUID();
    const hintsUsed = Math.max(0, Math.min(3, Number(body.hintsUsed ?? 0)));
    const mode = body.mode ?? "PRACTICE";

    // Check if user already solved this question previously (avoid farming XP)
    const alreadySolved = Boolean(
      db
        .prepare("SELECT 1 FROM question_attempts WHERE user_id = ? AND question_id = ? AND is_correct = 1 LIMIT 1")
        .get(user.id, question.id)
    );

    if (isCodingFormat(question.format)) {
      const code = body.code ?? "";
      if (!code.trim()) {
        return NextResponse.json({ error: "Please write Java code before submitting." }, { status: 400 });
      }

      const evalResult = await evaluateJavaTestCases(code, question.testCases);
      const isCorrect = evalResult.allPassed;
      const status = evalResult.compilationError
        ? "COMPILATION_ERROR"
        : isCorrect
          ? "ACCEPTED"
          : "WRONG_ANSWER";

      const subId = crypto.randomUUID();
      db.prepare(
        `INSERT INTO code_submissions (id, user_id, question_id, code, status, compilation_error, execution_time_ms, test_cases_passed, test_cases_total)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        subId,
        user.id,
        question.id,
        code,
        status,
        evalResult.compilationError,
        evalResult.totalTimeMs,
        evalResult.passedCount,
        evalResult.totalCount
      );

      db.prepare(
        `INSERT INTO question_attempts (id, user_id, question_id, module_id, topic_id, difficulty, mode, is_correct, hints_used, time_spent_seconds, submitted_answer)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        attemptId,
        user.id,
        question.id,
        question.moduleId,
        question.topicId,
        question.difficulty,
        mode,
        isCorrect ? 1 : 0,
        hintsUsed,
        body.timeSpentSeconds ?? 30,
        code.slice(0, 2000)
      );

      let xpEarned = 0;
      if (isCorrect && !alreadySolved) {
        xpEarned = Math.max(10, question.xpReward - hintsUsed * 3);
        awardXpAndActivity(user.id, xpEarned, { solvedQuestion: true, minutes: 3 });
      }

      // Check if this is today's daily challenge
      const today = todayIsoDate();
      if (isCorrect) {
        const dc = db
          .prepare("SELECT completed FROM daily_challenges WHERE user_id = ? AND challenge_date = ? AND question_id = ?")
          .get(user.id, today, question.id) as { completed: number } | undefined;
        if (dc && !dc.completed) {
          const bonusXp = 50;
          db.prepare(
            `UPDATE daily_challenges SET completed = 1, xp_awarded = ?, completed_at = datetime('now')
             WHERE user_id = ? AND challenge_date = ?`
          ).run(bonusXp, user.id, today);
          awardXpAndActivity(user.id, bonusXp, { minutes: 1 });
          xpEarned += bonusXp;
        }
      }

      return NextResponse.json({
        isCorrect,
        status,
        xpEarned,
        alreadySolved,
        evaluation: evalResult,
      });
    }

    // MCQ or Text/Predict Output/Conceptual
    let isCorrect = false;
    let submittedStr = "";
    if (question.format === "MCQ") {
      isCorrect = body.selectedOptionIndex === question.correctOptionIndex;
      submittedStr = String(body.selectedOptionIndex ?? "");
    } else {
      const actual = (body.textAnswer ?? "").trim().toLowerCase().replace(/\s+/g, " ");
      const expected = (question.expectedTextAnswer ?? "").trim().toLowerCase().replace(/\s+/g, " ");
      isCorrect = actual.length > 0 && actual === expected;
      submittedStr = body.textAnswer ?? "";
    }

    db.prepare(
      `INSERT INTO question_attempts (id, user_id, question_id, module_id, topic_id, difficulty, mode, is_correct, hints_used, time_spent_seconds, submitted_answer)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      attemptId,
      user.id,
      question.id,
      question.moduleId,
      question.topicId,
      question.difficulty,
      mode,
      isCorrect ? 1 : 0,
      hintsUsed,
      body.timeSpentSeconds ?? 15,
      submittedStr
    );

    let xpEarned = 0;
    if (isCorrect && !alreadySolved) {
      xpEarned = Math.max(5, question.xpReward - hintsUsed * 2);
      awardXpAndActivity(user.id, xpEarned, { solvedQuestion: true, minutes: 1 });
    }

    return NextResponse.json({
      isCorrect,
      status: isCorrect ? "ACCEPTED" : "WRONG_ANSWER",
      xpEarned,
      alreadySolved,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Submission error" },
      { status: 500 }
    );
  }
}
