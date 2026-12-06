import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { dbGet, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import {
  SESSION_COOKIE_NAME,
  createSession,
  hasAnyAdminAccount,
  hashPassword,
  logPlatformActivity,
  mapUserRow,
  validatePasswordStrength,
  validateUsername,
} from "@/lib/auth";


export async function GET() {
  return withServerTiming("api/admin/setup#GET", async () => {
    const hasAdmin = await hasAnyAdminAccount();
    return NextResponse.json({ hasAdmin });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/admin/setup#POST", async () => {
    if (await hasAnyAdminAccount()) {
      return NextResponse.json(
        { error: "Initial admin setup is already complete. Sign in as an existing admin." },
        { status: 403 }
      );
    }

    try {
      const body = (await req.json()) as {
        name?: string;
        username?: string;
        email?: string;
        password?: string;
      };

      const name = body.name?.trim() || "Platform Administrator";
      const username = body.username?.trim().toLowerCase() || "";
      const email = body.email?.trim().toLowerCase() || "";
      const password = body.password || "";

      const uErr = validateUsername(username);
      if (uErr) return NextResponse.json({ error: uErr }, { status: 400 });

      if (!email || !email.includes("@")) {
        return NextResponse.json({ error: "Valid admin email is required." }, { status: 400 });
      }

      const pErr = validatePasswordStrength(password);
      if (pErr) return NextResponse.json({ error: pErr }, { status: 400 });

      const dup = await dbGet(
        "SELECT id FROM users WHERE LOWER(username) = ? OR LOWER(email) = ? LIMIT 1",
        username,
        email
      );
      if (dup) {
        return NextResponse.json(
          { error: "Username or email already belongs to an existing account." },
          { status: 409 }
        );
      }

      const adminId = crypto.randomUUID();
      const nowIso = new Date().toISOString();
      await dbRun(
        `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme, created_at)
         VALUES (?, ?, ?, ?, ?, 'ADMIN', 'ACTIVE', 'GUIDED', 'light', ?)`,
        adminId,
        name,
        username,
        email,
        hashPassword(password),
        nowIso
      );

      const isTabClient = req.headers.get("x-javapath-tab-client") === "1";
      const [{ token, maxAgeSeconds }] = await Promise.all([
        createSession(adminId, true),
        logPlatformActivity(adminId, "INITIAL_ADMIN_CREATED", `Initial admin created: ${username}`),
      ]);

      const user = mapUserRow({
        id: adminId,
        name,
        username,
        email,
        role: "ADMIN",
        account_status: "ACTIVE",
        preferred_mode: "GUIDED",
        theme: "light",
        xp: 0,
        streak: 0,
        longest_streak: 0,
        last_active_date: null,
        weekly_goal: 25,
        created_at: nowIso,
      });

      const res = NextResponse.json({ user, sessionToken: token }, { status: 201 });
      if (!isTabClient) {
        res.cookies.set(SESSION_COOKIE_NAME, token, {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: maxAgeSeconds,
        });
      }
      return res;
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Admin setup failed" },
        { status: 500 }
      );
    }
  });
}
