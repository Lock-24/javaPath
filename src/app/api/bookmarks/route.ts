import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const itemType = req.nextUrl.searchParams.get("type");
  const search = req.nextUrl.searchParams.get("search")?.toLowerCase();
  const db = getDb();

  let rows = db
    .prepare("SELECT * FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC")
    .all(user.id) as Record<string, unknown>[];

  if (itemType && itemType !== "ALL") {
    rows = rows.filter((r) => r.item_type === itemType);
  }
  if (search) {
    rows = rows.filter((r) =>
      `${r.title} ${r.subtitle ?? ""} ${r.content ?? ""}`.toLowerCase().includes(search)
    );
  }

  return NextResponse.json({ bookmarks: rows });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json()) as {
    itemType: "LESSON" | "QUESTION" | "SNIPPET" | "NOTE" | "CONCEPT";
    itemId: string;
    title: string;
    subtitle?: string;
    content?: string;
    tags?: string[];
  };

  if (!body.itemType || !body.itemId || !body.title) {
    return NextResponse.json({ error: "itemType, itemId, and title required" }, { status: 400 });
  }

  const db = getDb();
  const id = crypto.randomUUID();
  db.prepare(
    `INSERT INTO bookmarks (id, user_id, item_type, item_id, title, subtitle, content, tags)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id, item_type, item_id) DO UPDATE SET
       title = excluded.title,
       subtitle = excluded.subtitle,
       content = excluded.content,
       tags = excluded.tags`
  ).run(
    id,
    user.id,
    body.itemType,
    body.itemId,
    body.title,
    body.subtitle ?? "",
    body.content ?? "",
    JSON.stringify(body.tags ?? [])
  );

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const itemType = req.nextUrl.searchParams.get("itemType");
  const itemId = req.nextUrl.searchParams.get("itemId");
  const id = req.nextUrl.searchParams.get("id");
  const db = getDb();

  if (id) {
    db.prepare("DELETE FROM bookmarks WHERE id = ? AND user_id = ?").run(id, user.id);
  } else if (itemType && itemId) {
    db.prepare("DELETE FROM bookmarks WHERE user_id = ? AND item_type = ? AND item_id = ?").run(
      user.id,
      itemType,
      itemId
    );
  }

  return NextResponse.json({ ok: true });
}
