"use client";

/* ============================================================
   Rb-frames ambient loop (480×270, pure SMIL, 12s)
   "Where is it? Depends who you ask." One ball at dead center
   that never moves; the transform tree world → base → camera →
   ball stands around it as three frame chips, each reporting
   DIFFERENT numbers for the same point. The frames speak in
   turns (Timed thirds): each chip is visible in its own third
   while its tree branch glows (pulseAnim staggered) and a
   PhaseDot walks that branch. A ripple on the ball closes the
   walk — the query arrived; the truth never moved.
   ============================================================ */

import React from "react";
export { RB_FRAMES_LOOP_LABELS } from "./rb-frames-loop-texts";
import { Amb, ALbl, AChip, Timed, pulseAnim, PhaseDot, Ripple, GlowNode } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_FRAMES_LOOP_TEXTS } from "./rb-frames-loop-texts";

const DUR = 12;
const BALL_X = 240;
const BALL_Y = 140;
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const CYAN = "var(--net-cyan)";
const ACC = "var(--mod-robotics)";

/* the tree: world → base → camera → ball */
const E1 = "M 150 60 L 330 60";
const E2 = "M 330 60 L 240 222";
const E3 = "M 240 222 L 240 140";

/* branch glows — pulseAnim staggered, one per third */
const GLOW1 = pulseAnim(0.05, 0.07, 0.16, 0.85);
const GLOW2 = pulseAnim(0.38, 0.07, 0.16, 0.85);
const GLOW3 = pulseAnim(0.71, 0.07, 0.16, 0.85);

export function RbFramesLoop({ lang }: AmbientSceneProps) {
  const L = RB_FRAMES_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title={L.ariaTitle}>
      {/* the tree skeleton — faint, always there */}
      <path d={E1} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} opacity={0.35} />
      <path d={E2} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} opacity={0.35} />
      <path d={E3} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} opacity={0.35} />

      {/* branch glows — light one after another with the walk */}
      <g opacity={0}>
        <animate attributeName="opacity" values={GLOW1.values} keyTimes={GLOW1.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <path d={E1} fill="none" stroke={GREEN} strokeWidth={5.5} strokeLinecap="round" opacity={0.18} />
        <path d={E1} fill="none" stroke={GREEN} strokeWidth={2.2} strokeLinecap="round" />
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={GLOW2.values} keyTimes={GLOW2.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <path d={E2} fill="none" stroke={ACC} strokeWidth={5.5} strokeLinecap="round" opacity={0.18} />
        <path d={E2} fill="none" stroke={ACC} strokeWidth={2.2} strokeLinecap="round" />
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={GLOW3.values} keyTimes={GLOW3.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <path d={E3} fill="none" stroke={VIOLET} strokeWidth={5.5} strokeLinecap="round" opacity={0.18} />
        <path d={E3} fill="none" stroke={VIOLET} strokeWidth={2.2} strokeLinecap="round" />
      </g>

      {/* the walk — one query dot per branch, in its third */}
      <PhaseDot path={E1} start={0.06} travel={0.2} dur={DUR} color={GREEN} r={3.2} />
      <PhaseDot path={E2} start={0.39} travel={0.2} dur={DUR} color={ACC} r={3.2} />
      <PhaseDot path={E3} start={0.72} travel={0.16} dur={DUR} color={VIOLET} r={3.2} />

      {/* the ball — dead center, never moves */}
      <GlowNode x={BALL_X} y={BALL_Y} r={6.5} color={CYAN} dur={6} />
      <circle cx={BALL_X} cy={BALL_Y} r={12.5} fill="none" stroke={CYAN} strokeWidth={1.2} opacity={0.45} />

      {/* three frame chips — each visible/updated in its own third,
          each reporting different numbers for the same point */}
      <Timed start={0.02} end={0.31} dur={DUR}>
        <AChip x={150} y={60} label={`${L.world} · 212, 84`} color={GREEN} />
      </Timed>
      <Timed start={0.35} end={0.64} dur={DUR}>
        <AChip x={330} y={60} label={`${L.base} · 96, 40`} color={ACC} />
      </Timed>
      <Timed start={0.68} end={0.97} dur={DUR}>
        <AChip x={240} y={222} label={`${L.camera} · -14, 23`} color={VIOLET} />
      </Timed>

      {/* the query arrives at the ball — truth unchanged */}
      <Ripple x={BALL_X} y={BALL_Y} start={0.94} dur={DUR} color={CYAN} maxR={34} />

      {/* two captions, one slot, causal with the walk */}
      <Timed start={0.02} end={0.3} dur={DUR}>
        <ALbl x={240} y={254} size={12} fill="var(--ink-2)">
          {L.capFrames}
        </ALbl>
      </Timed>
      <Timed start={0.68} end={0.97} dur={DUR}>
        <ALbl x={240} y={254} size={12} fill="var(--ink-2)">
          {L.capTree}
        </ALbl>
      </Timed>
    </Amb>
  );
}
