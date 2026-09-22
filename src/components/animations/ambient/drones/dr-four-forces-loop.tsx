"use client";

/* ============================================================
   DR-FOUR-FORCES ambient loop (480×270, pure SMIL, 12s)
   Named elements (semantic-motion law):
   - WingAirfoil: the cambered section riding the sheet
   - StreamField: air particles — fast above, slow below
   - LiftVector: the breathing lift arrow
   - ForceQuarter: the four force labels cycling in pairs
   ============================================================ */

import React from "react";
import { Amb, ALbl, FlowDot, Timed, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrFourForcesLoopBase({ labels }: { labels: Record<string, string> }) {
  const upper = "M 40 96 C 140 84 240 80 300 84 C 260 74 180 74 110 86";
  const lower = "M 40 176 C 150 180 260 180 300 176";
  /* LiftVector breathes ONCE per loop, inside the LIFT half of the
   * ForceQuarter cycle (S294/S295 reference pattern, as landed in
   * py-types-loop): a full-loop windowed pulse — dur={`${DUR}s`} resolves
   * statically and tiles by construction; y2 and the arrowhead morph share
   * keyTimes so the tip tracks the line; values start and end at each
   * element's base (y2=70, d drawn at 70) — seam-safe. */
  const liftY = pulseAnim(0.08, 0.12, 0.2, 52, 70);
  return (
    <Amb title={labels.title}>
      {/* WingAirfoil — the cambered section */}
      <g transform="translate(170 136)">
        <path
          d="M -120 8 C -64 -30 40 -34 96 -6 C 120 4 120 6 96 10 L -120 12 C -90 20 -70 20 -120 8 Z"
          fill="var(--card)"
          stroke="var(--mod-drones)"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </g>

      {/* StreamField — fast lane above, slow lane below.
          S294 period truth (FlowDot durs are JSX props, invisible to the
          static gate): 3s tiles the 12s loop (4 laps), 6s tiles it (2 laps);
          the head's opacity window 0;1;1;0 starts and ends at 0, so tiling
          durs make every dot seam-continuous. */}
      <FlowDot path={upper} dur={3} index={0} count={4} color="var(--net-cyan)" r={2.8} trail />
      <FlowDot path={upper} dur={3} index={1} count={4} color="var(--net-cyan)" r={2.8} trail />
      <FlowDot path={upper} dur={3} index={2} count={4} color="var(--net-cyan)" r={2.8} trail />
      <FlowDot path={upper} dur={3} index={3} count={4} color="var(--net-cyan)" r={2.8} trail />
      <FlowDot path={lower} dur={6} index={0} count={3} color="var(--ink-3)" r={2.4} />
      <FlowDot path={lower} dur={6} index={1} count={3} color="var(--ink-3)" r={2.4} />
      <FlowDot path={lower} dur={6} index={2} count={3} color="var(--ink-3)" r={2.4} />

      {/* LiftVector — one full-loop windowed breath (see liftY above) */}
      <g stroke="var(--mod-drones)" strokeWidth={2.6} strokeLinecap="round">
        <line x1={170} y1={122} x2={170} y2={70}>
          <animate attributeName="y2" values={liftY.values} keyTimes={liftY.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </line>
        <path d="M 170 70 l -6 10 h 12 Z" fill="var(--mod-drones)" stroke="none">
          <animate
            attributeName="d"
            values={`M 170 70 l -6 10 h 12 Z; M 170 70 l -6 10 h 12 Z; M 170 52 l -6 10 h 12 Z; M 170 70 l -6 10 h 12 Z; M 170 70 l -6 10 h 12 Z`}
            keyTimes={liftY.keyTimes}
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
        </path>
      </g>

      {/* ForceQuarter — the four forces alternate in focus */}
      <Timed start={0} end={0.5} dur={DUR}>
        <ALbl x={96} y={44} size={13} fill="var(--mod-drones-text)">
          {labels.lift}
        </ALbl>
        <ALbl x={330} y={44} size={13} fill="var(--net-amber)">
          {labels.thrust}
        </ALbl>
      </Timed>
      <Timed start={0.5} end={1} dur={DUR}>
        <ALbl x={110} y={228} size={13} fill="var(--danger)">
          {labels.weight}
        </ALbl>
        <ALbl x={350} y={228} size={13} fill="var(--danger)">
          {labels.drag}
        </ALbl>
      </Timed>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  lift: string;
  thrust: string;
  weight: string;
  drag: string;
}

export const DR_FOUR_FORCES_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "رفع يتنفس فوق جناح في مجرى هواء", lift: "الرفع", thrust: "الدفع", weight: "الوزن", drag: "السحب" },
  en: { title: "A breathing lift over a wing in the airstream", lift: "Lift", thrust: "Thrust", weight: "Weight", drag: "Drag" },
};

export function DrFourForcesLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_FOUR_FORCES_LOOP_LABELS.en : DR_FOUR_FORCES_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrFourForcesLoopBase labels={l} />;
}
