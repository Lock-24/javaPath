"use client";

import type { MLCEngineInterface } from "@mlc-ai/web-llm";
import {
  buildSharedTutorSystemPrompt,
  buildTutorUserPrompt,
  resolveLessonRecommendation,
} from "./prompts";
import type { HybridTutorRequest, HybridTutorResult, LocalModelOption } from "./types";

export const LOCAL_MODEL_OPTIONS: LocalModelOption[] = [
  {
    id: "Llama-3.2-1B-Instruct-q4f16_1-MLC",
    label: "Llama 3.2 1B (Compact)",
    sizeLabel: "~0.9 GB",
    sizeBytesApprox: 900 * 1024 * 1024,
    description: "Fastest download & lowest VRAM usage. Best for 4–8 GB devices.",
    minRamGb: 4,
  },
  {
    id: "Qwen2.5-1.5B-Instruct-q4f16_1-MLC",
    label: "Qwen 2.5 1.5B (Balanced)",
    sizeLabel: "~1.1 GB",
    sizeBytesApprox: 1100 * 1024 * 1024,
    description: "Strong coding & Java syntax reasoning for its size.",
    minRamGb: 6,
  },
  {
    id: "Phi-3.5-mini-instruct-q4f16_1-MLC",
    label: "Phi 3.5 Mini (Higher Quality)",
    sizeLabel: "~2.2 GB",
    sizeBytesApprox: 2200 * 1024 * 1024,
    description: "Richer explanations; recommended for 8+ GB RAM & dedicated GPU.",
    minRamGb: 8,
  },
];

export interface DeviceCapabilities {
  webGpuSupported: boolean;
  adapterName?: string;
  deviceMemoryGb?: number;
  cpuCores?: number;
  cacheStorageSupported: boolean;
}

let engineInstance: MLCEngineInterface | null = null;
let loadedModelId: string | null = null;
let loadingPromise: Promise<MLCEngineInterface> | null = null;

export async function detectDeviceCapabilities(): Promise<DeviceCapabilities> {
  if (typeof window === "undefined") {
    return { webGpuSupported: false, cacheStorageSupported: false };
  }

  const nav = navigator as Navigator & {
    gpu?: { requestAdapter: () => Promise<{ info?: { description?: string } } | null> };
    deviceMemory?: number;
  };

  let webGpuSupported = false;
  let adapterName: string | undefined;

  if (nav.gpu) {
    try {
      const adapter = await nav.gpu.requestAdapter();
      if (adapter) {
        webGpuSupported = true;
        adapterName = adapter.info?.description;
      }
    } catch {
      webGpuSupported = false;
    }
  }

  return {
    webGpuSupported,
    adapterName,
    deviceMemoryGb: nav.deviceMemory,
    cpuCores: nav.hardwareConcurrency,
    cacheStorageSupported: "caches" in window,
  };
}

export function getLoadedLocalModelId(): string | null {
  return loadedModelId;
}

export function isLocalEngineReady(modelId?: string): boolean {
  if (!engineInstance || !loadedModelId) return false;
  return modelId ? loadedModelId === modelId : true;
}

export async function hasModelCachedInBrowser(modelId: string): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    // Fast pre-check via CacheStorage so the 5.9 MB @mlc-ai/web-llm bundle is never
    // downloaded on pages where the user has not cached any local WebLLM model.
    if ("caches" in window) {
      const keys = await window.caches.keys();
      if (!keys.some((k) => k.toLowerCase().includes("webllm"))) {
        return false;
      }
    }
    const webllm = await import("@mlc-ai/web-llm");
    return await webllm.hasModelInCache(modelId);
  } catch {
    return false;
  }
}

export async function downloadAndLoadLocalModel(
  modelId: string,
  onProgress: (info: { progress: number; text: string; phase: "DOWNLOADING" | "LOADING" }) => void
): Promise<MLCEngineInterface> {
  if (engineInstance && loadedModelId === modelId) {
    return engineInstance;
  }
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    const webllm = await import("@mlc-ai/web-llm");
    const engine = await webllm.CreateMLCEngine(modelId, {
      initProgressCallback: (report) => {
        const isDownloading =
          report.text.toLowerCase().includes("fetch") ||
          report.text.toLowerCase().includes("download");
        onProgress({
          progress: Math.round((report.progress || 0) * 100),
          text: report.text,
          phase: isDownloading ? "DOWNLOADING" : "LOADING",
        });
      },
    });
    engineInstance = engine;
    loadedModelId = modelId;
    return engine;
  })();

  try {
    return await loadingPromise;
  } finally {
    loadingPromise = null;
  }
}

export async function unloadLocalModel(): Promise<void> {
  if (engineInstance) {
    try {
      await engineInstance.unload();
    } catch {
      // ignore
    }
  }
  engineInstance = null;
  loadedModelId = null;
}

export async function removeLocalModel(modelId: string): Promise<void> {
  if (loadedModelId === modelId) {
    await unloadLocalModel();
  }
  try {
    const webllm = await import("@mlc-ai/web-llm");
    await webllm.deleteModelAllInfoInCache(modelId);
  } catch {
    // ignore if already removed
  }
}

export async function runLocalWebLlmTutor(
  req: HybridTutorRequest,
  modelId: string,
  fallbackReason?: string
): Promise<HybridTutorResult> {
  if (!engineInstance || loadedModelId !== modelId) {
    throw new Error("Local AI model is not loaded in memory.");
  }

  // Compact system prompt & short history to keep VRAM/RAM usage low
  const systemPrompt = buildSharedTutorSystemPrompt(req, true);
  const userPrompt = buildTutorUserPrompt(req, 1200);

  const compactHistory = (req.history ?? []).slice(-4).map((m) => ({
    role: m.role,
    content: m.content.slice(0, 500),
  }));

  const completion = await engineInstance.chat.completions.create({
    messages: [
      { role: "system", content: systemPrompt },
      ...compactHistory,
      { role: "user", content: userPrompt },
    ],
    temperature: 0.4,
    max_tokens: 450,
  });

  const reply = completion.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    throw new Error("Local AI produced an empty response.");
  }

  const rec = resolveLessonRecommendation(req);
  return {
    reply: `${reply}\n\n---\n*Generated on-device by Local AI (${modelId}). Note: On-device models are smaller than cloud Gemini and may have simpler reasoning.*`,
    source: "LOCAL_AI",
    modelName: modelId,
    isFallback: Boolean(fallbackReason),
    fallbackReason,
    ...rec,
  };
}
