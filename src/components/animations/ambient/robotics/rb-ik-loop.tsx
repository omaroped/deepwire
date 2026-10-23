"use client";

/* ============================================================
   Rb-ik ambient loop (480×270, SMIL, 24 s — §6 L6)
   The chase: a target dot roams a small closed triangular
   circuit (animateMotion on a closed path that starts/ends at
   vertex A, holding 0.30–0.35 at the far vertex). The 2-link
   arm tracks it with two nested rotate chains whose angle
   values are PRECOMPUTED at module load by the KIT's real
   solver (rb-kit solveIK2 — L5: the loop runs the same pure
   module as the step scene) at 61 keyTimes — 1.67 % apart — so
   the tip never leaves a reachable target between frames
   (§5 loop law). Choreography: elbow-up out, snapped straight
   across the reach boundary (the unreachable beat, flashed as
   the «تفرد» singular chip), elbow-down on the return, flipping
   back to up mid-edge so the 24 s wrap lands on the pose it
   started from (L4 seamless restart). Shared dur, begin at 0.
   ============================================================ */

import React from "react";
export { RB_IK_LOOP_LABELS } from "./rb-ik-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_IK_LOOP_TEXTS } from "./rb-ik-loop-texts";
import { solveIK2 } from "../../robotics/rb-kit";

const DUR = 24;
const BX = 150;
const BY = 196;
const L1 = 70;
const L2 = 62;
const ACC = "var(--mod-robotics)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* the target's small triangular circuit, closed at vertex A */
const CIRCUIT_D = "M 208 118 L 296 180 L 226 210 Z";

/* pixel→metre scale: the kit solver works in metres, the stage in px */
const S = 155.56; /* so l1+l2 = 132 px = 0.848 m of reach */
const WORLD_ARM = { l1: L1 / S, l2: L2 / S };
const toWorld = (px: number, py: number) => ({ x: (px - BX) / S, y: (BY - py) / S });

/* the circuit's key vertices (screen px) */
const A = { x: 208, y: 118 };
const FAR = { x: 296, y: 180 }; /* beyond the reach — the unreachable beat */
const C = { x: 226, y: 210 };

/* 61 samples around A → FAR → C → A; angles from the REAL solver.
   Branch choreography: up (branch −1 in screen-y-down = the drawn
   "up" elbow) on the way out, down (branch +1) on the way back;
   the far hold stretches straight (rel2 = 0). */
const N = 60;
type Sample = { px: number; py: number; th1: number; th2: number; singular: boolean };
const SAMPLES: Sample[] = Array.from({ length: N + 1 }, (_, i) => {
  const t = i / N;
  /* piecewise-linear circuit position with the FAR hold at t 0.30–0.35 */
  let px: number, py: number, branch: 1 | -1;
  if (t < 0.3) {
    const k = t / 0.3;
    px = A.x + (FAR.x - A.x) * k;
    py = A.y + (FAR.y - A.y) * k;
    branch = -1;
  } else if (t < 0.35) {
    px = FAR.x;
    py = FAR.y;
    branch = -1;
  } else if (t < 0.66) {
    const k = (t - 0.35) / 0.31;
    px = FAR.x + (C.x - FAR.x) * k;
    py = FAR.y + (C.y - FAR.y) * k;
    branch = 1;
  } else {
    const k = (t - 0.66) / 0.34;
    px = C.x + (A.x - C.x) * k;
    py = C.y + (A.y - C.y) * k;
    branch = t < 0.83 ? 1 : -1;
  }
  const st = solveIK2({ x: 0, y: 0 }, toWorld(px, py), WORLD_ARM);
  const pose = st.reachable ? st.solutions.find((s) => s.branch === branch) ?? st.stretched : st.stretched;
  const deg = (r: number) => (r * 180) / Math.PI;
  return {
    px, py,
    th1: deg(pose.a1),
    th2: deg(pose.rel2),
    /* the singular flash: the frames where the arm is fully stretched */
    singular: !st.reachable,
  };
});

/* the singular windows: contiguous sample ranges where !reachable */
const SINGULAR: Array<[number, number]> = (() => {
  const wins: Array<[number, number]> = [];
  let start: number | null = null;
  SAMPLES.forEach((s, i) => {
    if (s.singular && start === null) start = i / N;
    if ((!s.singular || i === N) && start !== null) {
      wins.push([start, i / N]);
      start = null;
    }
  });
  return wins;
})();

const fmt = (arr: number[], digits = 2): string =>
  arr.map((v) => v.toFixed(digits)).join(";");

