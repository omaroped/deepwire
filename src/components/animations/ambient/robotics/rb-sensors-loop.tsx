"use client";

/* ============================================================
   Rb-sensors ambient loop (480×270, pure SMIL, 12s)
   The rover reads the world in quarters: ENCODER ticks pop and
   feed a register (0.02–0.26), the IMU board rocks on its 6s
   tilt against a world-fixed gravity arrow (0.26–0.5), the
   camera shutter flashes and its mini-pixels light (0.5–0.74),
   the LiDAR fan sweeps 4 rays across the wall arc locking hits
   (0.74–0.96). Each sense sends a reading dot down its radial
   spoke to the body, and a ring answers at the center — the
   world read from every direction. Sub-periods tile the 12s
   clock: 4s wheel, 6s tilt, 6s fan.
   ============================================================ */

import React from "react";
export { RB_SENSORS_LOOP_LABELS } from "./rb-sensors-loop-texts";
import { Amb, ALbl, Timed, Wire2, PhaseDot, GlowNode, Ripple, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_SENSORS_LOOP_TEXTS, RB_SENSORS_LOOP_LABELS } from "./rb-sensors-loop-texts";

const DUR = 12;
const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const AMBER = "var(--net-amber)";
const INK3 = "var(--ink-3)";

/* radial spokes: station → rover body (readings flow inward) */
const SP_ENC = "M 116 74 L 222 122";
const SP_IMU = "M 364 74 L 258 122";
const SP_CAM = "M 116 190 L 222 144";
const SP_LID = "M 364 190 L 258 144";

/* lidar wall arc around the sensor (376,196), r=28 */
const WALL_ARC = "M 351.8 182 A 28 28 0 0 1 400.2 182";

