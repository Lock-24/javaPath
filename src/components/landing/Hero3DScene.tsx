"use client";

import React, { useEffect, useState } from "react";

export function Hero3DScene() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[540px] mx-auto select-none"
      style={{ perspective: "1200px" }}
    >
      {/* Subtle ambient glow behind 3D scene */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-[#635BFF]/15 blur-3xl pointer-events-none"
      />

      {/* Connected glowing nodes SVG backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 400"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      >
        <line x1="70" y1="80" x2="210" y2="140" stroke="#635BFF" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="420" y1="70" x2="300" y2="140" stroke="#635BFF" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="90" y1="320" x2="210" y2="260" stroke="#16A34A" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="410" y1="310" x2="300" y2="260" stroke="#635BFF" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="70" cy="80" r="4" fill="#635BFF" />
        <circle cx="420" cy="70" r="4" fill="#635BFF" />
        <circle cx="90" cy="320" r="4" fill="#16A34A" />
        <circle cx="410" cy="310" r="4" fill="#635BFF" />
      </svg>

      {/* Main 3D Stage */}
      <div
        className="relative py-8 px-2 sm:px-6 transition-transform duration-300 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* Stylized 3D Laptop / Code Frame */}
        <div
          className="relative rounded-2xl border border-[#242938] bg-[#0d1117] shadow-2xl overflow-hidden"
          style={{
            transform: "translateZ(20px)",
            boxShadow:
              "0 25px 50px -12px rgba(23, 23, 23, 0.28), 0 0 0 1px rgba(99, 91, 255, 0.18)",
          }}
        >
          {/* Window Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#242938] bg-[#131722]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[11px] font-mono text-slate-400">Main.java — JVM Sandbox</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
              Compiled
            </span>
          </div>

          {/* Code */}
          <pre className="p-5 text-xs sm:text-[13px] font-mono leading-relaxed text-slate-200 overflow-x-auto">
            <code>
              <span className="text-purple-400">public class</span>{" "}
              <span className="text-amber-300">Main</span> {"{\n"}
              {"  "}
              <span className="text-purple-400">public static void</span>{" "}
              <span className="text-sky-400">main</span>(String[] args) {"{\n"}
              {"    "}
              <span className="text-slate-400">{"// Visualize • Compile • Master"}</span>
              {"\n"}
              {"    "}String path = <span className="text-emerald-400">&quot;JavaPath&quot;</span>;
              {"\n"}
              {"    "}
              <span className="text-purple-400">for</span> (
              <span className="text-purple-400">int</span> step ={" "}
              <span className="text-amber-300">1</span>; step &lt;={" "}
              <span className="text-amber-300">14</span>; step++) {"{\n"}
              {"      "}System.out.println(path +{" "}
              <span className="text-emerald-400">&quot; Module &quot;</span> + step);
              {"\n"}
              {"    }\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          {/* Laptop Base Lip */}
          <div className="h-2.5 bg-gradient-to-r from-[#1b2030] via-[#2c334a] to-[#1b2030] border-t border-[#2d3448]" />
        </div>

        {/* Floating 3D Element 1: JVM Stack Node */}
        <div
          className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl jp-card backdrop-blur bg-white/95 dark:bg-[#161a24]/95 shadow-lg absolute -top-2 -left-2 border border-[var(--border-color)]"
          style={{ transform: "translateZ(55px)" }}
        >
          <div className="w-7 h-7 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center font-mono text-xs font-bold">
            {"{ }"}
          </div>
          <div>
            <div className="text-[11px] font-semibold">Stack &amp; Heap</div>
            <div className="text-[10px] text-[var(--text-secondary)]">Live Memory Trace</div>
          </div>
        </div>

        {/* Floating 3D Element 2: Type Symbol Cube */}
        <div
          className="hidden sm:flex items-center gap-2 px-3.5 py-2.5 rounded-xl jp-card backdrop-blur bg-white/95 dark:bg-[#161a24]/95 shadow-lg absolute -top-3 right-0"
          style={{ transform: "translateZ(65px)" }}
        >
          <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-[var(--success)] flex items-center justify-center font-mono text-xs font-bold">
            &lt;T&gt;
          </div>
          <div>
            <div className="text-[11px] font-semibold">14 Modules</div>
            <div className="text-[10px] text-[var(--text-secondary)]">Zero to Threads</div>
          </div>
        </div>

        {/* Floating 3D Element 3: Test Result Badge */}
        <div
          className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl jp-card backdrop-blur bg-white/95 dark:bg-[#161a24]/95 shadow-lg absolute -bottom-2 right-4"
          style={{ transform: "translateZ(48px)" }}
        >
          <span className="w-2 h-2 rounded-full bg-[var(--success)]" />
          <span className="text-xs font-mono font-semibold">All Test Cases Passed</span>
        </div>
      </div>
    </div>
  );
}
