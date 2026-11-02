"use client";

/* ============================================================
   Rb-kinematics ambient loop (480×270, pure SMIL, 24 s — §6 L6)
   §5 rb-kinematics, the Director's fix: "the angles sweep one
   joint at a time, with the moving joint highlighted and its
   arc growing. Today all three joints move at once and nothing
   reads." The 24 s cycle is three 8 s beats on ONE clock —
   every animateTransform shares the same dur + keyTimes +
   keySplines (poses live in rb-kinematics-loop-samples.ts, the
   accepted D4 pattern; every pose is the KIT's real
   fk(q, LINKS_M) with the guided scene's links
   [0.42, 0.34, 0.23] m — truthful motion, L5):

     beat 1  0.000–0.333  q1 15°→165°→15°  the shoulder alone:
                          the straight arm fans, tip ON the ring
     beat 2  0.333–0.667  q2  0°→ 95°→ 0°  the elbow alone:
                          the tip arcs about the frozen elbow
     beat 3  0.667–1.000  q3  0°→ 75°→ 0°  the wrist alone:
                          the tip turns about the frozen wrist

   Each beat: hold → ease-in-out sweep → ease-in-out return →
   hold; every value list starts and ends on its first value, so
   the wrap is seamless (L4). The moving joint's link brightens
   (Timed beat window) while the frozen ones sit at 55 % ink; its
   angle arc at the joint GROWS with the sweep (a dash reveal
   spline-synced to the rotate — the visible arc IS the current
   angle); a beat-coloured trail lights the tip's rail behind it;
   the badge 1/2/3 rides its joint upright (counter-rotated on
   the same clock). The tip glow sits at exactly (l3, 0) in the
   tool frame — fk's TCP — on the dotted ring drawn at the TRUE
   outer reach Σlinks·PX_PER_M. Captions: one per beat in the
   single centred lane, ≥ 2.5 s full contrast (L3). "DOF 3" chip
   steady and truthful. Nested-rotate law: every rotate lives on
   a bare child <g> — an animateTransform REPLACES its target's
   transform attribute (the D4 bug), so each pivot keeps its own
   translated parent.
   ============================================================ */

import React from "react";
export { RB_KINEMATICS_LOOP_LABELS } from "./rb-kinematics-loop-texts";
import { Amb, useLoopNarrow, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_KINEMATICS_LOOP_TEXTS } from "./rb-kinematics-loop-texts";
import {
  BX,
  BY,
  B2C,
  B3C,
  ARC1_D,
  ARC2_D,
  ARC3_D,
  BEATS,
  CAPS,
  DASH1,
  DASH2,
  DASH3,
  J1,
  J2,
  J3,
  KT,
  L_PX,
  RAIL1_D,
  RAIL2_D,
  RAIL3_D,
  RING_D,
  TRAIL1,
  TRAIL2,
  TRAIL3,
} from "./rb-kinematics-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: three 8 s beats, inside the §6 20–40 s rhythm. */
export const DUR = 24;

const ACC = "var(--mod-robotics)";
/* one beat colour each: arc + trail + caption + pivot ring */
const BEAT_COLORS = ["var(--net-cyan)", "var(--net-amber)", "var(--net-green)"];
/* frozen-joint ink vs the moving joint's bright overlay */
const DIM = 0.55;
/* per-segment ease-in-out — the same splines as the old sway, now on
   every segment of the ONE clock (holds interpolate nothing);
   keySplines entries are semicolon-separated (SMIL syntax) */
const SPLINES = Array.from({ length: 12 }, () => "0.37 0 0.63 1").join(";");

/* the tip glow, restated on the ONE clock (FL23 loop-one-clock: a
   GlowNode dur={8} call would be a second clock — law row :273).
   Same circles, same values, same rhythm as GlowNode renders — only
   the clock changes: the glow pulses once per 8 s beat, 3 pulses per
   period, each a keyTimes FRACTION of DUR = 24 (one pulse per beat,
   the moving joint's accent). Pulse seams are value-continuous
   (each restarts from the value it just ended on); keyTimes strictly
   monotonic, first 0, last 1. */
const PULSE_3_KT = "0;.16667;.33333;.5;.66667;.83333;1";

/* the shared rotate: identical dur/keyTimes/keySplines for every
   joint and badge counter-rotation — the ONE clock (00:04 #2) */
function ChainRotate({ values }: { values: string }) {
  return (
    <animateTransform
      attributeName="transform"
      type="rotate"
      values={values}
      keyTimes={KT}
      calcMode="spline"
      keySplines={SPLINES}
      dur={`${DUR}s`}
      repeatCount="indefinite"
    />
  );
}

/* a path whose visible dash grows/shrinks with the shared clock:
   the joint angle arcs and the tip trails (dash == r·|q| user px) */
