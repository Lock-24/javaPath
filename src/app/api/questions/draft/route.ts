import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { dbAll, dbGet, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";


export async function GET(req: NextRequest) {
  return withServerTiming("api/questions/draft#GET", async () => {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const questionId = req.nextUrl.searchParams.get("questionId");
    if (!questionId) return NextResponse.json({ error: "questionId required" }, { status: 400 });

    const [draft, history] = await Promise.all([
      dbGet<{ code: string; updated_at: string }>(
        "SELECT code, updated_at FROM code_drafts WHERE user_id = ? AND question_id = ?",
        user.id,
        questionId
      ),
      dbAll(
        `SELECT id, status, compilation_error, execution_time_ms, test_cases_passed, test_cases_total, created_at
         FROM code_submissions
         WHERE user_id = ? AND question_id = ?
         ORDER BY created_at DESC LIMIT 10`,
        user.id,
        questionId
      ),
    ]);

    return NextResponse.json({ draft: draft ?? null, history });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/questions/draft#POST", async () => {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as { questionId: string; code: string };
    if (!body.questionId || typeof body.code !== "string") {
      return NextResponse.json({ error: "questionId and code required" }, { status: 400 });
    }

    const nowIso = new Date().toISOString();
    await dbRun(
      `INSERT INTO code_drafts (user_id, question_id, code, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(user_id, question_id) DO UPDATE SET code = excluded.code, updated_at = excluded.updated_at`,
      user.id,
      body.questionId,
      body.code,
      nowIso
    );

    return NextResponse.json({ ok: true });
  });
}
