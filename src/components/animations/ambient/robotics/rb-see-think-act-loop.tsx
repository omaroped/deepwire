"use client";

/* ============================================================
   M52 — rb-see-think-act ambient loop (480×270, pure SMIL, 9s)
   The perpetual cycle: a signal dot circulates the
   eye → chip → motor triangle forever. Each node glows exactly
   when the dot arrives (pulse phases = exact ring fractions of
   the triangle), the motor's rotor spins while its node is lit,
   and the feedback edge returns the dot to the eye.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 9;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-robotics)";

/* triangle nodes: eye (top), chip (right), motor (left) */
const EYE = { x: 240, y: 76 };
const CHIP = { x: 372, y: 196 };
const MOTOR = { x: 108, y: 196 };

/* the ring path: eye → chip → motor → eye (straight edges,
   the same path the signal dot travels) */
const RING = `M ${EYE.x} ${EYE.y} L ${CHIP.x} ${CHIP.y} L ${MOTOR.x} ${MOTOR.y} Z`;

/* perimeter of the triangle for exact arrival fractions */
const d1 = Math.hypot(CHIP.x - EYE.x, CHIP.y - EYE.y);
const d2 = Math.hypot(MOTOR.x - CHIP.x, MOTOR.y - CHIP.y);
const d3 = Math.hypot(EYE.x - MOTOR.x, EYE.y - MOTOR.y);
const PERIM = d1 + d2 + d3;
const F_CHIP = d1 / PERIM;
const F_MOTOR = (d1 + d2) / PERIM;

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  see: string;
  think: string;
  act: string;
  theLoopNever: string;
};

export const RB_SEE_THINK_ACT_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    see: "ارَ",
    think: "فكّر",
    act: "تحرّك",
    theLoopNever: "الحلقة لا تنام أبدًا",
  },
  en: {
    see: "see",
    think: "think",
    act: "act",
    theLoopNever: "the loop never sleeps",
  },
};

export function RbSeeThinkActLoop({ lang }: AmbientSceneProps) {
  const L = RB_SEE_THINK_ACT_LOOP_TEXTS[lang ?? "ar"];
  /* node glow windows: arrival ± small dwell, computed exactly */
  const eyeGlow = pulseAnim(0, 0.01, 0.1, 1);
  const chipGlow = pulseAnim(F_CHIP - 0.03, 0.01, 0.1, 1);
  const motorGlow = pulseAnim(F_MOTOR - 0.03, 0.01, 0.1, 1);
  /* the motor rotor spins only while its node is active */
  return (
    <Amb title="The see-think-act cycle spinning forever: eye to chip to motor and back">
      {/* the triangle edges */}
      <path d={RING} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 6" opacity={0.5} />

      {/* the eye node */}
      <g>
        <circle cx={EYE.x} cy={EYE.y} r={17} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <path d={`M ${EYE.x - 9} ${EYE.y} a 9 6 0 1 0 18 0 a 9 6 0 1 0 -18 0`} fill="none" stroke={CYAN} strokeWidth={1.4} />
        <circle cx={EYE.x} cy={EYE.y} r={3} fill={CYAN} />
        <circle cx={EYE.x} cy={EYE.y} r={17} fill="none" stroke={CYAN} strokeWidth={1.4} opacity={0}>
          <animate attributeName="opacity" values={eyeGlow.values} keyTimes={eyeGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          <animate attributeName="r" values="17;17;24;17;17" keyTimes={eyeGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
        <ALbl x={EYE.x} y={EYE.y - 28} size={12} fill={CYAN}>
          {L.see}
        </ALbl>
      </g>

      {/* the chip node */}
      <g>
        <rect x={CHIP.x - 17} y={CHIP.y - 14} width={34} height={28} rx={6} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
        <g stroke={VIOLET} strokeWidth={1.2}>
          <line x1={CHIP.x - 9} y1={CHIP.y - 6} x2={CHIP.x + 9} y2={CHIP.y - 6} />
          <line x1={CHIP.x - 9} y1={CHIP.y} x2={CHIP.x + 9} y2={CHIP.y} />
          <line x1={CHIP.x - 9} y1={CHIP.y + 6} x2={CHIP.x + 3} y2={CHIP.y + 6} />
        </g>
        <rect x={CHIP.x - 17} y={CHIP.y - 14} width={34} height={28} rx={6} fill="none" stroke={VIOLET} strokeWidth={1.4} opacity={0}>
          <animate attributeName="opacity" values={chipGlow.values} keyTimes={chipGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </rect>
        <ALbl x={CHIP.x} y={CHIP.y + 32} size={12} fill={VIOLET}>
          {L.think}
        </ALbl>
      </g>

      {/* the motor node + rotor (a motor spins whenever powered — continuous) */}
      <g>
        <circle cx={MOTOR.x} cy={MOTOR.y} r={16} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <g>
          {[0, 90, 180, 270].map((a) => (
            <line
              key={a}
              x1={MOTOR.x + Math.cos((a * Math.PI) / 180) * 4}
              y1={MOTOR.y + Math.sin((a * Math.PI) / 180) * 4}
              x2={MOTOR.x + Math.cos((a * Math.PI) / 180) * 10}
              y2={MOTOR.y + Math.sin((a * Math.PI) / 180) * 10}
              stroke={ACC}
              strokeWidth={2.4}
              strokeLinecap="round"
              transform={`rotate(${a} ${MOTOR.x} ${MOTOR.y})`}
            />
          ))}
          {/* 2.25s tiles DUR=9 exactly (S294: 4 laps/loop) — was 2.4s; 360°/rev closes at the wrap */}
          <animateTransform attributeName="transform" type="rotate" from={`0 ${MOTOR.x} ${MOTOR.y}`} to={`360 ${MOTOR.x} ${MOTOR.y}`} dur="2.25s" repeatCount="indefinite" />
        </g>
        <circle cx={MOTOR.x} cy={MOTOR.y} r={16} fill="none" stroke={ACC} strokeWidth={1.4} opacity={0}>
          <animate attributeName="opacity" values={motorGlow.values} keyTimes={motorGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
        <ALbl x={MOTOR.x} y={MOTOR.y + 32} size={12} fill={ACC}>
          {L.act}
        </ALbl>
      </g>

      {/* the signal dot circulating */}
      <circle cx={0} cy={0} r={4.5} fill={GREEN}>
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={RING} calcMode="linear" />
      </circle>

      <ALbl x={240} y={252} size={12} fill="var(--ink-2)">
        {L.theLoopNever}
      </ALbl>
    </Amb>
  );
}

export const RB_SEE_THINK_ACT_LOOP_LABELS = {
  ar: "إشارة تدور أبدًا: من العين إلى الحساب إلى المحرك ثم تعود — والعقدة تضيء لحظة وصولها",
  en: "A signal circulates forever — eye to chip to motor and back — each node lighting the instant it arrives",
};
