/* ============================================================
   Rb-actuators scene MATH (D11 rebuild) — the pure, JSX-free
   half of the old rb-actuators-scene-parts: the palette tokens,
   the deterministic player-clock math and the label/format
   helpers. The movers are PURE functions of the clock; angles
   come from src/lib/actuators/signals — never ad-hoc. Angles
   are MATH degrees (CCW from +x, R4); pol() flips y once and
   every trig-derived coordinate passes q2 (hydration law).
   Zero literals. The icon components live in
   rb-actuators-scene-parts.tsx / rb-actuators-scene-motors.tsx.
   ============================================================ */

import { dutyToOmega } from "@/lib/actuators/signals";
import { arDigits, q2 } from "./rb-kit";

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
