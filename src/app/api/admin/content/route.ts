import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getDb } from "@/lib/db";
import {
  getStrictAuthenticatedUser,
  logPlatformActivity,
  requireAdminUser,
} from "@/lib/auth";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { ALL_LESSONS } from "@/data/lessons";
import { ALL_QUESTIONS } from "@/data/questions";

function ensureBuiltinContentSeeded() {
  const db = getDb();
  const modCount = (db.prepare("SELECT COUNT(*) as c FROM managed_modules").get() as { c: number }).c;
  if (modCount === 0) {
    const ins = db.prepare(
      `INSERT OR IGNORE INTO managed_modules (id, number, title, description, estimated_hours, published, is_builtin)
       VALUES (?, ?, ?, ?, ?, 1, 1)`
    );
    for (const m of CURRICULUM_MODULES) {
      ins.run(m.id, m.number, m.title, m.description, m.estimatedHours);
    }
  }

  const lesCount = (db.prepare("SELECT COUNT(*) as c FROM managed_lessons").get() as { c: number }).c;
  if (lesCount === 0) {
    const ins = db.prepare(
      `INSERT OR IGNORE INTO managed_lessons (id, module_id, topic_id, title, difficulty, introduction, simple_explanation, syntax, published, is_builtin)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 1)`
    );
    for (const l of ALL_LESSONS) {
      ins.run(l.id, l.moduleId, l.topicId, l.title, l.difficulty, l.introduction, l.simpleExplanation, l.syntax);
    }
  }

  const qCount = (db.prepare("SELECT COUNT(*) as c FROM managed_questions").get() as { c: number }).c;
  if (qCount === 0) {
    const ins = db.prepare(
      `INSERT OR IGNORE INTO managed_questions (id, module_id, topic_id, difficulty, format, title, description, starter_code, sample_input, sample_output, xp_reward, published, is_builtin)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1)`
    );
    for (const q of ALL_QUESTIONS) {
      ins.run(
        q.id,
        q.moduleId,
        q.topicId,
        q.difficulty,
        q.format,
        q.title,
        q.description,
        q.starterCode ?? "",
        q.sampleInput,
        q.sampleOutput,
        q.xpReward
      );
    }
  }
}

export async function GET() {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  ensureBuiltinContentSeeded();
  const db = getDb();

  const modules = db.prepare("SELECT * FROM managed_modules ORDER BY number ASC").all();
  const lessons = db.prepare("SELECT * FROM managed_lessons ORDER BY module_id ASC, id ASC").all();
  const questions = db.prepare("SELECT * FROM managed_questions ORDER BY module_id ASC, id ASC").all();

  return NextResponse.json({ modules, lessons, questions });
}

export async function POST(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  ensureBuiltinContentSeeded();
  const db = getDb();
  const body = (await req.json()) as {
    entity: "MODULE" | "LESSON" | "QUESTION";
    data: Record<string, unknown>;
  };

  if (body.entity === "MODULE") {
    const id = `mod-custom-${crypto.randomUUID().slice(0, 8)}`;
    const maxNum = (db.prepare("SELECT COALESCE(MAX(number), 14) as m FROM managed_modules").get() as { m: number }).m;
    db.prepare(
      `INSERT INTO managed_modules (id, number, title, description, estimated_hours, published, is_builtin, created_by)
       VALUES (?, ?, ?, ?, ?, 1, 0, ?)`
    ).run(
      id,
      Number(body.data.number || maxNum + 1),
      String(body.data.title || "Untitled Module"),
      String(body.data.description || ""),
      Number(body.data.estimatedHours || 2.0),
      admin.id
    );
    logPlatformActivity(admin.id, "ADMIN_CREATED_MODULE", `Created module: ${body.data.title}`);
    return NextResponse.json({ ok: true, id }, { status: 201 });
  }

  if (body.entity === "LESSON") {
    const id = `lesson-custom-${crypto.randomUUID().slice(0, 8)}`;
    db.prepare(
      `INSERT INTO managed_lessons (id, module_id, topic_id, title, difficulty, introduction, simple_explanation, syntax, published, is_builtin, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?)`
    ).run(
      id,
      String(body.data.moduleId || "mod-01"),
      String(body.data.topicId || "custom-topic"),
      String(body.data.title || "Untitled Lesson"),
      String(body.data.difficulty || "BEGINNER"),
      String(body.data.introduction || ""),
      String(body.data.simpleExplanation || ""),
      String(body.data.syntax || ""),
      admin.id
    );
    logPlatformActivity(admin.id, "ADMIN_CREATED_LESSON", `Created lesson: ${body.data.title}`);
    return NextResponse.json({ ok: true, id }, { status: 201 });
  }

  if (body.entity === "QUESTION") {
    const id = `q-custom-${crypto.randomUUID().slice(0, 8)}`;
    db.prepare(
      `INSERT INTO managed_questions (id, module_id, topic_id, difficulty, format, title, description, starter_code, sample_input, sample_output, xp_reward, published, is_builtin, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?)`
    ).run(
      id,
      String(body.data.moduleId || "mod-01"),
      String(body.data.topicId || "custom-topic"),
      String(body.data.difficulty || "BEGINNER"),
      String(body.data.format || "WRITE_PROGRAM"),
      String(body.data.title || "Untitled Exercise"),
      String(body.data.description || ""),
      String(body.data.starterCode || ""),
      String(body.data.sampleInput || ""),
      String(body.data.sampleOutput || ""),
      Number(body.data.xpReward || 25),
      admin.id
    );
    logPlatformActivity(admin.id, "ADMIN_CREATED_QUESTION", `Created exercise: ${body.data.title}`);
    return NextResponse.json({ ok: true, id }, { status: 201 });
  }

  return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
}

