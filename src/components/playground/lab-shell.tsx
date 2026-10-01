"use client";

/* ============================================================
   M77 — Lab Shell: the full-screen playground surface.
   Chrome only (sticky header, window frame, related-concept
   bridge, Esc-close, scroll lock). The workbench itself is the
   lab component mounted as children — the audit probe mounts
   workbenches WITHOUT this shell so audits measure the lab
   geometry, not the chrome.
   ============================================================ */

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { X, Beaker, ArrowLeft } from "lucide-react";
import type { Lang } from "@/lib/i18n/dictionaries";
import { dict } from "@/lib/i18n/dictionaries";
import type { LabId } from "@/lib/playground/types";
import { useFocusTrap } from "@/hooks/useFocusTrap";

export interface RelatedConcept {
  conceptId: string;
  title: string;
}

export function LabShell({
  labId,
  lang,
  moduleId,
  title,
  tagline,
  related,
  relatedLabel,
  onClose,
  onOpenConcept,
  children,
}: {
  labId: LabId;
  lang: Lang;
  moduleId: "networking" | "robotics" | "python";
  title: string;
  tagline: string;
  related: RelatedConcept[];
  relatedLabel: string;
  onClose: () => void;
  onOpenConcept: (conceptId: string) => void;
  children: React.ReactNode;
}) {
  const d = dict(lang);
  const accentVar = `var(--mod-${moduleId})`;

  /* P04-B1 — the shell declares aria-modal but never trapped focus
     (the old comment was the only "trap"). Real Tab/Shift+Tab cycling
     + focus restore now; Esc stays on the guarded window handler below. */
  const trapRef = useFocusTrap<HTMLDivElement>(true);

  /* Esc close (input fields keep their keys) */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (document.querySelector('[data-state="open"][role="dialog"]')) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <motion.div
      ref={trapRef}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)] outline-none"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-4 sm:px-6">
        {/* header */}
        <div className="sticky top-0 z-20 -mx-4 mb-5 flex items-center justify-between gap-3 bg-[var(--bg)]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="shrink-0 rounded-full px-3 py-1 text-xs font-bold text-white"
              style={{ background: accentVar }}
            >
              {d.nav[moduleId]}
            </span>
            <h1 className="truncate font-serif text-lg font-bold text-[var(--ink)] sm:text-xl">{title}</h1>
          </div>
          <button
            onClick={onClose}
            aria-label={d.common.close}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* tagline */}
        <p className="mb-5 max-w-3xl text-sm leading-relaxed text-[var(--ink-2)]">{tagline}</p>

        {/* the workbench */}
        {children}

        {/* related concepts bridge */}
        {related.length ? (
          <div className="mt-10">
            <h2 className="mb-3 text-sm font-bold text-[var(--ink)]">{relatedLabel}</h2>
            <div className="flex flex-wrap gap-2.5">
              {related.map((r) => (
                <button
                  key={r.conceptId}
                  onClick={() => onOpenConcept(r.conceptId)}
                  className="group inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--card)] px-4 py-2 text-xs font-bold text-[var(--ink-2)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--ink)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[var(--ink-3)] transition-colors group-hover:text-[var(--accent)] rtl:-scale-x-100" />
                  {r.title}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

/* ---------- the lab window frame (terminal-style, sandbox badge) ---------- */

export function LabFrame({ url, badge, children }: { url: string; badge: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)] shadow-sm">
      <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-4 py-2.5" dir="ltr">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[var(--accent)] opacity-90" />
          <span className="h-3 w-3 rounded-full bg-[var(--net-amber)] opacity-90" />
          <span className="h-3 w-3 rounded-full bg-[var(--net-green)] opacity-90" />
        </div>
        <div className="min-w-0 flex-1 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5">
          <span className="block truncate font-mono text-xs text-[var(--ink-2)]" dir="ltr">
            {url}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5" dir="rtl">
          <Beaker className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
          <span className="text-[11px] font-bold text-[var(--accent-deep)]">{badge}</span>
        </div>
      </div>
      <div className="bg-[var(--panel)] p-2 sm:p-3">{children}</div>
    </div>
  );
}
