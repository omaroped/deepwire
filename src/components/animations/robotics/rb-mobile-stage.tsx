"use client";

/* ============================================================
   RB mobile stage — the SHARED phone-composition chrome for the
   robotics guided scenes (the accepted rb-slam / rb-sensors mobile
   pattern, generalized once so the fsm + see-think-act 390 redo
   can follow it without growing the six-concept file set).

   The pattern (D7, < 640 px): the stage keeps the desktop 960×540
   viewBox rendered full-width (≈ 358–366 px at 390 → scale ≈ 0.38),
   so in-svg text authored at ≥ 32 u renders ≥ 12 px; the teaching
   panel is a real HTML card stacked UNDER the stage at 12–16 CSS
   px (body 13, row labels 12 / values 14, titles 16). The steps
   are READ-ONLY (the stepper is app chrome): no interactive
   targets, so the 44 px tap law has no surface.

   Only the label-agnostic primitives live here. Each scene keeps
   its own -mobile barrel (header chrome + one importer line) and
   -mobile-steps file (views, layout, the five M-steps), exactly
   like the slam/sensors families.
   ============================================================ */

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { modTextSafe } from "../shared";
import { SCENE_EASE as EASE } from "../motion";

/* ---------- the shared stage: desktop viewBox, phone render ---------- */

export const STAGE_W = 960;
export const STAGE_H = 540;

/** the stage SVG: desktop viewBox, phone render (≈ 0.38 at 390) */
export function MStage({ ariaLabel, children }: { ariaLabel: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="block h-auto w-full" role="img" aria-label={ariaLabel}>
      {children}
    </svg>
  );
}

/** the stage backdrop: blank sheet + hairline frame */
export function StageBg() {
  return (
    <g>
      <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="var(--panel)" />
      <rect x={1.5} y={1.5} width={STAGE_W - 3} height={STAGE_H - 3} fill="none" stroke="var(--hairline)" strokeWidth={1.5} />
    </g>
  );
}

/* ---------- mobile chrome (the rb-ik/rb-slam stacked pattern) ---------- */

/** the teaching panel card — the scene's own caption card.
    dw-scene-cap: passive measurement marker (the D18-fit F6 and the
    D18-cap-occlusion laws); no behaviour of its own.

    D18 cap-occlusion (ORDERS 08:58, w0b): the r1 sticky band INSIDE
    the stage measured COVERING the scene on every MPanel composition
    (dns s3, tcp-udp s2, router-switch, the rb chips — the Director's
    systemic finding; born-red catalog in
    docs/evidence/D/D18-cap-occlusion/). The card now DOCKS BELOW THE
    STAGE: it portals to the end of the overlay's narration card — the
    side column sits below the stage column on the phone, so nothing
    of the scene can ever sit under the card, and the stage frame
    keeps its full r4 height (a slot inside the stage card would have
    pushed the 360 frame to ~90 px, under d18-fit F1's 120 px floor;
    re-splitting w7c's r4 reserve would have broken F3 or their wired
    law). Layout, never text: the panel's 12–16 px type and every
    authored viewBox unit are untouched. Surfaces without a narration
    card (desktop composition, loop mode) render the panel inline
    exactly as before. *-scene-mobile authors: keep using <MPanel>
    as-is — the docking is automatic. Announced to w5 (this file),
    w2c (networking scene laws), w3b (dns), w7c (r4 reserve). */
export function MPanel({ children, className, dockBeforePaint = false }: {
  children: ReactNode; className?: string; dockBeforePaint?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [narr, setNarr] = useState<HTMLElement | null>(
    () => !dockBeforePaint && typeof document !== "undefined" ? (document.querySelector(".concept-overlay-dialog .dw-narr-card") as HTMLElement | null) : null
  );
  /* The opted-in phone scenes resolve their own dialog after DOM commit,
     before the first paint. An inline card would overflow the 390 band. */
  useLayoutEffect(() => {
    if (!dockBeforePaint || narr) return;
    const dlg = hostRef.current?.closest(".concept-overlay-dialog");
    const target = dlg?.querySelector<HTMLElement>(".dw-narr-card");
    if (target) setNarr(target);
  }, [dockBeforePaint, narr]);
  useEffect(() => {
    if (!narr) {
      const dlg = hostRef.current?.closest(".concept-overlay-dialog");
      setNarr(dlg ? (dlg.querySelector(".dw-narr-card") as HTMLElement | null) : null);
    }
  }, [narr]);
  const body = (
    <motion.div
      ref={hostRef}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, ...EASE }}
      className={`dw-scene-cap ${className ?? "px-3 pb-3"}`}
    >
      <div className={`rounded-xl border border-[var(--hairline)] bg-[var(--card)] ${className ? "p-2.5" : "p-4"}`}>{children}</div>
    </motion.div>
  );
  return narr ? createPortal(body, narr) : body;
}

/** the step hint — body text at 13 px (Law 2 at phone width) */
export function MHint({ text }: { text: string }) {
  return (
    <p dir="auto" className="mb-3 text-[13px] leading-relaxed text-[var(--ink-2)]">
      {text}
    </p>
  );
}

/** one readout row: 12 px label / 14 px value */
export function MRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-[var(--hairline)] py-1.5 last:border-b-0">
      <span dir="auto" className="shrink-0 text-[12px] text-[var(--ink-3)]">
        {label}
      </span>
      <span dir="auto" className="font-mono text-[14px] font-bold" style={{ color: color ?? "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

/** a colour-keyed legend swatch (names live here, not over the map) */
export function MSwatch({ color, label }: { color: string; label: string }) {
  return (
    <span dir="auto" className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--ink-2)]">
      <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

/** a token pill in HTML (the Chip, for the panel lane) */
export function MPill({ label, color, className }: { label: string; color: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[12.5px] font-medium ${className ?? ""}`}
      style={{ borderColor: color, color: modTextSafe(color) }}
    >
      {label}
    </span>
  );
}

/** per-step props shared by every mobile step (labels typed per scene) */
export interface MStepProps<L> {
  labels: L;
  /** 0–1 progress inside the step — only the animated steps read it */
  stepT?: number;
}
