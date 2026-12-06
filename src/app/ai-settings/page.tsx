"use client";

import React, { useEffect, useState } from "react";
import {
  Cpu,
  Cloud,
  Database,
  Download,
  Trash2,
  Settings,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import {
  LOCAL_MODEL_OPTIONS,
  detectDeviceCapabilities,
  downloadAndLoadLocalModel,
  hasModelCachedInBrowser,
  removeLocalModel,
  type DeviceCapabilities,
} from "@/lib/ai/webllm-client";
import { resolveEffectiveStatus } from "@/lib/ai/router";
import {
  clearAllLocalConversations,
  getAiSettings,
  saveAiSettings,
  DEFAULT_AI_SETTINGS,
} from "@/lib/offline/indexeddb";
import { flushOfflineProgressQueue } from "@/lib/offline/sync";
import type { AiEngineStatus, AiSelectionMode, AiSettings } from "@/lib/ai/types";

export default function AiSettingsPage() {
  const [settings, setSettings] = useState<AiSettings>(DEFAULT_AI_SETTINGS);
  const [caps, setCaps] = useState<DeviceCapabilities | null>(null);
  const [status, setStatus] = useState<AiEngineStatus>("Gemini Online");
  const [cachedModels, setCachedModels] = useState<Record<string, boolean>>({});
  const [downloadState, setDownloadState] = useState<{
    active: boolean;
    progress: number;
    text: string;
    phase: "DOWNLOADING" | "LOADING";
  } | null>(null);
  const [notice, setNotice] = useState("");

  async function refreshAll(currentSettings?: AiSettings) {
    const s = currentSettings ?? (await getAiSettings());
    setSettings(s);
    const [devCaps, eff] = await Promise.all([
      detectDeviceCapabilities(),
      resolveEffectiveStatus(s),
    ]);
    setCaps(devCaps);
    setStatus(eff.status);

    const cacheMap: Record<string, boolean> = {};
    for (const m of LOCAL_MODEL_OPTIONS) {
      cacheMap[m.id] = await hasModelCachedInBrowser(m.id);
    }
    setCachedModels(cacheMap);
  }

  useEffect(() => {
    refreshAll();
  }, []);

  async function updateSettings(patch: Partial<AiSettings>) {
    const next = { ...settings, ...patch };
    setSettings(next);
    await saveAiSettings(next);
    const eff = await resolveEffectiveStatus(next);
    setStatus(eff.status);
  }

  async function handleDownloadModel(modelId: string) {
    if (downloadState?.active) return;
    setNotice("");
    setDownloadState({
      active: true,
      progress: 0,
      text: "Initializing WebLLM download...",
      phase: "DOWNLOADING",
    });
    setStatus("Downloading Local AI");

    try {
      await downloadAndLoadLocalModel(modelId, (info) => {
        setDownloadState({
          active: true,
          progress: info.progress,
          text: info.text,
          phase: info.phase,
        });
        setStatus(info.phase === "DOWNLOADING" ? "Downloading Local AI" : "Loading Local AI");
      });

      const updatedModels = Array.from(new Set([...settings.downloadedModels, modelId]));
      await updateSettings({
        localAiEnabled: true,
        selectedLocalModelId: modelId,
        downloadedModels: updatedModels,
      });
      setNotice(`Model ${modelId} downloaded and ready on-device.`);
      await refreshAll();
    } catch (err) {
      setNotice(
        `Failed to load local model: ${
          err instanceof Error ? err.message : "WebGPU error"
        }`
      );
    } finally {
      setDownloadState(null);
    }
  }

  async function handleRemoveModel(modelId: string) {
    await removeLocalModel(modelId);
    const updated = settings.downloadedModels.filter((m) => m !== modelId);
    await updateSettings({ downloadedModels: updated });
    setNotice(`Removed cached model ${modelId} from browser storage.`);
    await refreshAll();
  }

  async function handleClearHistory() {
    await clearAllLocalConversations();
    setNotice("Cleared all on-device local AI conversation history.");
  }

  async function handleManualSync() {
    const res = await flushOfflineProgressQueue();
    setNotice(
      `Offline sync complete: ${res.syncedCount} event(s) synced, ${res.remainingCount} remaining.`
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-orange-400" />
          <span>Hybrid AI Tutor &amp; Offline Settings</span>
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Configure Cloud Gemini AI, On-Device WebLLM (WebGPU), and Offline Knowledge Assistant fallback.
        </p>
      </div>

      {/* Live Status Banner */}
      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-[var(--text-secondary)]">Current Active AI Engine</div>
          <div className="text-lg font-bold text-orange-400 mt-0.5">{status}</div>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
            WebGPU:{" "}
            <strong className={caps?.webGpuSupported ? "text-emerald-400" : "text-rose-400"}>
              {caps?.webGpuSupported ? "Supported" : "Not Supported"}
            </strong>
          </span>
          {caps?.deviceMemoryGb && (
            <span className="px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
              Device RAM: <strong>~{caps.deviceMemoryGb} GB</strong>
            </span>
          )}
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl border border-sky-500/30 bg-sky-500/10 text-xs text-sky-300">
          {notice}
        </div>
      )}

      {/* Engine Toggles & Routing Mode */}
      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-4">
        <h2 className="font-bold text-sm">Engine Routing &amp; Controls</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex items-start justify-between p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] cursor-pointer">
            <div className="space-y-1 pr-3">
              <div className="font-semibold text-sm flex items-center gap-1.5">
                <Cloud className="w-4 h-4 text-emerald-400" /> Gemini AI (Primary Cloud)
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Best reasoning quality via server-side Gemini API when online.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.geminiEnabled}
              onChange={(e) => updateSettings({ geminiEnabled: e.target.checked })}
              className="mt-1"
            />
          </label>

          <label className="flex items-start justify-between p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] cursor-pointer">
            <div className="space-y-1 pr-3">
              <div className="font-semibold text-sm flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-purple-400" /> Native Local AI (WebLLM)
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Runs privately on your GPU via WebGPU. Only downloads when you click Download.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.localAiEnabled}
              onChange={(e) => updateSettings({ localAiEnabled: e.target.checked })}
              className="mt-1"
            />
          </label>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5">Engine Selection Mode</label>
          <select
            value={settings.selectionMode}
            onChange={(e) => updateSettings({ selectionMode: e.target.value as AiSelectionMode })}
            className="w-full sm:w-80 px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm"
          >
            <option value="AUTO">Automatic (Gemini → Local AI → Knowledge Assistant)</option>
            <option value="GEMINI">Manual: Gemini Only (with Knowledge Fallback)</option>
            <option value="LOCAL_AI">Manual: Local AI (WebLLM)</option>
            <option value="KNOWLEDGE_ASSISTANT">Manual: Offline Knowledge Assistant</option>
          </select>
        </div>
      </div>

      {/* Local Model Management */}
      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-sm flex items-center gap-2">
            <Cpu className="w-4 h-4 text-purple-400" />
            <span>On-Device WebLLM Models</span>
          </h2>
          <span className="text-[11px] text-[var(--text-secondary)]">
            Stored locally in Browser Cache
          </span>
        </div>

        {!caps?.webGpuSupported && (
          <div className="p-3.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-xs text-amber-300 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              WebGPU is not available in this browser/environment. JavaPath will automatically use
              Gemini when online and the built-in Java Knowledge Assistant when offline.
            </span>
          </div>
        )}

        {downloadState?.active && (
          <div className="p-4 rounded-xl border border-purple-500/30 bg-purple-500/10 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>{downloadState.phase === "DOWNLOADING" ? "Downloading Model..." : "Loading into GPU..."}</span>
              <span>{downloadState.progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-[var(--bg-primary)] overflow-hidden">
              <div
                className="h-full bg-purple-500 transition-all"
                style={{ width: `${downloadState.progress}%` }}
              />
            </div>
            <div className="text-[11px] text-[var(--text-secondary)] truncate">{downloadState.text}</div>
          </div>
        )}

        <div className="space-y-3">
          {LOCAL_MODEL_OPTIONS.map((m) => {
            const isCached = Boolean(cachedModels[m.id]);
            const isSelected = settings.selectedLocalModelId === m.id;
            return (
              <div
                key={m.id}
                className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isSelected
                    ? "border-purple-500/50 bg-purple-500/5"
                    : "border-[var(--border-color)] bg-[var(--bg-secondary)]"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{m.label}</span>
                    <span className="px-2 py-0.5 rounded bg-[var(--bg-primary)] text-[11px] font-mono">
                      {m.sizeLabel}
                    </span>
                    {isCached && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Downloaded
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {m.description} (Min {m.minRamGb} GB RAM)
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!isSelected && (
                    <button
                      type="button"
                      onClick={() => updateSettings({ selectedLocalModelId: m.id })}
                      className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] text-xs hover:border-purple-400"
                    >
                      Select
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={!caps?.webGpuSupported || Boolean(downloadState?.active)}
                    onClick={() => handleDownloadModel(m.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white text-xs font-semibold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isCached ? "Load" : "Download"}</span>
                  </button>
                  {isCached && (
                    <button
                      type="button"
                      onClick={() => handleRemoveModel(m.id)}
                      className="p-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/15"
                      title="Remove downloaded model"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-[var(--text-secondary)]">
          <strong>Privacy &amp; Limitations:</strong> Local AI runs completely on your device and
          never uploads offline chats to Gemini. Compact local models are optimized for low memory
          and have simpler reasoning than cloud Gemini.
        </p>
      </div>

      {/* Offline Storage & Sync Actions */}
      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <Database className="w-4 h-4 text-sky-400" />
          <span>Local conversation history &amp; offline progress are cached in IndexedDB.</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleManualSync}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-color)] text-xs hover:border-sky-400"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Sync Offline Progress
          </button>
          <button
            type="button"
            onClick={handleClearHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/15 text-xs"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Local Chat History
          </button>
        </div>
      </div>
    </div>
  );
}
