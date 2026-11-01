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

import type { ReactNode } from "react";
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

/** the teaching panel card, stacked under the stage (HTML, 12–16 px).
    dw-scene-cap: passive measurement marker (w0b, D18-fit F6 — the
    in-scene caption card law); no behaviour of its own. Announced. */
export function MPanel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, ...EASE }}
      className="dw-scene-cap px-3 pb-3"
    >
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4">{children}</div>
    </motion.div>
  );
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
