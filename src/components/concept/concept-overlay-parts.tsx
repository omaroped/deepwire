"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCatalog } from "@/components/platform/catalog-provider";
import { moduleOfConcept } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";

/* Overlay sub-components extracted from concept-overlay.tsx (file-size ratchet, W6-P6.1 barrel pattern). */

/* ---------- prev/next bar ---------- */

export function ConceptNav({
  lang,
  dict,
  prev,
  next,
  onNavigate,
}: {
  lang: "ar" | "en";
  dict: ReturnType<typeof useCatalog>["ui"];
  prev?: { id: string; title: string };
  next?: { id: string; title: string };
  onNavigate: (id: string) => void;
}) {
  return (
    <div className="mt-14 grid grid-cols-2 gap-3">
      {prev ? (
        <button
          onClick={() => onNavigate(prev.id)}
          aria-label={`${dict.common.previous}: ${prev.title}`}
          className="group flex items-center gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 text-start transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
        >
          <ChevronRight className="h-5 w-5 shrink-0 text-[var(--ink-3)] transition-colors group-hover:text-[var(--accent)] rtl:-scale-x-100" />
          <span className="min-w-0">
            <span className="block text-xs text-[var(--ink-3)]">{dict.common.previous}</span>
            <span className="block truncate text-sm font-bold text-[var(--ink)]">{prev.title}</span>
          </span>
        </button>
      ) : (
        <span />
      )}
      {next ? (
        <button
          onClick={() => onNavigate(next.id)}
          aria-label={`${dict.common.next}: ${next.title}`}
          className="group flex items-center justify-end gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 text-end transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
        >
          <span className="min-w-0">
            <span className="block text-xs text-[var(--ink-3)]">{dict.common.next}</span>
            <span className="block truncate text-sm font-bold text-[var(--ink)]">{next.title}</span>
          </span>
          <ChevronLeft className="h-5 w-5 shrink-0 text-[var(--ink-3)] transition-colors group-hover:text-[var(--accent)] rtl:-scale-x-100" />
        </button>
      ) : (
        <span className="flex items-center justify-end">
          <span className="rounded-2xl border border-dashed border-[var(--hairline)] px-4 py-3 text-xs text-[var(--ink-3)]">
            {dict.concept.lastInModule}
          </span>
        </span>
      )}
    </div>
  );
}

type OverlayDict = ReturnType<typeof useCatalog>["ui"];

/* ---------- not-found shell ---------- */

export function ConceptNotFound({ d, onClose }: { d: OverlayDict; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[var(--bg)] p-6">
    <p className="text-lg text-[var(--ink-2)]">{d.concept.notFound}</p>
    <button onClick={onClose} className="mt-4 rounded-full bg-[var(--accent)] px-6 py-2.5 font-bold text-[var(--accent-on)]">
      {d.common.close}
    </button>
    </div>
  );
}

/* ---------- per-concept chunk still loading: honest loading shell ---------- */

export function ConceptLoadingShell({
  d,
  lang,
  seed,
  conceptModule,
}: {
  d: OverlayDict;
  lang: "ar" | "en";
  seed: (typeof CONCEPT_SEEDS)[string];
  conceptModule: ReturnType<typeof moduleOfConcept>;
}) {
  return (
    <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25 }}
    className="concept-overlay-dialog fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)]"
    role="dialog"
    aria-modal="true"
    aria-label={seed.title}
  >
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center gap-6 px-4">
      <div className="flex items-center gap-3">
        <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: conceptModule ? `var(${conceptModule.accentVar})` : "var(--cta-bg)" }}>
          {conceptModule ? (lang === "ar" ? conceptModule.title : conceptModule.titleEn) : ""}
        </span>
        <h1 className="font-serif text-lg font-bold text-[var(--ink)] sm:text-xl">{lang === "ar" ? seed.title : seed.titleEn}</h1>
      </div>
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--hairline)] border-t-[var(--accent)]" aria-hidden="true" />
      <p className="text-sm text-[var(--ink-3)]">{d.concept.preparing}</p>
    </div>
    </motion.div>
  );
}
