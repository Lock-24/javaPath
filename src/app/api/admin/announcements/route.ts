import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { dbAll, dbRun } from "@/lib/db";
import {
  getStrictAuthenticatedUser,
  logPlatformActivity,
  requireAdminUser,
} from "@/lib/auth";
import { mirrorToSupabaseTable } from "@/lib/supabase-admin";

export async function GET(req: NextRequest) {
  const user = await getStrictAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const includeInactive = req.nextUrl.searchParams.get("all") === "1" && user.role === "ADMIN";
  const rows = includeInactive
    ? await dbAll("SELECT * FROM announcements ORDER BY created_at DESC")
    : await dbAll("SELECT * FROM announcements WHERE is_active = 1 ORDER BY created_at DESC LIMIT 10");

  return NextResponse.json({ announcements: rows });
}

export async function POST(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const body = (await req.json()) as { title?: string; description?: string; targetRole?: string };
  if (!body.title?.trim() || !body.description?.trim()) {
    return NextResponse.json({ error: "Title and description are required." }, { status: 400 });
  }

  const id = crypto.randomUUID();
  await dbRun(
    `INSERT INTO announcements (id, title, description, target_role, is_active, created_by)
     VALUES (?, ?, ?, ?, 1, ?)`,
    id,
    body.title.trim(),
    body.description.trim(),
    body.targetRole || "ALL",
    admin.id
  );

  mirrorToSupabaseTable("announcements", {
    id,
    title: body.title.trim(),
    description: body.description.trim(),
    target_role: body.targetRole || "ALL",
    is_active: true,
    created_by: admin.id,
  });

  await logPlatformActivity(admin.id, "ANNOUNCEMENT_CREATED", `Published announcement: ${body.title.trim()}`);
  return NextResponse.json({ ok: true, id }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const body = (await req.json()) as { id: string; isActive: boolean };
  await dbRun("UPDATE announcements SET is_active = ? WHERE id = ?", body.isActive ? 1 : 0, body.id);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  await dbRun("DELETE FROM announcements WHERE id = ?", id);
  await logPlatformActivity(admin.id, "ANNOUNCEMENT_DELETED", `Deleted announcement ${id}`);
  return NextResponse.json({ ok: true });
}
