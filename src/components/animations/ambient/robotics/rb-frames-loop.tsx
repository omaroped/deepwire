"use client";

/* ============================================================
   Rb-frames ambient loop (480×270, pure SMIL, 24 s — §6 L6)
   §5 rb-frames rebuild on the accepted D5 pattern (rb-kinematics
   loop): ONE clock, poses + strings live in
   rb-frames-loop-samples.ts, every pose is the module's real SE2
   geometry mapped by screen = (BX + x·PX_PER_M, BY − y·PX_PER_M)
   — truthful motion, L5. The lesson in one picture:

     a rover laps a CLOSED path inside the room carrying the
     BASE and CAMERA frames (rb-kit AxisTriads, FRAME_COLORS —
     the one frame code, R5); the point P never moves. ONE
     constant world-coords chip sits near P; ONE rover-coords
     chip rides the rover (counter-rotated level, the badge
     pattern). The world chip's numbers never change; the riding
     chip's change at every takeover — the contrast IS the idea.

   The 24 s cycle is three 8 s beats on the ONE clock:
     beat 1  0.000–0.333  the world chip: P's numbers NEVER move
     beat 2  0.333–0.667  the riding chip: rover-coords change
     beat 3  0.667–1.000  the closure: same pose, same numbers
   The lap closes seamlessly (L4): position returns exactly on the
   2-dec px grid and the heading makes exactly one full +2π turn
   (published unwrapped −90°→+450° on the counter-string; the
   scan-smil rotational-periodicity clause). Captions: one per
   beat in the single centred lane, ≥ 2.5 s full contrast (L3),
   ≥ 12 px rendered at 390 (×1.42 small-mode, D4l). Nested-rotate
   law: every animateTransform lives on a bare child <g> — it
   REPLACES its target's transform attribute (the D4 bug), so
   translate, body rotate and the chip's counter-rotate each keep
   their own g on the SAME dur/keyTimes (one clock, 00:04 #2).
   ============================================================ */

import React from "react";
export { RB_FRAMES_LOOP_LABELS } from "./rb-frames-loop-texts";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_FRAMES_LOOP_TEXTS } from "./rb-frames-loop-texts";
import {
  AxisTriad,
  FRAME_COLORS,
  MobileRobotGlyph,
  arDigits,
  makeView,
} from "../../robotics/rb-kit";
import {
  BX,
  BY,
  PX_PER_M,
  KT,
  POS,
  ROT,
  CROT,
  CAPS,
  CHIP_TAKEOVER,
  P_IN_BASE_CHIP,
  P_WORLD,
  P_PX,
  WORLD_CHIP_PX,
  START_PX,
  LAP_D,
  ROOM_PX,
  CAM_LOCAL,
  CHIP_DROP_PX,
} from "./rb-frames-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: three 8 s beats, inside the §6 20–40 s rhythm. */
export const DUR = 24;

/* the rover is the shared rb-kit robot, planted at ITS OWN origin:
   the view maps the glyph's local metres at the loop's stage scale,
   the SMIL clock carries the whole group around the lap */
const ROVER_VIEW = makeView({ x: 0, y: 0 }, PX_PER_M);

/* the display boundary of THIS loop (U+2212 + arDigits, one place —
   the rb-frames-kit fmtNum law, mirrored locally so the loop stays
   self-contained with the samples module) */
const MINUS = String.fromCharCode(0x2212); /* U+2212 — never an ASCII hyphen before a digit */
const AR_COMMA = String.fromCharCode(0x060c);
const numStr = (lang: "ar" | "en", p: { x: number; y: number }, unit: string): string => {
  const sep = lang === "ar" ? `${AR_COMMA} ` : ", ";
  const s = `${p.x.toFixed(2)}${sep}${p.y.toFixed(2)} ${unit}`.replace(/-/g, MINUS);
  return lang === "ar" ? arDigits(s) : s;
};

/* the fixed point's mark: a 5-point star at P (world amber — P
   belongs to the world frame), computed once, deterministic */
