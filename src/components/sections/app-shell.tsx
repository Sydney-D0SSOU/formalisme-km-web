"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Brain, BookOpen, Question } from "@phosphor-icons/react";

const nav = [
  { href: "/", label: "Accueil" },
  { href: "/cours", label: "Cours" },
  { href: "/quiz", label: "Quiz" },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate min-h-full overflow-x-hidden bg-[color:var(--bg)] text-[color:var(--ink)]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -left-32 top-[-120px] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--primary-glow),transparent_62%)] blur-2xl"
          animate={{ y: [0, 18, 0], x: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-100px] top-[18%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_45%_40%,rgba(251,191,36,0.35),transparent_58%)] blur-2xl"
          animate={{ y: [0, -14, 0], x: [0, -12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,251,245,0.96),rgba(255,253,248,0.98))]" />
      </div>

      <header className="sticky top-0 z-20 border-b border-[color:var(--border)] bg-[color:var(--surface)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="group flex items-center gap-2 font-semibold tracking-tight text-[color:var(--ink)]"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,rgba(217,119,6,0.28),rgba(251,191,36,0.22))] shadow-[0_12px_40px_rgba(217,119,6,0.28)] ring-1 ring-white/80 transition-transform group-hover:-translate-y-0.5">
              <Brain className="h-6 w-6 text-[color:var(--primary)]" weight="duotone" />
            </span>
            <span className="hidden font-[family-name:var(--font-playfair)] text-lg font-bold sm:inline">
              Logik<span className="text-[color:var(--primary-deep)]">Amber</span>
            </span>
            <span className="font-[family-name:var(--font-playfair)] text-lg font-bold sm:hidden">
              Logik<span className="text-[color:var(--primary-deep)]">Amber</span>
            </span>
          </Link>
          <nav className="flex items-center gap-1 text-sm font-medium">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-[color:var(--muted)] transition-colors hover:bg-[color:var(--primary-wash)] hover:text-[color:var(--primary-deep)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-10 sm:px-6">
        {children}
      </main>

      <footer className="mt-auto border-t border-[color:var(--border)] bg-[color:var(--surface)]/70 py-6 text-center text-xs text-[color:var(--muted)]">
        TP — Gestion de projet informatique · Big Data & IA · Contenu pédagogique local (mocks)
      </footer>
    </div>
  );
}

export function NavHints() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-[color:var(--border)] bg-white/75 p-5 shadow-[0_18px_50px_rgba(217,119,6,0.1)] ring-1 ring-amber-100/80 backdrop-blur">
        <BookOpen className="mb-2 h-7 w-7 text-[color:var(--primary)]" weight="duotone" />
        <p className="font-semibold text-[color:var(--ink)]">Cours qui cliquent</p>
        <p className="mt-1 text-sm text-[color:var(--muted)]">
          Des modules courts, un fil narratif : tu captes vite, tu retiens mieux.
        </p>
      </div>
      <div className="rounded-2xl border border-[color:var(--border)] bg-white/75 p-5 shadow-[0_18px_50px_rgba(217,119,6,0.1)] ring-1 ring-amber-100/80 backdrop-blur">
        <Question className="mb-2 h-7 w-7 text-[color:var(--primary-deep)]" weight="duotone" />
        <p className="font-semibold text-[color:var(--ink)]">Quiz qui ferment le deal</p>
        <p className="mt-1 text-sm text-[color:var(--muted)]">
          Correction instantanée + explications rassurantes : tu progresses sans te punir.
        </p>
      </div>
    </div>
  );
}

