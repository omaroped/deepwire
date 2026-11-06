"use client";

/* ============================================================
   Rb-kinematics scene — MOBILE composition (D5 phone, 390).
   Below 640 px the 960×540 stage shrank to ≈ 358 px and every
   readout fell under the 12 px law. This composition is authored
   AT the phone width (viewBox 390×680, rendered ≈ 358 px):
   the stage band on top (y 100..428), the step's card / ledger
   stacked UNDER it (y 446..636) — the accepted D4l pattern
   (rb-ik-scene-mobile, 00:24 #7). Body text 14 u (≈ 12.9 px
   rendered), the fk card + chain ledger carry 14.5 u (≈ 13.3 px),
   titles 18 u (≈ 16.5 px) — nothing authored under the 12 px
   floor except the shared kit's own joint badges.
   Same arm, same truth, zero copied drawing: the arm is the ONE
   rb-kit ArmGlyph (rendered by the scene on MVIEW — a fitView
   derivation of the SAME world bounds as the kit VIEW, fitted to
   the phone band, D2b: no hand-placed origins); the poses, the
   chain terms, the dome and the trajectory all come from
   rb-kinematics-poses; the arcs map through arcPathM, the phone
   twin of the kit's arcPathW (that helper is pinned to the kit's
   module VIEW). The fk metre readout and the chain ledger — the
   teaching points — live in the panel under the stage.
   One importer: rb-kinematics-scene.tsx (useNarrowViewport(640)).
   File-size ratchet (W6-P6.1 barrel pattern): the six MStep*
   step panels live verbatim in rb-kinematics-mobile-steps.tsx
   (imported back through the barrel re-export below); THIS
   module keeps the phone MVIEW, arcPathM and the shared phone
   furniture (Hint / Panel / DotRow / Row).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { fitView, makeView, q2, type WorldPt } from "./rb-kit";
import { ACC } from "./rb-kinematics-kit";
import { REACH } from "./rb-kinematics-poses";
import { SCENE_EASE as EASE } from "../motion";

/* ---------- the phone band view (D2b: fitView, no hand placement) ---------- */

const M_AREA_Y = 100; /* the stage band of the 390×680 composition … */
const M_AREA_H = 328; /* … 428 − 100: below the hint, above the panel */
const OUTER = REACH.outer; /* 0.99 m — reachAnnulus, never a literal */
const MARGIN = 0.12; /* the kit VIEW's label margin (rb-kinematics-kit) */
const M_BOUNDS = {
  minX: -OUTER - MARGIN,
  minY: -OUTER - MARGIN,
  maxX: OUTER + MARGIN,
  maxY: OUTER + MARGIN,
};
const _mfit = fitView(M_BOUNDS, 390, M_AREA_H, 14);
/** the mobile twin of the kit VIEW — same world bounds, phone band */
export const MVIEW = makeView({ x: _mfit.origin.x, y: _mfit.origin.y + M_AREA_Y }, _mfit.pxPerM);

/** the phone twin of arcPathW (rb-kinematics-kit): that helper is
 *  pinned to the kit's module VIEW, the phone band maps through MVIEW */
export function arcPathM(c: WorldPt, rM: number, a0: number, a1: number): string {
  const p = (a: number) => MVIEW.toScreen({ x: c.x + rM * Math.cos(a), y: c.y + rM * Math.sin(a) });
  const p0 = p(a0);
  const p1 = p(a1);
  const r = q2(rM * MVIEW.pxPerM);
  const sweepFlag = a1 > a0 ? 0 : 1; /* the screen sweep inverts with y */
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 ${sweepFlag} ${p1.x} ${p1.y}`;
}

/* ---------- shared phone furniture ---------- */

/* the hint at phone width: split at the authored separators, then
   greedy-wrap any long remainder — every line stays ≥ 13.5 u. The
   six authored hints yield ≤ 3 lines. */
export function Hint({ text }: { text: string }) {
  const wrap = (s: string): string[] => {
    if (s.length <= 52) return [s];
    const out: string[] = [];
    let cur = "";
    for (const w of s.split(" ")) {
      const cand = cur ? `${cur} ${w}` : w;
      if (cand.length > 52 && cur) {
        out.push(cur);
        cur = w;
      } else {
        cur = cand;
      }
    }
    if (cur) out.push(cur);
    return out;
  };
  const lines = text.split(/: | — /).flatMap(wrap).slice(0, 3);
  /* D18 (vt rerun): the title band sits at y 24 — the hint lines start at
     y 54 so the 16 u boxes clear it at both 390 (0.843) and 360 (0.764). */
  /* LABELX (w6d, the 52a2a6e6 tip re-probe): the 3-line AR hint at 360
     self-overlapped — the AR em boxes measure ~22-23 u tall at the 360
     render (the 2 px label∩label census row on s4), tighter than the
     21 u pitch. The 3-line pitch widens 21 -> 24 (52/76/100): the AR
     boxes clear (gap >= 1 u — the >2 px overlap tolerance never fires),
     line 1 keeps its air below the title band (y 24), line 3 stays
     inside the authored 40..100 hint band the wired s4/s6 hint-air
     laws collect (52/77/102 had put line 3 outside it — caught by the
     born-RED discipline before push). */
  const ys = lines.length >= 3 ? [52, 76, 100] : lines.length === 2 ? [60, 82] : [64];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill="var(--ink-2)">{ln}</Lbl>
      ))}
    </>
  );
}

/* the stacked card: y 446..636 — always clear of the DWG block (642) */
export function Panel({ children, h = 190 }: { children: React.ReactNode; h?: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a legend row: colored dot + 14 u prose from the labels tree */
export function DotRow({ y, label, color = ACC, textColor = "var(--ink)" }: { y: number; label: string; color?: string; textColor?: string }) {
  return (
    <g>
      <circle cx={44} cy={y} r={3.5} fill={color} />
      <Lbl x={58} y={y} size={16} anchor="start" fill={textColor}>{label}</Lbl>
    </g>
  );
}

/* a readout row: label left, value right (the D4 Readout grammar) */
export function Row({ y, label, value, valueColor = "var(--ink)", labelColor = "var(--ink-2)" }: {
  y: number; label: string; value: string; valueColor?: string; labelColor?: string;
}) {
  return (
    <g>
      <Lbl x={36} y={y} size={16} anchor="start" fill={labelColor}>{label}</Lbl>
      <Lbl x={354} y={y} size={16} weight={700} anchor="end" fill={valueColor}>{value}</Lbl>
    </g>
  );
}

export {
  MStepMeet, MStepDof, MStepFk, MStepChain, MStepWorkspace, MStepWhy,
} from "./rb-kinematics-mobile-steps";
