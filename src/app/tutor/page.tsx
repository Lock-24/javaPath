"use client";

import React from "react";
import { Bot, BookOpen, Code2, Sparkles } from "lucide-react";
import { AiTutorWidget } from "@/components/AiTutorWidget";

export default function TutorPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2.5">
          <Bot className="w-6 h-6 text-orange-400" />
          <span>AI Java Tutor</span>
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Dedicated server-side Java tutor for concepts, error diagnosis, and guided learning.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <BookOpen className="w-4 h-4 text-sky-400 mb-2" />
          <div className="font-semibold">General Learning Mode</div>
          <p className="text-[var(--text-secondary)] mt-1">
            Explains Java concepts using fresh examples separate from practice problems.
          </p>
        </div>
        <div className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <Code2 className="w-4 h-4 text-orange-400 mb-2" />
          <div className="font-semibold">Error & Code Walkthrough</div>
          <p className="text-[var(--text-secondary)] mt-1">
            Paste any compiler error or Java snippet inside Practice Mode for line-by-line help.
          </p>
        </div>
        <div className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <Sparkles className="w-4 h-4 text-emerald-400 mb-2" />
          <div className="font-semibold">No Spoiler Guarantee</div>
          <p className="text-[var(--text-secondary)] mt-1">
            Hints guide your thinking without dumping full solutions prematurely.
          </p>
        </div>
      </div>

      <AiTutorWidget defaultMode="GENERAL" />
    </div>
  );
}
