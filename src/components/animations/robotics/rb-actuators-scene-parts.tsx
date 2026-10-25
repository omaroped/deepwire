"use client";

/* ============================================================
   Rb-actuators scene parts (D11 rebuild) — cutaway icons (stator
   · rotor · shaft), the spinning wheel, the servo arm on its
   dial, the stepper dials (main + one-step magnifier), the scope
   box and the shared pure-clock math. One importer:
   rb-actuators-scene.tsx. Movers are PURE functions of the clock;
   angles come from src/lib/actuators/signals — never ad-hoc.
   Angles are MATH degrees (CCW from +x, R4); pol() flips y once
   and every trig-derived coordinate passes q2 (hydration law);
   math-CCW arcs are sweep-flag 0 in y-down SVG. Zero literals.
   ============================================================ */

import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { arDigits, q2 } from "./rb-kit";
export { q2 };  /* re-exported for the glyphs file (barrel law) */
import { dutyToOmega } from "@/lib/actuators/signals";

/* ---------- palette (the kit's dark tokens) ---------- */
export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const INK3 = "var(--ink-3)";

/* ---------- pure player-clock math (deterministic) ---------- */
export const clamp01 = (t: number): number => Math.max(0, Math.min(1, t));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
/** smoothstep — the guided glide (the sibling scenes' `smooth`) */
export const smooth = (t: number): number => {
  const u = clamp01(t);
  return u * u * (3 - 2 * u);
};

/** the documented duty ramp: 0.25 → 1.0 on smooth(stepT) — the DC
 *  wheel, its trace and the step-5 UGV all ride this ONE ramp */
export const dutyRamp = (u: number): number => 0.25 + 0.75 * smooth(u);

/** ω(u) through the SIGNALS mapping (never ad-hoc) */
export const omegaAt = (u: number): number => dutyToOmega(dutyRamp(u));

/** the wheel angle (rad) under the RAMPING duty over tS seconds:
 *  the exact integral of ω, trapezoid on N fixed samples — same
 *  inputs → same number, everywhere (CI-pinned signals law). */
const SPIN_N = 96;
export function spinAngle(u: number, tS: number): number {
  let acc = 0;
  const du = u / SPIN_N;
  for (let i = 0; i <= SPIN_N; i++) {
    acc += omegaAt(i * du) * (i === 0 || i === SPIN_N ? 0.5 : 1);
  }
  return q2(acc * du * tS);
}

/* ---------- geometry helpers ---------- */

/** polar in MATH degrees (CCW from +x) → screen px, y-flip inside */
export const pol = (cx: number, cy: number, r: number, aDeg: number): [number, number] => [
  q2(cx + r * Math.cos((aDeg * Math.PI) / 180)),
  q2(cy - r * Math.sin((aDeg * Math.PI) / 180)),
];

/** a dashed label leader — text stays in its lane, the leader may enter */
export function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={q2(x1)} y1={q2(y1)} x2={q2(x2)} y2={q2(y2)} stroke={INK3} strokeWidth={1} strokeDasharray="3 4" opacity={0.8} />;
}

/** small filled chevron pointing along angleDeg (math CCW, 0 = +x) */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 7) {
  const a1 = angleDeg + 152;
  const a2 = angleDeg - 152;
  const [bx, by] = pol(x, y, s, a1);
  const [cx2, cy2] = pol(x, y, s, a2);
  return <polygon points={`${x},${y} ${bx},${by} ${cx2},${cy2}`} fill={color} />;
}

/* ---------- label-template helpers (no literals live here) ---------- */

/** fill a labels-tree template: "{x}" placeholders ← signal numbers */
export function fillTpl(tpl: string, pairs: Record<string, string>): string {
  let out = tpl;
  for (const k of Object.keys(pairs)) out = out.split(`{${k}}`).join(pairs[k]);
  return out;
}

/** a bare count in the label language (R6 — never mix digit systems) */
export const fmtCount = (n: number, lang: "ar" | "en"): string =>
  lang === "ar" ? arDigits(String(n)) : String(n);

/** one-decimal value in the label language (ω, angles, the 1.8° step) */
export const fmtNum = (v: number, lang: "ar" | "en"): string => {
  const s = v.toFixed(1);
  return lang === "ar" ? arDigits(s) : s;
};

/* ---------- ScopeTrace — the input-signal box ----------
   A binary waveform (240 deterministic samples) as a square-wave
   polyline inside a card box; the title lives in the lane ABOVE
   the box (a lane the trace can never enter). Optional clock
   cursor (0..1) for the counted pulse train. */

export const SCOPE_PAD_X = 12;

export function ScopeTrace({ x, y, w, h, samples, title, color, cursor, delay = 0.3 }: {
  x: number;
  y: number;
  w: number;
  h: number;
  samples: ReadonlyArray<number>;
  title: string;
  color: string;
  /** 0..1 — the player clock's position in the window (stepper) */
  cursor?: number;
  delay?: number;
}) {
  const x0 = x + SCOPE_PAD_X;
  const span = w - 2 * SCOPE_PAD_X;
  const yHi = q2(y + 14);
  const yLo = q2(y + h - 14);
  const yMid = q2((yHi + yLo) / 2);
  const pts = samples
    .map((v, i) => `${q2(x0 + (i / (samples.length - 1)) * span)},${v ? yHi : yLo}`)
    .join(" ");
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.5 }}>
      <Lbl x={x + 120} y={y - 10} size={14} weight={700} fill={color}>{title}</Lbl>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
      <line x1={q2(x0)} y1={yMid} x2={q2(x0 + span)} y2={yMid} stroke={INK3} strokeWidth={1} strokeDasharray="3 5" opacity={0.55} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" opacity={0.95} />
      {cursor !== undefined && (
        <line x1={q2(x0 + cursor * span)} y1={y + 5} x2={q2(x0 + cursor * span)} y2={y + h - 5} stroke={ACC} strokeWidth={1.6} strokeDasharray="4 3" />
      )}
    </motion.g>
  );
}

