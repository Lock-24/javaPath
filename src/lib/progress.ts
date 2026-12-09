import crypto from "crypto";
import { dbAll, dbGet, dbRun } from "./db";
import { CURRICULUM_MODULES, getAllTopics, getTopicById } from "@/data/curriculum";
import { ALL_LESSONS, getLessonByTopicId } from "@/data/lessons";
import { ALL_QUESTIONS, getQuestionById } from "@/data/questions";
import { toPublicQuestion } from "./question-sanitizer";
import type { PublicQuestion } from "./question-utils";
import type { Difficulty, RecommendationItem, TopicPerformance } from "@/types";

export function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function awardXpAndActivity(
  userId: string,
  xpDelta: number,
  opts: { solvedQuestion?: boolean; completedLesson?: boolean; minutes?: number } = {}
): Promise<void> {
  const today = todayIsoDate();

  const user = await dbGet<{
    xp: number;
    streak: number;
    longest_streak: number;
    last_active_date: string | null;
  }>(
    "SELECT xp, streak, longest_streak, last_active_date FROM users WHERE id = ?",
    userId
  );

  if (!user) return;

  let newStreak = Number(user.streak || 0);
  if (user.last_active_date !== today) {
    if (user.last_active_date) {
      const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
      newStreak = user.last_active_date === yesterday ? newStreak + 1 : 1;
    } else {
      newStreak = 1;
    }
  }
  const newLongest = Math.max(Number(user.longest_streak || 0), newStreak);

  await Promise.all([
    dbRun(
      `UPDATE users SET xp = xp + ?, streak = ?, longest_streak = ?, last_active_date = ? WHERE id = ?`,
      xpDelta,
      newStreak,
      newLongest,
      today,
      userId
    ),
    dbRun(
      `INSERT INTO study_activity (user_id, activity_date, minutes_studied, questions_solved, lessons_completed, xp_earned)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id, activity_date) DO UPDATE SET
         minutes_studied = study_activity.minutes_studied + excluded.minutes_studied,
         questions_solved = study_activity.questions_solved + excluded.questions_solved,
         lessons_completed = study_activity.lessons_completed + excluded.lessons_completed,
         xp_earned = study_activity.xp_earned + excluded.xp_earned`,
      userId,
      today,
      opts.minutes ?? 2,
      opts.solvedQuestion ? 1 : 0,
      opts.completedLesson ? 1 : 0,
      xpDelta
    ),
  ]);

  await checkAndUnlockAchievements(userId);
}

export async function checkAndUnlockAchievements(userId: string): Promise<void> {
  const [solvedRow, modLessonRows, user, existingBadges] = await Promise.all([
    dbGet<{ c: number | string }>(
      "SELECT COUNT(DISTINCT question_id) as c FROM question_attempts WHERE user_id = ? AND is_correct = 1",
      userId
    ),
    dbAll<{ module_id: string; c: number | string }>(
      "SELECT module_id, COUNT(*) as c FROM lesson_progress WHERE user_id = ? AND completed = 1 GROUP BY module_id",
      userId
    ),
    dbGet<{ xp: number; streak: number }>(
      "SELECT xp, streak FROM users WHERE id = ?",
      userId
    ),
    dbAll<{ badge_id: string }>(
      "SELECT badge_id FROM achievements WHERE user_id = ?",
      userId
    ),
  ]);

  if (!user) return;

  const solvedCount = Number(solvedRow?.c || 0);
  const completedByModule = new Map<string, number>();
  let lessonsCount = 0;
  for (const r of modLessonRows) {
    const cnt = Number(r.c || 0);
    completedByModule.set(r.module_id, cnt);
    lessonsCount += cnt;
  }
  const existingSet = new Set(existingBadges.map((b) => b.badge_id));

  const candidates: { id: string; title: string; desc: string; cond: boolean }[] = [
    { id: "first-lesson", title: "First Step", desc: "Completed your first Java lesson.", cond: lessonsCount >= 1 },
    { id: "five-lessons", title: "Dedicated Scholar", desc: "Completed 5 Java lessons.", cond: lessonsCount >= 5 },
    { id: "first-solve", title: "Hello, Solver!", desc: "Solved your first Java challenge.", cond: solvedCount >= 1 },
    { id: "ten-solves", title: "Problem Crusher", desc: "Solved 10 distinct Java problems.", cond: solvedCount >= 10 },
    { id: "twentyfive-solves", title: "Java Tactician", desc: "Solved 25 distinct Java problems.", cond: solvedCount >= 25 },
    { id: "streak-3", title: "3-Day Momentum", desc: "Maintained a 3-day learning streak.", cond: Number(user.streak) >= 3 },
    { id: "xp-500", title: "500 XP Milestone", desc: "Earned 500 XP across lessons and coding.", cond: Number(user.xp) >= 500 },
  ];

  for (const mod of CURRICULUM_MODULES) {
    const modLessons = ALL_LESSONS.filter((l) => l.moduleId === mod.id);
    const completedModLessons = completedByModule.get(mod.id) ?? 0;
    if (modLessons.length > 0 && completedModLessons >= modLessons.length) {
      candidates.push({
        id: `mod-complete-${mod.id}`,
        title: `${mod.title} Master`,
        desc: `Completed all lessons in Module ${mod.number}: ${mod.title}.`,
        cond: true,
      });
    }
  }

  const toUnlock = candidates.filter((b) => b.cond && !existingSet.has(b.id));
  if (toUnlock.length === 0) return;

  await Promise.all(
    toUnlock.map((b) =>
      dbRun(
        `INSERT INTO achievements (user_id, badge_id, title, description)
         VALUES (?, ?, ?, ?)
         ON CONFLICT (user_id, badge_id) DO NOTHING`,
        userId,
        b.id,
        b.title,
        b.desc
      )
    )
  );
}

