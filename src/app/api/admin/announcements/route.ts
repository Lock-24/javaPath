import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { dbAll, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import {
  getStrictAuthenticatedUser,
  logPlatformActivity,
  requireAdminContext,
} from "@/lib/auth";
import { mirrorToSupabaseTable } from "@/lib/supabase-admin";


export async function GET(req: NextRequest) {
  return withServerTiming("api/admin/announcements#GET", async () => {
    const user = await getStrictAuthenticatedUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const includeInactive = req.nextUrl.searchParams.get("all") === "1" && user.role === "ADMIN";
    const rows = includeInactive
      ? await dbAll(
          "SELECT id, title, description, target_role, is_active, created_at FROM announcements ORDER BY created_at DESC"
        )
      : await dbAll(
          "SELECT id, title, description, target_role, is_active, created_at FROM announcements WHERE is_active = 1 ORDER BY created_at DESC LIMIT 10"
        );

    return NextResponse.json({ announcements: rows });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/admin/announcements#POST", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

    const body = (await req.json()) as {
      title?: string;
      description?: string;
      targetRole?: string;
    };
    if (!body.title?.trim() || !body.description?.trim()) {
      return NextResponse.json({ error: "Title and description are required." }, { status: 400 });
    }

    const id = crypto.randomUUID();
    const title = body.title.trim();
    const description = body.description.trim();
    const targetRole = body.targetRole || "ALL";

    await Promise.all([
      dbRun(
        `INSERT INTO announcements (id, title, description, target_role, is_active, created_by)
         VALUES (?, ?, ?, ?, 1, ?)`,
        id,
        title,
        description,
        targetRole,
        admin.id
      ),
      logPlatformActivity(admin.id, "ANNOUNCEMENT_CREATED", `Published announcement: ${title}`),
    ]);

    mirrorToSupabaseTable("announcements", {
      id,
      title,
      description,
      target_role: targetRole,
      is_active: true,
      created_by: admin.id,
    });

    return NextResponse.json({ ok: true, id }, { status: 201 });
  });
}

export async function PATCH(req: NextRequest) {
  return withServerTiming("api/admin/announcements#PATCH", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;

    const body = (await req.json()) as { id: string; isActive: boolean };
    await dbRun(
      "UPDATE announcements SET is_active = ? WHERE id = ?",
      body.isActive ? 1 : 0,
      body.id
    );
    return NextResponse.json({ ok: true });
  });
}

export async function DELETE(req: NextRequest) {
  return withServerTiming("api/admin/announcements#DELETE", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

    const id = req.nextUrl.searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

    await Promise.all([
      dbRun("DELETE FROM announcements WHERE id = ?", id),
      logPlatformActivity(admin.id, "ANNOUNCEMENT_DELETED", `Deleted announcement ${id}`),
    ]);
    return NextResponse.json({ ok: true });
  });
}
