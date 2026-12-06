import crypto from "crypto";
import { getDb } from "./db";
import { CURRICULUM_MODULES, getAllTopics, getTopicById } from "@/data/curriculum";
import { ALL_LESSONS, getLessonByTopicId } from "@/data/lessons";
import { ALL_QUESTIONS, getQuestionById } from "@/data/questions";
import type { Difficulty, Question, RecommendationItem, TopicPerformance } from "@/types";

export function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function awardXpAndActivity(
  userId: string,
  xpDelta: number,
  opts: { solvedQuestion?: boolean; completedLesson?: boolean; minutes?: number } = {}
) {
  const db = getDb();
  const today = todayIsoDate();

  const user = db
    .prepare("SELECT xp, streak, longest_streak, last_active_date FROM users WHERE id = ?")
    .get(userId) as {
    xp: number;
    streak: number;
    longest_streak: number;
    last_active_date: string | null;
  } | undefined;

  if (!user) return;

  let newStreak = user.streak;
  if (user.last_active_date !== today) {
    if (user.last_active_date) {
      const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
      newStreak = user.last_active_date === yesterday ? user.streak + 1 : 1;
    } else {
      newStreak = 1;
    }
  }
  const newLongest = Math.max(user.longest_streak, newStreak);

  db.prepare(
    `UPDATE users SET xp = xp + ?, streak = ?, longest_streak = ?, last_active_date = ? WHERE id = ?`
  ).run(xpDelta, newStreak, newLongest, today, userId);

  db.prepare(
    `INSERT INTO study_activity (user_id, activity_date, minutes_studied, questions_solved, lessons_completed, xp_earned)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id, activity_date) DO UPDATE SET
       minutes_studied = minutes_studied + excluded.minutes_studied,
       questions_solved = questions_solved + excluded.questions_solved,
       lessons_completed = lessons_completed + excluded.lessons_completed,
       xp_earned = xp_earned + excluded.xp_earned`
  ).run(
    userId,
    today,
    opts.minutes ?? 2,
    opts.solvedQuestion ? 1 : 0,
    opts.completedLesson ? 1 : 0,
    xpDelta
  );

  checkAndUnlockAchievements(userId);
}

export function checkAndUnlockAchievements(userId: string) {
  const db = getDb();

  const solvedCount = (
    db
      .prepare("SELECT COUNT(DISTINCT question_id) as c FROM question_attempts WHERE user_id = ? AND is_correct = 1")
      .get(userId) as { c: number }
  ).c;

  const lessonsCount = (
    db
      .prepare("SELECT COUNT(*) as c FROM lesson_progress WHERE user_id = ? AND completed = 1")
      .get(userId) as { c: number }
  ).c;

  const user = db.prepare("SELECT xp, streak FROM users WHERE id = ?").get(userId) as {
    xp: number;
    streak: number;
  };

  const candidates: { id: string; title: string; desc: string; cond: boolean }[] = [
    { id: "first-lesson", title: "First Step", desc: "Completed your first Java lesson.", cond: lessonsCount >= 1 },
    { id: "five-lessons", title: "Dedicated Scholar", desc: "Completed 5 Java lessons.", cond: lessonsCount >= 5 },
    { id: "first-solve", title: "Hello, Solver!", desc: "Solved your first Java challenge.", cond: solvedCount >= 1 },
    { id: "ten-solves", title: "Problem Crusher", desc: "Solved 10 distinct Java problems.", cond: solvedCount >= 10 },
    { id: "twentyfive-solves", title: "Java Tactician", desc: "Solved 25 distinct Java problems.", cond: solvedCount >= 25 },
    { id: "streak-3", title: "3-Day Momentum", desc: "Maintained a 3-day learning streak.", cond: user.streak >= 3 },
    { id: "xp-500", title: "500 XP Milestone", desc: "Earned 500 XP across lessons and coding.", cond: user.xp >= 500 },
  ];

  // Module completion badges
  for (const mod of CURRICULUM_MODULES) {
    const modLessons = ALL_LESSONS.filter((l) => l.moduleId === mod.id);
    const completedModLessons = (
      db
        .prepare("SELECT COUNT(*) as c FROM lesson_progress WHERE user_id = ? AND module_id = ? AND completed = 1")
        .get(userId, mod.id) as { c: number }
    ).c;
    if (modLessons.length > 0 && completedModLessons >= modLessons.length) {
      candidates.push({
        id: `mod-complete-${mod.id}`,
        title: `${mod.title} Master`,
        desc: `Completed all lessons in Module ${mod.number}: ${mod.title}.`,
        cond: true,
      });
    }
  }

  const insert = db.prepare(
    `INSERT OR IGNORE INTO achievements (user_id, badge_id, title, description) VALUES (?, ?, ?, ?)`
  );
  for (const b of candidates) {
    if (b.cond) insert.run(userId, b.id, b.title, b.desc);
  }
}

