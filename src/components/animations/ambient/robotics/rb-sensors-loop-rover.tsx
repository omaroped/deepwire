"use client";

/* split from rb-sensors-loop.tsx (file-size ratchet) — verbatim move, no behavior change */

import { DUR, KT, ROVER, ROVER_R, ROVER_T } from "./rb-sensors-loop-samples";

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const INK = "var(--ink)";

/* the rover — the SAME 0.40 × 0.30 m top-down chassis as the
   kit's MobileRobotGlyph (construction mirrored through the
   samples' ROVER dims: chassis, two drive-wheel bars, caster,
   green heading notch, lidar puck with its tick), drawn in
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
      <line
        x1={ROVER.puckX}
        y1={0}
        x2={ROVER.puckX + ROVER.puckR + ROVER.puckTickPad}
        y2={0}
        stroke={INK}
        strokeWidth={1.4}
      />
    </g>
  );
}

export const first = (s: string) => s.split(";")[0];

export function RoverRig() {
  return (
    <>
      {/* the rover — never fades: translate on the parent <g>, the
          rotate on a bare child <g> (an animateTransform REPLACES
          its target's transform — the nested-rotate law). The
          24-value strings encode the drive, the hold, the reverse
          and the re-orientation (first == last — the L4 seam). */}
      <g data-motion-map="rover:approach-drive">
        <animateTransform
          attributeName="transform"
          type="translate"
          values={ROVER_T}
          keyTimes={KT}
          dur={`${DUR}s`}
          repeatCount="indefinite"
          calcMode="linear"
        />
        <g data-motion-map="rover-rot:approach-drive">
          <animateTransform
            attributeName="transform"
            type="rotate"
            values={ROVER_R}
            keyTimes={KT}
            dur={`${DUR}s`}
            repeatCount="indefinite"
            calcMode="linear"
          />
          <Rover />
        </g>
      </g>
    </>
  );
}
