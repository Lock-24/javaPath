import { NextResponse } from "next/server";
import { ALL_QUESTIONS } from "@/data/questions";
import { CURRICULUM_MODULES, getAllTopics } from "@/data/curriculum";
import { toQuestionSummary } from "@/lib/question-sanitizer";
import { getCurrentUser } from "@/lib/auth";
import { dbAll } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";

export async function GET() {
  return withServerTiming("api/questions#GET", async () => {
    const user = await getCurrentUser();

    let solvedIds: string[] = [];
    let attemptedIds: string[] = [];

    if (user) {
      const attemptRows = await dbAll<{ question_id: string; is_correct: number }>(
        "SELECT question_id, MAX(is_correct) as is_correct FROM question_attempts WHERE user_id = ? GROUP BY question_id",
        user.id
      );
      attemptedIds = attemptRows.map((r) => r.question_id);
      solvedIds = attemptRows
        .filter((r) => Number(r.is_correct) === 1)
        .map((r) => r.question_id);
    }

    const solvedSet = new Set(solvedIds);
    const attemptedSet = new Set(attemptedIds);

    const topics = getAllTopics();
    const topicStats = topics.map((t) => {
      const tQuestions = ALL_QUESTIONS.filter((q) => q.topicId === t.id);
      const total = tQuestions.length;
      const solved = tQuestions.filter((q) => solvedSet.has(q.id)).length;
      const attempted = tQuestions.filter((q) => attemptedSet.has(q.id)).length;
      return {
        topicId: t.id,
        title: t.title,
        moduleId: t.moduleId,
        total,
        solved,
        attempted,
        unsolved: Math.max(0, total - solved),
      };
    });

    const summaries = ALL_QUESTIONS.map(toQuestionSummary);

    return NextResponse.json({
      questions: summaries,
      modules: CURRICULUM_MODULES.map((m) => ({
        id: m.id,
        number: m.number,
        title: m.title,
      })),
      topicStats,
      solvedQuestionIds: solvedIds,
      attemptedQuestionIds: attemptedIds,
    });
  });
}
