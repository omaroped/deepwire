"use client";

/* ============================================================
   Rb-kinematics scene kit — the scene-side HALF of the rebuild.
   The arm itself is the shared rb-kit ArmGlyph (q/links/view);
   the authored truth lives in rb-kinematics-poses.ts; this file
   is what the two scene modules share:

   - VIEW: the ONE metre view, derived ONCE with fitView from the
     world bounds (base ± outer reach 0.99 + 0.12 label margin),
     fitted into the area below the header band — no hand-placed
     origins (D2b). Every step and the persistent arm share it.
   - the display boundary: deg / fmtNum / fmtM / fmtPt — U+2212
     for any minus, Arabic-Indic digits in AR (arDigits), metres
     with 2 decimals (the rb-ik readout rule: fmtLen's cm switch
     is for lengths, coordinates stay in metres).
   - arcPathW: the world-angle arc path — the y-flip and q2 live
     here only (hydration law).
   - Triad: the small x/y frame marker (base frame / tool frame).
   - STAMP: the shared scale-stamp keyframe beat.
   ============================================================ */

import React from "react";
import { arDigits, fitView, fk, makeView, q2, type View, type WorldPt } from "./rb-kit";
import { LINKS, REACH } from "./rb-kinematics-poses";

/* the rb-kit math re-exported through HERE: the scene + steps modules
   import the arm math from the kit (one surface — nothing reaches
   past this file into rb-kit internals) */
export { fk, q2 } from "./rb-kit";
export type { WorldPt } from "./rb-kit";

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";

/* ---------- the derived view (D2b: no hand-placed origins) ---------- */

const OUTER = REACH.outer; /* 0.99 m — from reachAnnulus, never a literal */
const MARGIN = 0.12; /* label margin around the reach, metres */
const BOUNDS = {
  minX: -OUTER - MARGIN,
  minY: -OUTER - MARGIN,
  maxX: OUTER + MARGIN,
  maxY: OUTER + MARGIN,
};
/* reserve the header band (title + hint, y ≤ 140): the bounds fit the
   area BELOW it, then the derived origin is translated down — the
   accepted rb-ik discipline (fitView arithmetic, not hand placement) */
const AREA_Y = 152;
const AREA_H = 540 - AREA_Y - 12;
const _fit = fitView(BOUNDS, 960, AREA_H, 30);
export const VIEW: View = makeView({ x: _fit.origin.x, y: _fit.origin.y + AREA_Y }, _fit.pxPerM);

/* ---------- the display boundary (U+2212 + arDigits, one place) ---------- */

const MINUS = "\u2212"; /* U+2212 — never an ASCII hyphen before a digit */
const minus = (s: string): string => s.replace("-", MINUS);
/* the Arabic comma, built so no Arabic script lands in a .tsx */
const AR_COMMA = String.fromCharCode(0x060c);

/** degrees from radians, 0 decimals, ° — matches the kit fmtAngle
 *  semantics plus the U+2212 law */
export const deg = (v: number, lang: "ar" | "en"): string => {
  const s = minus(`${Math.round(v * (180 / Math.PI))}°`);
  return lang === "ar" ? arDigits(s) : s;
};

/** a metres quantity, 2 decimals */
export const fmtNum = (v: number, lang: "ar" | "en"): string => {
  const s = minus(v.toFixed(2));
  return lang === "ar" ? arDigits(s) : s;
};

/** an integer count (the DOF counters) — the lang-aware integer boundary.
 *  The counters used to call arDigits() raw with no lang, and the units
 *  default stamped Arabic-Indic digits into EN renders (RB5-w5 ORDERS
 *  16:00: guided-1 read ٣, guided-5 showed ٦). Every counter routes HERE. */
export const intNum = (v: number, lang: "ar" | "en"): string => {
  const s = `${Math.round(v)}`;
  return lang === "ar" ? arDigits(s) : s;
};

/** metres with the unit word (the unit comes from the labels tree) */
export const fmtM = (v: number, lang: "ar" | "en", unit: string): string =>
  `${fmtNum(v, lang)} ${unit}`;

