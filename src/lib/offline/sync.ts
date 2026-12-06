"use client";

import { CURRICULUM_MODULES } from "@/data/curriculum";
import { ALL_LESSONS } from "@/data/lessons";
import { ALL_QUESTIONS } from "@/data/questions";
import {
  getQueuedSyncEvents,
  idbSet,
  removeQueuedSyncEvent,
} from "./indexeddb";

let syncInProgress = false;

export async function cacheLearningResourcesOffline(): Promise<void> {
  await Promise.all([
    idbSet("cached_curriculum", CURRICULUM_MODULES),
    idbSet("cached_lessons", ALL_LESSONS),
    idbSet("cached_questions", ALL_QUESTIONS),
    idbSet("cached_at", new Date().toISOString()),
  ]);
}

export async function flushOfflineProgressQueue(): Promise<{
  syncedCount: number;
  remainingCount: number;
}> {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    const q = await getQueuedSyncEvents();
    return { syncedCount: 0, remainingCount: q.length };
  }
  if (syncInProgress) {
    const q = await getQueuedSyncEvents();
    return { syncedCount: 0, remainingCount: q.length };
  }

  syncInProgress = true;
  try {
    const events = await getQueuedSyncEvents();
    if (events.length === 0) return { syncedCount: 0, remainingCount: 0 };

    const res = await fetch("/api/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ events }),
    });

    if (!res.ok) {
      return { syncedCount: 0, remainingCount: events.length };
    }

    const data = (await res.json()) as { syncedIds?: string[] };
    const syncedIds = data.syncedIds ?? [];
    for (const id of syncedIds) {
      await removeQueuedSyncEvent(id);
    }
    const remaining = await getQueuedSyncEvents();
    return { syncedCount: syncedIds.length, remainingCount: remaining.length };
  } catch {
    const q = await getQueuedSyncEvents();
    return { syncedCount: 0, remainingCount: q.length };
  } finally {
    syncInProgress = false;
  }
}

export function registerServiceWorkerAndSync(): void {
  if (typeof window === "undefined") return;

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // ignore registration errors in dev
    });
  }

  cacheLearningResourcesOffline();
  flushOfflineProgressQueue();

  window.addEventListener("online", () => {
    flushOfflineProgressQueue();
  });
}
