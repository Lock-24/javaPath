import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { dbAll, dbRun } from "@/lib/db";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const itemType = req.nextUrl.searchParams.get("type");
  const search = req.nextUrl.searchParams.get("search")?.toLowerCase();

  let rows = await dbAll<Record<string, unknown>>(
    "SELECT * FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC",
    user.id
  );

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

  const id = crypto.randomUUID();
  await dbRun(
    `INSERT INTO bookmarks (id, user_id, item_type, item_id, title, subtitle, content, tags)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id, item_type, item_id) DO UPDATE SET
       title = excluded.title,
       subtitle = excluded.subtitle,
       content = excluded.content,
       tags = excluded.tags`,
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

  if (id) {
    await dbRun("DELETE FROM bookmarks WHERE id = ? AND user_id = ?", id, user.id);
  } else if (itemType && itemId) {
    await dbRun(
      "DELETE FROM bookmarks WHERE user_id = ? AND item_type = ? AND item_id = ?",
      user.id,
      itemType,
      itemId
    );
  }

  return NextResponse.json({ ok: true });
}
