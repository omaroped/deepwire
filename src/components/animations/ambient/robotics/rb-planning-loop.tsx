"use client";

/* ============================================================
   Rb-planning ambient loop (480×270, pure SMIL, 24 s — §6 L6)
   The REAL A* search, forever (§5 rb-planning). Every mover reads
   rb-planning-loop-samples.ts — GENERATED from buildAstarRun() +
   buildGreedyRun() (the same pure modules the guided scene and the
   CI law run) through the kit's fitView map. Nothing here is hand-
   animated and the React kit is NOT used: loops are hand-drawn SMIL
   only. ONE clock: every element carries dur="24s" · begin at
   document time 0 · repeatCount="indefinite" — no secondary clocks.

   ONE cycle = 24 s (L6, stated):
     EXPAND 0–9 s   the frontier floods the grid — 53 closes span
                     the phase linearly (closeT = 9·k/53, the goal
                     closes exactly at 9.00 s); a cell's amber OPEN
                     tint appears at its first open event and
                     switches to the green CLOSED tint at its close
                     (discrete tints, one <animate> per layer).
     PATH 9–12 s    the 25 path cells light violet in order while
                     the polyline draws (dashoffset 1→0, linear).
     DRIVE 12–20 s  the robot walks the path cell centres at
                     1.5 m/s (translate linear); the greedy dashed
                     line slams wall B — danger flash + X on (3,5)
                     at 12.5 s, the contrast beat.
     RESET 20–24 s  the LIT world fades out over 400 ms (the L4
                     crossfade allowance), every tint layer snaps
                     dim inside the hidden window, the robot hands
                     back to its start pose and fades in there.

   Laws (§6): L1 one idea per cycle — flood → path → drive → reset,
   the cause→effect of planning vs the greedy foil. L2 the grid
   spans 307.5 px of the 480 stage (64 %, ≥ 55 %; the §5-prescribed
   fitView bounds). L3 ONE centred caption slot, one caption per
   phase, each holding ≥ 2.5 s at FULL contrast after Timed's 3 %
   fades (measured at generation). L4 the last frame EQUALS the
   first — every emitted string has values[0] == values[last], the
   robot's t=24 pose == its t=0 pose == the start cell centre
   (asserted at generation); the two 400 ms masks below (OP_LIT/
   OP_ROB literals — keep in sync with rb-planning-loop-samples.ts)
   fade over coincident pixels. L5 the loop runs the real A* via
   the generator. L6 period 24 s stated here; prefers-reduced-
   motion is the Amb wrapper's hold — the SMIL clock pauses, we do
   not fight it.

   The D4 nested-child fix: the robot's heading rotate lives on a
   CHILD <g> inside the translated one — an animateTransform
   REPLACES its target's transform, so the pivot IS the robot's
   centre. The translate g also carries the static START_POSE
   transform as the no-SMIL fallback pose.
   ============================================================ */

import React from "react";
export { RB_PLANNING_LOOP_LABELS } from "./rb-planning-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_PLANNING_LOOP_TEXTS } from "./rb-planning-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  DUR, BOARD, GRID_D, BLOCKED_S, LAYERS,
  PATH_D, GREEDY,
  R_T, R_T_KT, R_ROT, R_ROT_KT, START_POSE, START_DOT, GOAL_DOT,
  CH_W, CH_H,
  CAP_FLOOD, CAP_PATH, CAP_DRIVE, CAP_RESET,
} from "./rb-planning-loop-samples";

const ACC = "var(--mod-robotics)";
const AMBER = "var(--net-amber)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

type Layer = (typeof LAYERS)[number];
const TINT: Record<Layer["role"], string> = { amber: AMBER, green: GREEN, violet: VIOLET };

/* ONE discrete opacity <animate> per tint layer — the strings are
   GENERATED (values[0] == values[last] == 0, keyTimes span [0,1]). */
function TintRect({ layer }: { layer: Layer }) {
  return (
    <rect data-motion-map="frontier:astar-cycle" x={layer.x} y={layer.y} width={layer.w} height={layer.h} rx={2.5} fill={TINT[layer.role]} opacity={0}>
      <animate attributeName="opacity" values={layer.op} keyTimes={layer.kt} dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
    </rect>
  );
}

