import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { dbAll, dbRun } from "@/lib/db";
import {
  getStrictAuthenticatedUser,
  logPlatformActivity,
  requireAdminUser,
} from "@/lib/auth";

export async function GET() {
  const user = await getStrictAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (user.role === "ADMIN") {
    const reports = await dbAll(
      `SELECT fr.*, u.name as user_name, u.username, u.email
       FROM feedback_reports fr
       JOIN users u ON u.id = fr.user_id
       ORDER BY fr.created_at DESC`
    );
    return NextResponse.json({ reports });
  }

  const ownReports = await dbAll(
    "SELECT * FROM feedback_reports WHERE user_id = ? ORDER BY created_at DESC",
    user.id
  );
  return NextResponse.json({ reports: ownReports });
}

export async function POST(req: NextRequest) {
  const user = await getStrictAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json()) as {
    category?: "FEEDBACK" | "BUG" | "CONTENT";
    subject?: string;
    message?: string;
  };
  if (!body.subject?.trim() || !body.message?.trim()) {
    return NextResponse.json({ error: "Subject and message are required." }, { status: 400 });
  }

  const id = crypto.randomUUID();
  await dbRun(
    `INSERT INTO feedback_reports (id, user_id, category, subject, message, status)
     VALUES (?, ?, ?, ?, ?, 'OPEN')`,
    id,
    user.id,
    body.category || "FEEDBACK",
    body.subject.trim(),
    body.message.trim()
  );

  await logPlatformActivity(
    user.id,
    "FEEDBACK_SUBMITTED",
    `Submitted ${body.category || "FEEDBACK"}: ${body.subject.trim()}`
  );
  return NextResponse.json({ ok: true, id }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const body = (await req.json()) as {
    id: string;
    status: "OPEN" | "REVIEWED" | "RESOLVED";
    adminNote?: string;
  };
  await dbRun(
    "UPDATE feedback_reports SET status = ?, admin_note = ? WHERE id = ?",
    body.status,
    body.adminNote ?? null,
    body.id
  );
  await logPlatformActivity(admin.id, "FEEDBACK_UPDATED", `Marked report ${body.id} as ${body.status}`);
  return NextResponse.json({ ok: true });
}
