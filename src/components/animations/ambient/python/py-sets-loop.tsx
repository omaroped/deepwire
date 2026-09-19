"use client";

/* ============================================================
   M69 — py-sets ambient loop (480×270, pure SMIL, 10s)
   The venn breath: two circles orbit slightly closer and apart;
   when they overlap the shared lens pulses green (intersection
   &) during the first half; when they merge fully the whole
   union area pulses amber (union |) during the second half.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 10;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

const Y = 140;
const R = 62;

export function PySetsLoop(_: AmbientSceneProps) {
  /* intersection pulse [0.1–0.4], union pulse [0.6–0.9] */
  const lensPulse = pulseAnim(0.1, 0.03, 0.28, 1);
  const unionPulse = pulseAnim(0.6, 0.03, 0.28, 1);
  /* circles: far apart → overlapping → merged → apart */
  const cx = (t: number, side: 1 | -1) => {
    /* centers: 150↔240 across the cycle (mirrored) */
    const base = 240 + side * 66;
    return base + side * (t < 0.35 ? 34 * (t / 0.35) : t < 0.55 ? 34 - 70 * ((t - 0.35) / 0.2) : t < 0.85 ? -36 : -36 + 102 * ((t - 0.85) / 0.15));
  };
  return (
    <Amb title="Two sets breathing: their shared lens glows for &, then the whole union glows for |">
      {/* the shared lens (intersection) — visible while overlapping */}
      <g opacity={0}>
        <animate attributeName="opacity" values={lensPulse.values} keyTimes={lensPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <path d="M 240 86 A 62 62 0 0 1 240 194 A 62 62 0 0 1 240 86 Z" fill={GREEN} opacity={0.3} />
        <path d="M 240 86 A 62 62 0 0 1 240 194" fill="none" stroke={GREEN} strokeWidth={1.6} />
        <path d="M 240 86 A 62 62 0 0 0 240 194" fill="none" stroke={GREEN} strokeWidth={1.6} />
        <ALbl x={240} y={146} size={11} fill={GREEN}>
          3
        </ALbl>
      </g>

      {/* the two circles — their outlines always visible */}
      {[1, -1].map((side) => (
        <g key={side}>
          <circle cx={cx(0, side as 1 | -1)} cy={Y} r={R} fill="none" stroke={side === 1 ? CYAN : VIOLET} strokeWidth={2}>
            <animate attributeName="cx" values={`${cx(0, side as 1 | -1)};${cx(0.35, side as 1 | -1)};${cx(0.55, side as 1 | -1)};${cx(0.85, side as 1 | -1)};${cx(1, side as 1 | -1)}`} keyTimes="0;0.35;0.55;0.85;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1" />
          </circle>
          {/* the circle's own element */}
          <g opacity={0.85}>
            <circle cx={cx(0, side as 1 | -1) + side * 26} cy={Y - 22} r={11} fill="var(--card)" stroke={side === 1 ? CYAN : VIOLET} strokeWidth={1.4} />
            <animate attributeName="cx" values={`${cx(0, side as 1 | -1) + side * 26};${cx(0.35, side as 1 | -1) + side * 26};${cx(0.55, side as 1 | -1) + side * 26};${cx(0.85, side as 1 | -1) + side * 26};${cx(1, side as 1 | -1) + side * 26}`} keyTimes="0;0.35;0.55;0.85;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1" />
            <ALbl x={cx(0, side as 1 | -1) + side * 26} y={Y - 21} size={9.5} fill={side === 1 ? CYAN : VIOLET}>
              {side === 1 ? "1" : "4"}
            </ALbl>
            <animate attributeName="x" values={`${cx(0, side as 1 | -1) + side * 26};${cx(0.35, side as 1 | -1) + side * 26};${cx(0.55, side as 1 | -1) + side * 26};${cx(0.85, side as 1 | -1) + side * 26};${cx(1, side as 1 | -1) + side * 26}`} keyTimes="0;0.35;0.55;0.85;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1" />
          </g>
        </g>
      ))}

      {/* the union glow — when merged */}
      <g opacity={0}>
        <animate attributeName="opacity" values={unionPulse.values} keyTimes={unionPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ellipse cx={240} cy={Y} rx={78} ry={R} fill={AMBER} opacity={0.18} />
        <ALbl x={240} y={Y + 44} size={9.5} fill={AMBER}>
          union |
        </ALbl>
      </g>

      {/* phase captions */}
      <g opacity={0}>
        <animate attributeName="opacity" values={lensPulse.values} keyTimes={lensPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={130} y={236} size={9.5} fill={GREEN}>
          s1 &amp; s2 = {`{3}`}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={unionPulse.values} keyTimes={unionPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={350} y={236} size={9.5} fill={AMBER}>
          s1 | s2 = {`{1, 3, 4}`}
        </ALbl>
      </g>
    </Amb>
  );
}

export const PY_SETS_LOOP_LABELS = {
  ar: "دائرتان تتنفسان: حين تتقاطعان يتوهج العدسة المشتركة (&)، وحين تندمجان يتوهج الاتحاد كله (|)",
  en: "Two circles breathing: when they overlap the shared lens glows (&), when they merge the whole union glows (|)",
};
