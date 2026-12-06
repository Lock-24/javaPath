"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Cpu } from "lucide-react";
import { ALL_VISUALIZATIONS } from "@/data/visualizations";
import { VisualizerEngine } from "@/components/VisualizerEngine";

function VisualizationsContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || ALL_VISUALIZATIONS[0].id;
  const [selectedId, setSelectedId] = useState(initialId);
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const categories = ["ALL", ...Array.from(new Set(ALL_VISUALIZATIONS.map((v) => v.category)))];
  const filtered =
    categoryFilter === "ALL"
      ? ALL_VISUALIZATIONS
      : ALL_VISUALIZATIONS.filter((v) => v.category === categoryFilter);

  const activeScenario =
    ALL_VISUALIZATIONS.find((v) => v.id === selectedId) ?? ALL_VISUALIZATIONS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight flex items-center gap-3">
            <Cpu className="w-7 h-7 text-[var(--accent-primary)]" />
            <span>Interactive Java Visualization Lab</span>
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Step through JVM memory, stack frames, String pool, OOP dispatch, and thread synchronization.
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
              categoryFilter === cat
                ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                : "border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Scenario Picker */}
        <div className="xl:col-span-1 space-y-2 max-h-[600px] overflow-y-auto pr-1">
          {filtered.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setSelectedId(v.id)}
              className={`w-full text-left p-3.5 rounded-xl border transition ${
                v.id === activeScenario.id
                  ? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
                  : "border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)]/40"
              }`}
            >
              <div className="text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                {v.category}
              </div>
              <div className="text-sm font-semibold mt-0.5">{v.title}</div>
            </button>
          ))}
        </div>

        {/* Active Visualizer */}
        <div className="xl:col-span-3 space-y-3">
          <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
            <h2 className="text-lg font-bold">{activeScenario.title}</h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{activeScenario.description}</p>
          </div>
          <VisualizerEngine scenario={activeScenario} />
        </div>
      </div>
    </div>
  );
}

export default function VisualizationsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[var(--text-secondary)]">Loading Visualization Lab...</div>}>
      <VisualizationsContent />
    </Suspense>
  );
}
