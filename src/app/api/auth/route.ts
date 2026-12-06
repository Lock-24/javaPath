import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getDb } from "@/lib/db";
import {
  SESSION_COOKIE_NAME,
  createSession,
  deleteSession,
  ensureDemoUser,
  ensureEnvAdminIfConfigured,
  extractRequestSessionToken,
  getStrictAuthenticatedUser,
  hashPassword,
  logPlatformActivity,
  mapUserRow,
  validatePasswordStrength,
  validateUsername,
  verifyPassword,
} from "@/lib/auth";

export async function GET() {
  ensureDemoUser();
  ensureEnvAdminIfConfigured();
  const user = await getStrictAuthenticatedUser();
  return NextResponse.json({ user });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      action:
        | "register"
        | "login"
        | "admin_login"
        | "logout"
        | "update_preferences"
        | "request_reset"
        | "confirm_reset";
      name?: string;
      username?: string;
      email?: string;
      password?: string;
      remember?: boolean;
      resetToken?: string;
      newPassword?: string;
      preferredMode?: "GUIDED" | "PRACTICE";
      theme?: "dark" | "light";
      weeklyGoal?: number;
    };

    const db = getDb();
    ensureDemoUser();
    ensureEnvAdminIfConfigured();
    const isTabClient = req.headers.get("x-javapath-tab-client") === "1";

    if (body.action === "logout") {
      const token = await extractRequestSessionToken();
      const user = await getStrictAuthenticatedUser();
      if (token) deleteSession(token);
      if (user) logPlatformActivity(user.id, "LOGOUT", `${user.username} signed out (tab-scoped).`);
      const res = NextResponse.json({ ok: true });
      if (!isTabClient) {
        res.cookies.delete(SESSION_COOKIE_NAME);
      }
      return res;
    }

    if (body.action === "register") {
      // Check if admin disabled public registrations
      const regSetting = db
        .prepare("SELECT value FROM platform_settings WHERE key = 'allow_registration'")
        .get() as { value: string } | undefined;
      if (regSetting?.value === "false") {
        return NextResponse.json(
          { error: "Public registrations are currently paused by the administrator." },
          { status: 403 }
        );
      }

      const name = body.name?.trim();
      const email = body.email?.trim().toLowerCase();
      const rawUsername =
        body.username?.trim().toLowerCase() ||
        (email ? email.split("@")[0].replace(/[^a-zA-Z0-9_]/g, "").slice(0, 20) : "");
      const password = body.password || "";

      if (!name || !email) {
        return NextResponse.json(
          { error: "Full name, username, and email are required." },
          { status: 400 }
        );
      }

      const uErr = validateUsername(rawUsername);
      if (uErr) return NextResponse.json({ error: uErr }, { status: 400 });

      const pErr = validatePasswordStrength(password);
      if (pErr) return NextResponse.json({ error: pErr }, { status: 400 });

      const dupEmail = db.prepare("SELECT id FROM users WHERE LOWER(email) = ?").get(email);
      if (dupEmail) {
        return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
      }

      const dupUsername = db
        .prepare("SELECT id FROM users WHERE LOWER(username) = ?")
        .get(rawUsername);
      if (dupUsername) {
        return NextResponse.json({ error: "This username is already taken." }, { status: 409 });
      }

      // SECURITY: Always enforce role='USER' on public registration (ignore any client role field)
      const userId = crypto.randomUUID();
      const passwordHash = hashPassword(password);
      db.prepare(
        `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme)
         VALUES (?, ?, ?, ?, ?, 'USER', 'ACTIVE', 'GUIDED', 'light')`
      ).run(userId, name, rawUsername, email, passwordHash);

      logPlatformActivity(userId, "USER_REGISTERED", `New student registered: ${rawUsername}`);

      const { token, maxAgeSeconds } = createSession(userId, true);
      const row = db.prepare("SELECT * FROM users WHERE id = ?").get(userId) as Record<string, unknown>;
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
    }

    if (body.action === "login") {
      const identifier = (body.email || body.username || "").trim().toLowerCase();
      const password = body.password;
      if (!identifier || !password) {
        return NextResponse.json(
          { error: "Email/username and password are required." },
          { status: 400 }
        );
      }

      const row = db
        .prepare("SELECT * FROM users WHERE LOWER(email) = ? OR LOWER(username) = ?")
        .get(identifier, identifier) as Record<string, unknown> | undefined;

      if (!row || !verifyPassword(password, String(row.password_hash))) {
        return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
      }

      if (String(row.account_status) === "SUSPENDED") {
        return NextResponse.json(
          { error: "This account has been suspended. Please contact an administrator." },
          { status: 403 }
        );
      }

      const { token, maxAgeSeconds } = createSession(String(row.id), body.remember !== false);
      logPlatformActivity(String(row.id), "USER_LOGIN", `${row.username} signed in.`);

      const res = NextResponse.json({ user: mapUserRow(row), sessionToken: token });
      if (!isTabClient) {
        res.cookies.set(SESSION_COOKIE_NAME, token, {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: maxAgeSeconds,
        });
      }
      return res;
    }

    if (body.action === "admin_login") {
      const username = (body.username || "").trim().toLowerCase();
      const password = body.password || "";
      if (!username || !password) {
        return NextResponse.json(
          { error: "Admin username and password are required." },
          { status: 400 }
        );
      }

      const row = db
        .prepare("SELECT * FROM users WHERE LOWER(username) = ?")
        .get(username) as Record<string, unknown> | undefined;

      if (!row || !verifyPassword(password, String(row.password_hash))) {
        logPlatformActivity(null, "ADMIN_LOGIN_FAILED", `Failed admin login attempt for: ${username}`);
        return NextResponse.json({ error: "Invalid admin username or password." }, { status: 401 });
      }

      if (String(row.role) !== "ADMIN") {
        logPlatformActivity(String(row.id), "ADMIN_ACCESS_DENIED", `Non-admin user ${username} attempted admin login.`);
        return NextResponse.json(
          { error: "Access denied. This account does not have administrator privileges." },
          { status: 403 }
        );
      }

      if (String(row.account_status) === "SUSPENDED") {
        return NextResponse.json({ error: "Admin account is suspended." }, { status: 403 });
      }

      const { token, maxAgeSeconds } = createSession(String(row.id), Boolean(body.remember));
      logPlatformActivity(String(row.id), "ADMIN_LOGIN", `Admin ${username} signed in.`);

      const res = NextResponse.json({ user: mapUserRow(row), sessionToken: token });
      if (!isTabClient) {
        res.cookies.set(SESSION_COOKIE_NAME, token, {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: maxAgeSeconds,
        });
      }
      return res;
    }

    if (body.action === "request_reset") {
      const identifier = (body.email || body.username || "").trim().toLowerCase();
      if (!identifier) {
        return NextResponse.json({ error: "Username or email is required." }, { status: 400 });
      }

      const row = db
        .prepare("SELECT id, username FROM users WHERE LOWER(email) = ? OR LOWER(username) = ?")
        .get(identifier, identifier) as { id: string; username: string } | undefined;

      if (!row) {
        // Generic response to avoid account enumeration
        return NextResponse.json({
          ok: true,
          message: "If an account matches, a recovery token has been issued.",
        });
      }

      const resetToken = crypto.randomBytes(16).toString("hex");
      const expiresAt = new Date(Date.now() + 1000 * 60 * 30).toISOString();
      db.prepare(
        `INSERT INTO password_resets (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)`
      ).run(crypto.randomUUID(), row.id, resetToken, expiresAt);

      logPlatformActivity(row.id, "PASSWORD_RESET_REQUESTED", `Reset requested for ${row.username}`);

      // When SMTP is not configured locally, return resetToken only in local dev/self-hosted recovery
      const exposeLocalToken = !process.env.SMTP_HOST;
      return NextResponse.json({
        ok: true,
        message: "Recovery token generated (valid for 30 minutes).",
        ...(exposeLocalToken ? { recoveryToken: resetToken } : {}),
      });
    }

    if (body.action === "confirm_reset") {
      const resetToken = body.resetToken?.trim();
      const newPassword = body.newPassword || "";
      if (!resetToken) {
        return NextResponse.json({ error: "Recovery token is required." }, { status: 400 });
      }

      const pErr = validatePasswordStrength(newPassword);
      if (pErr) return NextResponse.json({ error: pErr }, { status: 400 });

      const rec = db
        .prepare(
          `SELECT id, user_id FROM password_resets
           WHERE token = ? AND used = 0 AND expires_at > datetime('now')`
        )
        .get(resetToken) as { id: string; user_id: string } | undefined;

      if (!rec) {
        return NextResponse.json({ error: "Invalid or expired recovery token." }, { status: 400 });
      }

      db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(
        hashPassword(newPassword),
        rec.user_id
      );
      db.prepare("UPDATE password_resets SET used = 1 WHERE id = ?").run(rec.id);
      logPlatformActivity(rec.user_id, "PASSWORD_RESET_COMPLETED", "Password updated via recovery token.");

      return NextResponse.json({ ok: true, message: "Password updated successfully. You can now sign in." });
    }

    if (body.action === "update_preferences") {
      const user = await getStrictAuthenticatedUser();
      if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

      // SECURITY: Never allow users to change role or account_status here!
      const nextMode = body.preferredMode ?? user.preferredMode;
      const nextTheme = body.theme ?? user.theme;
      const nextGoal = body.weeklyGoal ?? user.weeklyGoal;
      const nextName = body.name?.trim() || user.name;

      db.prepare(
        `UPDATE users SET name = ?, preferred_mode = ?, theme = ?, weekly_goal = ? WHERE id = ?`
      ).run(nextName, nextMode, nextTheme, nextGoal, user.id);

      const row = db.prepare("SELECT * FROM users WHERE id = ?").get(user.id) as Record<string, unknown>;
      return NextResponse.json({ user: mapUserRow(row) });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Authentication error" },
      { status: 500 }
    );
  }
}
