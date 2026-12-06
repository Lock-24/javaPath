import crypto from "crypto";
import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";
import { getDb } from "./db";
import { mirrorToSupabaseTable } from "./supabase-admin";
import type { AccountStatus, UserProfile, UserRole } from "@/types";

export const SESSION_COOKIE_NAME = "javapath_session";
const DEMO_USER_ID = "demo-user-javapath";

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

export function logPlatformActivity(
  userId: string | null,
  action: string,
  details?: string
): void {
  try {
    const db = getDb();
    const id = crypto.randomUUID();
    db.prepare(
      `INSERT INTO platform_activity (id, user_id, action, details) VALUES (?, ?, ?, ?)`
    ).run(id, userId, action, details ?? null);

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

export function ensureDemoUser(): UserProfile {
  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM users WHERE id = ?")
    .get(DEMO_USER_ID) as Record<string, unknown> | undefined;

  if (!existing) {
    const hash = hashPassword("javapath123");
    db.prepare(
      `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme, xp, streak, longest_streak, weekly_goal)
       VALUES (?, ?, ?, ?, ?, 'USER', 'ACTIVE', 'GUIDED', 'light', 0, 0, 0, 25)`
    ).run(DEMO_USER_ID, "Alex (Learner)", "alex_learner", "demo@javapath.dev", hash);
  }

  return mapUserRow(
    db.prepare("SELECT * FROM users WHERE id = ?").get(DEMO_USER_ID) as Record<string, unknown>
  );
}

export function ensureEnvAdminIfConfigured(): void {
  const username = process.env.ADMIN_USERNAME?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const email = (process.env.ADMIN_EMAIL?.trim() || `${username}@javapath.local`).toLowerCase();
  if (!username || !password) return;

  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM users WHERE LOWER(username) = ? OR LOWER(email) = ?")
    .get(username, email);
  if (existing) return;

  const id = crypto.randomUUID();
  db.prepare(
    `INSERT INTO users (id, name, username, email, password_hash, role, account_status, preferred_mode, theme)
     VALUES (?, 'Platform Admin', ?, ?, ?, 'ADMIN', 'ACTIVE', 'GUIDED', 'light')`
  ).run(id, username, email, hashPassword(password));
  logPlatformActivity(id, "ADMIN_PROVISIONED", `Admin account ${username} provisioned from server environment.`);
}

export function hasAnyAdminAccount(): boolean {
  ensureEnvAdminIfConfigured();
  const db = getDb();
  const row = db.prepare("SELECT 1 FROM users WHERE role = 'ADMIN' LIMIT 1").get();
  return Boolean(row);
}

export function createSession(userId: string, remember = true): { token: string; maxAgeSeconds: number } {
  const db = getDb();
  const token = crypto.randomBytes(32).toString("hex");
  const id = crypto.randomUUID();
  const maxAgeSeconds = remember ? 60 * 60 * 24 * 30 : 60 * 60 * 12;
  const expiresAt = new Date(Date.now() + maxAgeSeconds * 1000).toISOString();

  db.prepare(
    `INSERT INTO sessions (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)`
  ).run(id, userId, token, expiresAt);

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

    // Browser tab clients send x-javapath-tab-client: 1 so they NEVER fall back to a shared cookie.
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
  try {
    const token = await extractRequestSessionToken();
    if (!token) return null;

    const db = getDb();
    const row = db
      .prepare(
        `SELECT u.* FROM users u
         JOIN sessions s ON s.user_id = u.id
         WHERE s.token = ? AND s.expires_at > datetime('now')`
      )
      .get(token) as Record<string, unknown> | undefined;

    if (!row) return null;
    const mapped = mapUserRow(row);
    if (mapped.accountStatus === "SUSPENDED") return null;
    return mapped;
  } catch {
    return null;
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

export function deleteSession(token: string) {
  const db = getDb();
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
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
