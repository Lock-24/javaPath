"use client";

import { getAiSettings } from "@/lib/offline/indexeddb";
import { runKnowledgeAssistant } from "./knowledge-assistant";
import {
  detectDeviceCapabilities,
  downloadAndLoadLocalModel,
  hasModelCachedInBrowser,
  isLocalEngineReady,
  runLocalWebLlmTutor,
} from "./webllm-client";
import type {
  AiEngineStatus,
  AiSettings,
  HybridTutorRequest,
  HybridTutorResult,
} from "./types";

const CLIENT_GEMINI_TIMEOUT_MS = 14_000;
let geminiStatusCache: { available: boolean; checkedAt: number } | null = null;
let geminiStatusInflight: Promise<boolean> | null = null;

async function checkGeminiAvailable(): Promise<boolean> {
  const now = Date.now();
  if (geminiStatusCache && now - geminiStatusCache.checkedAt < 60_000) {
    return geminiStatusCache.available;
  }
  if (geminiStatusInflight) return geminiStatusInflight;
  geminiStatusInflight = (async () => {
    try {
      const res = await fetch("/api/ai-tutor/status", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { geminiConfigured?: boolean };
        const avail = Boolean(data.geminiConfigured);
        geminiStatusCache = { available: avail, checkedAt: Date.now() };
        return avail;
      }
      return false;
    } catch {
      return false;
    } finally {
      geminiStatusInflight = null;
    }
  })();
  return geminiStatusInflight;
}

export async function resolveEffectiveStatus(
  settingsOverride?: AiSettings,
  transientState?: "Downloading Local AI" | "Loading Local AI"
): Promise<{
  status: AiEngineStatus;
  online: boolean;
  geminiAvailable: boolean;
  localModelCached: boolean;
  webGpuSupported: boolean;
}> {
  if (transientState) {
    return {
      status: transientState,
      online: typeof navigator !== "undefined" ? navigator.onLine : true,
      geminiAvailable: false,
      localModelCached: false,
      webGpuSupported: true,
    };
  }

  const settings = settingsOverride ?? (await getAiSettings());
  const online = typeof navigator !== "undefined" ? navigator.onLine : true;
  const caps = await detectDeviceCapabilities();
  const localModelCached = settings.localAiEnabled
    ? await hasModelCachedInBrowser(settings.selectedLocalModelId)
    : false;

  let geminiAvailable = false;
  if (online && settings.geminiEnabled) {
    geminiAvailable = await checkGeminiAvailable();
  }

  if (settings.selectionMode === "GEMINI") {
    return {
      status: geminiAvailable ? "Gemini Online" : "Gemini Unavailable",
      online,
      geminiAvailable,
      localModelCached,
      webGpuSupported: caps.webGpuSupported,
    };
  }

  if (settings.selectionMode === "LOCAL_AI") {
    const ready =
      settings.localAiEnabled &&
      caps.webGpuSupported &&
      (isLocalEngineReady(settings.selectedLocalModelId) || localModelCached);
    return {
      status: ready ? "Local AI Ready" : "Offline Knowledge Assistant",
      online,
      geminiAvailable,
      localModelCached,
      webGpuSupported: caps.webGpuSupported,
    };
  }

  if (settings.selectionMode === "KNOWLEDGE_ASSISTANT") {
    return {
      status: "Offline Knowledge Assistant",
      online,
      geminiAvailable,
      localModelCached,
      webGpuSupported: caps.webGpuSupported,
    };
  }

  // AUTO priority: 1. Gemini -> 2. Local AI -> 3. Knowledge Assistant
  if (geminiAvailable) {
    return {
      status: "Gemini Online",
      online,
      geminiAvailable,
      localModelCached,
      webGpuSupported: caps.webGpuSupported,
    };
  }

  if (
    settings.localAiEnabled &&
    caps.webGpuSupported &&
    (isLocalEngineReady(settings.selectedLocalModelId) || localModelCached)
  ) {
    return {
      status: "Local AI Ready",
      online,
      geminiAvailable,
      localModelCached,
      webGpuSupported: caps.webGpuSupported,
    };
  }

  return {
    status: "Offline Knowledge Assistant",
    online,
    geminiAvailable,
    localModelCached,
    webGpuSupported: caps.webGpuSupported,
  };
}

async function tryGeminiRequest(req: HybridTutorRequest): Promise<HybridTutorResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CLIENT_GEMINI_TIMEOUT_MS);

  try {
    const res = await fetch("/api/ai-tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify(req),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error || `Gemini failed (HTTP ${res.status})`);
    }
    return data as HybridTutorResult;
  } finally {
    clearTimeout(timer);
  }
}

async function tryLocalAiRequest(
  req: HybridTutorRequest,
  settings: AiSettings,
  fallbackReason?: string,
  onPhaseChange?: (phase: "Loading Local AI" | null) => void
): Promise<HybridTutorResult> {
  const caps = await detectDeviceCapabilities();
  if (!caps.webGpuSupported) {
    throw new Error("WebGPU is not supported in this browser.");
  }

  const cached = await hasModelCachedInBrowser(settings.selectedLocalModelId);
  if (!cached && !isLocalEngineReady(settings.selectedLocalModelId)) {
    throw new Error("Local AI model has not been downloaded yet.");
  }

  if (!isLocalEngineReady(settings.selectedLocalModelId)) {
    onPhaseChange?.("Loading Local AI");
    try {
      await downloadAndLoadLocalModel(settings.selectedLocalModelId, () => {});
    } finally {
      onPhaseChange?.(null);
    }
  }

  return await runLocalWebLlmTutor(req, settings.selectedLocalModelId, fallbackReason);
}

export async function routeHybridTutorRequest(
  req: HybridTutorRequest,
  onPhaseChange?: (phase: "Loading Local AI" | null) => void
): Promise<HybridTutorResult> {
  const settings = await getAiSettings();
  const online = typeof navigator !== "undefined" ? navigator.onLine : true;

  if (settings.selectionMode === "KNOWLEDGE_ASSISTANT") {
    return runKnowledgeAssistant(req);
  }

  if (settings.selectionMode === "LOCAL_AI") {
    if (settings.localAiEnabled) {
      try {
        return await tryLocalAiRequest(req, settings, undefined, onPhaseChange);
      } catch (err) {
        return runKnowledgeAssistant(
          req,
          err instanceof Error ? err.message : "Local AI unavailable"
        );
      }
    }
    return runKnowledgeAssistant(req, "Local AI is disabled in AI Settings.");
  }

  // AUTO or GEMINI mode: try Gemini first when online & enabled
  let geminiFailureReason: string | undefined;
  if (settings.geminiEnabled && online) {
    try {
      return await tryGeminiRequest(req);
    } catch (err) {
      geminiFailureReason =
        err instanceof Error ? err.message : "Gemini API unavailable";
    }
  } else if (!online) {
    geminiFailureReason = "Device is offline.";
  } else {
    geminiFailureReason = "Gemini is disabled in AI Settings.";
  }

  // Fallback 1: Local AI (WebLLM) if enabled & downloaded
  if (settings.selectionMode === "AUTO" && settings.localAiEnabled) {
    try {
      return await tryLocalAiRequest(
        req,
        settings,
        geminiFailureReason,
        onPhaseChange
      );
    } catch (localErr) {
      const combinedReason = `${geminiFailureReason} Local AI fallback: ${
        localErr instanceof Error ? localErr.message : "unavailable"
      }`;
      return runKnowledgeAssistant(req, combinedReason);
    }
  }

  // Fallback 2: Built-in Java Knowledge Assistant
  return runKnowledgeAssistant(req, geminiFailureReason);
}
