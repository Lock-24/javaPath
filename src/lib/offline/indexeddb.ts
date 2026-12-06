"use client";

import type { AiChatMessage, AiSettings } from "@/lib/ai/types";

const DB_NAME = "javapath-offline-db";
const DB_VERSION = 1;

export interface OfflineSyncEvent {
  clientEventId: string;
  type: "LESSON_COMPLETE" | "QUESTION_ATTEMPT";
  payload: Record<string, unknown>;
  createdAt: string;
}

export const DEFAULT_AI_SETTINGS: AiSettings = {
  geminiEnabled: true,
  localAiEnabled: false,
  selectionMode: "AUTO",
  selectedLocalModelId: "Llama-3.2-1B-Instruct-q4f16_1-MLC",
  downloadedModels: [],
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB not available"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
      if (!db.objectStoreNames.contains("conversations")) {
        db.createObjectStore("conversations", { keyPath: "threadId" });
      }
      if (!db.objectStoreNames.contains("sync_queue")) {
        db.createObjectStore("sync_queue", { keyPath: "clientEventId" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction("kv", "readonly");
      const req = tx.objectStore("kv").get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function idbSet<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction("kv", "readwrite");
      tx.objectStore("kv").put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

export async function getAiSettings(): Promise<AiSettings> {
  const saved = await idbGet<Partial<AiSettings>>("ai_settings");
  return { ...DEFAULT_AI_SETTINGS, ...(saved ?? {}) };
}

export async function saveAiSettings(settings: AiSettings): Promise<void> {
  await idbSet("ai_settings", settings);
}

export async function getLocalConversation(threadId: string): Promise<AiChatMessage[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction("conversations", "readonly");
      const req = tx.objectStore("conversations").get(threadId);
      req.onsuccess = () => {
        const res = req.result as { threadId: string; messages: AiChatMessage[] } | undefined;
        resolve(res?.messages ?? []);
      };
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function saveLocalConversation(
  threadId: string,
  messages: AiChatMessage[]
): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction("conversations", "readwrite");
      tx.objectStore("conversations").put({ threadId, messages: messages.slice(-40) });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

export async function clearAllLocalConversations(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction("conversations", "readwrite");
      tx.objectStore("conversations").clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

export async function enqueueOfflineSyncEvent(event: OfflineSyncEvent): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction("sync_queue", "readwrite");
      tx.objectStore("sync_queue").put(event);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

export async function getQueuedSyncEvents(): Promise<OfflineSyncEvent[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction("sync_queue", "readonly");
      const req = tx.objectStore("sync_queue").getAll();
      req.onsuccess = () => resolve((req.result as OfflineSyncEvent[]) ?? []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function removeQueuedSyncEvent(clientEventId: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction("sync_queue", "readwrite");
      tx.objectStore("sync_queue").delete(clientEventId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}
