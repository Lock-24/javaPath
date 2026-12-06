import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getDb } from "@/lib/db";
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
  const hasAdmin = hasAnyAdminAccount();
  return NextResponse.json({ hasAdmin });
}

/**
 * One-time initial Admin setup endpoint.
 * Permanently locks once at least one ADMIN account exists in the database.
 */
export async function POST(req: NextRequest) {
  if (hasAnyAdminAccount()) {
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

    const db = getDb();
    const dup = db
      .prepare("SELECT id FROM users WHERE LOWER(username) = ? OR LOWER(email) = ?")
      .get(username, email);
    if (dup) {
      return NextResponse.json(
        { error: "Username or email already belongs to an existing account." },
        { status: 409 }
      );
    }

    const adminId = crypto.randomUUID();
    db.prepare(
      `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme)
       VALUES (?, ?, ?, ?, ?, 'ADMIN', 'ACTIVE', 'GUIDED', 'light')`
    ).run(adminId, name, username, email, hashPassword(password));

    logPlatformActivity(adminId, "INITIAL_ADMIN_CREATED", `Initial admin created: ${username}`);

    const isTabClient = req.headers.get("x-javapath-tab-client") === "1";
    const { token, maxAgeSeconds } = createSession(adminId, true);
    const row = db.prepare("SELECT * FROM users WHERE id = ?").get(adminId) as Record<string, unknown>;
    const res = NextResponse.json({ user: mapUserRow(row), sessionToken: token }, { status: 201 });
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
}
