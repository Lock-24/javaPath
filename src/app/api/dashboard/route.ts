import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { dbAll } from "@/lib/db";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { ALL_LESSONS } from "@/data/lessons";
import { ALL_QUESTIONS, getQuestionById } from "@/data/questions";
import {
  getDailyChallengeForUser,
  getRecommendations,
  getTopicPerformance,
} from "@/lib/progress";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const completedLessonRows = await dbAll<{ lesson_id: string; module_id: string; completed_at: string }>(
    "SELECT lesson_id, module_id, completed_at FROM lesson_progress WHERE user_id = ? AND completed = 1",
    user.id
  );

  const attemptRows = await dbAll<{
    question_id: string;
    module_id: string;
    topic_id: string;
    difficulty: string;
    is_correct: number;
    hints_used: number;
    created_at: string;
  }>(
    `SELECT question_id, module_id, topic_id, difficulty, is_correct, hints_used, created_at
     FROM question_attempts WHERE user_id = ? ORDER BY created_at DESC`,
    user.id
  );

  const solvedQuestionIds = Array.from(
    new Set(attemptRows.filter((a) => Number(a.is_correct) === 1).map((a) => a.question_id))
  );
  const attemptedQuestionIds = Array.from(new Set(attemptRows.map((a) => a.question_id)));

  const solvedSet = new Set(solvedQuestionIds);
  const incorrectQuestionIds = Array.from(
    new Set(
      attemptRows
        .filter((a) => Number(a.is_correct) === 0 && !solvedSet.has(a.question_id))
        .map((a) => a.question_id)
    )
  );

  const totalAttempts = attemptRows.length;
  const correctAttempts = attemptRows.filter((a) => Number(a.is_correct) === 1).length;
  const accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;

  const difficultyBreakdown = (["BEGINNER", "INTERMEDIATE", "ADVANCED"] as const).map((diff) => {
    const sub = attemptRows.filter((a) => a.difficulty === diff);
    const solved = new Set(sub.filter((a) => Number(a.is_correct) === 1).map((a) => a.question_id)).size;
    const totalAvailable = ALL_QUESTIONS.filter((q) => q.difficulty === diff).length;
    return {
      difficulty: diff,
      attempted: new Set(sub.map((a) => a.question_id)).size,
      solved,
      totalAvailable,
    };
  });

  const completedLessonSet = new Set(completedLessonRows.map((l) => l.lesson_id));
  const moduleProgress = CURRICULUM_MODULES.map((m) => {
    const modLessons = ALL_LESSONS.filter((l) => l.moduleId === m.id);
    const doneLessons = modLessons.filter((l) => completedLessonSet.has(l.id)).length;
    const modQuestions = ALL_QUESTIONS.filter((q) => q.moduleId === m.id);
    const solvedQ = modQuestions.filter((q) => solvedSet.has(q.id)).length;
    return {
      moduleId: m.id,
      number: m.number,
      title: m.title,
      lessonsDone: doneLessons,
      lessonsTotal: modLessons.length,
      questionsSolved: solvedQ,
      questionsTotal: modQuestions.length,
      completed: modLessons.length > 0 && doneLessons === modLessons.length,
    };
  });

  const modulesCompleted = moduleProgress.filter((m) => m.completed).length;
  const topicPerformance = await getTopicPerformance(user.id);
  const weakTopics = topicPerformance
    .filter((t) => t.attempted >= 1 && t.accuracy < 65)
    .sort((a, b) => a.accuracy - b.accuracy);

  const achievements = await dbAll(
    "SELECT badge_id, title, description, unlocked_at FROM achievements WHERE user_id = ? ORDER BY unlocked_at DESC",
    user.id
  );

  const studyActivity = await dbAll<{
    activity_date: string;
    minutes_studied: number;
    questions_solved: number;
    lessons_completed: number;
    xp_earned: number;
  }>(
    `SELECT activity_date, minutes_studied, questions_solved, lessons_completed, xp_earned
     FROM study_activity WHERE user_id = ? ORDER BY activity_date DESC LIMIT 14`,
    user.id
  );

  const mockTests = await dbAll(
    `SELECT id, scope_type, title, score, total_questions, time_taken_seconds, created_at
     FROM mock_tests WHERE user_id = ? ORDER BY created_at DESC LIMIT 10`,
    user.id
  );

  const dailyChallenge = await getDailyChallengeForUser(user.id);
  const dailyHistory = await dbAll(
    "SELECT challenge_date, question_id, completed, xp_awarded FROM daily_challenges WHERE user_id = ? ORDER BY challenge_date DESC LIMIT 14",
    user.id
  );

  const recommendations = await getRecommendations(user.id);

  const recentQuestions = attemptedQuestionIds.slice(0, 6).map((qid) => {
    const q = getQuestionById(qid);
    const lastAttempt = attemptRows.find((a) => a.question_id === qid);
    return {
      questionId: qid,
      title: q?.title ?? qid,
      moduleId: q?.moduleId ?? "",
      difficulty: q?.difficulty ?? "BEGINNER",
      solved: solvedSet.has(qid),
      lastAttemptAt: lastAttempt?.created_at ?? "",
    };
  });

  return NextResponse.json({
    user,
    stats: {
      modulesCompleted,
      totalModules: CURRICULUM_MODULES.length,
      lessonsCompleted: completedLessonRows.length,
      totalLessons: ALL_LESSONS.length,
      questionsAttempted: attemptedQuestionIds.length,
      questionsSolved: solvedQuestionIds.length,
      totalQuestions: ALL_QUESTIONS.length,
      accuracy,
      totalStudyMinutes: studyActivity.reduce((acc, r) => acc + Number(r.minutes_studied || 0), 0),
    },
    completedLessonIds: Array.from(completedLessonSet),
    solvedQuestionIds,
    incorrectQuestionIds,
    difficultyBreakdown,
    moduleProgress,
    topicPerformance,
    weakTopics,
    recommendations,
    dailyChallenge,
    dailyHistory,
    achievements,
    studyActivity,
    mockTests,
    recentQuestions,
  });
}