/* the simplified top-down robot glyph (kit style, hand-drawn): the
   metre-true 0.40 × 0.30 m chassis, two dark drive-wheel bars, ONE
   heading notch at the front (+x local). Shapes only — the texts
   law holds here. */
function RobotGlyph() {
  const hw = CH_W / 2;
  const hh = CH_H / 2;
  return (
    <>
      <rect x={-CH_W * 0.18} y={-hh - 1.4} width={CH_W * 0.36} height={3.2} rx={1.4} fill="var(--ink)" opacity={0.9} />
      <rect x={-CH_W * 0.18} y={hh - 1.8} width={CH_W * 0.36} height={3.2} rx={1.4} fill="var(--ink)" opacity={0.9} />
      <rect x={-hw} y={-hh} width={CH_W} height={CH_H} rx={2} fill={ACC} stroke="var(--ink)" strokeWidth={1.4} opacity={0.95} />
      <polygon points={`${hw + 4.6},0 ${hw - 1.5},-3 ${hw - 1.5},3`} fill="var(--net-green)" stroke="var(--ink)" strokeWidth={0.8} />
    </>
  );
}

export function RbPlanningLoop({ lang }: AmbientSceneProps) {
  const L = RB_PLANNING_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: at 390 the 480-wide stage renders ≈ 340 px, so 12 u captions
     land near 8 px — under the law. Below 520 px viewport the caption
     sizes scale by 1.42 so they RENDER ≥ 12 px; the centred slot
     still fits. */
  const small = useNarrowViewport(520);
  const fs = (u: number) => (small ? u * 1.42 : u);
  return (
    <Amb title={L.ariaTitle}>
      {/* the static first-frame truth: board, hairline grid, walls,
          start/goal dots — identical at t=0 and t=24 (L4) */}
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={6} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
      <path d={GRID_D} fill="none" stroke="var(--hairline)" strokeWidth={1} opacity={0.55} />
      {BLOCKED_S.map((b, i) => (
        <rect key={`b${i}`} x={b.x} y={b.y} width={b.w} height={b.h} rx={3} fill="var(--ink)" opacity={0.24} />
      ))}
      <circle cx={GOAL_DOT.x} cy={GOAL_DOT.y} r={3.2} fill={VIOLET} />
      <circle cx={START_DOT.x} cy={START_DOT.y} r={3.2} fill={ACC} />

      {/* the LIT world — frontier + path + greedy foil. OP_LIT mask
          (keep in sync with samples): fades out 400 ms at 20 s, back
          in 400 ms at 23.6→24 s over coincident pixels (everything
          inside is dim at both ends — L4). */}
      <g data-motion-map="grid-fade:astar-cycle">
        <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.83333;0.85;0.98333;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />

        {/* the frontier flood: amber open tints → green closed tints,
            each at its real event time from buildAstarRun().events */}
        <g>
          {LAYERS.filter((l) => l.role !== "violet").map((l) => (
            <TintRect key={`f${l.role}-${l.x}-${l.y}`} layer={l} />
          ))}
        </g>

        {/* the path: violet cells light in order + the polyline draws
            (dasharray 1 1 on pathLength 1, span 2 = one dash period) */}
        <g>
          {LAYERS.filter((l) => l.role === "violet").map((l) => (
            <TintRect key={`p${l.x}-${l.y}`} layer={l} />
          ))}
          <path data-motion-map="path-cells:astar-cycle" d={PATH_D} pathLength={1} fill="none" stroke={VIOLET} strokeWidth={3} strokeDasharray="1 1" opacity={0.9}>
            {/* draw-on 9→12 s, then hidden again inside the LIT mask's
                opacity-0 window (DRAW_V/DRAW_KT in rb-planning-loop-
                samples.ts — keep in sync; scan-smil verifies the dash
                span 2 against the dash period 1+1 statically) */}
            <animate attributeName="stroke-dashoffset" values="1;1;0;0;-1;-1" keyTimes="0;0.375;0.5;0.86;0.87;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
          </path>
        </g>

        {/* the greedy foil: the dashed straight line darts out at
            12.2 s and slams wall B at 12.5 s (discrete windows —
            keep in sync with samples GREEDY inT/hitT/flashOffT) */}
        <g data-motion-map="path-cells:astar-cycle">
          <animate attributeName="opacity" values="0;1;0;0" keyTimes="0;0.5083;0.87;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
          <line x1={GREEDY.x1} y1={GREEDY.y1} x2={GREEDY.x2} y2={GREEDY.y2} stroke={DANGER} strokeWidth={2} strokeDasharray="5 4" opacity={0.85} />
        </g>
        <g data-motion-map="path-cells:astar-cycle">
          <animate attributeName="opacity" values="0;1;0;0" keyTimes="0;0.5208;0.87;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
          <line x1={GREEDY.hit.x + 5} y1={GREEDY.hit.y + 5} x2={GREEDY.hit.x + GREEDY.hit.w - 5} y2={GREEDY.hit.y + GREEDY.hit.h - 5} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={GREEDY.hit.x + GREEDY.hit.w - 5} y1={GREEDY.hit.y + 5} x2={GREEDY.hit.x + 5} y2={GREEDY.hit.y + GREEDY.hit.h - 5} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round" />
        </g>
        {/* the brief danger flash on the hit cell: 12.5→13.0 s */}
        <rect data-motion-map="greedy-flash:astar-cycle" x={GREEDY.hit.x} y={GREEDY.hit.y} width={GREEDY.hit.w} height={GREEDY.hit.h} rx={2.5} fill={DANGER} opacity={0}>
          <animate attributeName="opacity" values="0;0.45;0;0" keyTimes="0;0.5208;0.5417;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
        </rect>
      </g>

      {/* the robot — translate (outer g, linear, 25 cell-boundary
          keyTimes) > rotate (child g, the D4 pivot fix) > glyph.
          OP_ROB mask (keep in sync with samples): fades out with the
          grid at 20 s, hands back to the start pose hidden, fades in
          at the start 20.9→21.3 s — the wrap pose IS the first pose. */}
      <g data-motion-map="robot:astar-cycle">
        <animate attributeName="opacity" values="1;1;0;0;1;1" keyTimes="0;0.83333;0.85;0.87083;0.8875;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <g transform={`translate(${START_POSE.x} ${START_POSE.y})`}>
          <g data-motion-map="robot:astar-cycle">
            <animateTransform attributeName="transform" type="translate" values={R_T} keyTimes={R_T_KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
            <g data-motion-map="robot-heading:astar-cycle">
              <animateTransform attributeName="transform" type="rotate" values={R_ROT} keyTimes={R_ROT_KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
              <RobotGlyph />
            </g>
          </g>
        </g>
      </g>

      {/* one caption per phase, ONE centred slot (L3: each window
          holds ≥ 2.5 s at full contrast after Timed's 3 % fades —
          measured at generation). Safe area: centred at x = 240,
          y = 252 — below the grid's south edge (y ≈ 237.5), above
          the stage floor, clear of the floating corner buttons. */}
      <Timed start={CAP_FLOOD[0]} end={CAP_FLOOD[1]} dur={DUR}>
        <ALbl x={240} y={252} size={fs(12)} fill={GREEN}>
          {L.capFlood}
        </ALbl>
      </Timed>
      <Timed start={CAP_PATH[0]} end={CAP_PATH[1]} dur={DUR}>
        <ALbl x={240} y={252} size={fs(12)} fill={VIOLET}>
          {L.capPath}
        </ALbl>
      </Timed>
      <Timed start={CAP_DRIVE[0]} end={CAP_DRIVE[1]} dur={DUR}>
        <ALbl x={240} y={252} size={fs(12)} fill={ACC}>
          {L.capDrive}
        </ALbl>
      </Timed>
      <Timed start={CAP_RESET[0]} end={CAP_RESET[1]} dur={DUR}>
        <ALbl x={240} y={252} size={fs(12)} fill="var(--ink-2)">
          {L.capReset}
        </ALbl>
      </Timed>
    </Amb>
  );
}