export function RbSensorsLoop({ lang }: AmbientSceneProps) {
  const L = RB_SENSORS_LOOP_TEXTS[lang ?? "ar"];
  const flash = pulseAnim(0.51, 0.015, 0.06, 0.5);
  const tickDot = [0.05, 0.09, 0.13].map((s) => pulseAnim(s, 0.02, 0.04, 1));
  const regFill = [0.07, 0.11, 0.15].map((s) => pulseAnim(s, 0.02, 0.05, 0.8, 0.4));
  const camCell = [0.56, 0.6, 0.64].map((s) => pulseAnim(s, 0.03, 0.06, 0.55, 0.45));
  const hit = [0.78, 0.84, 0.9].map((s) => pulseAnim(s, 0.02, 0.05, 0.95, 0.5));
  return (
    <Amb title={L.ariaTitle}>
      {/* the four radial spokes, resting dim */}
      <g stroke={INK3} strokeWidth={1.2} strokeDasharray="2 6" opacity={0.35} fill="none">
        <path d={SP_ENC} />
        <path d={SP_IMU} />
        <path d={SP_CAM} />
        <path d={SP_LID} />
      </g>

      {/* the rover — center of every reading */}
      <GlowNode x={240} y={132} r={3.5} color={ACC} dur={6} />
      <g>
        <rect x={218} y={118} width={44} height={26} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <circle cx={229} cy={147} r={5.5} fill="var(--card)" stroke={INK3} strokeWidth={1.3} />
        <circle cx={251} cy={147} r={5.5} fill="var(--card)" stroke={INK3} strokeWidth={1.3} />
        <circle cx={250} cy={129} r={2.2} fill={CYAN} />
      </g>

      {/* ---------- Q1 encoder: ticks feed a register ---------- */}
      <circle cx={104} cy={60} r={13} fill="none" stroke={CYAN} strokeWidth={1.4} opacity={0.3} />
      <rect x={132} y={46} width={22} height={28} rx={3} fill="none" stroke={INK3} strokeWidth={1.2} opacity={0.35} />
      <Timed start={0.02} end={0.26} dur={DUR}>
        <g>
          <Wire2 d={SP_ENC} color={CYAN} dur={DUR} />
          <g stroke={CYAN} strokeWidth={1.5} strokeLinecap="round">
            <animateTransform attributeName="transform" type="rotate" from="0 104 60" to="360 104 60" dur="4s" repeatCount="indefinite" />
            <line x1={92} y1={60} x2={116} y2={60} />
            <line x1={98} y1={49.6} x2={110} y2={70.4} />
            <line x1={110} y1={49.6} x2={98} y2={70.4} />
          </g>
          {tickDot.map((p, i) => (
            <g key={`td${i}`} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <circle cx={122} cy={54 + i * 6} r={2} fill={CYAN} />
            </g>
          ))}
          {regFill.map((p, i) => (
            <g key={`rf${i}`} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <rect x={135} y={49 + i * 8} width={16} height={6} rx={1.5} fill={CYAN} />
            </g>
          ))}
        </g>
      </Timed>

      {/* ---------- Q2 IMU: board tilts, gravity stays down ---------- */}
      <rect x={361} y={49} width={30} height={22} rx={3} fill="none" stroke={GREEN} strokeWidth={1.4} opacity={0.3} />
      <g stroke={INK3} strokeWidth={1.4} opacity={0.8}>
        <line x1={414} y1={48} x2={414} y2={68} />
        <path d="M 410 64 L 414 70 L 418 64 Z" fill={INK3} stroke="none" />
      </g>
      <Timed start={0.26} end={0.5} dur={DUR}>
        <g>
          <Wire2 d={SP_IMU} color={GREEN} dur={DUR} />
          <g transform="translate(376 60)">
            <g>
              <animateTransform attributeName="transform" type="rotate" values="10;-10;10" keyTimes="0;0.48;1" dur="6s" repeatCount="indefinite" />
              <rect x={-15} y={-11} width={30} height={22} rx={3} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
              <circle cx={0} cy={0} r={5} fill="none" stroke={INK3} strokeWidth={1.2} />
              <circle cx={2} cy={-2} r={1.6} fill={GREEN} />
            </g>
          </g>
        </g>
      </Timed>

      {/* ---------- Q3 camera: shutter flash, pixels light ---------- */}
      <rect x={86} y={182} width={36} height={28} rx={3} fill="none" stroke={VIOLET} strokeWidth={1.4} opacity={0.3} />
      <Timed start={0.5} end={0.74} dur={DUR}>
        <g>
          <Wire2 d={SP_CAM} color={VIOLET} dur={DUR} />
          <rect x={86} y={182} width={36} height={28} rx={3} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
          <circle cx={104} cy={196} r={6} fill="none" stroke={INK3} strokeWidth={1.3} />
          <g opacity={0}>
            <animate attributeName="opacity" values={flash.values} keyTimes={flash.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <rect x={86} y={182} width={36} height={28} rx={3} fill={VIOLET} />
          </g>
          {camCell.map((p, i) => (
            <g key={`cc${i}`} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <rect x={89 + (i % 2) * 9} y={185 + Math.floor(i / 2) * 9} width={7} height={7} fill={VIOLET} />
            </g>
          ))}
        </g>
      </Timed>

      {/* ---------- Q4 lidar: fan sweeps, hits lock on the wall ---------- */}
      <circle cx={376} cy={196} r={3} fill={AMBER} opacity={0.4} />
      <path d={WALL_ARC} fill="none" stroke={INK3} strokeWidth={1.4} opacity={0.4} />
      <Timed start={0.74} end={0.96} dur={DUR}>
        <g>
          <Wire2 d={SP_LID} color={AMBER} dur={DUR} />
          <circle cx={376} cy={196} r={3} fill={AMBER} />
          <g stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" opacity={0.85}>
            <animateTransform attributeName="transform" type="rotate" from="0 376 196" to="360 376 196" dur="6s" repeatCount="indefinite" />
            <line x1={381} y1={196} x2={402} y2={196} />
            <line x1={376} y1={201} x2={376} y2={222} />
            <line x1={371} y1={196} x2={350} y2={196} />
            <line x1={376} y1={191} x2={376} y2={170} />
          </g>
          {hit.map((p, i) => (
            <g key={`h${i}`} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <circle cx={362 + i * 14} cy={i === 1 ? 168 : 172} r={2.4} fill={AMBER} />
            </g>
          ))}
        </g>
      </Timed>

      {/* each sense sends a reading down its spoke; a ring answers */}
      <PhaseDot path={SP_ENC} start={0.05} travel={0.09} dur={DUR} color={CYAN} r={3.2} />
      <PhaseDot path={SP_IMU} start={0.3} travel={0.09} dur={DUR} color={GREEN} r={3.2} />
      <PhaseDot path={SP_CAM} start={0.55} travel={0.09} dur={DUR} color={VIOLET} r={3.2} />
      <PhaseDot path={SP_LID} start={0.79} travel={0.09} dur={DUR} color={AMBER} r={3.2} />
      <Ripple x={240} y={132} start={0.14} dur={DUR} color={CYAN} maxR={20} />
      <Ripple x={240} y={132} start={0.39} dur={DUR} color={GREEN} maxR={20} />
      <Ripple x={240} y={132} start={0.64} dur={DUR} color={VIOLET} maxR={20} />
      <Ripple x={240} y={132} start={0.88} dur={DUR} color={AMBER} maxR={20} />

      {/* station names */}
      <ALbl x={104} y={36} size={12} fill={CYAN}>
        {L.enc}
      </ALbl>
      <ALbl x={376} y={36} size={12} fill={GREEN}>
        {L.imu}
      </ALbl>
      <ALbl x={104} y={234} size={12} fill={VIOLET}>
        {L.cam}
      </ALbl>
      <ALbl x={376} y={234} size={12} fill={AMBER}>
        {L.lidar}
      </ALbl>

      {/* the two families, one caption slot */}
      <Timed start={0.04} end={0.47} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill="var(--ink-2)">
          {L.capBody}
        </ALbl>
      </Timed>
      <Timed start={0.53} end={0.94} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill="var(--ink-2)">
          {L.capWorld}
        </ALbl>
      </Timed>
    </Amb>
  );
}
