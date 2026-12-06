import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const questionId = req.nextUrl.searchParams.get("questionId");
  if (!questionId) return NextResponse.json({ error: "questionId required" }, { status: 400 });

  const db = getDb();
  const draft = db
    .prepare("SELECT code, updated_at FROM code_drafts WHERE user_id = ? AND question_id = ?")
    .get(user.id, questionId) as { code: string; updated_at: string } | undefined;

  const history = db
    .prepare(
      `SELECT id, status, compilation_error, execution_time_ms, test_cases_passed, test_cases_total, created_at
       FROM code_submissions
       WHERE user_id = ? AND question_id = ?
       ORDER BY created_at DESC LIMIT 10`
    )
    .all(user.id, questionId);

  return NextResponse.json({ draft: draft ?? null, history });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json()) as { questionId: string; code: string };
  if (!body.questionId || typeof body.code !== "string") {
    return NextResponse.json({ error: "questionId and code required" }, { status: 400 });
  }

  const db = getDb();
  db.prepare(
    `INSERT INTO code_drafts (user_id, question_id, code, updated_at)
     VALUES (?, ?, ?, datetime('now'))
     ON CONFLICT(user_id, question_id) DO UPDATE SET code = excluded.code, updated_at = datetime('now')`
  ).run(user.id, body.questionId, body.code);

  return NextResponse.json({ ok: true });
}
