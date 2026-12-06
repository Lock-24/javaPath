import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { dbGet, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import {
  SESSION_COOKIE_NAME,
  createSession,
  deleteSession,
  ensureBootstrapAccountsOnce,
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
  return withServerTiming("api/auth#GET", async () => {
    await ensureBootstrapAccountsOnce();
    const user = await getStrictAuthenticatedUser();
    return NextResponse.json({ user });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/auth#POST", async () => {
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

      const isTabClient = req.headers.get("x-javapath-tab-client") === "1";

      if (body.action === "logout") {
        const [token, user] = await Promise.all([
          extractRequestSessionToken(),
          getStrictAuthenticatedUser(),
        ]);
        await Promise.all([
          token ? deleteSession(token) : Promise.resolve(),
          user
            ? logPlatformActivity(user.id, "LOGOUT", `${user.username} signed out (tab-scoped).`)
            : Promise.resolve(),
        ]);
        const res = NextResponse.json({ ok: true });
        if (!isTabClient) {
          res.cookies.delete(SESSION_COOKIE_NAME);
        }
        return res;
      }

      if (body.action === "update_preferences") {
        const user = await getStrictAuthenticatedUser();
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const nextMode = body.preferredMode ?? user.preferredMode;
        const nextTheme = body.theme ?? user.theme;
        const nextGoal = body.weeklyGoal ?? user.weeklyGoal;
        const nextName = body.name?.trim() || user.name;

        await dbRun(
          `UPDATE users SET name = ?, preferred_mode = ?, theme = ?, weekly_goal = ? WHERE id = ?`,
          nextName,
          nextMode,
          nextTheme,
          nextGoal,
          user.id
        );

        return NextResponse.json({
          user: {
            ...user,
            name: nextName,
            preferredMode: nextMode,
            theme: nextTheme,
            weeklyGoal: nextGoal,
          },
        });
      }

      // Seed demo + env admin once per server instance
      await ensureBootstrapAccountsOnce();

      if (body.action === "register") {
        const regSetting = await dbGet<{ value: string }>(
          "SELECT value FROM platform_settings WHERE key = 'allow_registration'"
        );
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

        const dup = await dbGet<{ email: string; username: string | null }>(
          "SELECT email, username FROM users WHERE LOWER(email) = ? OR LOWER(username) = ? LIMIT 1",
          email,
          rawUsername
        );
        if (dup) {
          if (String(dup.email).toLowerCase() === email) {
            return NextResponse.json(
              { error: "An account with this email already exists." },
              { status: 409 }
            );
          }
          return NextResponse.json({ error: "This username is already taken." }, { status: 409 });
        }

        const userId = crypto.randomUUID();
        const passwordHash = hashPassword(password);
        const nowIso = new Date().toISOString();
        await dbRun(
          `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme, created_at)
           VALUES (?, ?, ?, ?, ?, 'USER', 'ACTIVE', 'GUIDED', 'light', ?)`,
          userId,
          name,
          rawUsername,
          email,
          passwordHash,
          nowIso
        );

        const [{ token, maxAgeSeconds }] = await Promise.all([
          createSession(userId, true),
          logPlatformActivity(userId, "USER_REGISTERED", `New student registered: ${rawUsername}`),
        ]);

        const createdUser = mapUserRow({
          id: userId,
          name,
          username: rawUsername,
          email,
          role: "USER",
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

        const res = NextResponse.json(
          { user: createdUser, sessionToken: token },
          { status: 201 }
        );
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

        const row = await dbGet<Record<string, unknown>>(
          `SELECT id, name, username, email, password_hash, role, account_status,
                  preferred_mode, theme, xp, streak, longest_streak, last_active_date, weekly_goal, created_at
           FROM users
           WHERE LOWER(email) = ? OR LOWER(username) = ?
           LIMIT 1`,
          identifier,
          identifier
        );

        if (!row || !verifyPassword(password, String(row.password_hash))) {
          return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
        }

        if (String(row.account_status) === "SUSPENDED") {
          return NextResponse.json(
            { error: "This account has been suspended. Please contact an administrator." },
            { status: 403 }
          );
        }

        const [{ token, maxAgeSeconds }] = await Promise.all([
          createSession(String(row.id), body.remember !== false),
          logPlatformActivity(String(row.id), "USER_LOGIN", `${row.username} signed in.`),
        ]);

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

        const row = await dbGet<Record<string, unknown>>(
          `SELECT id, name, username, email, password_hash, role, account_status,
                  preferred_mode, theme, xp, streak, longest_streak, last_active_date, weekly_goal, created_at
           FROM users WHERE LOWER(username) = ? LIMIT 1`,
          username
        );

        if (!row || !verifyPassword(password, String(row.password_hash))) {
          await logPlatformActivity(
            null,
            "ADMIN_LOGIN_FAILED",
            `Failed admin login attempt for: ${username}`
          );
          return NextResponse.json(
            { error: "Invalid admin username or password." },
            { status: 401 }
          );
        }

        if (String(row.role) !== "ADMIN") {
          await logPlatformActivity(
            String(row.id),
            "ADMIN_ACCESS_DENIED",
            `Non-admin user ${username} attempted admin login.`
          );
          return NextResponse.json(
            { error: "Access denied. This account does not have administrator privileges." },
            { status: 403 }
          );
        }

        if (String(row.account_status) === "SUSPENDED") {
          return NextResponse.json({ error: "Admin account is suspended." }, { status: 403 });
        }

        const [{ token, maxAgeSeconds }] = await Promise.all([
          createSession(String(row.id), Boolean(body.remember)),
          logPlatformActivity(String(row.id), "ADMIN_LOGIN", `Admin ${username} signed in.`),
        ]);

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

        const row = await dbGet<{ id: string; username: string }>(
          "SELECT id, username FROM users WHERE LOWER(email) = ? OR LOWER(username) = ? LIMIT 1",
          identifier,
          identifier
        );

        if (!row) {
          return NextResponse.json({
            ok: true,
            message: "If an account matches, a recovery token has been issued.",
          });
        }

        const resetToken = crypto.randomBytes(16).toString("hex");
        const expiresAt = new Date(Date.now() + 1000 * 60 * 30).toISOString();
        await Promise.all([
          dbRun(
            `INSERT INTO password_resets (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)`,
            crypto.randomUUID(),
            row.id,
            resetToken,
            expiresAt
          ),
          logPlatformActivity(
            row.id,
            "PASSWORD_RESET_REQUESTED",
            `Reset requested for ${row.username}`
          ),
        ]);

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

        const nowIso = new Date().toISOString();
        const rec = await dbGet<{ id: string; user_id: string }>(
          `SELECT id, user_id FROM password_resets
           WHERE token = ? AND used = 0 AND expires_at > ? LIMIT 1`,
          resetToken,
          nowIso
        );

        if (!rec) {
          return NextResponse.json({ error: "Invalid or expired recovery token." }, { status: 400 });
        }

        await Promise.all([
          dbRun(
            "UPDATE users SET password_hash = ? WHERE id = ?",
            hashPassword(newPassword),
            rec.user_id
          ),
          dbRun("UPDATE password_resets SET used = 1 WHERE id = ?", rec.id),
          logPlatformActivity(
            rec.user_id,
            "PASSWORD_RESET_COMPLETED",
            "Password updated via recovery token."
          ),
        ]);

        return NextResponse.json({
          ok: true,
          message: "Password updated successfully. You can now sign in.",
        });
      }

      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Authentication error" },
        { status: 500 }
      );
    }
  });
}