export async function PATCH(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  ensureBuiltinContentSeeded();
  const db = getDb();
  const body = (await req.json()) as {
    entity: "MODULE" | "LESSON" | "QUESTION";
    id: string;
    published?: boolean;
    title?: string;
    description?: string;
    difficulty?: string;
  };

  if (!body.id) return NextResponse.json({ error: "id required" }, { status: 400 });

  if (body.entity === "MODULE") {
    if (body.published !== undefined) {
      db.prepare("UPDATE managed_modules SET published = ? WHERE id = ?").run(body.published ? 1 : 0, body.id);
    }
    if (body.title !== undefined) {
      db.prepare("UPDATE managed_modules SET title = ?, description = COALESCE(?, description) WHERE id = ?").run(
        body.title,
        body.description ?? null,
        body.id
      );
    }
    logPlatformActivity(admin.id, "ADMIN_UPDATED_MODULE", `Updated module ${body.id}`);
    return NextResponse.json({ ok: true });
  }

  if (body.entity === "LESSON") {
    if (body.published !== undefined) {
      db.prepare("UPDATE managed_lessons SET published = ? WHERE id = ?").run(body.published ? 1 : 0, body.id);
    }
    if (body.title !== undefined) {
      db.prepare("UPDATE managed_lessons SET title = ?, difficulty = COALESCE(?, difficulty) WHERE id = ?").run(
        body.title,
        body.difficulty ?? null,
        body.id
      );
    }
    logPlatformActivity(admin.id, "ADMIN_UPDATED_LESSON", `Updated lesson ${body.id}`);
    return NextResponse.json({ ok: true });
  }

  if (body.entity === "QUESTION") {
    if (body.published !== undefined) {
      db.prepare("UPDATE managed_questions SET published = ? WHERE id = ?").run(body.published ? 1 : 0, body.id);
    }
    if (body.title !== undefined) {
      db.prepare("UPDATE managed_questions SET title = ?, description = COALESCE(?, description), difficulty = COALESCE(?, difficulty) WHERE id = ?").run(
        body.title,
        body.description ?? null,
        body.difficulty ?? null,
        body.id
      );
    }
    logPlatformActivity(admin.id, "ADMIN_UPDATED_QUESTION", `Updated question ${body.id}`);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
}

export async function DELETE(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const entity = req.nextUrl.searchParams.get("entity");
  const id = req.nextUrl.searchParams.get("id");
  if (!entity || !id) return NextResponse.json({ error: "entity and id required" }, { status: 400 });

  const db = getDb();
  const table =
    entity === "MODULE"
      ? "managed_modules"
      : entity === "LESSON"
        ? "managed_lessons"
        : entity === "QUESTION"
          ? "managed_questions"
          : null;
  if (!table) return NextResponse.json({ error: "Invalid entity" }, { status: 400 });

  db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id);
  logPlatformActivity(admin.id, `ADMIN_DELETED_${entity}`, `Deleted ${entity.toLowerCase()} ${id}`);
  return NextResponse.json({ ok: true });
}
