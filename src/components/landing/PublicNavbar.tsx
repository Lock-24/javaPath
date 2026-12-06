"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, ArrowRight } from "lucide-react";

export function PublicNavbar({ authenticated }: { authenticated: boolean }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = localStorage.getItem("javapath_theme") as "light" | "dark" | null;
    if (saved === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("javapath_theme", next);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-card)]/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-[#635BFF] flex items-center justify-center font-bold text-white shadow-sm">
            J
          </div>
          <span className="font-bold text-base tracking-tight">JavaPath</span>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]">
          <a href="#top" className="hover:text-[var(--text-primary)] transition">
            Home
          </a>
          <a href="#features" className="hover:text-[var(--text-primary)] transition">
            Features
          </a>
          <a href="#roadmap" className="hover:text-[var(--text-primary)] transition">
            Learning Roadmap
          </a>
          <a href="#about" className="hover:text-[var(--text-primary)] transition">
            About
          </a>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            title="Toggle theme"
            className="p-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {authenticated ? (
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl jp-btn-primary text-sm font-semibold shadow-sm"
            >
              <span>Enter Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <>
              <Link
                href="/signin"
                className="px-4 py-2 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 rounded-xl jp-btn-primary text-sm font-semibold shadow-sm"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-[var(--border-color)] text-[var(--text-secondary)]"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="p-2 rounded-xl border border-[var(--border-color)] text-[var(--text-secondary)]"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden border-t border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-4 space-y-3 text-sm">
          <a href="#top" onClick={() => setOpen(false)} className="block py-1 font-medium">
            Home
          </a>
          <a href="#features" onClick={() => setOpen(false)} className="block py-1 font-medium">
            Features
          </a>
          <a href="#roadmap" onClick={() => setOpen(false)} className="block py-1 font-medium">
            Learning Roadmap
          </a>
          <a href="#about" onClick={() => setOpen(false)} className="block py-1 font-medium">
            About
          </a>
          <div className="pt-2 border-t border-[var(--border-color)] flex flex-col gap-2">
            {authenticated ? (
              <Link
                href="/dashboard"
                className="w-full text-center py-2.5 rounded-xl jp-btn-primary font-semibold"
              >
                Enter Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/signin"
                  className="w-full text-center py-2 rounded-xl border border-[var(--border-color)] font-medium"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="w-full text-center py-2.5 rounded-xl jp-btn-primary font-semibold"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
