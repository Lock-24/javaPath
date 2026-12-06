import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { dbAll, dbGet, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import { getLessonById } from "@/data/lessons";
import { awardXpAndActivity } from "@/lib/progress";


export async function GET() {
  return withServerTiming("api/lessons/progress#GET", async () => {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const rows = await dbAll(
      "SELECT lesson_id, module_id, topic_id, completed, completed_at FROM lesson_progress WHERE user_id = ?",
      user.id
    );

    return NextResponse.json({ progress: rows });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/lessons/progress#POST", async () => {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as { lessonId: string; completed: boolean };
    const lesson = getLessonById(body.lessonId);
    if (!lesson) return NextResponse.json({ error: "Lesson not found" }, { status: 404 });

    const existing = await dbGet<{ completed: number }>(
      "SELECT completed FROM lesson_progress WHERE user_id = ? AND lesson_id = ?",
      user.id,
      lesson.id
    );

    const wasCompleted = Boolean(existing?.completed);
    const completedAt = body.completed ? new Date().toISOString() : null;

    await dbRun(
      `INSERT INTO lesson_progress (user_id, lesson_id, module_id, topic_id, completed, completed_at, time_spent_seconds)
       VALUES (?, ?, ?, ?, ?, ?, 300)
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET
         completed = excluded.completed,
         completed_at = excluded.completed_at`,
      user.id,
      lesson.id,
      lesson.moduleId,
      lesson.topicId,
      body.completed ? 1 : 0,
      completedAt
    );

    let xpEarned = 0;
    if (body.completed && !wasCompleted) {
      xpEarned = 25;
      await awardXpAndActivity(user.id, xpEarned, {
        completedLesson: true,
        minutes: lesson.estimatedMinutes,
      });
    }

    return NextResponse.json({ ok: true, completed: body.completed, xpEarned });
  });
}
