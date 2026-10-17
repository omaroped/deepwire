"use client";

/* ============================================================
   Rb-planning ambient loop (480×270, pure SMIL, 12s)
   The wave → trace → smooth breath, tiled on the 12s clock:
   flood 0–0.45 (rings appear in six group waves from the goal),
   trace 0.45–0.7 (path cells light, the rover reads downhill),
   smooth+drive 0.7–0.95 (the spline overtakes the blocky path),
   reset fade 0.94–0.97. Ring groups come from an explicit
   precomputed table — no runtime search anywhere.
   ============================================================ */

import React from "react";
export { RB_PLANNING_LOOP_LABELS } from "./rb-planning-loop-texts";
import { Amb, ALbl, Timed, PhaseDot, GlowNode } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_PLANNING_LOOP_TEXTS, RB_PLANNING_LOOP_LABELS } from "./rb-planning-loop-texts";

const DUR = 12;
const ACC = "var(--mod-robotics)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* ---------- mini grid: 8×5 cells, 34×26 ---------- */
const GX = 104;
const GY = 78;
const CW = 34;
const CH = 26;
const COLS = 8;
const ROWS = 5;
const GOAL: [number, number] = [7, 0];
const START: [number, number] = [0, 4];

/* BFS ring numbers from the goal, row-major, -1 = blocked */
const RINGS: number[] = [
  7, 6, 5, 4, 3, 2, 1, 0,
  8, 7, 6, -1, 4, 3, 2, 1,
  9, 8, 7, -1, 5, 4, 3, 2,
  10, 9, 8, 7, 6, -1, 4, 3,
  11, 10, 9, 8, 7, 6, 5, 4,
];

/* the downhill chain (checked against RINGS: strict descent) */
const PATH: Array<[number, number]> = [
  [0, 4], [0, 3], [0, 2], [0, 1], [1, 1], [2, 1], [2, 0],
  [3, 0], [4, 0], [5, 0], [6, 0], [7, 0],
];

const cc = (c: number, r: number): [number, number] => [GX + c * CW + CW / 2, GY + r * CH + CH / 2];
const PATH_D = `M ${PATH.map(([c, r]) => cc(c, r).join(" ")).join(" L ")}`;
const SPLINE_D = "M 121 195 C 117 160 112 130 138 117 L 172 117 C 182 117 180 91 189 91 L 344 91";
/* the rover rides the spline in the smooth window */
const DRIVE = "M 121 195 C 117 160 112 130 138 117 L 172 117 C 182 117 180 91 189 91 L 344 91";

export function RbPlanningLoop({ lang }: AmbientSceneProps) {
  const L = RB_PLANNING_LOOP_TEXTS[lang ?? "ar"];
  /* flood wave groups: rings 0-1, 2-3, 4-5, 6-7, 8-9, 10-11 */
  const waveGroups: Array<Array<[number, number]>> = [[], [], [], [], [], []];
  RINGS.forEach((ring, idx) => {
    if (ring >= 0) waveGroups[Math.floor(ring / 2)][idx % COLS] = waveGroups[Math.floor(ring / 2)][Math.floor(idx / COLS)] || [];
    /* index math below builds cells directly instead */
  });
  /* build cells per group explicitly (deterministic) */
  const cells: Array<{ c: number; r: number; g: number }> = [];
  RINGS.forEach((ring, idx) => {
    if (ring >= 0) cells.push({ c: idx % COLS, r: Math.floor(idx / COLS), g: Math.floor(ring / 2) });
  });
  const [gcx, gcy] = cc(...GOAL);
  return (
    <Amb title={L.ariaTitle}>
      {/* the whole board fades for the reset seam */}
      <Timed start={0} end={0.97} dur={DUR}>
        <g>
          <rect x={GX} y={GY} width={COLS * CW} height={ROWS * CH} rx={6} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
          {/* obstacles */}
          {RINGS.map((ring, idx) =>
            ring < 0 ? (
              <rect key={`o${idx}`} x={GX + (idx % COLS) * CW + 2} y={GY + Math.floor(idx / COLS) * CH + 2} width={CW - 4} height={CH - 4} rx={3} fill={AMBER} opacity={0.32} />
            ) : null
          )}
          {/* the flood: six group windows from the goal outward */}
          {cells.map(({ c, r, g }) => (
            <Timed key={`w${c}-${r}`} start={0.02 + g * 0.06} end={0.92} dur={DUR}>
              <rect x={GX + c * CW + 2} y={GY + r * CH + 2} width={CW - 4} height={CH - 4} rx={3} fill={GREEN} opacity={0.2} />
            </Timed>
          ))}
          {/* the trace: path cells light against the current */}
          {PATH.map(([c, r], i) => (
            <Timed key={`p${i}`} start={0.45 + i * 0.012} end={0.9} dur={DUR}>
              <rect x={GX + c * CW + 2} y={GY + r * CH + 2} width={CW - 4} height={CH - 4} rx={3} fill={GREEN} opacity={0.4} />
            </Timed>
          ))}
          {/* the blocky path, then the smoothing curve over it */}
          <Timed start={0.46} end={0.72} dur={DUR}>
            <path d={PATH_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="4 4" />
          </Timed>
          <Timed start={0.7} end={0.95} dur={DUR}>
            <path d={SPLINE_D} fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" />
          </Timed>
          <circle cx={gcx} cy={gcy} r={3.5} fill={VIOLET} />
          <circle cx={cc(...START)[0]} cy={cc(...START)[1]} r={3.5} fill={ACC} />
        </g>
      </Timed>
      <GlowNode x={gcx} y={gcy} r={4} color={VIOLET} dur={3} />

      {/* the rover: reads the blocky chain, then drives the spline */}
      <PhaseDot path={PATH_D} start={0.5} travel={0.16} dur={DUR} color={ACC} r={3.6} trail={true} />
      <PhaseDot path={DRIVE} start={0.73} travel={0.17} dur={DUR} color={GREEN} r={3.6} trail={true} />

      {/* one caption slot, three alternating phases */}
      <Timed start={0.06} end={0.42} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={GREEN}>
          {L.flood}
        </ALbl>
      </Timed>
      <Timed start={0.47} end={0.68} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={ACC}>
          {L.trace}
        </ALbl>
      </Timed>
      <Timed start={0.73} end={0.94} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={GREEN}>
          {L.smooth}
        </ALbl>
      </Timed>
    </Amb>
  );
}
