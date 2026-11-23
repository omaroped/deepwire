"use client";

/* Header labs menu (split from header.tsx, W6-P6.1 file-size ratchet; barrel re-export from the original path). */

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Bot, Network, Code2, Plane, FlaskConical, ChevronDown } from "lucide-react";
import { LAB_METAS } from "@/lib/playground/meta";
import type { LabId } from "@/lib/playground/types";
const LAB_ICONS = { network: Network, bot: Bot, code: Code2 } as const;

/* ---------- Hand-rolled labs menu (radix stays lazy) ---------- */

export function LabsMenu({
  lang,
  menuTitle,
  menuDesc,
  onOpenLab,
}: {
  lang: "ar" | "en";
  menuTitle: string;
  menuDesc: string;
  onOpenLab: (labId: LabId) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  /* click-outside + Esc (lightweight stand-in for Radix dismiss) */
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative hidden sm:block">
      <button
        /* w7 (A11Y lane): this is a disclosure popover, not an ARIA menu —
           role=menu promises Arrow-key navigation the widget doesn't have.
           Plain buttons in an expanded region are the truthful pattern. */
        aria-expanded={open}
        aria-label={menuTitle}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--card)] px-2.5 text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] sm:px-3"
      >
        <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden text-[13px] font-semibold sm:block">{menuTitle}</span>
        <ChevronDown
          className="hidden h-3 w-3 shrink-0 opacity-60 transition-transform sm:block"
          style={{ transform: open ? "rotate(180deg)" : undefined }}
          aria-hidden="true"
        />
      </button>
      {open ? (
        <div
          className="dw-pop-in absolute top-full z-50 mt-2 w-72 rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-1.5 shadow-xl end-0"
        >
          <p className="px-3 pb-1 pt-2 text-xs font-bold text-[var(--ink-3)]">{menuTitle}</p>
          {LAB_METAS.map((lab) => {
            const LabIcon = LAB_ICONS[lab.icon];
            return (
              <button
                key={lab.id}
                onClick={() => {
                  setOpen(false);
                  onOpenLab(lab.id);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-start transition-colors hover:bg-[var(--panel)]"
              >
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg"
                  style={{
                    background: `color-mix(in srgb, var(--mod-${lab.moduleId}) 12%, transparent)`,
                    color: `var(--mod-${lab.moduleId})`,
                  }}
                >
                  <LabIcon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-[var(--ink)]">{lab.title[lang]}</span>
                  <span className="block truncate text-[11px] leading-snug text-[var(--ink-3)]">{lab.tagline[lang]}</span>
                </span>
              </button>
            );
          })}
          <div className="mx-2.5 my-1.5 h-px bg-[var(--hairline)]" />
          <p className="px-3 pb-2 text-[10px] leading-relaxed text-[var(--ink-3)]">{menuDesc}</p>
        </div>
      ) : null}
    </div>
  );
}