/* uniform keyTimes 0 … 1, N+1 entries */
const KT = Array.from({ length: N + 1 }, (_, i) => (i / N).toFixed(4)).join(";");

/* the arm reads degrees with the elbow relative — negate per the kit's
   screen-space convention (world CCW = screen CW) */
const TH1 = fmt(SAMPLES.map((s) => -s.th1));
const TH2 = fmt(SAMPLES.map((s) => -s.th2));

/* the target's keyPoints: hold at FAR across 0.30–0.35 */
const TKT = "0;0.3;0.35;0.66;0.97;1";
const TKP = (() => {
  /* arc-length parameter of each vertex along the circuit */
  const d = (p: { x: number; y: number }, q: { x: number; y: number }) => Math.hypot(q.x - p.x, q.y - p.y);
  const l1 = d(A, FAR), l2 = d(FAR, C), l3 = d(C, A);
  const at = (k: number) => ((k === 0 ? 0 : k === 1 ? l1 : l1 + l2) / (l1 + l2 + l3)).toFixed(4);
  return `0;${at(1)};${at(1)};${at(2)};${at(3)};1`;
})();

/* faint reach boundary arc: r=132 about the base, -60°..25° */
const REACH_D = "M 216 81.7 A 132 132 0 0 1 269.6 251.8";

export function RbIkLoop({ lang }: AmbientSceneProps) {
  const L = RB_IK_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title={L.ariaTitle}>
      {/* the circuit guide + its three waypoints */}
      <path d={CIRCUIT_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.35} />
      <circle cx={A.x} cy={A.y} r={2.2} fill="var(--ink-3)" opacity={0.6} />
      <circle cx={FAR.x} cy={FAR.y} r={2.2} fill="var(--ink-3)" opacity={0.6} />
      <circle cx={C.x} cy={C.y} r={2.2} fill="var(--ink-3)" opacity={0.6} />
      {/* the reach boundary — the target slips past it at the far edge */}
      <path d={REACH_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 6" opacity={0.55} />

      {/* the 2-link arm — nested rotate, shared dur, begin 0 */}
      <g transform={`translate(${BX} ${BY})`}>
        <rect x={-18} y={-2} width={36} height={13} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <g>
          <animateTransform attributeName="transform" type="rotate" values={TH1} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
          <line x1={0} y1={0} x2={L1} y2={0} stroke={ACC} strokeWidth={7} strokeLinecap="round" />
          <circle cx={0} cy={0} r={5.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <g transform={`translate(${L1} 0)`}>
            <animateTransform attributeName="transform" type="rotate" values={TH2} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
            <line x1={0} y1={0} x2={L2} y2={0} stroke={ACC} strokeWidth={6.5} strokeLinecap="round" />
            <circle cx={0} cy={0} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
            <path d="M 62 0 L 69 -5 M 62 0 L 69 5" fill="none" stroke="var(--ink-2)" strokeWidth={2.2} strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* the roaming target — closed path, starts/ends at A */}
      <g>
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={CIRCUIT_D} keyPoints={TKP} keyTimes={TKT} calcMode="linear" />
        <circle r={8} fill="none" stroke={AMBER} strokeWidth={1.4} opacity={0.8} />
        <circle r={3.8} fill={AMBER} />
      </g>

      {/* the §5 singular chip — flashes while the arm is fully stretched */}
      {SINGULAR.map(([a, b], i) => (
        <Timed key={i} start={Math.max(0, a - 0.015)} end={Math.min(1, b + 0.015)} dur={DUR}>
          <g>
            <rect x={288} y={128} width={64} height={24} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={1.6} />
            <ALbl x={320} y={144} size={11.5} anchor="middle" fill={VIOLET} weight={700}>
              {L.capSingular}
            </ALbl>
          </g>
        </Timed>
      ))}

      {/* one caption at a time, three fixed slots (L3: ≥ 2.5 s each) */}
      <Timed start={0.02} end={0.22} dur={DUR}>
        <ALbl x={120} y={250} size={12} fill={AMBER}>
          {L.capChase}
        </ALbl>
      </Timed>
      <Timed start={0.26} end={0.4} dur={DUR}>
        <ALbl x={330} y={250} size={12} fill="var(--danger)">
          {L.capEdge}
        </ALbl>
      </Timed>
      <Timed start={0.6} end={0.86} dur={DUR}>
        <ALbl x={330} y={250} size={12} fill={VIOLET}>
          {L.capFlip}
        </ALbl>
      </Timed>
    </Amb>
  );
}