function GrowArc({
  d,
  dash,
  color,
  width,
  opacity,
}: {
  d: string;
  dash: string;
  color: string;
  width: number;
  opacity: number;
}) {
  return (
    <path
      data-motion-map="joint-arc:sweep-arc"
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="butt"
      strokeDasharray={dash.split(";")[0]}
      opacity={opacity}
    >
      <animate
        attributeName="stroke-dasharray"
        values={dash}
        keyTimes={KT}
        calcMode="spline"
        keySplines={SPLINES}
        dur={`${DUR}s`}
        repeatCount="indefinite"
      />
    </path>
  );
}

/* the moving joint's link: soft halo + full-contrast stroke inside
   its beat window (the frozen links stay at the 55 % base ink) */
function BeatLink({
  len,
  width,
  color,
  beat,
}: {
  len: number;
  width: number;
  color: string;
  beat: [number, number];
}) {
  return (
    <Timed start={beat[0]} end={beat[1]} dur={DUR}>
      <line x1={0} y1={0} x2={len} y2={0} stroke={color} strokeWidth={width + 4.5} strokeLinecap="round" opacity={0.16} />
      <line x1={0} y1={0} x2={len} y2={0} stroke={color} strokeWidth={width + 1.2} strokeLinecap="round" />
    </Timed>
  );
}

/* the moving joint's arc pair: dim current-angle arc always, bright
   inside the beat window — both driven by the SAME dash values */
function JointArc({
  d,
  dash,
  color,
  beat,
}: {
  d: string;
  dash: string;
  color: string;
  beat: [number, number];
}) {
  return (
    <g>
      <GrowArc d={d} dash={dash} color={color} width={2.4} opacity={0.35} />
      <Timed start={beat[0]} end={beat[1]} dur={DUR}>
        <GrowArc d={d} dash={dash} color={color} width={3.2} opacity={0.95} />
      </Timed>
    </g>
  );
}

/* pivot highlight ring inside the beat window */
function BeatPivot({
  r,
  color,
  beat,
}: {
  r: number;
  color: string;
  beat: [number, number];
}) {
  return (
    <Timed start={beat[0]} end={beat[1]} dur={DUR}>
      <circle r={r} fill="none" stroke={color} strokeWidth={1.8} opacity={0.95} />
    </Timed>
  );
}

/* the steady 1/2/3 badge (drawn at its joint, upright via the
   counter-rotate in the caller) */
