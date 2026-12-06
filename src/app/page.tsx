"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Code2,
  Bot,
  Cpu,
  Terminal,
  BarChart3,
  Layers,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Lightbulb,
  WifiOff,
} from "lucide-react";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { PublicNavbar } from "@/components/landing/PublicNavbar";
import { Hero3DScene } from "@/components/landing/Hero3DScene";
import { useAuth } from "@/components/AuthProvider";

const FEATURES = [
  {
    title: "Guided Learning",
    desc: "Follow a structured Java roadmap, understand concepts, and progress step by step.",
    icon: Compass,
  },
  {
    title: "Practice Mode",
    desc: "Practice Java problems at your own pace with different topics and difficulty levels.",
    icon: Code2,
  },
  {
    title: "AI Java Tutor",
    desc: "Get help understanding concepts, debugging code, and learning through explanations.",
    icon: Bot,
  },
  {
    title: "Interactive Visualizer",
    desc: "See how Java works through interactive visual explanations of programming concepts.",
    icon: Cpu,
  },
  {
    title: "Coding Workspace",
    desc: "Write, execute, test, and improve your Java programs in one integrated environment.",
    icon: Terminal,
  },
  {
    title: "Progress Tracking",
    desc: "Track your learning journey, identify weak areas, and monitor your improvement.",
    icon: BarChart3,
  },
];

const HIGHLIGHTS = [
  { label: "14 Java Learning Modules", icon: Layers },
  { label: "Guided Learning", icon: Compass },
  { label: "Hands-on Coding", icon: Terminal },
  { label: "AI-Powered Assistance", icon: Bot },
  { label: "Interactive Visualizations", icon: Cpu },
];