const STAR_PTS = (() => {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const r = k % 2 === 0 ? 8 : 3.4;
    pts.push(`${(P_PX.x + r * Math.cos(a)).toFixed(2)} ${(P_PX.y + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
})();

/* the room reads as a survey mark: 4 corner L-ticks + a dotted floor
   (no long walls — a riding label must never cross a drawn curve) */
const TICK = 14;
const roomTicks = [
  `M ${ROOM_PX.x} ${ROOM_PX.y + TICK} L ${ROOM_PX.x} ${ROOM_PX.y} L ${ROOM_PX.x + TICK} ${ROOM_PX.y}`,
  `M ${ROOM_PX.x + ROOM_PX.w - TICK} ${ROOM_PX.y} L ${ROOM_PX.x + ROOM_PX.w} ${ROOM_PX.y} L ${ROOM_PX.x + ROOM_PX.w} ${ROOM_PX.y + TICK}`,
  `M ${ROOM_PX.x} ${ROOM_PX.y + ROOM_PX.h - TICK} L ${ROOM_PX.x} ${ROOM_PX.y + ROOM_PX.h} L ${ROOM_PX.x + TICK} ${ROOM_PX.y + ROOM_PX.h}`,
  `M ${ROOM_PX.x + ROOM_PX.w - TICK} ${ROOM_PX.y + ROOM_PX.h} L ${ROOM_PX.x + ROOM_PX.w} ${ROOM_PX.y + ROOM_PX.h} L ${ROOM_PX.x + ROOM_PX.w} ${ROOM_PX.y + ROOM_PX.h - TICK}`,
];
const FLOOR_D = `M ${ROOM_PX.x + TICK} ${ROOM_PX.y + ROOM_PX.h} L ${ROOM_PX.x + ROOM_PX.w - TICK} ${ROOM_PX.y + ROOM_PX.h}`;

/* the two glow pulses, restated on the ONE clock (FL23 loop-one-clock:
   a GlowNode dur={8}/{6} call would be a second clock — law rows :143/:195).
   Same circles, same values, same rhythms as GlowNode renders — only the
   clock changes: each pulse is a keyTimes FRACTION of DUR = 24.
     P-star   3 pulses per period (one per 8 s beat — the beat accent)
     base     4 pulses per period (one per 6 s — the riding accent)
   Pulse seams are value-continuous (each restarts from the value it
   just ended on); keyTimes strictly monotonic, first 0, last 1. */
const PULSE_3_KT = "0;.16667;.33333;.5;.66667;.83333;1";
const PULSE_4_KT = "0;.125;.25;.375;.5;.625;.75;.875;1";

export function RbFramesLoop({ lang }: AmbientSceneProps) {
  const l = lang ?? "ar";
  const L = RB_FRAMES_LOOP_TEXTS[l];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8 px — scale ×1.42 so it RENDERs ≥ 12 px (the
     accepted rb-ik/rb-kinematics law). */
  const caps = [L.capBeat1, L.capBeat2, L.capBeat3];

  return (
    <Amb title={L.ariaTitle}>
      {/* the room: corner ticks + dotted floor */}
      {roomTicks.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.55} />
      ))}
      <path d={FLOOR_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 6" opacity={0.5} />

      {/* the closed lap — the dotted path the rover's keyed chords ride */}
      <path d={LAP_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="0.1 6" strokeLinecap="round" opacity={0.65} />

      {/* beat accents (Timed thirds — 3 % fades, L3) */}
      <Timed start={CAPS[0][0]} end={CAPS[0][1]} dur={DUR}>
        {/* r = 11: the shared P now sits ≈ 13 px off the lap guide, so the
            beat-1 ring keeps ≈ 2 px clear of the dotted curve it contrasts */}
        <circle cx={P_PX.x} cy={P_PX.y} r={11} fill="none" stroke={FRAME_COLORS.world} strokeWidth={1.6} strokeDasharray="3 4" opacity={0.9} />
      </Timed>
      <Timed start={CAPS[2][0]} end={CAPS[2][1]} dur={DUR}>
        <circle cx={START_PX.x} cy={START_PX.y} r={16} fill="none" stroke={FRAME_COLORS.base} strokeWidth={1.6} strokeDasharray="3 4" opacity={0.9} />
      </Timed>

      {/* the fixed point P — a star that never moves (world amber);
          its glow pulses once per beat: 3 pulses per period on the
          ONE clock (GlowNode's own dur={8} would be a second clock) */}
      <g>
        <circle data-motion-map="p-core:world-beacon" cx={P_PX.x} cy={P_PX.y} r={4.5} fill={FRAME_COLORS.world}>
          <animate attributeName="r" values="4.5;6.525;4.5;6.525;4.5;6.525;4.5" keyTimes={PULSE_3_KT} dur={`${DUR}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;.45;1;.45;1;.45;1" keyTimes={PULSE_3_KT} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
        <circle data-motion-map="p-halo:world-beacon" cx={P_PX.x} cy={P_PX.y} r={10.8} fill="none" stroke={FRAME_COLORS.world} strokeWidth={1} opacity={0.25}>
          <animate attributeName="r" values="9;14.4;9;14.4;9;14.4;9" keyTimes={PULSE_3_KT} dur={`${DUR}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values=".35;0;.35;0;.35;0;.35" keyTimes={PULSE_3_KT} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
      </g>
      <polygon points={STAR_PTS} fill="var(--card)" stroke={FRAME_COLORS.world} strokeWidth={1.6} strokeLinejoin="round" />
      <ALbl x={P_PX.x + 12} y={P_PX.y - 10} size={11} weight={700} fill={FRAME_COLORS.world} anchor="start">
        P
      </ALbl>
      {/* the callout leader: the constant chip reads THIS star */}
      <line
        x1={WORLD_CHIP_PX.x + 26}
        y1={WORLD_CHIP_PX.y + 8}
        x2={P_PX.x - 5}
        y2={P_PX.y - 5}
        stroke={FRAME_COLORS.world}
        strokeWidth={1}
        strokeDasharray="2 3"
        opacity={0.7}
      />

      {/* the ONE constant chip: P in WORLD coords, near P, never moves,
          never changes — the fixed half of the contrast */}
      <AChip
        x={WORLD_CHIP_PX.x}
        y={WORLD_CHIP_PX.y}
        label={`${L.worldFrame} · ${numStr(l, P_WORLD, L.unit)}`}
        color={FRAME_COLORS.world}
        fontSize={12}
      />

      {/* the world frame's triad at the world origin (axis-aligned) */}
      <AxisTriad x={BX} y={BY} len={12} identity="world" />

      {/* the rover — the ONE clock: translate on a bare child g, the
          body rotate on a bare child g inside it (the D4 lesson) */}
      <g data-motion-map="rover-drive:rover-lap">
        <animateTransform
          attributeName="transform"
          type="translate"
          calcMode="linear"
          values={POS}
          keyTimes={KT}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <g data-motion-map="rover-turn:rover-lap">
          <animateTransform
            attributeName="transform"
            type="rotate"
            calcMode="linear"
            values={ROT}
            keyTimes={KT}
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
          {/* the base glow — 4 pulses per period on the ONE clock
              (GlowNode's own dur={6} would be a second clock); the
              motion-map claim rides this carrier g exactly as the
              helper emitted it */}
          <g data-motion-map="base-pulse:rover-lap">
            <circle data-motion-map="base-core:base-beat" cx={0} cy={0} r={4} fill={FRAME_COLORS.base}>
              <animate attributeName="r" values="4;5.8;4;5.8;4;5.8;4;5.8;4" keyTimes={PULSE_4_KT} dur={`${DUR}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;.45;1;.45;1;.45;1;.45;1" keyTimes={PULSE_4_KT} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
            <circle data-motion-map="base-halo:base-beat" cx={0} cy={0} r={9.6} fill="none" stroke={FRAME_COLORS.base} strokeWidth={1} opacity={0.25}>
              <animate attributeName="r" values="8;12.8;8;12.8;8;12.8;8;12.8;8" keyTimes={PULSE_4_KT} dur={`${DUR}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values=".35;0;.35;0;.35;0;.35;0;.35" keyTimes={PULSE_4_KT} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
          </g>
          <MobileRobotGlyph pose={{ x: 0, y: 0, th: 0 }} view={ROVER_VIEW} />
          {/* the BASE frame rides at the rover's origin */}
          <AxisTriad x={0} y={0} len={13} identity="base" />
          {/* the CAMERA frame rides bolted on at the mount offset */}
          <g transform={`translate(${CAM_LOCAL.x} ${CAM_LOCAL.y})`}>
            <AxisTriad x={0} y={0} len={10} identity="camera" />
          </g>
          {/* beat 2: the riding frame is the one talking */}
          <Timed start={CAPS[1][0]} end={CAPS[1][1]} dur={DUR}>
            <circle cx={0} cy={0} r={26} fill="none" stroke={FRAME_COLORS.base} strokeWidth={1.6} opacity={0.9} />
          </Timed>
          {/* the riding chip: counter-rotate on a bare child g
              (R(−th)·R(+th) = I — level while it rides), then a level
              drop below the origin; its VALUE is the recomputed
              rover-coords of P at each takeover keyTime */}
          <g data-motion-map="chip-level:chip-counter">
            <animateTransform
              attributeName="transform"
              type="rotate"
              calcMode="linear"
              values={CROT}
              keyTimes={KT}
              dur={`${DUR}s`}
              repeatCount="indefinite"
            />
            <g transform={`translate(0 ${CHIP_DROP_PX})`}>
              {CHIP_TAKEOVER.map(([s, e], k) => (
                <Timed key={k} start={s} end={e} dur={DUR}>
                  <AChip
                    x={0}
                    y={0}
                    label={`${L.roverFrame} · ${numStr(l, P_IN_BASE_CHIP[k], L.unit)}`}
                    color={FRAME_COLORS.base}
                    fontSize={12}
                  />
                </Timed>
              ))}
            </g>
          </g>
        </g>
      </g>

      {/* one caption per beat, ONE centred lane (L3: ≥ 2.5 s full
          contrast after the 3 % fades; baseline 250 stays inside the
          y = 258 safe area, clear of the room floor at 208) */}
      {CAPS.map(([s, e], i) => (
        <Timed key={i} start={s} end={e} dur={DUR}>
          <ALbl x={240} y={250} size={12} fill="var(--ink-2)">
            {caps[i]}
          </ALbl>
        </Timed>
      ))}
    </Amb>
  );
}
