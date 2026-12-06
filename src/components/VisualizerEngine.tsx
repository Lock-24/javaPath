"use client";

import React, { useEffect, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, RotateCcw, Cpu, Terminal } from "lucide-react";
import type { VisualizationScenario } from "@/types";

export function VisualizerEngine({ scenario }: { scenario: VisualizationScenario }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [scenario.id]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= scenario.steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStepIdx((prev) => Math.min(scenario.steps.length - 1, prev + 1));
    }, Math.round(1600 / speed));
    return () => clearTimeout(timer);
  }, [playing, stepIdx, speed, scenario.steps.length]);

  const currentStep = scenario.steps[stepIdx] ?? scenario.steps[0];
  const codeLines = scenario.code.split("\n");

  const threadBadgeColor = (state: string) => {
    switch (state) {
      case "NEW":
        return "bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30";
      case "RUNNABLE":
      case "RUNNING":
        return "bg-emerald-500/15 text-[var(--success)] border-emerald-500/30";
      case "BLOCKED":
        return "bg-red-500/15 text-[var(--error)] border-red-500/30";
      case "WAITING":
      case "TIMED_WAITING":
        return "bg-amber-500/15 text-[var(--warning)] border-amber-500/30";
      default:
        return "bg-[var(--accent-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/30";
    }
  };

  return (
    <div className="space-y-5">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl jp-card">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            title="Reset"
            className="p-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)] transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            disabled={stepIdx === 0}
            title="Previous Step"
            className="p-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] disabled:opacity-40 hover:border-[var(--accent-primary)] transition"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl jp-btn-primary text-sm font-semibold"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(scenario.steps.length - 1, s + 1));
            }}
            disabled={stepIdx >= scenario.steps.length - 1}
            title="Next Step"
            className="p-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] disabled:opacity-40 hover:border-[var(--accent-primary)] transition"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[var(--text-secondary)]">
            Step <strong className="text-[var(--text-primary)]">{stepIdx + 1}</strong> /{" "}
            {scenario.steps.length}
          </span>
          <div className="flex items-center gap-1 text-xs">
            {[0.5, 1, 1.5, 2].map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpeed(sp)}
                className={`px-2.5 py-1 rounded-lg border transition ${
                  speed === sp
                    ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                    : "border-[var(--border-color)] text-[var(--text-secondary)]"
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step Explanation Panel */}
      <div className="p-5 rounded-2xl border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)]">
        <div className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-primary)] mb-1">
          Step {currentStep.stepNumber}: {currentStep.title}
        </div>
        <p className="text-sm leading-relaxed">{currentStep.explanation}</p>
      </div>

      {/* Split View: Dark Java Code Panel + Large Visualization Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 rounded-2xl border border-[#242938] bg-[#0d1117] overflow-hidden">
          <div className="px-4 py-3 border-b border-[#242938] text-xs font-semibold text-slate-400 flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-[#7c74ff]" />
            <span>Java Execution Trace</span>
          </div>
          <div className="p-3 font-mono text-xs sm:text-sm overflow-x-auto space-y-0.5">
            {codeLines.map((line, i) => {
              const lineNum = i + 1;
              const active = lineNum === currentStep.activeLine;
              return (
                <div
                  key={i}
                  className={`flex items-center gap-3 px-2.5 py-1 rounded-lg transition ${
                    active
                      ? "bg-[#635BFF]/25 border-l-2 border-[#7c74ff] text-white"
                      : "text-slate-300"
                  }`}
                >
                  <span className="w-6 text-right text-slate-500 select-none shrink-0">
                    {lineNum}
                  </span>
                  <pre className="whitespace-pre">{line || " "}</pre>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl jp-card p-6 space-y-5">
          {currentStep.stackFrames && currentStep.stackFrames.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-2.5">
                JVM Call Stack
              </div>
              <div className="space-y-2.5">
                {currentStep.stackFrames.map((frame, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3.5"
                  >
                    <div className="text-xs font-mono font-bold text-[var(--accent-primary)] mb-2">
                      {frame.method}
                    </div>
                    {frame.variables.length === 0 ? (
                      <div className="text-xs text-[var(--text-secondary)] italic">
                        No local variables
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {frame.variables.map((v, vi) => (
                          <div
                            key={vi}
                            className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-mono transition ${
                              v.highlight
                                ? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
                                : "border-[var(--border-color)] bg-[var(--bg-card)]"
                            }`}
                          >
                            <span className="text-[var(--text-secondary)]">
                              {v.type} <strong className="text-[var(--text-primary)]">{v.name}</strong>
                            </span>
                            <span className="text-[var(--success)] font-semibold">{v.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep.heapObjects && currentStep.heapObjects.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--success)] mb-2.5">
                Heap Memory
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentStep.heapObjects.map((obj) => (
                  <div
                    key={obj.id}
                    className={`rounded-xl border p-3.5 transition ${
                      obj.highlight
                        ? "border-[var(--success)] bg-emerald-500/5"
                        : "border-[var(--border-color)] bg-[var(--bg-secondary)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold">{obj.label}</span>
                      <span className="font-mono text-[var(--text-secondary)]">{obj.id}</span>
                    </div>
                    <div className="space-y-1">
                      {obj.fields.map((f, fi) => (
                        <div key={fi} className="flex justify-between text-xs font-mono">
                          <span className="text-[var(--text-secondary)]">{f.name}:</span>
                          <span className="font-semibold text-[var(--accent-primary)]">{f.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep.arrayCells && currentStep.arrayCells.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-2.5">
                Array Structure
              </div>
              <div className="space-y-3">
                {currentStep.arrayCells.map((arr, ai) => (
                  <div key={ai}>
                    <div className="text-xs font-mono font-semibold mb-1.5">{arr.name}</div>
                    <div className="flex flex-wrap gap-2">
                      {arr.cells.map((cell, ci) => (
                        <div
                          key={ci}
                          className={`min-w-[60px] rounded-xl border p-2.5 text-center font-mono transition ${
                            cell.active
                              ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] scale-105"
                              : "border-[var(--border-color)] bg-[var(--bg-secondary)]"
                          }`}
                        >
                          <div className="text-[10px] text-[var(--text-secondary)]">[{cell.index}]</div>
                          <div className="text-sm font-bold mt-0.5">{cell.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep.stringPool && currentStep.stringPool.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--warning)] mb-2.5">
                String Constant Pool &amp; Heap
              </div>
              <div className="space-y-2">
                {currentStep.stringPool.map((sp, si) => (
                  <div
                    key={si}
                    className={`flex items-center justify-between p-3 rounded-xl border font-mono text-xs ${
                      sp.active
                        ? "border-[var(--warning)] bg-amber-500/10"
                        : "border-[var(--border-color)] bg-[var(--bg-secondary)]"
                    }`}
                  >
                    <div>
                      <span className="font-bold">{sp.literal}</span>
                      <span className="ml-2 text-[var(--text-secondary)]">{sp.address}</span>
                    </div>
                    <div className="flex gap-1">
                      {sp.refs.map((r) => (
                        <span
                          key={r}
                          className="px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep.threads && currentStep.threads.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-2.5">
                Thread States
              </div>
              <div className="space-y-2">
                {currentStep.threads.map((t, ti) => (
                  <div
                    key={ti}
                    className="flex items-center justify-between p-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs"
                  >
                    <div>
                      <div className="font-semibold">{t.name}</div>
                      <div className="text-[var(--text-secondary)]">{t.note}</div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full border font-mono font-semibold ${threadBadgeColor(
                        t.state
                      )}`}
                    >
                      {t.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep.consoleOutput !== undefined && (
            <div className="rounded-xl border border-[#242938] bg-[#0d1117] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
                <Terminal className="w-3 h-3 text-emerald-400" />
                <span>Console Output</span>
              </div>
              <pre className="text-xs font-mono text-emerald-400 whitespace-pre-wrap">
                {currentStep.consoleOutput}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
