import Database from "better-sqlite3";
import { Pool } from "pg";
import path from "path";
import fs from "fs";
import { recordServerDbTiming } from "./perf-server";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "javapath.db");

const globalForDb = globalThis as unknown as {
  __jpSqliteInstance?: Database.Database;
  __jpPgPool?: Pool;
  __jpSchemaReadyPromise?: Promise<void>;
};

function getPostgresConnectionString(): string | null {
  const url =
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.SUPABASE_DB_URL?.trim();
  return url || null;
}

export function isPostgresActive(): boolean {
  return Boolean(getPostgresConnectionString());
}

/**
 * Converts SQLite-style `?` placeholders (outside single quotes) to PostgreSQL `$1, $2, ...`
 * and normalizes `datetime('now')` -> `CURRENT_TIMESTAMP`.
 */
export function toPostgresSql(sql: string): string {
  const normalized = sql.replace(/datetime\s*\(\s*'now'\s*\)/gi, "CURRENT_TIMESTAMP");
  let out = "";
  let idx = 1;
  let inSingleQuote = false;

  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i];
    if (ch === "'") {
      if (inSingleQuote && normalized[i + 1] === "'") {
        out += "''";
        i++;
        continue;
      }
      inSingleQuote = !inSingleQuote;
      out += ch;
    } else if (ch === "?" && !inSingleQuote) {
      out += `$${idx++}`;
    } else {
      out += ch;
    }
  }
  return out;
}

