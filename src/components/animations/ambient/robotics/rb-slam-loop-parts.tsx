"use client";

/* split from rb-slam-loop.tsx (file-size ratchet) — verbatim move,
   no behavior change: the loop's palette consts + the three SMIL
   primitives (the ONE windowed fade, the ONE snap tween, the rover). */

import { DUR, SNAP_KT, ROVER } from "./rb-slam-loop-samples";

export const ACC = "var(--mod-robotics)";
export const AMBER = "var(--net-amber)";
export const GREEN = "var(--net-green)";
export const VIOLET = "var(--net-violet)";
export const INK = "var(--ink)";
export const INK3 = "var(--ink-3)";
/* one caption colour per beat: mapping · drift · closure · reset */
export const CAPTION_COLORS = [ACC, AMBER, GREEN, "var(--ink-2)"];

/* the ONE opacity gate: a windowed fade the samples module
   precomputed (6 keys, rests at 0 on both wrap ends) */
export function Fade({ win }: { win: { values: string; keyTimes: string } }) {
  return (
    <animate
      attributeName="opacity"
      values={win.values}
      keyTimes={win.keyTimes}
      dur={`${DUR}s`}
      repeatCount="indefinite"
      calcMode="linear"
    />
  );
}

/* the ONE clock's snap tween: a precomputed 13-value string on
   the 13 SNAP keyTimes (hold drifted · 11 eased keyframes ·
   hold relaxed) — SMIL just plays the strings */
export function SnapTween({ attr, values }: { attr: string; values: string }) {
  return (
    <animate
      attributeName={attr}
      values={values}
      keyTimes={SNAP_KT}
      dur={`${DUR}s`}
      repeatCount="indefinite"
      calcMode="linear"
    />
  );
}

/* the rover — the SAME 0.40 × 0.30 m top-down chassis as the
   kit's MobileRobotGlyph (construction mirrored through the
   samples' ROVER dims: chassis, two drive-wheel bars, caster,
   green heading notch, lidar puck with its 0° tick), drawn in
   the local frame (+x forward) inside the rotating child <g> */
export function Rover() {
  return (
    <g>
      <rect
        x={-ROVER.L / 2}
        y={-ROVER.W / 2}
        width={ROVER.L}
        height={ROVER.W}
        rx={ROVER.rx}
        fill={ACC}
        stroke={INK}
        strokeWidth={1.6}
        opacity={0.95}
      />
      {[-1, 1].map((s) => (
        <rect
          key={`wheel${s}`}
          x={ROVER.wheelX}
          y={s > 0 ? ROVER.W / 2 : -ROVER.W / 2 - ROVER.wheelH}
          width={ROVER.wheelW}
          height={ROVER.wheelH}
          rx={2}
          fill={INK}
          opacity={0.9}
        />
      ))}
      <circle cx={ROVER.casterX} cy={0} r={ROVER.casterR} fill={INK} opacity={0.55} />
      <polygon
        points={`${ROVER.notchTip},0 ${ROVER.notchBase},${-ROVER.notchHalf} ${ROVER.notchBase},${ROVER.notchHalf}`}
        fill={GREEN}
        stroke={INK}
        strokeWidth={0.8}
      />
      <circle cx={ROVER.puckX} cy={0} r={ROVER.puckR} fill="var(--card)" stroke={INK} strokeWidth={1.2} />
      <line x1={ROVER.puckX} y1={0} x2={ROVER.puckTick} y2={0} stroke={INK} strokeWidth={1.4} />
    </g>
  );
}
