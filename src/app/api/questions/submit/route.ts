import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { dbGet, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import { getQuestionById, isCodingFormat } from "@/data/questions";
import { evaluateJavaTestCases } from "@/lib/java-runner";
import { awardXpAndActivity, todayIsoDate } from "@/lib/progress";


export async function POST(req: NextRequest) {
  return withServerTiming("api/questions/submit#POST", async () => {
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

      const attemptId = crypto.randomUUID();
      const hintsUsed = Math.max(0, Math.min(3, Number(body.hintsUsed ?? 0)));
      const mode = body.mode ?? "PRACTICE";

      if (isCodingFormat(question.format)) {
        const code = body.code ?? "";
        if (!code.trim()) {
          return NextResponse.json(
            { error: "Please write Java code before submitting." },
            { status: 400 }
          );
        }

        const today = todayIsoDate();
        const [alreadySolvedRow, evalResult, dc] = await Promise.all([
          dbGet(
            "SELECT 1 as ok FROM question_attempts WHERE user_id = ? AND question_id = ? AND is_correct = 1 LIMIT 1",
            user.id,
            question.id
          ),
          evaluateJavaTestCases(code, question.testCases),
          dbGet<{ completed: number }>(
            "SELECT completed FROM daily_challenges WHERE user_id = ? AND challenge_date = ? AND question_id = ?",
            user.id,
            today,
            question.id
          ),
        ]);

        const alreadySolved = Boolean(alreadySolvedRow);
        const isCorrect = evalResult.allPassed;
        const hasTimeout = evalResult.results.some((r) => r.error?.includes("Time Limit Exceeded"));
        const hasRuntimeErr = evalResult.results.some(
          (r) => !r.passed && r.error && !r.error.includes("Time Limit Exceeded")
        );
        const status = evalResult.compilationError
          ? "COMPILATION_ERROR"
          : isCorrect
            ? "ACCEPTED"
            : hasTimeout
              ? "TIME_LIMIT_EXCEEDED"
              : hasRuntimeErr
                ? "RUNTIME_ERROR"
                : "WRONG_ANSWER";

        const subId = crypto.randomUUID();
        const dbWrites: Promise<void>[] = [
          dbRun(
            `INSERT INTO code_submissions (id, user_id, question_id, code, status, compilation_error, execution_time_ms, test_cases_passed, test_cases_total)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            subId,
            user.id,
            question.id,
            code,
            status,
            evalResult.compilationError,
            evalResult.totalTimeMs,
            evalResult.passedCount,
            evalResult.totalCount
          ),
          dbRun(
            `INSERT INTO question_attempts (id, user_id, question_id, module_id, topic_id, difficulty, mode, is_correct, hints_used, time_spent_seconds, submitted_answer)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
          ),
        ];

        let xpEarned = 0;
        let dailyBonus = 0;
        if (isCorrect && !alreadySolved) {
          xpEarned = Math.max(10, question.xpReward - hintsUsed * 3);
        }
        if (isCorrect && dc && !dc.completed) {
          dailyBonus = 50;
          dbWrites.push(
            dbRun(
              `UPDATE daily_challenges SET completed = 1, xp_awarded = ?, completed_at = ?
               WHERE user_id = ? AND challenge_date = ?`,
              dailyBonus,
              new Date().toISOString(),
              user.id,
              today
            )
          );
        }

        await Promise.all(dbWrites);

        if (xpEarned + dailyBonus > 0) {
          await awardXpAndActivity(user.id, xpEarned + dailyBonus, {
            solvedQuestion: xpEarned > 0,
            minutes: 3,
          });
        }

        return NextResponse.json({
          isCorrect,
          status,
          xpEarned: xpEarned + dailyBonus,
          alreadySolved,
          evaluation: evalResult,
        });
      }

      const alreadySolvedRow = await dbGet(
        "SELECT 1 as ok FROM question_attempts WHERE user_id = ? AND question_id = ? AND is_correct = 1 LIMIT 1",
        user.id,
        question.id
      );
      const alreadySolved = Boolean(alreadySolvedRow);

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

      await dbRun(
        `INSERT INTO question_attempts (id, user_id, question_id, module_id, topic_id, difficulty, mode, is_correct, hints_used, time_spent_seconds, submitted_answer)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
        await awardXpAndActivity(user.id, xpEarned, { solvedQuestion: true, minutes: 1 });
      }

      return NextResponse.json({
        isCorrect,
        status: isCorrect ? "ACCEPTED" : "WRONG_ANSWER",
        xpEarned,
        alreadySolved,
        explanation: isCorrect ? question.detailedExplanation : undefined,
      });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Submission error" },
        { status: 500 }
      );
    }
  });
}
