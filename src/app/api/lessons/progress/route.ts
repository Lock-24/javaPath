import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getLessonById } from "@/data/lessons";
import { awardXpAndActivity } from "@/lib/progress";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = getDb();
  const rows = db
    .prepare("SELECT lesson_id, module_id, topic_id, completed, completed_at FROM lesson_progress WHERE user_id = ?")
    .all(user.id);

  return NextResponse.json({ progress: rows });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json()) as { lessonId: string; completed: boolean };
  const lesson = getLessonById(body.lessonId);
  if (!lesson) return NextResponse.json({ error: "Lesson not found" }, { status: 404 });

  const db = getDb();
  const existing = db
    .prepare("SELECT completed FROM lesson_progress WHERE user_id = ? AND lesson_id = ?")
    .get(user.id, lesson.id) as { completed: number } | undefined;

  const wasCompleted = Boolean(existing?.completed);

  db.prepare(
    `INSERT INTO lesson_progress (user_id, lesson_id, module_id, topic_id, completed, completed_at, time_spent_seconds)
     VALUES (?, ?, ?, ?, ?, CASE WHEN ? = 1 THEN datetime('now') ELSE NULL END, 300)
     ON CONFLICT(user_id, lesson_id) DO UPDATE SET
       completed = excluded.completed,
       completed_at = CASE WHEN excluded.completed = 1 THEN datetime('now') ELSE NULL END`
  ).run(user.id, lesson.id, lesson.moduleId, lesson.topicId, body.completed ? 1 : 0, body.completed ? 1 : 0);

  let xpEarned = 0;
  if (body.completed && !wasCompleted) {
    xpEarned = 25;
    awardXpAndActivity(user.id, xpEarned, {
      completedLesson: true,
      minutes: lesson.estimatedMinutes,
    });
  }

  return NextResponse.json({ ok: true, completed: body.completed, xpEarned });
}