export function getTopicPerformance(userId: string): TopicPerformance[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT topic_id, module_id,
              COUNT(*) as attempted,
              SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END) as solved
       FROM question_attempts
       WHERE user_id = ?
       GROUP BY topic_id, module_id`
    )
    .all(userId) as { topic_id: string; module_id: string; attempted: number; solved: number }[];

  return rows.map((r) => {
    const topic = getTopicById(r.topic_id);
    return {
      topicId: r.topic_id,
      topicTitle: topic?.title ?? r.topic_id,
      moduleId: r.module_id,
      attempted: r.attempted,
      solved: r.solved,
      accuracy: r.attempted > 0 ? Math.round((r.solved / r.attempted) * 100) : 0,
    };
  });
}

export function getRecommendations(userId: string): RecommendationItem[] {
  const db = getDb();
  const topicPerf = getTopicPerformance(userId);
  const completedLessons = new Set(
    (
      db
        .prepare("SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND completed = 1")
        .all(userId) as { lesson_id: string }[]
    ).map((r) => r.lesson_id)
  );
  const solvedQuestions = new Set(
    (
      db
        .prepare("SELECT DISTINCT question_id FROM question_attempts WHERE user_id = ? AND is_correct = 1")
        .all(userId) as { question_id: string }[]
    ).map((r) => r.question_id)
  );

  const recs: RecommendationItem[] = [];

  // 1. Weak topics (accuracy < 60% with at least 1 attempt)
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

  // 2. Strong topics -> suggest harder challenge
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

  // 3. Next uncompleted lesson in Guided Roadmap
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

export function getDailyChallengeForUser(userId: string): {
  date: string;
  question: Question;
  completed: boolean;
  xpAwarded: number;
} {
  const db = getDb();
  const today = todayIsoDate();

  const existing = db
    .prepare("SELECT question_id, completed, xp_awarded FROM daily_challenges WHERE user_id = ? AND challenge_date = ?")
    .get(userId, today) as { question_id: string; completed: number; xp_awarded: number } | undefined;

  if (existing) {
    const q = getQuestionById(existing.question_id) ?? ALL_QUESTIONS[0];
    return {
      date: today,
      question: q,
      completed: Boolean(existing.completed),
      xpAwarded: existing.xp_awarded,
    };
  }

  // Determine adaptive difficulty from user's recent accuracy
  const stats = db
    .prepare(
      `SELECT COUNT(*) as total, SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END) as solved
       FROM question_attempts WHERE user_id = ?`
    )
    .get(userId) as { total: number; solved: number };

  let targetDiff: Difficulty = "BEGINNER";
  if (stats.total >= 5) {
    const acc = (stats.solved || 0) / stats.total;
    if (acc >= 0.75) targetDiff = "ADVANCED";
    else if (acc >= 0.45) targetDiff = "INTERMEDIATE";
  }

  const codingPool = ALL_QUESTIONS.filter(
    (q) => q.testCases.length > 0 && q.difficulty === targetDiff
  );
  const fallbackPool = codingPool.length > 0 ? codingPool : ALL_QUESTIONS.filter((q) => q.testCases.length > 0);

  // Deterministic hash per userId + date
  const hash = crypto.createHash("sha256").update(`${userId}:${today}`).digest();
  const idx = hash.readUInt32BE(0) % fallbackPool.length;
  const chosen = fallbackPool[idx];

  db.prepare(
    `INSERT OR IGNORE INTO daily_challenges (user_id, challenge_date, question_id, completed, xp_awarded)
     VALUES (?, ?, ?, 0, 0)`
  ).run(userId, today, chosen.id);

  return {
    date: today,
    question: chosen,
    completed: false,
    xpAwarded: 0,
  };
}
