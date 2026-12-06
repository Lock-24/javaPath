import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { dbAll, dbGet, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import { logPlatformActivity, requireAdminContext } from "@/lib/auth";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { ALL_LESSONS } from "@/data/lessons";
import { ALL_QUESTIONS } from "@/data/questions";


const globalForContent = globalThis as unknown as {
  __jpBuiltinContentSeeded?: Promise<void>;
};

async function seedBatch(
  sqlPrefix: string,
  colCount: number,
  rows: unknown[][]
): Promise<void> {
  if (rows.length === 0) return;
  const rowPlaceholder = `(${Array(colCount).fill("?").join(", ")})`;
  const CHUNK_SIZE = 25;
  const tasks: Promise<void>[] = [];

  for (let i = 0; i < rows.length; i += CHUNK_SIZE) {
    const chunk = rows.slice(i, i + CHUNK_SIZE);
    const placeholders = chunk.map(() => rowPlaceholder).join(", ");
    const flatParams = chunk.flat();
    tasks.push(dbRun(`${sqlPrefix} VALUES ${placeholders} ON CONFLICT (id) DO NOTHING`, ...flatParams));
  }
  await Promise.all(tasks);
}

async function ensureBuiltinContentSeeded() {
  if (globalForContent.__jpBuiltinContentSeeded) {
    return globalForContent.__jpBuiltinContentSeeded;
  }

  globalForContent.__jpBuiltinContentSeeded = (async () => {
    const counts = await dbGet<{
      mods: number | string;
      les: number | string;
      qs: number | string;
    }>(`
      SELECT
        (SELECT COUNT(*) FROM managed_modules) as mods,
        (SELECT COUNT(*) FROM managed_lessons) as les,
        (SELECT COUNT(*) FROM managed_questions) as qs
    `);

    const ops: Promise<void>[] = [];
    if (Number(counts?.mods || 0) === 0) {
      ops.push(
        seedBatch(
          "INSERT INTO managed_modules (id, number, title, description, estimated_hours, published, is_builtin)",
          7,
          CURRICULUM_MODULES.map((m) => [m.id, m.number, m.title, m.description, m.estimatedHours, 1, 1])
        )
      );
    }

    if (Number(counts?.les || 0) === 0) {
      ops.push(
        seedBatch(
          "INSERT INTO managed_lessons (id, module_id, topic_id, title, difficulty, introduction, simple_explanation, syntax, published, is_builtin)",
          10,
          ALL_LESSONS.map((l) => [
            l.id,
            l.moduleId,
            l.topicId,
            l.title,
            l.difficulty,
            l.introduction,
            l.simpleExplanation,
            l.syntax,
            1,
            1,
          ])
        )
      );
    }

    if (Number(counts?.qs || 0) === 0) {
      ops.push(
        seedBatch(
          "INSERT INTO managed_questions (id, module_id, topic_id, difficulty, format, title, description, starter_code, sample_input, sample_output, xp_reward, published, is_builtin)",
          13,
          ALL_QUESTIONS.map((q) => [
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
            q.xpReward,
            1,
            1,
          ])
        )
      );
    }

    if (ops.length > 0) await Promise.all(ops);
  })().catch((err) => {
    globalForContent.__jpBuiltinContentSeeded = undefined;
    throw err;
  });

  return globalForContent.__jpBuiltinContentSeeded;
}

export async function GET(req: NextRequest) {
  return withServerTiming("api/admin/content#GET", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;

    await ensureBuiltinContentSeeded();

    const entity = req.nextUrl.searchParams.get("entity");
    const search = req.nextUrl.searchParams.get("search")?.trim().toLowerCase() || "";
    const page = Math.max(1, Number(req.nextUrl.searchParams.get("page") || 1));
    const pageSize = Math.min(100, Math.max(5, Number(req.nextUrl.searchParams.get("pageSize") || 25)));
    const offset = (page - 1) * pageSize;

    // Lightweight column projection (excludes multi-KB prose/starter_code blobs from list response)
    if (entity === "MODULE" || entity === "LESSON" || entity === "QUESTION") {
      const searchWhere = search
        ? "WHERE LOWER(title) LIKE ? OR LOWER(id) LIKE ?"
        : "";
      const searchParams = search ? [`%${search}%`, `%${search}%`] : [];

      const table =
        entity === "MODULE"
          ? "managed_modules"
          : entity === "LESSON"
            ? "managed_lessons"
            : "managed_questions";
      const cols =
        entity === "MODULE"
          ? "id, number, title, estimated_hours, published, is_builtin, created_at"
          : entity === "LESSON"
            ? "id, module_id, topic_id, title, difficulty, published, is_builtin, created_at"
            : "id, module_id, topic_id, title, difficulty, format, xp_reward, published, is_builtin, created_at";
      const orderBy =
        entity === "MODULE" ? "ORDER BY number ASC" : "ORDER BY module_id ASC, id ASC";

      const [countRow, items] = await Promise.all([
        dbGet<{ total: number | string }>(
          `SELECT COUNT(*) as total FROM ${table} ${searchWhere}`,
          ...searchParams
        ),
        dbAll(
          `SELECT ${cols} FROM ${table} ${searchWhere} ${orderBy} LIMIT ? OFFSET ?`,
          ...searchParams,
          pageSize,
          offset
        ),
      ]);

      const total = Number(countRow?.total || 0);
      return NextResponse.json({
        items,
        pagination: { page, pageSize, total, totalPages: Math.max(1, Math.ceil(total / pageSize)) },
      });
    }

    const [modules, lessons, questions] = await Promise.all([
      dbAll(
        "SELECT id, number, title, estimated_hours, published, is_builtin, created_at FROM managed_modules ORDER BY number ASC"
      ),
      dbAll(
        "SELECT id, module_id, topic_id, title, difficulty, published, is_builtin, created_at FROM managed_lessons ORDER BY module_id ASC, id ASC"
      ),
      dbAll(
        "SELECT id, module_id, topic_id, title, difficulty, format, xp_reward, published, is_builtin, created_at FROM managed_questions ORDER BY module_id ASC, id ASC"
      ),
    ]);

    return NextResponse.json({ modules, lessons, questions });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/admin/content#POST", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

    await ensureBuiltinContentSeeded();
    const body = (await req.json()) as {
      entity: "MODULE" | "LESSON" | "QUESTION";
      data: Record<string, unknown>;
    };

    if (body.entity === "MODULE") {
      const id = `mod-custom-${crypto.randomUUID().slice(0, 8)}`;
      const maxRow = await dbGet<{ m: number | string }>(
        "SELECT COALESCE(MAX(number), 14) as m FROM managed_modules"
      );
      await dbRun(
        `INSERT INTO managed_modules (id, number, title, description, estimated_hours, published, is_builtin, created_by)
         VALUES (?, ?, ?, ?, ?, 1, 0, ?)`,
        id,
        Number(body.data.number || Number(maxRow?.m || 14) + 1),
        String(body.data.title || "Untitled Module"),
        String(body.data.description || ""),
        Number(body.data.estimatedHours || 2.0),
        admin.id
      );
      await logPlatformActivity(
        admin.id,
        "ADMIN_CREATED_MODULE",
        `Created module: ${body.data.title}`
      );
      return NextResponse.json({ ok: true, id }, { status: 201 });
    }

    if (body.entity === "LESSON") {
      const id = `lesson-custom-${crypto.randomUUID().slice(0, 8)}`;
      await dbRun(
        `INSERT INTO managed_lessons (id, module_id, topic_id, title, difficulty, introduction, simple_explanation, syntax, published, is_builtin, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?)`,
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
      await logPlatformActivity(
        admin.id,
        "ADMIN_CREATED_LESSON",
        `Created lesson: ${body.data.title}`
      );
      return NextResponse.json({ ok: true, id }, { status: 201 });
    }

    if (body.entity === "QUESTION") {
      const id = `q-custom-${crypto.randomUUID().slice(0, 8)}`;
      await dbRun(
        `INSERT INTO managed_questions (id, module_id, topic_id, difficulty, format, title, description, starter_code, sample_input, sample_output, xp_reward, published, is_builtin, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?)`,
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
      await logPlatformActivity(
        admin.id,
        "ADMIN_CREATED_QUESTION",
        `Created exercise: ${body.data.title}`
      );
      return NextResponse.json({ ok: true, id }, { status: 201 });
    }

    return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
  });
}

export async function PATCH(req: NextRequest) {
  return withServerTiming("api/admin/content#PATCH", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

    await ensureBuiltinContentSeeded();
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
      const ops: Promise<void>[] = [];
      if (body.published !== undefined) {
        ops.push(
          dbRun("UPDATE managed_modules SET published = ? WHERE id = ?", body.published ? 1 : 0, body.id)
        );
      }
      if (body.title !== undefined) {
        ops.push(
          dbRun(
            "UPDATE managed_modules SET title = ?, description = COALESCE(?, description) WHERE id = ?",
            body.title,
            body.description ?? null,
            body.id
          )
        );
      }
      ops.push(logPlatformActivity(admin.id, "ADMIN_UPDATED_MODULE", `Updated module ${body.id}`));
      await Promise.all(ops);
      return NextResponse.json({ ok: true });
    }

    if (body.entity === "LESSON") {
      const ops: Promise<void>[] = [];
      if (body.published !== undefined) {
        ops.push(
          dbRun("UPDATE managed_lessons SET published = ? WHERE id = ?", body.published ? 1 : 0, body.id)
        );
      }
      if (body.title !== undefined) {
        ops.push(
          dbRun(
            "UPDATE managed_lessons SET title = ?, difficulty = COALESCE(?, difficulty) WHERE id = ?",
            body.title,
            body.difficulty ?? null,
            body.id
          )
        );
      }
      ops.push(logPlatformActivity(admin.id, "ADMIN_UPDATED_LESSON", `Updated lesson ${body.id}`));
      await Promise.all(ops);
      return NextResponse.json({ ok: true });
    }

    if (body.entity === "QUESTION") {
      const ops: Promise<void>[] = [];
      if (body.published !== undefined) {
        ops.push(
          dbRun("UPDATE managed_questions SET published = ? WHERE id = ?", body.published ? 1 : 0, body.id)
        );
      }
      if (body.title !== undefined) {
        ops.push(
          dbRun(
            "UPDATE managed_questions SET title = ?, description = COALESCE(?, description), difficulty = COALESCE(?, difficulty) WHERE id = ?",
            body.title,
            body.description ?? null,
            body.difficulty ?? null,
            body.id
          )
        );
      }
      ops.push(logPlatformActivity(admin.id, "ADMIN_UPDATED_QUESTION", `Updated question ${body.id}`));
      await Promise.all(ops);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
  });
}

export async function DELETE(req: NextRequest) {
  return withServerTiming("api/admin/content#DELETE", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

    const entity = req.nextUrl.searchParams.get("entity");
    const id = req.nextUrl.searchParams.get("id");
    if (!entity || !id) {
      return NextResponse.json({ error: "entity and id required" }, { status: 400 });
    }

    const table =
      entity === "MODULE"
        ? "managed_modules"
        : entity === "LESSON"
          ? "managed_lessons"
          : entity === "QUESTION"
            ? "managed_questions"
            : null;
    if (!table) return NextResponse.json({ error: "Invalid entity" }, { status: 400 });

    await Promise.all([
      dbRun(`DELETE FROM ${table} WHERE id = ?`, id),
      logPlatformActivity(
        admin.id,
        `ADMIN_DELETED_${entity}`,
        `Deleted ${entity.toLowerCase()} ${id}`
      ),
    ]);
    return NextResponse.json({ ok: true });
  });
}