/** the tool position "(x, y) unit" — computed from fk, never pixels */
export const fmtPt = (p: WorldPt, lang: "ar" | "en", unit: string): string =>
  `(${fmtNum(p.x, lang)}${lang === "ar" ? `${AR_COMMA} ` : ", "}${fmtNum(p.y, lang)}) ${unit}`;

/* ---------- world-angle arc (the y-flip + q2 in one helper) ---------- */

/** SVG arc path for a world-angle sweep a0→a1 (rad, CCW positive)
 *  on a circle of rM metres around the world point c — the screen
 *  sweep inverts with the y flip, exactly like the kit's arcs */
export function arcPathW(c: WorldPt, rM: number, a0: number, a1: number): string {
  const p = (a: number) => VIEW.toScreen({ x: c.x + rM * Math.cos(a), y: c.y + rM * Math.sin(a) });
  const p0 = p(a0);
  const p1 = p(a1);
  const r = q2(rM * VIEW.pxPerM);
  const sweepFlag = a1 > a0 ? 0 : 1;
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 ${sweepFlag} ${p1.x} ${p1.y}`;
}

/* ---------- the math-convention joint arcs ---------- */

/** the per-joint angle arcs of a pose: drawn FROM the previous
 *  link's direction (0 at the base) TO the link's own absolute
 *  direction — the readouts and the drawing share fk(), so they
 *  can never disagree. Radii in metres clear the kit's badges. */
export function poseArcs(q: readonly number[]): Array<{ c: WorldPt; a0: number; a1: number; r: number }> {
  const sol = fk(q, LINKS);
  return [0.15, 0.15, 0.13].map((r, i) => ({
    c: sol.joints[i],
    a0: i === 0 ? 0 : sol.abs[i - 1],
    a1: sol.abs[i],
    r,
  }));
}

/* ---------- the small x/y frame marker ---------- */

/** a minimal world-aligned x/y triad (screen px): +x right, +y up.
 *  `labels` stamps the axis letters (the base frame carries them;
 *  the moving tool frame stays bare). */
export function Triad({ x, y, len = 20, gap = 4, labels = false }: { x: number; y: number; len?: number; gap?: number; labels?: boolean }) {
  const ix = x + gap;
  const iy = y - gap;
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      <line x1={ix} y1={y} x2={x + len} y2={y} stroke="var(--danger)" strokeWidth={1.6} />
      <polygon points={`${x + len + 4},${y} ${x + len - 2},${y - 2.6} ${x + len - 2},${y + 2.6}`} fill="var(--danger)" />
      <line x1={x} y1={iy} x2={x} y2={y - len} stroke="var(--net-green)" strokeWidth={1.6} />
      <polygon points={`${x},${y - len - 4} ${x - 2.6},${y - len + 2} ${x + 2.6},${y - len + 2}`} fill="var(--net-green)" />
      {labels ? (
        /* D18 (14:05 evidence rerun): 9 u rendered 7.2–7.8 px on the phone
           card (textsize findings); 16 u renders 13.5 px at 390 and
           12.2 px at 360. */
        /* LABELX (w6d, the 52a2a6e6 tip re-probe): the x letter's box sat
           ON the pedestal's top-right corner (x+len+10 = the corner x)
           and the y letter's box bottom touched the y arm's own top
           (y−len−9 vs the arm top y−len). +20 / −16 clear both, and the
           first rotation arc + link-1 capsule stay clear (the s4 class,
           both canvases share this Triad). */
        <g className="svg-lbl" fontSize={16} fill="var(--ink-3)" textAnchor="middle">
          <text x={x + len + 20} y={y} dominantBaseline="central">x</text>
          <text x={x} y={y - len - 16} dominantBaseline="central">y</text>
        </g>
      ) : null}
    </g>
  );
}

/* ---------- the shared stamp keyframes ---------- */

export const STAMP: { scale: number[]; opacity: number[]; times: number[] } = {
  scale: [1.45, 0.95, 1],
  opacity: [0, 1, 1],
  times: [0, 0.55, 1],
};
