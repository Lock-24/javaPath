import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { dbAll, dbGet, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import {
  USER_PROFILE_COLUMNS,
  hashPassword,
  logPlatformActivity,
  mapUserRow,
  requireAdminContext,
  validatePasswordStrength,
  validateUsername,
} from "@/lib/auth";


export async function GET(req: NextRequest) {
  return withServerTiming("api/admin/users#GET", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;

    const search = req.nextUrl.searchParams.get("search")?.trim().toLowerCase() || "";
    const roleFilter = req.nextUrl.searchParams.get("role") || "ALL";
    const statusFilter = req.nextUrl.searchParams.get("status") || "ALL";
    const page = Math.max(1, Number(req.nextUrl.searchParams.get("page") || 1));
    const pageSize = Math.min(100, Math.max(5, Number(req.nextUrl.searchParams.get("pageSize") || 20)));
    const offset = (page - 1) * pageSize;

    const conditions: string[] = [];
    const params: unknown[] = [];

    if (roleFilter === "ADMIN" || roleFilter === "USER") {
      conditions.push("u.role = ?");
      params.push(roleFilter);
    }
    if (statusFilter === "ACTIVE" || statusFilter === "SUSPENDED") {
      conditions.push("u.account_status = ?");
      params.push(statusFilter);
    }
    if (search) {
      const pattern = `%${search}%`;
      conditions.push(
        "(LOWER(u.name) LIKE ? OR LOWER(u.email) LIKE ? OR LOWER(COALESCE(u.username, '')) LIKE ?)"
      );
      params.push(pattern, pattern, pattern);
    }

    const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const [countRow, rows] = await Promise.all([
      dbGet<{ total: number | string }>(
        `SELECT COUNT(*) as total FROM users u ${whereSql}`,
        ...params
      ),
      dbAll<Record<string, unknown>>(
        `SELECT u.id, u.name, u.username, u.email, u.role, u.account_status,
                u.preferred_mode, u.theme, u.xp, u.streak, u.longest_streak,
                u.last_active_date, u.weekly_goal, u.created_at,
                COALESCE(lp.lessons_completed, 0) as lessons_completed,
                COALESCE(qa.questions_solved, 0) as questions_solved
         FROM users u
         LEFT JOIN (
           SELECT user_id, COUNT(*) as lessons_completed
           FROM lesson_progress
           WHERE completed = 1
           GROUP BY user_id
         ) lp ON lp.user_id = u.id
         LEFT JOIN (
           SELECT user_id, COUNT(DISTINCT question_id) as questions_solved
           FROM question_attempts
           WHERE is_correct = 1
           GROUP BY user_id
         ) qa ON qa.user_id = u.id
         ${whereSql}
         ORDER BY u.created_at DESC
         LIMIT ? OFFSET ?`,
        ...params,
        pageSize,
        offset
      ),
    ]);

    const total = Number(countRow?.total || 0);
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    const users = rows.map((r) => ({
      ...mapUserRow(r),
      lessonsCompleted: Number(r.lessons_completed || 0),
      questionsSolved: Number(r.questions_solved || 0),
    }));

    return NextResponse.json({
      users,
      pagination: { page, pageSize, total, totalPages },
    });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/admin/users#POST", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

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
      "SELECT id FROM users WHERE LOWER(email) = ? OR LOWER(username) = ? LIMIT 1",
      email,
      username
    );
    if (dup) {
      return NextResponse.json({ error: "Email or username already exists." }, { status: 409 });
    }

    const id = crypto.randomUUID();
    const nowIso = new Date().toISOString();
    await dbRun(
      `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'ACTIVE', 'GUIDED', 'light', ?)`,
      id,
      name,
      username,
      email,
      hashPassword(password),
      role,
      nowIso
    );

    await logPlatformActivity(admin.id, "ADMIN_CREATED_USER", `Created ${role} account: ${username}`);
    const created = await dbGet<Record<string, unknown>>(
      `SELECT ${USER_PROFILE_COLUMNS} FROM users WHERE id = ?`,
      id
    );
    return NextResponse.json(
      { user: mapUserRow(created as Record<string, unknown>) },
      { status: 201 }
    );
  });
}

export async function PATCH(req: NextRequest) {
  return withServerTiming("api/admin/users#PATCH", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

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

    const existing = await dbGet<Record<string, unknown>>(
      `SELECT ${USER_PROFILE_COLUMNS} FROM users WHERE id = ?`,
      body.userId
    );
    if (!existing) return NextResponse.json({ error: "User not found" }, { status: 404 });

    if (body.userId === admin.id && body.role && body.role !== "ADMIN") {
      return NextResponse.json({ error: "Admins cannot demote themselves." }, { status: 400 });
    }
    if (body.userId === admin.id && body.accountStatus === "SUSPENDED") {
      return NextResponse.json(
        { error: "Admins cannot suspend their own account." },
        { status: 400 }
      );
    }

    const nextName = body.name?.trim() || String(existing.name);
    const nextUsername = body.username?.trim().toLowerCase() || String(existing.username);
    const nextEmail = body.email?.trim().toLowerCase() || String(existing.email);
    const nextRole =
      body.role === "ADMIN" || body.role === "USER" ? body.role : String(existing.role);
    const nextStatus =
      body.accountStatus === "ACTIVE" || body.accountStatus === "SUSPENDED"
        ? body.accountStatus
        : String(existing.account_status);

    if (body.username) {
      const uErr = validateUsername(nextUsername);
      if (uErr) return NextResponse.json({ error: uErr }, { status: 400 });
    }

    const updates: Promise<void>[] = [
      dbRun(
        `UPDATE users SET name = ?, username = ?, email = ?, role = ?, account_status = ? WHERE id = ?`,
        nextName,
        nextUsername,
        nextEmail,
        nextRole,
        nextStatus,
        body.userId
      ),
      logPlatformActivity(
        admin.id,
        "ADMIN_UPDATED_USER",
        `Updated ${nextUsername} (role=${nextRole}, status=${nextStatus})`
      ),
    ];

    if (body.newPassword) {
      const pErr = validatePasswordStrength(body.newPassword);
      if (pErr) return NextResponse.json({ error: pErr }, { status: 400 });
      updates.push(
        dbRun("UPDATE users SET password_hash = ? WHERE id = ?", hashPassword(body.newPassword), body.userId)
      );
    }

    if (nextStatus === "SUSPENDED") {
      updates.push(dbRun("DELETE FROM sessions WHERE user_id = ?", body.userId));
    }

    await Promise.all(updates);

    return NextResponse.json({
      user: mapUserRow({
        ...existing,
        name: nextName,
        username: nextUsername,
        email: nextEmail,
        role: nextRole,
        account_status: nextStatus,
      }),
    });
  });
}

export async function DELETE(req: NextRequest) {
  return withServerTiming("api/admin/users#DELETE", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

    const userId = req.nextUrl.searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "userId required" }, { status: 400 });
    if (userId === admin.id) {
      return NextResponse.json(
        { error: "Admins cannot delete their own account." },
        { status: 400 }
      );
    }

    const target = await dbGet<{ username: string }>(
      "SELECT username FROM users WHERE id = ?",
      userId
    );
    if (!target) return NextResponse.json({ error: "User not found" }, { status: 404 });

    await Promise.all([
      dbRun("DELETE FROM users WHERE id = ?", userId),
      logPlatformActivity(admin.id, "ADMIN_DELETED_USER", `Deleted account: ${target.username}`),
    ]);

    return NextResponse.json({ ok: true });
  });
}
