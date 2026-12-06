import crypto from "crypto";
import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import { dbGet, dbRun } from "./db";
import { recordServerSpan } from "./perf-server";
import { mirrorToSupabaseTable } from "./supabase-admin";
import type { AccountStatus, UserProfile, UserRole } from "@/types";

export const SESSION_COOKIE_NAME = "javapath_session";
const DEMO_USER_ID = "demo-user-javapath";

export const USER_PROFILE_COLUMNS =
  "id, name, username, email, role, account_status, preferred_mode, theme, xp, streak, longest_streak, last_active_date, weekly_goal, created_at";

const globalForAuth = globalThis as unknown as {
  __jpDemoUserSeeded?: Promise<void>;
  __jpEnvAdminSeeded?: Promise<void>;
};

export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 10);
}

export function verifyPassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash);
}

export function validateUsername(username: string): string | null {
  const u = username.trim();
  if (!/^[a-zA-Z0-9_]{3,24}$/.test(u)) {
    return "Username must be 3–24 characters using letters, numbers, or underscores.";
  }
  return null;
}

export function validatePasswordStrength(password: string): string | null {
  if (!password || password.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return "Password must include at least one letter and one number.";
  }
  return null;
}

export async function logPlatformActivity(
  userId: string | null,
  action: string,
  details?: string
): Promise<void> {
  try {
    const id = crypto.randomUUID();
    await dbRun(
      `INSERT INTO platform_activity (id, user_id, action, details) VALUES (?, ?, ?, ?)`,
      id,
      userId,
      action,
      details ?? null
    );

    mirrorToSupabaseTable("platform_activity", {
      id,
      user_id: userId,
      action,
      details: details ?? null,
    });
  } catch {
    // ignore logging failure
  }
}

export async function ensureDemoUser(): Promise<UserProfile> {
  const existing = await dbGet<Record<string, unknown>>(
    `SELECT ${USER_PROFILE_COLUMNS} FROM users WHERE id = ?`,
    DEMO_USER_ID
  );
  if (existing) {
    return mapUserRow(existing);
  }

  const hash = hashPassword("javapath123");
  await dbRun(
    `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme, xp, streak, longest_streak, weekly_goal)
     VALUES (?, ?, ?, ?, ?, 'USER', 'ACTIVE', 'GUIDED', 'light', 0, 0, 0, 25)
     ON CONFLICT (id) DO NOTHING`,
    DEMO_USER_ID,
    "Alex (Learner)",
    "alex_learner",
    "demo@javapath.dev",
    hash
  );

  const row = await dbGet<Record<string, unknown>>(
    `SELECT ${USER_PROFILE_COLUMNS} FROM users WHERE id = ?`,
    DEMO_USER_ID
  );
  return mapUserRow(row as Record<string, unknown>);
}

export async function ensureDemoUserOnce(): Promise<void> {
  if (!globalForAuth.__jpDemoUserSeeded) {
    globalForAuth.__jpDemoUserSeeded = (async () => {
      await ensureDemoUser();
    })().catch((err) => {
      globalForAuth.__jpDemoUserSeeded = undefined;
      throw err;
    });
  }
  await globalForAuth.__jpDemoUserSeeded;
}

export async function ensureEnvAdminIfConfigured(): Promise<void> {
  const username = process.env.ADMIN_USERNAME?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const email = (process.env.ADMIN_EMAIL?.trim() || `${username}@javapath.local`).toLowerCase();
  if (!username || !password) return;

  const existing = await dbGet(
    "SELECT id FROM users WHERE LOWER(username) = ? OR LOWER(email) = ?",
    username,
    email
  );
  if (existing) return;

  const id = crypto.randomUUID();
  await dbRun(
    `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme)
     VALUES (?, 'Platform Admin', ?, ?, ?, 'ADMIN', 'ACTIVE', 'GUIDED', 'light')`,
    id,
    username,
    email,
    hashPassword(password)
  );
  await logPlatformActivity(
    id,
    "ADMIN_PROVISIONED",
    `Admin account ${username} provisioned from server environment.`
  );
}

export async function ensureEnvAdminOnce(): Promise<void> {
  if (!process.env.ADMIN_USERNAME?.trim() || !process.env.ADMIN_PASSWORD) return;
  if (!globalForAuth.__jpEnvAdminSeeded) {
    globalForAuth.__jpEnvAdminSeeded = ensureEnvAdminIfConfigured().catch((err) => {
      globalForAuth.__jpEnvAdminSeeded = undefined;
      throw err;
    });
  }
  await globalForAuth.__jpEnvAdminSeeded;
}