function Badge({ n, small }: { n: number; small: boolean }) {
  return (
    <g>
      <circle r={small ? 10 : 8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
      <ALbl x={0} y={0.5} size={small ? 13 : 10} fill="var(--ink-2)" weight={700}>
        {n}
      </ALbl>
    </g>
  );
}

export function RbKinematicsLoop({ lang }: AmbientSceneProps) {
  const L = RB_KINEMATICS_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     captions land near 8 px — scale ×1.42 so they RENDER ≥ 12 px
     (same law as rb-ik-loop). */
  const small = useLoopNarrow();
  const [b1, b2, b3] = BEATS;
  const chipW = small ? 86 : 64;

  return (
    <Amb title={L.ariaTitle}>
      {/* the workspace ring — the TRUE outer reach Σlinks·PX_PER_M */}
      <path d={RING_D} fill="none" stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" strokeDasharray="0.1 7" opacity={0.75} />
      {/* the elbow/wrist rails — faint dotted guides for beats 2/3
          (beat 1's rail IS the ring) */}
      <path d={RAIL2_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.32} />
      <path d={RAIL3_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.32} />
      {/* the beat-coloured trails: each dash's leading edge IS the tip
          on its rail (spline-synced to the rotates) */}
      <GrowArc d={RAIL1_D} dash={TRAIL1} color={BEAT_COLORS[0]} width={2.6} opacity={0.6} />
      <GrowArc d={RAIL2_D} dash={TRAIL2} color={BEAT_COLORS[1]} width={2.6} opacity={0.6} />
      <GrowArc d={RAIL3_D} dash={TRAIL3} color={BEAT_COLORS[2]} width={2.6} opacity={0.6} />

      {/* the 3-joint FK chain — nested child-g rotates on the ONE clock */}
      <g transform={`translate(${BX} ${BY})`}>
        {/* base plate */}
        <rect x={-18} y={-2} width={36} height={13} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />

        {/* joint 1 angle arc — in the BASE frame: q1 from local 0 */}
        <JointArc d={ARC1_D} dash={DASH1} color={BEAT_COLORS[0]} beat={b1} />

        {/* SHOULDER — the beat-1 mover */}
        <g>
          <ChainRotate values={J1} />
          <line x1={0} y1={0} x2={L_PX[0]} y2={0} stroke={ACC} strokeWidth={7} strokeLinecap="round" opacity={DIM} />
          <BeatLink len={L_PX[0]} width={7} color={ACC} beat={b1} />
          <g transform={`translate(${L_PX[0]} 0)`}>
            {/* joint 2 angle arc — in link 1's frame: q2 from local 0 */}
            <JointArc d={ARC2_D} dash={DASH2} color={BEAT_COLORS[1]} beat={b2} />
            {/* ELBOW — the beat-2 mover (child g: the pivot IS the joint) */}
            <g>
              <ChainRotate values={J2} />
              <line x1={0} y1={0} x2={L_PX[1]} y2={0} stroke={ACC} strokeWidth={6.5} strokeLinecap="round" opacity={DIM} />
              <BeatLink len={L_PX[1]} width={6.5} color={ACC} beat={b2} />
              <g transform={`translate(${L_PX[1]} 0)`}>
                {/* joint 3 angle arc — in link 2's frame: q3 from local 0 */}
                <JointArc d={ARC3_D} dash={DASH3} color={BEAT_COLORS[2]} beat={b3} />
                {/* WRIST — the beat-3 mover */}
                <g>
                  <ChainRotate values={J3} />
                  <line x1={0} y1={0} x2={L_PX[2]} y2={0} stroke={ACC} strokeWidth={5.5} strokeLinecap="round" opacity={DIM} />
                  <BeatLink len={L_PX[2]} width={5.5} color={ACC} beat={b3} />
                  {/* gripper fingertips meet AT the TCP — the drawn tip
                      stays fk's joints[3] */}
                  <path d={`M ${L_PX[2] - 8} -5 L ${L_PX[2]} 0 M ${L_PX[2] - 8} 5 L ${L_PX[2]} 0`} fill="none" stroke="var(--ink-2)" strokeWidth={2.2} strokeLinecap="round" />
                  {/* the TCP glow — 3 pulses per period on the ONE clock
                      (GlowNode's own dur={8} would be a second clock) */}
                  <g>
                    <circle cx={L_PX[2]} cy={0} r={4} fill="var(--net-cyan)" data-motion-map="tcp-glow:sweep-arc">
                      <animate attributeName="r" values="4;5.8;4;5.8;4;5.8;4" keyTimes={PULSE_3_KT} dur={`${DUR}s`} repeatCount="indefinite" />
                      <animate attributeName="opacity" values="1;.45;1;.45;1;.45;1" keyTimes={PULSE_3_KT} dur={`${DUR}s`} repeatCount="indefinite" />
                    </circle>
                    <circle cx={L_PX[2]} cy={0} r={9.6} fill="none" stroke="var(--net-cyan)" strokeWidth={1} opacity={0.25} data-motion-map="tcp-halo:sweep-arc">
                      <animate attributeName="r" values="8;12.8;8;12.8;8;12.8;8" keyTimes={PULSE_3_KT} dur={`${DUR}s`} repeatCount="indefinite" />
                      <animate attributeName="opacity" values=".35;0;.35;0;.35;0;.35" keyTimes={PULSE_3_KT} dur={`${DUR}s`} repeatCount="indefinite" />
                    </circle>
                  </g>
                </g>
                {/* wrist pivot + badge 3 (counter-rotated upright) */}
                <circle cx={0} cy={0} r={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
                <BeatPivot r={7} color={BEAT_COLORS[2]} beat={b3} />
                <g>
                  <ChainRotate values={B3C} />
                  <g transform="translate(14 -13)">
                    <Badge n={3} small={small} />
                  </g>
                </g>
              </g>
            </g>
            {/* elbow pivot + badge 2 */}
            <circle cx={0} cy={0} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
            <BeatPivot r={7.5} color={BEAT_COLORS[1]} beat={b2} />
            <g>
              <ChainRotate values={B2C} />
              <g transform="translate(16 -14)">
                <Badge n={2} small={small} />
              </g>
            </g>
          </g>
        </g>
        {/* base pivot + badge 1 (static — the base frame never rotates) */}
        <circle cx={0} cy={0} r={5.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <BeatPivot r={8.5} color={BEAT_COLORS[0]} beat={b1} />
        <g transform="translate(-34 0)">
          <Badge n={1} small={small} />
        </g>
      </g>

      {/* the ring's name — top-left, OUTSIDE the ring's radius
          (nearest label corner ≈ 216 px from the base vs REACH 203:
          no drawn curve — ring, trail, rail, arm — can enter it;
          the DOF chip mirrors it top-right) */}
      <ALbl x={68} y={38} size={12} fill="var(--ink-2)">
        {L.ringName}
      </ALbl>

      {/* steady counters — three joints, three degrees (truthful) */}
      <g>
        <rect x={408 - chipW / 2} y={30} width={chipW} height={27} rx={13.5} fill="var(--card)" stroke={ACC} strokeWidth={1.4} />
        <ALbl x={408} y={44} size={13} fill={ACC} weight={700}>
          DOF 3
        </ALbl>
      </g>

      {/* one caption per beat, ONE centred lane (L3: ≥ 2.5 s full
          contrast after the 3 % fades; baseline 252 keeps the
          ×1.42 small-mode text clear of the base plate and inside
          the y = 260 safe area) */}
      {CAPS.map(([s, e], i) => (
        <Timed key={i} start={s} end={e} dur={DUR}>
          <ALbl x={240} y={252} size={12} fill={BEAT_COLORS[i]}>
            {i === 0 ? L.capBeat1 : i === 1 ? L.capBeat2 : L.capBeat3}
          </ALbl>
        </Timed>
      ))}
    </Amb>
  );
}
