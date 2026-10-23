"use client";

/* ============================================================
   Rb-ik ambient loop (480×270, SMIL, 24 s — §6 L6)
   The chase: a target dot roams a small closed triangular
   circuit, holding at the far vertex beyond the reach. The arm
   tracks it through the KIT's real solver (rb-kit solveIK2 —
   L5) precomputed at 63 keyTimes (61 uniform + the 2 EXACT
   reach-boundary crossings) in rb-ik-loop-samples.ts — the ONE
   clock both movers read (Director 00:04 #2). Two law fixes:
   #1 the elbow rotate lives on a CHILD g inside the translated
   one — an animateTransform REPLACES its target's transform,
   so without the child the translate died and link 2 pivoted
   at the base; #5 the «تفرد» chip flashes only on the boundary
   frames (arm stretched, target ON the ring — the true
   singularity), while «خارج النطاق» owns the beyond-reach
   beat. Seamless wrap (L4): sample 0 == sample last.
   ============================================================ */

import React from "react";
export { RB_IK_LOOP_LABELS } from "./rb-ik-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_IK_LOOP_TEXTS } from "./rb-ik-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  DUR, BX, BY, L1, L2, KT, TH1, TH2, TPX,
  BOUNDARY, BEYOND, A, FAR, C, CIRCUIT_D, REACH_D,
} from "./rb-ik-loop-samples";

const ACC = "var(--mod-robotics)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* the two boundary-chip spots, clear of the circuit, the arc and
   the captions (Law 2): one per crossing, upper-right then lower-right */
const CHIP_SPOTS: Array<{ rx: number; ry: number; lx: number; ly: number }> = [
  { rx: 288, ry: 128, lx: 320, ly: 144 },
  { rx: 300, ry: 200, lx: 332, ly: 216 },
];

export function RbIkLoop({ lang }: AmbientSceneProps) {
  const L = RB_IK_LOOP_TEXTS[lang ?? "ar"];
  /* 01:26 note (D4l): at 390 the 480-wide stage renders ≈ 340 px, so 12 u
     captions land near 8 px — under the law. Below 520 px viewport the
     caption/chip sizes scale by 1.42 so they RENDER ≥ 12 px; the centred
     slot still fits (the longest caption ≈ 240 u at the scaled size). */
  const small = useNarrowViewport(520);
  const fs = (u: number) => (small ? u * 1.42 : u);
  return (
    <Amb title={L.ariaTitle}>
      {/* the circuit guide + its three waypoints */}
      <path d={CIRCUIT_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.35} />
      <circle cx={A.x} cy={A.y} r={2.2} fill="var(--ink-3)" opacity={0.6} />
      <circle cx={FAR.x} cy={FAR.y} r={2.2} fill="var(--ink-3)" opacity={0.6} />
      <circle cx={C.x} cy={C.y} r={2.2} fill="var(--ink-3)" opacity={0.6} />
      {/* the reach boundary — the target slips past it between the crossings */}
      <path d={REACH_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 6" opacity={0.55} />

      {/* the 2-link arm — nested rotate, shared dur, begin 0.
          FIX (00:04 #1): the elbow rotate sits on a child <g> INSIDE the
          translated one — additive-free true FK; the pivot IS the elbow. */}
      <g transform={`translate(${BX} ${BY})`}>
        <rect x={-18} y={-2} width={36} height={13} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <g>
          <animateTransform attributeName="transform" type="rotate" values={TH1} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
          <line x1={0} y1={0} x2={L1} y2={0} stroke={ACC} strokeWidth={7} strokeLinecap="round" />
          <circle cx={0} cy={0} r={5.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <g transform={`translate(${L1} 0)`}>
            <g>
              <animateTransform attributeName="transform" type="rotate" values={TH2} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
              <line x1={0} y1={0} x2={L2} y2={0} stroke={ACC} strokeWidth={6.5} strokeLinecap="round" />
              <circle cx={0} cy={0} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
              <path d="M 62 0 L 69 -5 M 62 0 L 69 5" fill="none" stroke="var(--ink-2)" strokeWidth={2.2} strokeLinecap="round" />
            </g>
          </g>
        </g>
      </g>

      {/* the roaming target — translate values = the SAME samples, the SAME
          keyTimes as the arm (one clock; the old animateMotion keyPoints
          held the far vertex and snapped — the Director's clock bug) */}
      <g>
        <animateTransform attributeName="transform" type="translate" values={TPX} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <circle r={8} fill="none" stroke={AMBER} strokeWidth={1.4} opacity={0.8} />
        <circle r={3.8} fill={AMBER} />
      </g>

      {/* the §5 singular chip — flashes ONLY on the boundary frames:
          arm fully stretched, target exactly ON the ring (00:04 #5) */}
      {BOUNDARY.map(([a, b], i) => (
        <Timed key={i} start={a} end={b} dur={DUR}>
          <g>
            <rect x={CHIP_SPOTS[i].rx} y={CHIP_SPOTS[i].ry} width={small ? 76 : 64} height={small ? 27 : 24} rx={13.5} fill="var(--card)" stroke={VIOLET} strokeWidth={1.6} />
            <ALbl x={CHIP_SPOTS[i].lx + (small ? 6 : 0)} y={CHIP_SPOTS[i].ly + (small ? 1.5 : 0)} size={fs(12)} anchor="middle" fill={VIOLET} weight={700}>
              {L.capSingular}
            </ALbl>
          </g>
        </Timed>
      ))}

      {/* one caption at a time, ONE centred slot (L3: ≥ 2.5 s each).
          Safe area (00:04 #4): centred at x = 240, above y = 260 — clear
          of the «المساعد الذكي» / «مشاركة ملاحظة» floating buttons that
          cover the bottom corners of the stage. */}
      <Timed start={0.02} end={0.22} dur={DUR}>
        <ALbl x={240} y={250} size={fs(12)} fill={AMBER}>
          {L.capChase}
        </ALbl>
      </Timed>
      <Timed start={BEYOND[0]} end={BEYOND[1]} dur={DUR}>
        <ALbl x={240} y={250} size={fs(12)} fill="var(--danger)">
          {L.capEdge}
        </ALbl>
      </Timed>
      <Timed start={0.6} end={0.86} dur={DUR}>
        <ALbl x={240} y={250} size={fs(12)} fill={VIOLET}>
          {L.capFlip}
        </ALbl>
      </Timed>
    </Amb>
  );
}
