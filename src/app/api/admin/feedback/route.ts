import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { dbAll, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import {
  getStrictAuthenticatedUser,
  logPlatformActivity,
  requireAdminContext,
} from "@/lib/auth";


export async function GET() {
  return withServerTiming("api/admin/feedback#GET", async () => {
    const user = await getStrictAuthenticatedUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    if (user.role === "ADMIN") {
      const reports = await dbAll(
        `SELECT fr.id, fr.user_id, fr.category, fr.subject, fr.message, fr.status, fr.admin_note, fr.created_at,
                u.name as user_name, u.username, u.email
         FROM feedback_reports fr
         JOIN users u ON u.id = fr.user_id
         ORDER BY fr.created_at DESC
         LIMIT 100`
      );
      return NextResponse.json({ reports });
    }

    const ownReports = await dbAll(
      `SELECT id, category, subject, message, status, admin_note, created_at
       FROM feedback_reports WHERE user_id = ? ORDER BY created_at DESC LIMIT 50`,
      user.id
    );
    return NextResponse.json({ reports: ownReports });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/admin/feedback#POST", async () => {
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
    await Promise.all([
      dbRun(
        `INSERT INTO feedback_reports (id, user_id, category, subject, message, status)
         VALUES (?, ?, ?, ?, ?, 'OPEN')`,
        id,
        user.id,
        body.category || "FEEDBACK",
        body.subject.trim(),
        body.message.trim()
      ),
      logPlatformActivity(
        user.id,
        "FEEDBACK_SUBMITTED",
        `Submitted ${body.category || "FEEDBACK"}: ${body.subject.trim()}`
      ),
    ]);
    return NextResponse.json({ ok: true, id }, { status: 201 });
  });
}

export async function PATCH(req: NextRequest) {
  return withServerTiming("api/admin/feedback#PATCH", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

    const body = (await req.json()) as {
      id: string;
      status: "OPEN" | "REVIEWED" | "RESOLVED";
      adminNote?: string;
    };
    await Promise.all([
      dbRun(
        "UPDATE feedback_reports SET status = ?, admin_note = ? WHERE id = ?",
        body.status,
        body.adminNote ?? null,
        body.id
      ),
      logPlatformActivity(admin.id, "FEEDBACK_UPDATED", `Marked report ${body.id} as ${body.status}`),
    ]);
    return NextResponse.json({ ok: true });
  });
}