export function computeTopicPerformanceFromAttempts(
  attemptRows: { topic_id: string; module_id: string; is_correct: number }[]
): TopicPerformance[] {
  const grouped = new Map<string, { moduleId: string; attempted: number; solved: number }>();
  for (const r of attemptRows) {
    const key = `${r.topic_id}::${r.module_id}`;
    const entry = grouped.get(key) ?? { moduleId: r.module_id, attempted: 0, solved: 0 };
    entry.attempted += 1;
    if (Number(r.is_correct) === 1) entry.solved += 1;
    grouped.set(key, entry);
  }

  const out: TopicPerformance[] = [];
  for (const [key, stat] of grouped.entries()) {
    const topicId = key.split("::")[0];
    const topic = getTopicById(topicId);
    out.push({
      topicId,
      topicTitle: topic?.title ?? topicId,
      moduleId: stat.moduleId,
      attempted: stat.attempted,
      solved: stat.solved,
      accuracy: stat.attempted > 0 ? Math.round((stat.solved / stat.attempted) * 100) : 0,
    });
  }
  return out;
}

export function computeRecommendationsFromState(
  topicPerf: TopicPerformance[],
  completedLessons: Set<string>,
  solvedQuestions: Set<string>
): RecommendationItem[] {
  const recs: RecommendationItem[] = [];

  const weakTopics = topicPerf
    .filter((t) => t.attempted >= 1 && t.accuracy < 60)
    .sort((a, b) => a.accuracy - b.accuracy);

  for (const wt of weakTopics.slice(0, 2)) {
    const lesson = getLessonByTopicId(wt.topicId);
    if (lesson) {
      recs.push({
        type: "REVISION",
        title: `Revise: ${lesson.title}`,
        reason: `Your accuracy in ${wt.topicTitle} is ${wt.accuracy}% (${wt.solved}/${wt.attempted}). Reviewing the lesson and easier problems will solidify it.`,
        targetId: lesson.id,
        moduleId: wt.moduleId,
        topicId: wt.topicId,
        difficulty: "BEGINNER",
        priority: "HIGH",
      });
    }
    const easierQ = ALL_QUESTIONS.find(
      (q) => q.topicId === wt.topicId && q.difficulty === "BEGINNER" && !solvedQuestions.has(q.id)
    );
    if (easierQ) {
      recs.push({
        type: "QUESTION",
        title: `Practice: ${easierQ.title}`,
        reason: `Targeted beginner practice to build confidence in ${wt.topicTitle}.`,
        targetId: easierQ.id,
        moduleId: easierQ.moduleId,
        topicId: easierQ.topicId,
        difficulty: easierQ.difficulty,
        priority: "HIGH",
      });
    }
  }

  const strongTopics = topicPerf.filter((t) => t.attempted >= 1 && t.accuracy >= 80);
  for (const st of strongTopics.slice(0, 2)) {
    const harderQ = ALL_QUESTIONS.find(
      (q) =>
        q.topicId === st.topicId &&
        (q.difficulty === "INTERMEDIATE" || q.difficulty === "ADVANCED") &&
        !solvedQuestions.has(q.id)
    );
    if (harderQ) {
      recs.push({
        type: "QUESTION",
        title: `Level Up: ${harderQ.title}`,
        reason: `You scored ${st.accuracy}% in ${st.topicTitle}. Ready for a ${harderQ.difficulty.toLowerCase()} challenge!`,
        targetId: harderQ.id,
        moduleId: harderQ.moduleId,
        topicId: harderQ.topicId,
        difficulty: harderQ.difficulty,
        priority: "MEDIUM",
      });
    }
  }

  const allTopics = getAllTopics();
  for (const topic of allTopics) {
    if (!completedLessons.has(topic.lessonId)) {
      recs.push({
        type: "LESSON",
        title: `Next Lesson: ${topic.title}`,
        reason: "Continue your guided Java roadmap in sequence.",
        targetId: topic.lessonId,
        moduleId: topic.moduleId,
        topicId: topic.id,
        difficulty: topic.difficulty,
        priority: recs.length === 0 ? "HIGH" : "MEDIUM",
      });
      break;
    }
  }

  return recs.slice(0, 5);
}

