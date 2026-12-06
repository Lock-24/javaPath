"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Play, RotateCcw, Bookmark, Terminal } from "lucide-react";

const JavaEditor = dynamic(
  () => import("@/components/JavaEditor").then((m) => m.JavaEditor),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] rounded-xl border border-[#242938] bg-[#0d1117] animate-pulse" />
    ),
  }
);

const STARTER = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.hasNextLine() ? sc.nextLine() : "Developer";
        System.out.println("Hello, " + name + "! Java 26 Sandbox ready.");
    }
}`;

export default function CompilerPage() {
  const [code, setCode] = useState(STARTER);
  const [stdin, setStdin] = useState("JavaPath");
  const [running, setRunning] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [result, setResult] = useState<{
    stdout?: string;
    compilationError?: string | null;
    runtimeError?: string | null;
    executionTimeMs?: number;
  } | null>(null);

  async function handleRun() {
    if (running) return;
    setRunning(true);
    setResult(null);
    try {
      const res = await fetch("/api/compiler/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, stdin }),
      });
      setResult(await res.json());
    } finally {
      setRunning(false);
    }
  }

  async function saveSnippet() {
    await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        itemType: "SNIPPET",
        itemId: `snippet-${Date.now()}`,
        title: "Saved Java Sandbox Snippet",
        subtitle: "Compiler Playground",
        content: code,
      }),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  }

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2.5">
            <Terminal className="w-6 h-6 text-orange-400" />
            <span>Isolated Java Compiler Sandbox</span>
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            Compiles with `javac` and executes inside an isolated temporary directory with memory &amp; timeout limits.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={saveSnippet}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-xs font-medium hover:border-amber-500/40"
          >
            <Bookmark className="w-3.5 h-3.5 text-amber-400" />
            <span>{savedNotice ? "Saved to Library!" : "Save Snippet"}</span>
          </button>
          <button
            type="button"
            onClick={() => setCode(STARTER)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{running ? "Running..." : "Run Code"}</span>
          </button>
        </div>
      </div>

      <JavaEditor value={code} onChange={setCode} height="420px" onRunShortcut={handleRun} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <div className="text-xs font-semibold text-[var(--text-secondary)] mb-2">
            Standard Input (stdin)
          </div>
          <textarea
            rows={4}
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] font-mono text-xs"
          />
        </div>

        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[#0d1117] font-mono text-xs space-y-2">
          <div className="flex justify-between text-slate-400">
            <span>Output Console</span>
            {result?.executionTimeMs !== undefined && <span>{result.executionTimeMs} ms</span>}
          </div>
          {!result && <div className="text-slate-500">Click Run Code (or Ctrl/Cmd + Enter) to execute.</div>}
          {result?.compilationError && (
            <pre className="text-rose-400 whitespace-pre-wrap">{result.compilationError}</pre>
          )}
          {result?.runtimeError && (
            <pre className="text-rose-400 whitespace-pre-wrap">{result.runtimeError}</pre>
          )}
          {result?.stdout !== undefined && !result.compilationError && (
            <pre className="text-emerald-400 whitespace-pre-wrap">{result.stdout || "(no output)"}</pre>
          )}
        </div>
      </div>
    </div>
  );
}
