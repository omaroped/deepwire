"use client";

/* ============================================================
   Py-sets scene kit — shared glyphs & choreography helpers for
   the SETS guided scene. Imported by py-sets-scene.tsx ONLY
   (the ≤390-line ratchet split). Static geometry + dumb motion
   wrappers live here; all step choreography lives in the scene.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross } from "../shared";
import { SCENE_EASE as EASE } from "../motion";

/* ---------- deterministic math ---------- */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** float-derived geometry passes through q2 (ULP hydration law) */
export const q2 = (v: number) => Math.round(v * 100) / 100;

/* ---------- palette tokens (CSS vars only) ---------- */
export const ACC = "var(--mod-python)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";

/* ---------- the shared venn pair (union & intersection steps) ----------
   r=118, centers 160 apart (< 2r) — the circles genuinely overlap; the
   lens cusps sit at x=480, y=300±lh, and each lens edge is an arc OF one
   of the two circles (the real intersection region — no fake lens). */
export const VENN = {
  ax: 400, ay: 300, bx: 560, by: 300, r: 118, lx: 480,
  lh: q2(Math.sqrt(118 * 118 - 80 * 80)), /* 86.74 */
};

/* ---------- member dot (walker disc / seated member / venn member) ---------- */
export function ValueDot({ n, color, x = 0, y = 0, r = 16, glow }: {
  n: string; color: string; x?: number; y?: number; r?: number; glow?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={1.8} className={glow} />
      {n ? (
        <Lbl x={0} y={1} size={13} weight={700} anchor="middle" fill={color}>
          {n}
        </Lbl>
      ) : null}
    </g>
  );
}

/** dashed empty slot — awaits add(), remains after discard() */
export function EmptySlot({ r = 19, color = "var(--ink-3)" }: { r?: number; color?: string }) {
  return <circle r={r} fill="none" stroke={color} strokeWidth={1.5} strokeDasharray="4 4" opacity={0.75} />;
}

/* ---------- code furniture (readout rows keep data-dw-code) ---------- */
export function CodePanel({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--panel)" />;
}

export function CodeText({ x, y, children, size = 13 }: { x: number; y: number; children: React.ReactNode; size?: number }) {
  return (
    <text x={x} y={y} className="svg-lbl" fontSize={size} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
      {children}
    </text>
  );
}

/* ---------- motion wrappers (the scene owns every timing) ---------- */

/** scale/opacity stamp-pop — verdicts, member dots, landing chips */
export function Pop({ x, y, delay = 0, children }: { x: number; y: number; delay?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, ...EASE }} style={{ transformOrigin: `${x}px ${y}px` }}>
      {children}
    </motion.g>
  );
}

/** fade/lift entrance for static furniture */
export function Fade({ delay = 0, y = 10, children }: { delay?: number; y?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      {children}
    </motion.g>
  );
}

/** verdict chip that stamps in with the pop beat (auto-measured width) */
export function ChipPop({ x, y, delay = 0, label, color, fontSize = 12, h = 27 }: {
  x: number; y: number; delay?: number; label: string; color: string; fontSize?: number; h?: number;
}) {
  return (
    <Pop x={x} y={y} delay={delay}>
      <Chip x={x} y={y} label={label} color={color} fontSize={fontSize} h={h} />
    </Pop>
  );
}

/** Check/Cross verdict mark that stamps in with the pop beat */
export function MarkPop({ x, y, delay = 0, kind = "check", color = GREEN, size = 17 }: {
  x: number; y: number; delay?: number; kind?: "check" | "cross"; color?: string; size?: number;
}) {
  const Mark = kind === "check" ? Check : Cross;
  return (
    <Pop x={x} y={y} delay={delay}>
      <Mark x={x} y={y} size={size} color={color} />
    </Pop>
  );
}

/** one list cell in the S4 scan lane (highlight is a pure stepT readout) */
export function ScanCell({ x, v, passed, found }: { x: number; v: string; passed: boolean; found: boolean }) {
  return (
    <g>
      <rect x={x - 35} y={356} width={70} height={44} rx={8} fill="var(--card)"
        stroke={found ? GREEN : passed ? DANGER : "var(--ink-3)"} strokeWidth={passed ? 1.8 : 1.4} />
      {passed ? <rect x={x - 35} y={356} width={70} height={44} rx={8} fill={found ? GREEN : DANGER} opacity={found ? 0.18 : 0.12} /> : null}
      <Lbl x={x} y={379} size={13.5} weight={600} anchor="middle" fill="var(--ink-2)">{v}</Lbl>
    </g>
  );
}
