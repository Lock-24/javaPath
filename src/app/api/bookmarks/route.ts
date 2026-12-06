import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { dbAll, dbRun } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";


export async function GET(req: NextRequest) {
  return withServerTiming("api/bookmarks#GET", async () => {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const itemType = req.nextUrl.searchParams.get("type");
    const search = req.nextUrl.searchParams.get("search")?.trim().toLowerCase();

    const conditions = ["user_id = ?"];
    const params: unknown[] = [user.id];

    if (itemType && itemType !== "ALL") {
      conditions.push("item_type = ?");
      params.push(itemType);
    }

    if (search) {
      const pattern = `%${search}%`;
      conditions.push(
        "(LOWER(title) LIKE ? OR LOWER(COALESCE(subtitle, '')) LIKE ? OR LOWER(COALESCE(content, '')) LIKE ?)"
      );
      params.push(pattern, pattern, pattern);
    }

    const rows = await dbAll<Record<string, unknown>>(
      `SELECT id, item_type, item_id, title, subtitle, content, tags, created_at
       FROM bookmarks WHERE ${conditions.join(" AND ")} ORDER BY created_at DESC`,
      ...params
    );

    return NextResponse.json({ bookmarks: rows });
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/bookmarks#POST", async () => {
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
  });
}

export async function DELETE(req: NextRequest) {
  return withServerTiming("api/bookmarks#DELETE", async () => {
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
  });
}
