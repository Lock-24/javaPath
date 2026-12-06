import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen max-w-3xl mx-auto px-4 py-14 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
      <div className="p-8 rounded-2xl jp-card space-y-4">
        <h1 className="text-2xl font-semibold">Privacy Policy</h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          JavaPath stores your account profile, lesson completions, coding submissions, and
          bookmarks in the application database solely to persist your learning progress.
        </p>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          When using On-Device Local AI (WebLLM), conversations and model weights remain in your
          browser&apos;s IndexedDB and Cache Storage and are never automatically uploaded to cloud AI
          services.
        </p>
      </div>
    </div>
  );
}
