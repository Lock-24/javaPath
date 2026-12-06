import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen max-w-3xl mx-auto px-4 py-14 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
      <div className="p-8 rounded-2xl jp-card space-y-4">
        <h1 className="text-2xl font-semibold">Terms of Service</h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          JavaPath is an educational platform for learning Java programming. All code executed in
          the online Java compiler runs inside an isolated sandbox with strict resource and
          security policies; attempting to bypass sandbox restrictions is prohibited.
        </p>
      </div>
    </div>
  );
}