export async function getTopicPerformance(userId: string): Promise<TopicPerformance[]> {
  const rows = await dbAll<{
    topic_id: string;
    module_id: string;
    attempted: number | string;
    solved: number | string;
  }>(
    `SELECT topic_id, module_id,
            COUNT(*) as attempted,
            SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END) as solved
     FROM question_attempts
     WHERE user_id = ?
     GROUP BY topic_id, module_id`,
    userId
  );

  return rows.map((r) => {
    const attempted = Number(r.attempted || 0);
    const solved = Number(r.solved || 0);
    const topic = getTopicById(r.topic_id);
    return {
      topicId: r.topic_id,
      topicTitle: topic?.title ?? r.topic_id,
      moduleId: r.module_id,
      attempted,
      solved,
      accuracy: attempted > 0 ? Math.round((solved / attempted) * 100) : 0,
    };
  });
}

export async function getRecommendations(userId: string): Promise<RecommendationItem[]> {
  const [topicPerf, completedRows, solvedRows] = await Promise.all([
    getTopicPerformance(userId),
    dbAll<{ lesson_id: string }>(
      "SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND completed = 1",
      userId
    ),
    dbAll<{ question_id: string }>(
      "SELECT DISTINCT question_id FROM question_attempts WHERE user_id = ? AND is_correct = 1",
      userId
    ),
  ]);
  const completedLessons = new Set(completedRows.map((r) => r.lesson_id));
  const solvedQuestions = new Set(solvedRows.map((r) => r.question_id));
  return computeRecommendationsFromState(topicPerf, completedLessons, solvedQuestions);
}

export async function getDailyChallengeForUser(
  userId: string,
  prefetchedStats?: { totalAttempts: number; solvedAttempts: number }
): Promise<{
  date: string;
  question: PublicQuestion;
  completed: boolean;
  xpAwarded: number;
}> {
  const today = todayIsoDate();

  const existing = await dbGet<{
    question_id: string;
    completed: number;
    xp_awarded: number;
  }>(
    "SELECT question_id, completed, xp_awarded FROM daily_challenges WHERE user_id = ? AND challenge_date = ?",
    userId,
    today
  );

  if (existing) {
    const q = getQuestionById(existing.question_id) ?? ALL_QUESTIONS[0];
    return {
      date: today,
      question: toPublicQuestion(q),
      completed: Boolean(existing.completed),
      xpAwarded: Number(existing.xp_awarded || 0),
    };
  }

  let totalAttempts = prefetchedStats?.totalAttempts;
  let solvedAttempts = prefetchedStats?.solvedAttempts;

  if (totalAttempts === undefined || solvedAttempts === undefined) {
    const stats = await dbGet<{ total: number | string; solved: number | string }>(
      `SELECT COUNT(*) as total, SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END) as solved
       FROM question_attempts WHERE user_id = ?`,
      userId
    );
    totalAttempts = Number(stats?.total || 0);
    solvedAttempts = Number(stats?.solved || 0);
  }

  let targetDiff: Difficulty = "BEGINNER";
  if (totalAttempts >= 5) {
    const acc = solvedAttempts / totalAttempts;
    if (acc >= 0.75) targetDiff = "ADVANCED";
    else if (acc >= 0.45) targetDiff = "INTERMEDIATE";
  }

  const codingPool = ALL_QUESTIONS.filter(
    (q) => q.testCases.length > 0 && q.difficulty === targetDiff
  );
  const fallbackPool =
    codingPool.length > 0 ? codingPool : ALL_QUESTIONS.filter((q) => q.testCases.length > 0);

  const hash = crypto.createHash("sha256").update(`${userId}:${today}`).digest();
  const idx = hash.readUInt32BE(0) % fallbackPool.length;
  const chosen = fallbackPool[idx];

  await dbRun(
    `INSERT INTO daily_challenges (user_id, challenge_date, question_id, completed, xp_awarded)
     VALUES (?, ?, ?, 0, 0)
     ON CONFLICT (user_id, challenge_date) DO NOTHING`,
    userId,
    today,
    chosen.id
  );

  return {
    date: today,
    question: toPublicQuestion(chosen),
    completed: false,
    xpAwarded: 0,
  };
}
