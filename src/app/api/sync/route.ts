import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getLessonById } from "@/data/lessons";
import { getQuestionById } from "@/data/questions";
import { awardXpAndActivity } from "@/lib/progress";

interface SyncEventInput {
  clientEventId: string;
  type: "LESSON_COMPLETE" | "QUESTION_ATTEMPT";
  payload: Record<string, unknown>;
  createdAt: string;
}

async function syncToSupabaseIfConfigured(userId: string, events: SyncEventInput[]) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || events.length === 0) return false;

  try {
    await fetch(`${url}/rest/v1/javapath_offline_events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "resolution=ignore-duplicates",
      },
      body: JSON.stringify(
        events.map((e) => ({
          client_event_id: e.clientEventId,
          user_id: userId,
          event_type: e.type,
          payload: e.payload,
          created_at: e.createdAt,
        }))
      ),
    });
    return true;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json()) as { events?: SyncEventInput[] };
  const events = Array.isArray(body.events) ? body.events : [];

  const db = getDb();
  db.exec(`
    CREATE TABLE IF NOT EXISTS synced_client_events (
      client_event_id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      synced_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const syncedIds: string[] = [];
  const skippedDuplicates: string[] = [];

  for (const ev of events) {
    if (!ev.clientEventId) continue;

    // Prevent duplicate submissions across retries
    const already = db
      .prepare("SELECT 1 FROM synced_client_events WHERE client_event_id = ?")
      .get(ev.clientEventId);

    if (already) {
      skippedDuplicates.push(ev.clientEventId);
      syncedIds.push(ev.clientEventId);
      continue;
    }

    if (ev.type === "LESSON_COMPLETE") {
      const lessonId = String(ev.payload.lessonId || "");
      const completed = Boolean(ev.payload.completed);
      const lesson = getLessonById(lessonId);
      if (lesson) {
        const existing = db
          .prepare("SELECT completed FROM lesson_progress WHERE user_id = ? AND lesson_id = ?")
          .get(user.id, lesson.id) as { completed: number } | undefined;

        const wasCompleted = Boolean(existing?.completed);
        db.prepare(
          `INSERT INTO lesson_progress (user_id, lesson_id, module_id, topic_id, completed, completed_at, time_spent_seconds)
           VALUES (?, ?, ?, ?, ?, CASE WHEN ? = 1 THEN datetime('now') ELSE NULL END, 300)
           ON CONFLICT(user_id, lesson_id) DO UPDATE SET
             completed = MAX(lesson_progress.completed, excluded.completed)`
        ).run(user.id, lesson.id, lesson.moduleId, lesson.topicId, completed ? 1 : 0, completed ? 1 : 0);

        if (completed && !wasCompleted) {
          awardXpAndActivity(user.id, 25, { completedLesson: true, minutes: lesson.estimatedMinutes });
        }
      }
    } else if (ev.type === "QUESTION_ATTEMPT") {
      const q = getQuestionById(String(ev.payload.questionId || ""));
      if (q) {
        const isCorrect = Boolean(ev.payload.isCorrect);
        const alreadySolved = Boolean(
          db
            .prepare("SELECT 1 FROM question_attempts WHERE user_id = ? AND question_id = ? AND is_correct = 1 LIMIT 1")
            .get(user.id, q.id)
        );
        db.prepare(
          `INSERT INTO question_attempts (id, user_id, question_id, module_id, topic_id, difficulty, mode, is_correct, hints_used, submitted_answer)
           VALUES (?, ?, ?, ?, ?, ?, 'PRACTICE', ?, ?, ?)`
        ).run(
          crypto.randomUUID(),
          user.id,
          q.id,
          q.moduleId,
          q.topicId,
          q.difficulty,
          isCorrect ? 1 : 0,
          Number(ev.payload.hintsUsed ?? 0),
          String(ev.payload.submittedAnswer ?? "")
        );
        if (isCorrect && !alreadySolved) {
          awardXpAndActivity(user.id, Math.max(5, q.xpReward), { solvedQuestion: true, minutes: 2 });
        }
      }
    }

    db.prepare("INSERT INTO synced_client_events (client_event_id, user_id) VALUES (?, ?)").run(
      ev.clientEventId,
      user.id
    );
    syncedIds.push(ev.clientEventId);
  }

  const supabaseSynced = await syncToSupabaseIfConfigured(user.id, events);

  return NextResponse.json({
    syncedIds,
    skippedDuplicates,
    supabaseSynced,
  });
}
