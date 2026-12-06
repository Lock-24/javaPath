import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { dbAll, dbGet, dbRun } from "@/lib/db";
import {
  getStrictAuthenticatedUser,
  hashPassword,
  logPlatformActivity,
  mapUserRow,
  requireAdminUser,
  validatePasswordStrength,
  validateUsername,
} from "@/lib/auth";

export async function GET(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const search = req.nextUrl.searchParams.get("search")?.trim().toLowerCase() || "";
  const roleFilter = req.nextUrl.searchParams.get("role") || "ALL";
  const statusFilter = req.nextUrl.searchParams.get("status") || "ALL";

  const rows = await dbAll<Record<string, unknown>>(
    `SELECT u.*,
            (SELECT COUNT(*) FROM lesson_progress lp WHERE lp.user_id = u.id AND lp.completed = 1) as lessons_completed,
            (SELECT COUNT(DISTINCT question_id) FROM question_attempts qa WHERE qa.user_id = u.id AND qa.is_correct = 1) as questions_solved
     FROM users u
     ORDER BY u.created_at DESC`
  );

  const users = rows
    .filter((r) => {
      if (roleFilter !== "ALL" && r.role !== roleFilter) return false;
      if (statusFilter !== "ALL" && r.account_status !== statusFilter) return false;
      if (search) {
        const hay = `${r.name} ${r.email} ${r.username ?? ""}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    })
    .map((r) => ({
      ...mapUserRow(r),
      lessonsCompleted: Number(r.lessons_completed || 0),
      questionsSolved: Number(r.questions_solved || 0),
    }));

  return NextResponse.json({ users });
}

export async function POST(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const body = (await req.json()) as {
    name?: string;
    username?: string;
    email?: string;
    password?: string;
    role?: "ADMIN" | "USER";
  };

  const name = body.name?.trim();
  const username = body.username?.trim().toLowerCase() || "";
  const email = body.email?.trim().toLowerCase() || "";
  const password = body.password || "";
  const role = body.role === "ADMIN" ? "ADMIN" : "USER";

  if (!name || !email) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }
  const uErr = validateUsername(username);
  if (uErr) return NextResponse.json({ error: uErr }, { status: 400 });
  const pErr = validatePasswordStrength(password);
  if (pErr) return NextResponse.json({ error: pErr }, { status: 400 });

  const dup = await dbGet(
    "SELECT id FROM users WHERE LOWER(email) = ? OR LOWER(username) = ?",
    email,
    username
  );
  if (dup) {
    return NextResponse.json({ error: "Email or username already exists." }, { status: 409 });
  }

  const id = crypto.randomUUID();
  await dbRun(
    `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme)
     VALUES (?, ?, ?, ?, ?, ?, 'ACTIVE', 'GUIDED', 'light')`,
    id,
    name,
    username,
    email,
    hashPassword(password),
    role
  );

  await logPlatformActivity(admin.id, "ADMIN_CREATED_USER", `Created ${role} account: ${username}`);
  const created = await dbGet<Record<string, unknown>>("SELECT * FROM users WHERE id = ?", id);
  return NextResponse.json({ user: mapUserRow(created as Record<string, unknown>) }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const body = (await req.json()) as {
    userId: string;
    name?: string;
    username?: string;
    email?: string;
    role?: "ADMIN" | "USER";
    accountStatus?: "ACTIVE" | "SUSPENDED";
    newPassword?: string;
  };

  if (!body.userId) return NextResponse.json({ error: "userId required" }, { status: 400 });

  const existing = await dbGet<Record<string, unknown>>("SELECT * FROM users WHERE id = ?", body.userId);
  if (!existing) return NextResponse.json({ error: "User not found" }, { status: 404 });

  if (body.userId === admin.id && body.role && body.role !== "ADMIN") {
    return NextResponse.json({ error: "Admins cannot demote themselves." }, { status: 400 });
  }
  if (body.userId === admin.id && body.accountStatus === "SUSPENDED") {
    return NextResponse.json({ error: "Admins cannot suspend their own account." }, { status: 400 });
  }

  const nextName = body.name?.trim() || String(existing.name);
  const nextUsername = body.username?.trim().toLowerCase() || String(existing.username);
  const nextEmail = body.email?.trim().toLowerCase() || String(existing.email);
  const nextRole = body.role === "ADMIN" || body.role === "USER" ? body.role : String(existing.role);
  const nextStatus =
    body.accountStatus === "ACTIVE" || body.accountStatus === "SUSPENDED"
      ? body.accountStatus
      : String(existing.account_status);

  if (body.username) {
    const uErr = validateUsername(nextUsername);
    if (uErr) return NextResponse.json({ error: uErr }, { status: 400 });
  }

  if (body.newPassword) {
    const pErr = validatePasswordStrength(body.newPassword);
    if (pErr) return NextResponse.json({ error: pErr }, { status: 400 });
    await dbRun("UPDATE users SET password_hash = ? WHERE id = ?", hashPassword(body.newPassword), body.userId);
  }

  await dbRun(
    `UPDATE users SET name = ?, username = ?, email = ?, role = ?, account_status = ? WHERE id = ?`,
    nextName,
    nextUsername,
    nextEmail,
    nextRole,
    nextStatus,
    body.userId
  );

  if (nextStatus === "SUSPENDED") {
    await dbRun("DELETE FROM sessions WHERE user_id = ?", body.userId);
  }

  await logPlatformActivity(
    admin.id,
    "ADMIN_UPDATED_USER",
    `Updated ${nextUsername} (role=${nextRole}, status=${nextStatus})`
  );

  const updated = await dbGet<Record<string, unknown>>("SELECT * FROM users WHERE id = ?", body.userId);
  return NextResponse.json({ user: mapUserRow(updated as Record<string, unknown>) });
}

export async function DELETE(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const userId = req.nextUrl.searchParams.get("userId");
  if (!userId) return NextResponse.json({ error: "userId required" }, { status: 400 });
  if (userId === admin.id) {
    return NextResponse.json({ error: "Admins cannot delete their own account." }, { status: 400 });
  }

  const target = await dbGet<{ username: string }>("SELECT username FROM users WHERE id = ?", userId);
  if (!target) return NextResponse.json({ error: "User not found" }, { status: 404 });

  await dbRun("DELETE FROM users WHERE id = ?", userId);
  await logPlatformActivity(admin.id, "ADMIN_DELETED_USER", `Deleted account: ${target.username}`);

  return NextResponse.json({ ok: true });
}