export async function ensureBootstrapAccountsOnce(): Promise<void> {
  await Promise.all([ensureDemoUserOnce(), ensureEnvAdminOnce()]);
}

export async function hasAnyAdminAccount(): Promise<boolean> {
  await ensureEnvAdminOnce();
  const row = await dbGet("SELECT 1 as ok FROM users WHERE role = 'ADMIN' LIMIT 1");
  return Boolean(row);
}

export async function createSession(
  userId: string,
  remember = true
): Promise<{ token: string; maxAgeSeconds: number }> {
  const token = crypto.randomBytes(32).toString("hex");
  const id = crypto.randomUUID();
  const maxAgeSeconds = remember ? 60 * 60 * 24 * 30 : 60 * 60 * 12;
  const expiresAt = new Date(Date.now() + maxAgeSeconds * 1000).toISOString();

  await dbRun(
    `INSERT INTO sessions (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)`,
    id,
    userId,
    token,
    expiresAt
  );

  return { token, maxAgeSeconds };
}

export async function extractRequestSessionToken(): Promise<string | null> {
  try {
    const headerStore = await headers();
    const authHeader = headerStore.get("authorization");
    if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
      const bearer = authHeader.slice(7).trim();
      if (bearer) return bearer;
    }

    const customHeader = headerStore.get("x-javapath-session");
    if (customHeader?.trim()) return customHeader.trim();

    if (headerStore.get("x-javapath-tab-client") === "1") {
      return null;
    }

    const cookieStore = await cookies();
    return cookieStore.get(SESSION_COOKIE_NAME)?.value ?? null;
  } catch {
    return null;
  }
}

export async function getStrictAuthenticatedUser(): Promise<UserProfile | null> {
  const t0 = performance.now();
  try {
    const token = await extractRequestSessionToken();
    if (!token) return null;

    const nowIso = new Date().toISOString();
    const row = await dbGet<Record<string, unknown>>(
      `SELECT u.id, u.name, u.username, u.email, u.role, u.account_status,
              u.preferred_mode, u.theme, u.xp, u.streak, u.longest_streak,
              u.last_active_date, u.weekly_goal, u.created_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > ?
       LIMIT 1`,
      token,
      nowIso
    );

    if (!row) return null;
    const mapped = mapUserRow(row);
    if (mapped.accountStatus === "SUSPENDED") return null;
    return mapped;
  } catch {
    return null;
  } finally {
    recordServerSpan("auth", performance.now() - t0);
  }
}

export async function getCurrentUser(): Promise<UserProfile | null> {
  return getStrictAuthenticatedUser();
}

export async function requireAdminUser(): Promise<UserProfile | null> {
  const user = await getStrictAuthenticatedUser();
  if (!user || user.role !== "ADMIN") return null;
  return user;
}

/**
 * Single-query authentication + role verification for admin API routes.
 */
export async function requireAdminContext(): Promise<
  | { admin: UserProfile; errorResponse?: never }
  | { admin?: never; errorResponse: NextResponse }
> {
  const user = await getStrictAuthenticatedUser();
  if (!user) {
    return { errorResponse: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  if (user.role !== "ADMIN") {
    return {
      errorResponse: NextResponse.json(
        { error: "Forbidden: Admin privileges required." },
        { status: 403 }
      ),
    };
  }
  return { admin: user };
}

export async function deleteSession(token: string): Promise<void> {
  await dbRun("DELETE FROM sessions WHERE token = ?", token);
}

export function mapUserRow(row: Record<string, unknown>): UserProfile {
  return {
    id: String(row.id),
    name: String(row.name),
    username: String(row.username || ""),
    email: String(row.email),
    role: ((row.role as string) === "ADMIN" ? "ADMIN" : "USER") as UserRole,
    accountStatus: ((row.account_status as string) === "SUSPENDED"
      ? "SUSPENDED"
      : "ACTIVE") as AccountStatus,
    preferredMode: (row.preferred_mode as "GUIDED" | "PRACTICE") || "GUIDED",
    theme: (row.theme as "dark" | "light") || "light",
    xp: Number(row.xp || 0),
    streak: Number(row.streak || 0),
    longestStreak: Number(row.longest_streak || 0),
    lastActiveDate: row.last_active_date ? String(row.last_active_date) : null,
    weeklyGoal: Number(row.weekly_goal || 25),
    createdAt: String(row.created_at),
  };
}
