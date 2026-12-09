"use client";

import {
  getQueuedSyncEvents,
  idbGet,
  idbSet,
  removeQueuedSyncEvent,
} from "./indexeddb";

const CACHE_VERSION = "v2";
let syncInProgress = false;
let swInitialized = false;

/**
 * Lazily caches curriculum/lesson/question datasets into IndexedDB during browser idle time,
 * avoiding static bundling of 250+ KB of data into the root AppShell layout.
 */
export async function cacheLearningResourcesOffline(): Promise<void> {
  try {
    const existingVer = await idbGet<string>("cached_version");
    if (existingVer === CACHE_VERSION) return;

    const [{ CURRICULUM_MODULES }, { ALL_LESSONS }, { ALL_QUESTIONS }, { isCodingFormat }] = await Promise.all([
      import("@/data/curriculum"),
      import("@/data/lessons"),
      import("@/data/questions"),
      import("@/lib/question-utils"),
    ]);

    const sanitizedQuestions = ALL_QUESTIONS.map((q) => ({
      id: q.id,
      moduleId: q.moduleId,
      topicId: q.topicId,
      difficulty: q.difficulty,
      format: q.format,
      title: q.title,
      description: q.description,
      codeSnippet: q.codeSnippet,
      starterCode: q.starterCode,
      options: q.options,
      inputFormat: q.inputFormat,
      outputFormat: q.outputFormat,
      constraints: q.constraints,
      sampleInput: isCodingFormat(q.format) ? q.sampleInput : "N/A",
      sampleOutput: isCodingFormat(q.format) ? q.sampleOutput : "N/A",
      xpReward: q.xpReward,
      relatedConcepts: q.relatedConcepts,
    }));

    await Promise.all([
      idbSet("cached_curriculum", CURRICULUM_MODULES),
      idbSet("cached_lessons", ALL_LESSONS),
      idbSet("cached_questions", sanitizedQuestions),
      idbSet("cached_version", "v2"),
      idbSet("cached_at", new Date().toISOString()),
    ]);
  } catch {
    // ignore background caching failures
  }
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
  if (typeof window === "undefined" || swInitialized) return;
  swInitialized = true;

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // ignore registration errors in dev
    });
  }

  flushOfflineProgressQueue();

  const scheduleCache = () => {
    cacheLearningResourcesOffline();
  };

  if ("requestIdleCallback" in window) {
    (window as Window & { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number })
      .requestIdleCallback(scheduleCache, { timeout: 4000 });
  } else {
    setTimeout(scheduleCache, 2500);
  }

  window.addEventListener("online", () => {
    flushOfflineProgressQueue();
  });
}
