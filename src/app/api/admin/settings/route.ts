import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import {
  getStrictAuthenticatedUser,
  logPlatformActivity,
  requireAdminUser,
} from "@/lib/auth";

const DEFAULT_SETTINGS: Record<string, string> = {
  allow_registration: "true",
  ai_gemini_enabled: "true",
  ai_gemini_model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
  ai_local_enabled: "true",
  maintenance_banner: "",
  default_learning_mode: "GUIDED",
};

export async function GET() {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM platform_settings").all() as {
    key: string;
    value: string;
  }[];
  const merged = { ...DEFAULT_SETTINGS };
  for (const r of rows) merged[r.key] = r.value;

  return NextResponse.json({ settings: merged });
}

export async function POST(req: NextRequest) {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const body = (await req.json()) as { settings: Record<string, string> };
  const db = getDb();
  const upsert = db.prepare(
    `INSERT INTO platform_settings (key, value, updated_by, updated_at)
     VALUES (?, ?, ?, datetime('now'))
     ON CONFLICT(key) DO UPDATE SET
       value = excluded.value,
       updated_by = excluded.updated_by,
       updated_at = datetime('now')`
  );

  for (const [k, v] of Object.entries(body.settings || {})) {
    if (k in DEFAULT_SETTINGS) {
      upsert.run(k, String(v), admin.id);
    }
  }

  logPlatformActivity(admin.id, "PLATFORM_SETTINGS_UPDATED", "Updated platform & AI configuration.");
  return NextResponse.json({ ok: true });
}
