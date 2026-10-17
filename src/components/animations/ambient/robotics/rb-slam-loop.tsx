"use client";

/* ============================================================
   Rb-slam ambient loop (480×270, pure SMIL, 12s)
   The SLAM breath: the rover patrols its corridor loop while the
   laser fan paints (0–0.3), the ghost map drifts off the true
   walls (0.3–0.6), then the rover re-enters the start — the loop
   closes, the true walls snap on and everything straightens
   (0.82–0.97). Every window rides the 12s clock; the fan spins
   on a 3s sub-period (4 laps tile the cycle exactly).
   ============================================================ */

import React from "react";
export { RB_SLAM_LOOP_LABELS } from "./rb-slam-loop-texts";
import { Amb, ALbl, Timed, pulseAnim, PhaseDot, GlowNode, Ripple } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_SLAM_LOOP_TEXTS, RB_SLAM_LOOP_LABELS } from "./rb-slam-loop-texts";

const DUR = 12;
const ACC = "var(--mod-robotics)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const CYAN = "var(--net-cyan)";

/* corridor geometry: a jog in each wall */
const WALL_TOP = "M 60 96 L 200 96 L 200 78 L 420 78";
const WALL_BOT = "M 60 206 L 150 206 L 150 224 L 420 224";
/* the patrol circuit the rover dot rides */
const PATROL = "M 70 160 L 408 160 L 408 180 L 70 180 Z";

export function RbSlamLoop({ lang }: AmbientSceneProps) {
  const L = RB_SLAM_LOOP_TEXTS[lang ?? "ar"];
  /* ghost walls breathe harder mid-cycle, calm at closure */
  const driftPulse = pulseAnim(0.3, 0.18, 0.14, 0.62, 0.22);
  return (
    <Amb title={L.ariaTitle}>
      {/* true corridor walls */}
      <path d={WALL_TOP} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeLinecap="round" />
      <path d={WALL_BOT} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeLinecap="round" />

      {/* the drifted ghost copy — breathes during the drift window */}
      <g opacity={0}>
        <animate attributeName="opacity" values={driftPulse.values} keyTimes={driftPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <path d={WALL_TOP} fill="none" stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" transform="translate(5 5)" />
        <path d={WALL_BOT} fill="none" stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" transform="translate(5 5)" />
      </g>

      {/* closure: the true map snaps on in ACC, straight and confident */}
      <Timed start={0.82} end={0.97} dur={DUR}>
        <path d={WALL_TOP} fill="none" stroke={ACC} strokeWidth={2} strokeLinecap="round" />
        <path d={WALL_BOT} fill="none" stroke={ACC} strokeWidth={2} strokeLinecap="round" />
      </Timed>
      <Ripple x={70} y={170} start={0.82} dur={DUR} color={GREEN} maxR={52} />
      <GlowNode x={70} y={170} r={4} color={GREEN} dur={3} />

      {/* the rover patrols its circuit through the first 2/3 of the cycle */}
      <PhaseDot path={PATROL} start={0.01} travel={0.55} dur={DUR} color={ACC} r={4.5} trail={true} />

      {/* the painting fan spins at the corridor mouth (3s tiles 12s ×4) */}
      <Timed start={0.01} end={0.3} dur={DUR}>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 92 150" to="360 92 150" dur="3s" repeatCount="indefinite" />
          <g stroke={CYAN} strokeWidth={1.4} strokeLinecap="round" opacity={0.85}>
            <line x1={72} y1={150} x2={84} y2={150} />
            <line x1={100} y1={150} x2={112} y2={150} />
            <line x1={92} y1={130} x2={92} y2={142} />
            <line x1={92} y1={158} x2={92} y2={170} />
            <line x1={79} y1={137} x2={86} y2={144} opacity={0.5} />
            <line x1={105} y1={137} x2={98} y2={144} opacity={0.5} />
            <line x1={79} y1={163} x2={86} y2={156} opacity={0.5} />
            <line x1={105} y1={163} x2={98} y2={156} opacity={0.5} />
          </g>
          <circle cx={92} cy={150} r={3} fill={CYAN} />
        </g>
      </Timed>

      {/* one caption slot, three alternating phases */}
      <Timed start={0.04} end={0.28} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={CYAN}>
          {L.paints}
        </ALbl>
      </Timed>
      <Timed start={0.34} end={0.6} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={AMBER}>
          {L.drifts}
        </ALbl>
      </Timed>
      <Timed start={0.84} end={0.96} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={GREEN}>
          {L.closes}
        </ALbl>
      </Timed>
    </Amb>
  );
}