export default function PublicLandingPage() {
  const { user } = useAuth();
  const authenticated = Boolean(user);

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <PublicNavbar authenticated={authenticated} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm text-xs font-semibold text-[var(--accent-primary)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Learn Java. Practice Daily. Master Programming.</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
                Your Journey to Master Java Starts Here.
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-xl">
                Learn Java step by step, practice with real coding challenges, visualize complex
                concepts, and build the confidence to become a better programmer.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={authenticated ? "/dashboard" : "/signup"}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl jp-btn-primary text-sm font-semibold shadow-sm"
                >
                  <span>{authenticated ? "Go to Dashboard" : "Start Learning Free"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)] text-sm font-semibold transition"
                >
                  <span>Explore the Platform</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Hero3DScene />
            </div>
          </div>
        </section>

        {/* PLATFORM HIGHLIGHTS BAR */}
        <section className="border-y border-[var(--border-color)] bg-[var(--bg-card)]/75 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-wrap items-center justify-center lg:justify-between gap-4">
              {HIGHLIGHTS.map((h) => {
                const Icon = h.icon;
                return (
                  <div key={h.label} className="flex items-center gap-2.5 text-sm font-medium">
                    <div className="p-2 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span>{h.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FEATURES SHOWCASE */}
        <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Platform Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Everything You Need to Learn Java.
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Built as an integrated ecosystem where lessons, coding practice, visualizations, and
              AI guidance reinforce one another.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="p-7 rounded-2xl jp-card jp-card-hover flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold">{f.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* JAVA LEARNING ROADMAP PREVIEW (ALL 14 MODULES) */}
        <section
          id="roadmap"
          className="border-y border-[var(--border-color)] bg-[var(--bg-card)]/70 py-20 lg:py-28"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  Complete 14-Module Syllabus
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                  From First Program to Multithreaded Java.
                </h2>
                <p className="text-base text-[var(--text-secondary)]">
                  Every module breaks down into focused chapters, interactive lessons, visualizations,
                  and coding challenges.
                </p>
              </div>
              <Link
                href={authenticated ? "/learn" : "/roadmap"}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl jp-btn-primary text-sm font-semibold shrink-0"
              >
                <span>Explore Java Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {CURRICULUM_MODULES.map((m) => (
                <div
                  key={m.id}
                  className="p-5 rounded-2xl jp-card jp-card-hover flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono font-bold text-[var(--accent-primary)]">
                      MODULE {String(m.number).padStart(2, "0")}
                    </span>
                    <h3 className="font-semibold text-base">{m.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)] pt-2 border-t border-[var(--border-color)]">
                    {m.chapters.flatMap((c) => c.topics).length} topics
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW JAVAPATH WORKS */}
        <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              How JavaPath Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              A clear loop designed for mastery.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl jp-card space-y-4 relative overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono font-bold text-[var(--accent-primary)]">01 • LEARN</div>
              <h3 className="text-xl font-semibold">Learn</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Understand Java concepts through structured lessons, line-by-line code breakdowns,
                and interactive JVM memory visualizations.
              </p>
            </div>

            <div className="p-7 rounded-2xl jp-card space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-[var(--success)] flex items-center justify-center">
                <Terminal className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono font-bold text-[var(--success)]">02 • PRACTICE</div>
              <h3 className="text-xl font-semibold">Practice</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Solve MCQs, output predictions, debugging tasks, and real Java programs inside an
                isolated `javac` sandbox with test-case validation.
              </p>
            </div>

            <div className="p-7 rounded-2xl jp-card space-y-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[var(--warning)] flex items-center justify-center">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono font-bold text-[var(--warning)]">03 • IMPROVE</div>
              <h3 className="text-xl font-semibold">Improve</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Track accuracy, revise weak topics in the Revision Center, take timed mock tests,
                and build daily coding consistency.
              </p>
            </div>
          </div>
        </section>

        {/* AI LEARNING EXPERIENCE SHOWCASE (SIMULATED PRODUCT PREVIEW) */}
        <section className="border-y border-[var(--border-color)] bg-[var(--bg-card)]/75 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] text-xs font-semibold">
                <Bot className="w-3.5 h-3.5" />
                <span>Product Preview • Hybrid AI Tutor</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Guidance that teaches—never spoils.
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Powered by Gemini AI when online, on-device WebLLM when offline, and a built-in
                Java Knowledge Assistant fallback.
              </p>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0" />
                  <span>Progressive 3-stage hints without revealing full solutions</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0" />
                  <span>Instant compiler &amp; runtime error explanations</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <WifiOff className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  <span>Works offline with browser WebGPU &amp; cached Java reference</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl jp-card overflow-hidden shadow-lg">
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <Bot className="w-4 h-4 text-[var(--accent-primary)]" />
                    <span>AI Java Tutor — Simulated Preview</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-[var(--success)] text-[10px] font-semibold">
                    Gemini + Local AI Ready
                  </span>
                </div>

                <div className="p-5 space-y-4 text-sm bg-[var(--bg-primary)]/50">
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl px-4 py-2.5 bg-[#635BFF] text-white">
                      Why does `a == b` return false for my two Strings even though both say &quot;Java&quot;?
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="max-w-[90%] rounded-2xl px-4 py-3 jp-card space-y-2">
                      <div className="text-xs font-semibold text-[var(--accent-primary)] flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5" /> Conceptual Explanation
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        `==` compares object memory references, while `.equals()` compares the actual
                        characters inside the Strings.
                      </p>
                      <pre className="p-3 rounded-xl bg-[#0d1117] text-slate-100 text-xs font-mono">
{`String s1 = new String("Java");
String s2 = "Java";
System.out.println(s1.equals(s2)); // true`}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="rounded-3xl jp-card p-8 sm:p-12 lg:p-16 text-center space-y-6 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="mx-auto w-14 h-14 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center font-mono font-bold text-lg"
            >
              {"{ }"}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
              Stop Just Learning. Start Building.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
              Your Java learning journey begins with one step. Learn concepts, solve problems, and
              become a confident programmer.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href={authenticated ? "/dashboard" : "/signup"}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl jp-btn-primary text-sm font-semibold shadow-sm"
              >
                <span>{authenticated ? "Enter Dashboard" : "Get Started Free"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              {!authenticated && (
                <Link
                  href="/signin"
                  className="px-7 py-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)] text-sm font-semibold transition"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[var(--border-color)] bg-[var(--bg-card)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div className="space-y-3 max-w-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#635BFF] flex items-center justify-center font-bold text-white text-sm">
                  J
                </div>
                <span className="font-bold text-base">JavaPath</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Learn Java. Practice Daily. Master Programming. An interactive ecosystem for
                structured Java mastery.
              </p>
            </div>

            <div className="flex flex-wrap gap-8 text-xs text-[var(--text-secondary)]">
              <div className="space-y-2">
                <div className="font-semibold text-[var(--text-primary)]">Platform</div>
                <a href="#top" className="block hover:text-[var(--text-primary)]">Home</a>
                <a href="#features" className="block hover:text-[var(--text-primary)]">Features</a>
                <Link href="/roadmap" className="block hover:text-[var(--text-primary)]">Java Roadmap</Link>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-[var(--text-primary)]">Account</div>
                <Link href="/signin" className="block hover:text-[var(--text-primary)]">Sign In</Link>
                <Link href="/signup" className="block hover:text-[var(--text-primary)]">Get Started</Link>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-[var(--text-primary)]">Legal</div>
                <Link href="/privacy" className="block hover:text-[var(--text-primary)]">Privacy Policy</Link>
                <Link href="/terms" className="block hover:text-[var(--text-primary)]">Terms of Service</Link>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--border-color)] text-xs text-[var(--text-secondary)]">
            © {new Date().getFullYear()} JavaPath. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
