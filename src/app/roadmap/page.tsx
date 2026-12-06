import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { PublicNavbar } from "@/components/landing/PublicNavbar";

export default function PublicRoadmapPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicNavbar authenticated={false} />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Public Syllabus Preview
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Complete 14-Module Java Roadmap
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Inspect every module, chapter, and subtopic in JavaPath. Sign in or create a free
              account to study lessons, run code, and save your progress.
            </p>
          </div>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl jp-btn-primary text-sm font-semibold shrink-0"
          >
            <span>Start Learning Free</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-4">
          {CURRICULUM_MODULES.map((mod) => (
            <div key={mod.id} className="p-6 rounded-2xl jp-card space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] text-xs font-mono font-bold">
                    Module {String(mod.number).padStart(2, "0")}
                  </span>
                  <h2 className="text-lg font-semibold">{mod.title}</h2>
                </div>
                <span className="text-xs text-[var(--text-secondary)]">
                  ~{mod.estimatedHours} hrs
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">{mod.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {mod.chapters.flatMap((c) => c.topics).map((topic) => (
                  <div
                    key={topic.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] text-xs"
                  >
                    <span className="font-medium flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
                      <span>{topic.title}</span>
                    </span>
                    <span className="text-[10px] font-semibold text-[var(--text-secondary)]">
                      {topic.difficulty}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
