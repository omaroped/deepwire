"use client";

/* ============================================================
   Py-dicts scene kit — shared glyphs & helpers for the DICTS
   guided scene. Imported by py-dicts-scene.tsx ONLY (the
   ≤390-line ratchet split). Static geometry + dumb motion
   wrappers live here; all step choreography lives in the scene.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, useMeasuredTextWidth } from "../shared";
import { CodeTspan } from "../scene-text";
import { SCENE_EASE as EASE } from "../motion";

/* ---------- palette tokens (CSS vars only) ---------- */
export const ACC = "var(--mod-python)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";

/* ---------- deterministic math (stepT scrub-safety) ---------- */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** linear interpolation for stepT-driven movers */
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** normalized window: 0 before a, 1 after a+len, linear between */
export const win = (u: number, a: number, len: number) => clamp01((u - a) / len);
/** flyer window for insertion k of 3: position fraction + fade opacity */
export const flyerAt = (u: number, k: number) => {
  const f = clamp01((u - k * 0.25) / 0.13);
  return { f, op: clamp01(f / 0.06) * clamp01((1 - f) / 0.06) };
};

/* ---------- motion wrappers (scene owns all timings) ---------- */

/** scale/opacity stamp-pop — checks, verdict marks */
export function Pop({ x, y, delay = 0, children }: { x: number; y: number; delay?: number; children: React.ReactNode }) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.75 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, ...EASE }}
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      {children}
    </motion.g>
  );
}

/** fade/lift entrance */
export function Fade({ delay = 0, y = 10, children }: { delay?: number; y?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      {children}
    </motion.g>
  );
}

/* ---------- furniture ---------- */

export function CodePanel({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--panel)" />;
}

/** empty dashed slot the drawer will fill (insertion-order step) */
export function SlotDashed({ x, y, w = 280, h = 58 }: { x: number; y: number; w?: number; h?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 4" opacity={0.55} />;
}

/** a list cell under the scanner (split-stage race) */
export function ScanCell({ x, y, w = 76, h = 56, label }: { x: number; y: number; w?: number; h?: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
      <Lbl x={x + w / 2} y={y + h / 2 + 1} size={12.5} weight={600} anchor="middle" fill="var(--ink-2)">
        {label}
      </Lbl>
    </g>
  );
}

/** amber queue stamp (insertion order 1,2,3) */
export function StampBadge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={15} fill={AMBER} opacity={0.9} />
      <Lbl x={x} y={y + 1} size={13} weight={800} anchor="middle" fill="var(--card)">
        {n}
      </Lbl>
    </g>
  );
}

/** origin-centered flying key chip — width measured by the caller */
export function KeyChip({ w, label, color }: { w: number; label: string; color: string }) {
  return (
    <g>
      <rect x={-w / 2} y={-15} width={w} height={30} rx={15} fill="var(--card)" stroke={color} strokeWidth={1.6} className="dw-glow-python" />
      <text x={0} y={1} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={color} data-dw-code="true">
        <CodeTspan text={label} />
      </text>
    </g>
  );
}

/** a labeled drawer: key plate stamps on when platePop is set */
export function Drawer({
  x,
  y,
  w = 250,
  h = 58,
  k,
  v,
  hot = false,
  platePop,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  k: string;
  v: string;
  hot?: boolean;
  platePop?: number;
}) {
  /* key plate MEASURED (no char-count guess) */
  const [measured, measureEl] = useMeasuredTextWidth(k, 12, 700, true);
  const plateW = measured != null ? Math.max(60, measured + 22) : 60;
  const plate = (
    <g>
      <rect x={x + 14} y={y - 14} width={plateW} height={28} rx={8} fill={VIOLET} />
      <Lbl x={x + 14 + plateW / 2} y={y + 0.5} size={12} weight={700} anchor="middle" fill="var(--card)">
        {k}
      </Lbl>
    </g>
  );
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.14 : 1} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={hot ? ACC : "var(--ink-3)"} strokeWidth={hot ? 2.4 : 1.8} />
      {platePop === undefined ? (
        plate
      ) : (
        <motion.g
          initial={{ opacity: 0, scale: 1.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: platePop, ...EASE }}
          style={{ transformOrigin: `${x + 14 + plateW / 2}px ${y}px` }}
        >
          {plate}
        </motion.g>
      )}
      <Lbl x={x + w / 2 + 10} y={y + h / 2 + 5} size={14} weight={600} anchor="middle" fill={hot ? ACC : "var(--ink-2)"}>
        {v}
      </Lbl>
      <line x1={x + w - 26} y1={y + h / 2} x2={x + w - 10} y2={y + h / 2} stroke="var(--ink-3)" strokeWidth={2.6} strokeLinecap="round" />
      {measureEl}
    </g>
  );
}

/** the MISSING drawer: danger-dashed outline + danger key plate */
export function MissingSlot({ x, y, w = 280, h = 52, k }: { x: number; y: number; w?: number; h?: number; k: string }) {
  const [measured, measureEl] = useMeasuredTextWidth(k, 12, 700, true);
  const plateW = measured != null ? Math.max(60, measured + 22) : 60;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="6 5" />
      <rect x={x + 14} y={y - 14} width={plateW} height={28} rx={8} fill={DANGER} opacity={0.92} />
      <Lbl x={x + 14 + plateW / 2} y={y + 0.5} size={12} weight={700} anchor="middle" fill="var(--card)">
        {k}
      </Lbl>
      {measureEl}
    </g>
  );
}