const CORE_SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    username TEXT UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'USER',
    account_status TEXT NOT NULL DEFAULT 'ACTIVE',
    preferred_mode TEXT NOT NULL DEFAULT 'GUIDED',
    theme TEXT NOT NULL DEFAULT 'light',
    xp INTEGER NOT NULL DEFAULT 0,
    streak INTEGER NOT NULL DEFAULT 0,
    longest_streak INTEGER NOT NULL DEFAULT 0,
    last_active_date TEXT,
    weekly_goal INTEGER NOT NULL DEFAULT 25,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token TEXT NOT NULL UNIQUE,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS password_resets (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token TEXT NOT NULL UNIQUE,
    expires_at TEXT NOT NULL,
    used INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS platform_activity (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    details TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS announcements (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    target_role TEXT NOT NULL DEFAULT 'ALL',
    is_active INTEGER NOT NULL DEFAULT 1,
    created_by TEXT REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS feedback_reports (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category TEXT NOT NULL DEFAULT 'FEEDBACK',
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'OPEN',
    admin_note TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS platform_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_by TEXT,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS managed_modules (
    id TEXT PRIMARY KEY,
    number INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    estimated_hours REAL NOT NULL DEFAULT 2.0,
    published INTEGER NOT NULL DEFAULT 1,
    is_builtin INTEGER NOT NULL DEFAULT 0,
    created_by TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS managed_lessons (
    id TEXT PRIMARY KEY,
    module_id TEXT NOT NULL,
    topic_id TEXT NOT NULL,
    title TEXT NOT NULL,
    difficulty TEXT NOT NULL DEFAULT 'BEGINNER',
    introduction TEXT NOT NULL,
    simple_explanation TEXT NOT NULL,
    syntax TEXT NOT NULL DEFAULT '',
    published INTEGER NOT NULL DEFAULT 1,
    is_builtin INTEGER NOT NULL DEFAULT 0,
    created_by TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS managed_questions (
    id TEXT PRIMARY KEY,
    module_id TEXT NOT NULL,
    topic_id TEXT NOT NULL,
    difficulty TEXT NOT NULL DEFAULT 'BEGINNER',
    format TEXT NOT NULL DEFAULT 'WRITE_PROGRAM',
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    starter_code TEXT DEFAULT '',
    sample_input TEXT DEFAULT '',
    sample_output TEXT DEFAULT '',
    xp_reward INTEGER NOT NULL DEFAULT 25,
    published INTEGER NOT NULL DEFAULT 1,
    is_builtin INTEGER NOT NULL DEFAULT 0,
    created_by TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS lesson_progress (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id TEXT NOT NULL,
    module_id TEXT NOT NULL,
    topic_id TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    completed_at TEXT,
    time_spent_seconds INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, lesson_id)
  );

  CREATE TABLE IF NOT EXISTS question_attempts (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL,
    module_id TEXT NOT NULL,
    topic_id TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    mode TEXT NOT NULL DEFAULT 'PRACTICE',
    is_correct INTEGER NOT NULL,
    hints_used INTEGER NOT NULL DEFAULT 0,
    time_spent_seconds INTEGER NOT NULL DEFAULT 0,
    submitted_answer TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS code_submissions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL,
    code TEXT NOT NULL,
    status TEXT NOT NULL,
    stdout TEXT,
    stderr TEXT,
    compilation_error TEXT,
    execution_time_ms INTEGER DEFAULT 0,
    test_cases_passed INTEGER DEFAULT 0,
    test_cases_total INTEGER DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS code_drafts (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL,
    code TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, question_id)
  );

  CREATE TABLE IF NOT EXISTS bookmarks (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_type TEXT NOT NULL,
    item_id TEXT NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT,
    content TEXT,
    tags TEXT DEFAULT '[]',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, item_type, item_id)
  );

  CREATE TABLE IF NOT EXISTS daily_challenges (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    challenge_date TEXT NOT NULL,
    question_id TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    xp_awarded INTEGER NOT NULL DEFAULT 0,
    completed_at TEXT,
    PRIMARY KEY (user_id, challenge_date)
  );

  CREATE TABLE IF NOT EXISTS mock_tests (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    scope_type TEXT NOT NULL,
    scope_ids TEXT NOT NULL,
    title TEXT NOT NULL,
    question_ids TEXT NOT NULL,
    answers_json TEXT NOT NULL,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    duration_seconds INTEGER NOT NULL,
    time_taken_seconds INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS achievements (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    badge_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    unlocked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, badge_id)
  );

  CREATE TABLE IF NOT EXISTS study_activity (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    activity_date TEXT NOT NULL,
    minutes_studied INTEGER NOT NULL DEFAULT 0,
    questions_solved INTEGER NOT NULL DEFAULT 0,
    lessons_completed INTEGER NOT NULL DEFAULT 0,
    xp_earned INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, activity_date)
  );

  CREATE TABLE IF NOT EXISTS synced_client_events (
    client_event_id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    synced_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE INDEX IF NOT EXISTS idx_attempts_user_topic ON question_attempts(user_id, topic_id);
  CREATE INDEX IF NOT EXISTS idx_attempts_user_question ON question_attempts(user_id, question_id);
  CREATE INDEX IF NOT EXISTS idx_attempts_user_created ON question_attempts(user_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_submissions_user_question ON code_submissions(user_id, question_id);
  CREATE INDEX IF NOT EXISTS idx_activity_created_at ON platform_activity(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_announcements_created_at ON announcements(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_announcements_active_created ON announcements(is_active, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
  CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);
  CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_completed ON lesson_progress(user_id, completed);
  CREATE INDEX IF NOT EXISTS idx_feedback_status_created ON feedback_reports(status, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_feedback_user_created ON feedback_reports(user_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_mock_tests_user_created ON mock_tests(user_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_achievements_user_unlocked ON achievements(user_id, unlocked_at DESC);
  CREATE INDEX IF NOT EXISTS idx_users_role_xp ON users(role, xp DESC);
  CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_managed_modules_pub ON managed_modules(published, number);
  CREATE INDEX IF NOT EXISTS idx_managed_lessons_pub ON managed_lessons(published, module_id);
  CREATE INDEX IF NOT EXISTS idx_managed_questions_pub ON managed_questions(published, module_id);
`;

function getPgPool(): Pool {
  if (globalForDb.__jpPgPool) return globalForDb.__jpPgPool;
  const connectionString = getPostgresConnectionString();
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }
  const pool = new Pool({
    connectionString,
    ssl: connectionString.includes("localhost") ? false : { rejectUnauthorized: false },
    max: 5,
    idleTimeoutMillis: 20_000,
    connectionTimeoutMillis: 8_000,
    allowExitOnIdle: true,
  });
  globalForDb.__jpPgPool = pool;
  return pool;
}

function getSqliteDb(): Database.Database {
  if (globalForDb.__jpSqliteInstance) return globalForDb.__jpSqliteInstance;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(CORE_SCHEMA_SQL);

  // Safe migrations for older SQLite DBs
  const cols = db.prepare("PRAGMA table_info(users)").all() as { name: string }[];
  if (!cols.some((c) => c.name === "username")) db.exec("ALTER TABLE users ADD COLUMN username TEXT");
  if (!cols.some((c) => c.name === "role")) db.exec("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'USER'");
  if (!cols.some((c) => c.name === "account_status")) {
    db.exec("ALTER TABLE users ADD COLUMN account_status TEXT NOT NULL DEFAULT 'ACTIVE'");
  }
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username)");

  globalForDb.__jpSqliteInstance = db;
  return db;
}

async function ensureSchemaReady(): Promise<void> {
  if (!isPostgresActive()) {
    getSqliteDb();
    return;
  }
  if (!globalForDb.__jpSchemaReadyPromise) {
    globalForDb.__jpSchemaReadyPromise = (async () => {
      const t0 = performance.now();
      const pool = getPgPool();
      // Fast 1-roundtrip check to skip heavy 20+ table DDL execution on warm/upgraded DBs
      try {
        const check = await pool.query<{ t_ok: string | null; idx_ok: string | null }>(
          "SELECT to_regclass('public.synced_client_events')::text AS t_ok, to_regclass('public.idx_managed_questions_pub')::text AS idx_ok"
        );
        if (check.rows[0]?.t_ok && check.rows[0]?.idx_ok) {
          recordServerDbTiming(performance.now() - t0);
          return;
        }
      } catch {
        // Fallback to full schema init below
      }
      await pool.query(CORE_SCHEMA_SQL);
      recordServerDbTiming(performance.now() - t0);
    })();
  }
  await globalForDb.__jpSchemaReadyPromise;
}

export async function dbGet<T = Record<string, unknown>>(
  sql: string,
  ...params: unknown[]
): Promise<T | undefined> {
  await ensureSchemaReady();
  const t0 = performance.now();
  try {
    if (isPostgresActive()) {
      const pool = getPgPool();
      const res = await pool.query(toPostgresSql(sql), params);
      return (res.rows[0] as T) ?? undefined;
    }
    const db = getSqliteDb();
    return db.prepare(sql).get(...params) as T | undefined;
  } finally {
    recordServerDbTiming(performance.now() - t0);
  }
}

export async function dbAll<T = Record<string, unknown>>(
  sql: string,
  ...params: unknown[]
): Promise<T[]> {
  await ensureSchemaReady();
  const t0 = performance.now();
  try {
    if (isPostgresActive()) {
      const pool = getPgPool();
      const res = await pool.query(toPostgresSql(sql), params);
      return res.rows as T[];
    }
    const db = getSqliteDb();
    return db.prepare(sql).all(...params) as T[];
  } finally {
    recordServerDbTiming(performance.now() - t0);
  }
}

export async function dbRun(sql: string, ...params: unknown[]): Promise<void> {
  await ensureSchemaReady();
  const t0 = performance.now();
  try {
    if (isPostgresActive()) {
      const pool = getPgPool();
      await pool.query(toPostgresSql(sql), params);
      return;
    }
    const db = getSqliteDb();
    db.prepare(sql).run(...params);
  } finally {
    recordServerDbTiming(performance.now() - t0);
  }
}

export async function dbExec(sql: string): Promise<void> {
  await ensureSchemaReady();
  const t0 = performance.now();
  try {
    if (isPostgresActive()) {
      const pool = getPgPool();
      await pool.query(toPostgresSql(sql));
      return;
    }
    const db = getSqliteDb();
    db.exec(sql);
  } finally {
    recordServerDbTiming(performance.now() - t0);
  }
}
