"use client";

/* Terminal frame narration/loop panels + StepFade (split from terminal-frame.tsx, W6-P6.1 file-size ratchet; barrel re-export from the original path). */

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { GuidedStep } from "@/content/types";
import { useStepMorph } from "@/components/animations/morph";

/* ---------- narration panel (sticky, aria-live) ---------- */

export function NarrationPanel({
  step,
  dict,
  stepIndex,
  total,
}: {
  step: GuidedStep | undefined;
  dict: Dictionary;
  stepIndex: number;
  total: number;
}) {
  /* §7 T4 (D3): the panel runs its own morph clock — while the stage
     morphs, the PREVIOUS caption stays; the new one appears when the
     morph ends, highlighted for 1 s. */
  const m = useStepMorph(stepIndex);
  const [shown, setShown] = useState(step);
  useEffect(() => {
    if (!m.active) setShown(step);
  }, [m.active, step]);
  /* RB-STA-BAND class B (w2c5, ORDERS 16:00): the card's visible band
     ended MID-LINE of the narration prose — a 1.5 px sliver of the
     next line @390, ~10 px @360 — the paragraph read as cut
     mid-sentence (EN s1/s3, every lang @360). "Make it fit or
     scroll": the flow (narration + label) now clips ITSELF at a
     WHOLE-LINE boundary of the band (floor(band − flowTop) / lh
     whole lines) and scrolls inside it — the cut is a clean line
     edge and the full prose stays reachable by scrolling the flow.
     Layout only: no text, size, or docked-cap change; the d18-fit F3
     count holds (5 whole lines @390 ≥ 4, 3 @360 ≥ 3 — the aria-live
     paragraph keeps its layout box, only the paint clips). */
  const cardRef = useRef<HTMLDivElement | null>(null);
  const flowRef = useRef<HTMLDivElement | null>(null);
  const paraRef = useRef<HTMLParagraphElement | null>(null);
  const [clampPx, setClampPx] = useState<number | null>(null);
  useEffect(() => {
    const measure = () => {
      const card = cardRef.current;
      const flow = flowRef.current;
      const para = paraRef.current;
      if (!card || !flow || !para) return;
      const lh = parseFloat(getComputedStyle(para).lineHeight);
      if (!(lh > 0)) return;
      const cardB = card.getBoundingClientRect().bottom;
      const flowT = flow.getBoundingClientRect().top;
      const paraT = para.getBoundingClientRect().top;
      const room = cardB - paraT;
      if (!(room > 0)) return;
      /* whole PARAGRAPH lines: the flow keeps the para's own top
         offset (mt-2) and clips k × lh below the para's first line —
         clamping from the flow's top would land the edge mid-line */
      const next = (paraT - flowT) + Math.max(1, Math.floor(room / lh)) * lh;
      setClampPx((prev) => (prev != null && Math.abs(prev - next) < 1 ? prev : next));
    };
    measure();
    const t = window.setTimeout(measure, 700); /* late fonts/layout settle */
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, []);
  return (
    <div ref={cardRef} className="dw-narr-card rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4">
      {/* P10-B1 (Q6.4, axe heading-order): h2, not h3 — the overlay's visible
          heading run starts at h1 (concept title in the header) and this panel
          is its first child section; h3 skipped a level. */}
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-serif text-lg font-bold text-[var(--ink)]">{shown ? shown.title : ""}</h2>
        <span className="shrink-0 font-mono text-xs text-[var(--ink-3)]" aria-hidden="true">
          {stepIndex + 1}/{total}
        </span>
      </div>
      <div
        ref={flowRef}
        className="dw-narr-flow"
        style={clampPx != null ? { maxHeight: clampPx, overflowY: "auto", overscrollBehavior: "contain" } : undefined}
      >
        <p
          ref={paraRef}
          key={shown ? shown.id : "empty"}
          aria-live="polite"
          className={`mt-2 text-[15px] leading-[1.9] text-[var(--ink-2)]${m.active ? "" : " narration-fresh"}`}
        >
          {shown ? shown.narration : ""}
        </p>
        <p className="mt-2 text-xs text-[var(--ink-3)]">{dict.concept.narration}</p>
      </div>
    </div>
  );
}

/* ---------- loop-mode description panel ---------- */

export function LoopPanel({ desc, live }: { desc: string; live: string }) {
  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--net-green)] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--net-green)]" />
        </span>
        <span className="text-sm font-bold text-[var(--ink)]">{live}</span>
      </div>
      {/* w7 (A11Y lane, FINISH-LINE §7): the loop's text description is a
          live region — a screen reader announces what the ambient loop
          depicts just like the guided narration panel does. The description
          is per-concept (AmbientSceneEntry.desc) and stable while the loop
          runs; the polite region also announces any swap to a different
          loop description without a focus change. */}
      <p aria-live="polite" className="mt-2 text-[15px] leading-[1.9] text-[var(--ink-2)]">{desc}</p>
    </div>
  );
}

/* ---------- step transition wrapper ---------- */

export function StepFade({ stepKey, children }: { stepKey: string | number; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={stepKey}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
