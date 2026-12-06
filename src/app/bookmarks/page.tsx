"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Search, Plus, Trash2 } from "lucide-react";

interface BookmarkItem {
  id: string;
  item_type: "LESSON" | "QUESTION" | "SNIPPET" | "NOTE" | "CONCEPT";
  item_id: string;
  title: string;
  subtitle: string;
  content: string;
  created_at: string;
}

export default function BookmarksLibraryPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [filterType, setFilterType] = useState("ALL");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newType, setNewType] = useState<"NOTE" | "CONCEPT" | "SNIPPET">("NOTE");
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  async function loadBookmarks() {
    const params = new URLSearchParams();
    if (filterType !== "ALL") params.set("type", filterType);
    if (search.trim()) params.set("search", search.trim());
    const res = await fetch(`/api/bookmarks?${params.toString()}`);
    const data = await res.json();
    if (Array.isArray(data.bookmarks)) setBookmarks(data.bookmarks);
  }

  useEffect(() => {
    loadBookmarks();
  }, [filterType, search]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        itemType: newType,
        itemId: `${newType.toLowerCase()}-${Date.now()}`,
        title: newTitle.trim(),
        subtitle: `Personal ${newType}`,
        content: newContent.trim(),
      }),
    });
    setNewTitle("");
    setNewContent("");
    setShowAdd(false);
    loadBookmarks();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/bookmarks?id=${id}`, { method: "DELETE" });
    loadBookmarks();
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2.5">
            <Bookmark className="w-6 h-6 text-amber-400" />
            <span>Bookmarks &amp; Personal Library</span>
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Your saved lessons, coding questions, Java snippets, revision notes, and important concepts.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd((s) => !s)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold"
        >
          <Plus className="w-4 h-4" /> Add Note / Snippet
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as "NOTE" | "CONCEPT" | "SNIPPET")}
              className="px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
            >
              <option value="NOTE">Revision Note</option>
              <option value="CONCEPT">Important Concept</option>
              <option value="SNIPPET">Code Snippet</option>
            </select>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Title (e.g., StringBuilder vs String)"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
            />
          </div>
          <textarea
            rows={4}
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Write your revision note or paste a Java snippet..."
            className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-mono"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold"
          >
            Save to Library
          </button>
        </form>
      )}

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search library..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["ALL", "LESSON", "QUESTION", "SNIPPET", "NOTE", "CONCEPT"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                filterType === t
                  ? "border-orange-500 bg-orange-500/15 text-orange-400"
                  : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {bookmarks.length === 0 ? (
        <div className="p-8 text-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] text-sm text-[var(--text-secondary)]">
          Your personal library is empty for this filter. Bookmark lessons/questions or add your own notes!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookmarks.map((b) => {
            const targetHref =
              b.item_type === "LESSON"
                ? `/lessons/${b.item_id}`
                : b.item_type === "QUESTION"
                  ? `/practice/${b.item_id}`
                  : null;
            return (
              <div
                key={b.id}
                className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-bold">
                      {b.item_type}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete(b.id)}
                      className="text-[var(--text-secondary)] hover:text-rose-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {targetHref ? (
                    <Link href={targetHref} className="block font-bold text-sm hover:text-orange-400">
                      {b.title}
                    </Link>
                  ) : (
                    <div className="font-bold text-sm">{b.title}</div>
                  )}
                  {b.subtitle && (
                    <div className="text-[11px] text-[var(--text-secondary)]">{b.subtitle}</div>
                  )}
                  {b.content && (
                    <pre className="p-2.5 rounded-xl bg-[var(--bg-secondary)] text-xs font-mono whitespace-pre-wrap max-h-36 overflow-y-auto">
                      {b.content}
                    </pre>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
