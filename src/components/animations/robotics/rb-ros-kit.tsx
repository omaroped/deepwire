"use client";

/* ============================================================
   Rb-ros glyph kit — node glyphs (eye / brain / gear / wheel),
   message payloads (photo frame / cmd arrow), the TOPIC-PIPE
   packet engine (real ROS 2 rates, deterministic in stepT) and
   the metre floor the step-4 rover stands on. Pure geometry only
   (no prose — labels live in rb-ros-scene-labels.ts); imported by
   rb-ros-scene.tsx exclusively.
   D13 (rb-ros §5 + kit swap): the retired box rovers RoverReal /
   RoverFake and the screen-space GridWorld are GONE — the robot
   is the rb-kit MobileRobotGlyph on a metre floor drawn through
   ONE derived view (the scene owns the fitView block).
   ============================================================ */

import React from "react";
import type { View } from "./rb-kit";

const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK3 = "var(--ink-3)";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rad = (a: number) => (a * Math.PI) / 180;
/* quantize — Node/browser trig differ in the last ULP (hydration law) */
const q2 = (v: number) => Math.round(v * 100) / 100;

/* ============================================================
   THE TOPIC PIPES — real ROS 2 rates, deterministic packets
   ============================================================ */

/* The pipes' pinned REAL rates (Hz). /image: a camera driver
   publishing at the canonical 30 fps; /cmd_vel: the usual 20 Hz
   command stream; /tf: the transform broadcast at 50 Hz. */
export const ROS_HZ = { image: 30, cmdVel: 20, tf: 50 } as const;

/* the step clocks (the course yaml's durations for the topics/flow
   steps) — the packet phases are a pure function of stepT over these.
   Exported for the scene, the phone composition and the law test:
   the stage clock must equal the yaml's step durations. */
export const TOPICS_DUR = 12;
export const FLOW_DUR = 12;

/* Display slowdown: 30 Hz would draw as a solid blur, so the stage
   streams run PACKET_SLOW× slower — but the RATIO between pipes is
   the real one (images : commands = 30 : 20 = 3 : 2) and the printed
   Hz (the labels' hzImage / hzCmd / hzTf) carry the truth. */
export const PACKET_SLOW = 15;

/* One pipe lap = 2 × the /cmd_vel display period, so BOTH convoys
   tile the lap exactly (3 image packets, 2 command packets) and the
   3 : 2 ratio holds at every instant. */
export const PACKET_LAP_S = (PACKET_SLOW / ROS_HZ.cmdVel) * 2; /* 1.5 s */

export function packetPeriodS(hz: number): number {
  return PACKET_SLOW / hz;
}

/* packets in flight on one pipe (lap / period — always exact here) */
export function packetCount(hz: number): number {
  return Math.round(PACKET_LAP_S / packetPeriodS(hz));
}

/* packet i's phase (0..1) along its pipe at step-clock t — a PURE
   function of stepT (× the step's duration): no wall clock, no SMIL.
   Packets depart every 1/period s; the negative-time branches make
   the stream already full at stepT = 0. */
const frac = (v: number) => v - Math.floor(v);
export function packetPhase(stepT: number, stepDur: number, i: number, hz: number): number {
  const t = clamp01(stepT) * stepDur;
  return frac((t - i * packetPeriodS(hz)) / PACKET_LAP_S);
}

/* a topic pipe: faint base line + its packet stream (plain dots, or
   the payload glyph riding each packet). Draw ORDER: the packets run
   under whatever the scene parks on the pipe (topic chips etc.). */
export function TopicPipe({
  x0, x1, y, color, hz, stepT, stepDur, payload,
}: {
  x0: number; x1: number; y: number;
  color: string;
  hz: number;
  stepT: number;
  stepDur: number;
  /** payload glyph instead of the plain dot (drawn centred at 0,0) */
  payload?: React.ReactNode;
}) {
  const n = packetCount(hz);
  const span = x1 - x0;
  return (
    <g>
      <line x1={x0} y1={y} x2={x1} y2={y} stroke={color} strokeWidth={2} opacity={0.3} strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const u = packetPhase(stepT, stepDur, i, hz);
        const x = q2(x0 + u * span);
        const op = q2(Math.min(1, Math.min(u, 1 - u) * 7));
        return (
          <g key={i} transform={`translate(${x} ${y})`} opacity={op}>
            {payload ?? <circle r={3.2} fill={color} className="dw-glow-robotics" />}
          </g>
        );
      })}
    </g>
  );
}

/* ============================================================
   THE METRE FLOOR — the sim/metal world under the kit robot
   (the retired 4×4 screen grid, now true metres through the view)
   ============================================================ */

/* a wM × hM m floor patch with a cellM grid and one obstacle cell;
   `fake` = the SIMULATED world (dashed grid) — the metal floor is
   the same world with solid ink. Coordinates only through view. */
export function MetreFloor({
  view, wM, hM, cellM, obstacle, fake = false,
}: {
  view: View;
  wM: number; hM: number; cellM: number;
  obstacle?: { c: number; r: number };
  fake?: boolean;
}) {
  const cols = Math.round(wM / cellM);
  const rows = Math.round(hM / cellM);
  let d = "";
  for (let i = 0; i <= cols; i++) {
    const p0 = view.toScreen({ x: i * cellM, y: hM });
    const p1 = view.toScreen({ x: i * cellM, y: 0 });
    d += `M ${p0.x} ${p0.y} L ${p1.x} ${p1.y} `;
  }
  for (let j = 0; j <= rows; j++) {
    const p0 = view.toScreen({ x: 0, y: j * cellM });
    const p1 = view.toScreen({ x: wM, y: j * cellM });
    d += `M ${p0.x} ${p0.y} L ${p1.x} ${p1.y} `;
  }
  const tl = view.toScreen({ x: 0, y: hM });
  const br = view.toScreen({ x: wM, y: 0 });
  const ob = obstacle
    ? (() => {
        const otl = view.toScreen({ x: obstacle.c * cellM, y: (obstacle.r + 1) * cellM });
        const obr = view.toScreen({ x: (obstacle.c + 1) * cellM, y: obstacle.r * cellM });
        return (
          <rect
            x={otl.x} y={otl.y}
            width={q2(obr.x - otl.x)} height={q2(obr.y - otl.y)}
            rx={3} fill={AMBER} opacity={0.28}
          />
        );
      })()
    : null;
  return (
    <g>
      <path d={d} fill="none" stroke={INK3} strokeWidth={1.1} opacity={0.55}
        strokeDasharray={fake ? "4 3" : undefined} />
      {ob}
      {/* the floor's outline: solid on metal, dashed in sim */}
      <rect x={tl.x} y={tl.y} width={q2(br.x - tl.x)} height={q2(br.y - tl.y)} fill="none"
        stroke={INK3} strokeWidth={1.4} opacity={0.8} strokeDasharray={fake ? "5 4" : undefined} rx={4} />
    </g>
  );
}

/* small filled triangle pointing along `angleDeg` (0 = +x, y down) */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = rad(angleDeg - 152);
  const b2 = rad(angleDeg + 152);
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

/* /camera — the eye */
export function EyeGlyph({ x, y, color = CYAN }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -15 0 C -8 -9 8 -9 15 0 C 8 9 -8 9 -15 0 Z" fill="var(--card)" stroke={color} strokeWidth={2} />
      <circle r={4.5} fill={color} />
      <circle cx={1.6} cy={-1.6} r={1.3} fill="var(--card)" />
    </g>
  );
}

/* /planner — the brain */
export function BrainGlyph({ x, y, color = VIOLET }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M -12 2 C -16 -6 -9 -14 -1 -11 C 3 -16 12 -12 11 -5 C 15 -2 14 6 8 7 L -7 7 C -12 7 -14 6 -12 2 Z"
        fill="var(--card)" stroke={color} strokeWidth={2} strokeLinejoin="round"
      />
      <g fill="none" stroke={color} strokeWidth={1.4} strokeLinecap="round" opacity={0.7}>
        <path d="M -2 -10 C -3 -6 -5 -5 -8 -4" />
        <path d="M 1 -11 C 1 -7 3 -5 7 -4" />
        <path d="M -1 0 C 2 -1 4 1 4 4" />
      </g>
    </g>
  );
}

/* /driver — the gear */
export function GearGlyph({ x, y, color = AMBER }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = rad(i * 45);
        return (
          <line key={i}
            x1={q2(11 * Math.cos(a))} y1={q2(11 * Math.sin(a))}
            x2={q2(16 * Math.cos(a))} y2={q2(16 * Math.sin(a))}
            stroke={color} strokeWidth={3.4} strokeLinecap="round"
          />
        );
      })}
      <circle r={11} fill="var(--card)" stroke={color} strokeWidth={2.2} />
      <circle r={4} fill="none" stroke={color} strokeWidth={1.8} />
    </g>
  );
}

/* the driver's wheel — spins while commands land (scene owns rotation).
   Renamed WheelGlyph → NodeWheelIcon per ORDERS 06:15 task 2 (retire the
   ALLOWED ratchet entry): this is the ROS graph DRIVER-NODE icon (a static
   3-spoke wheel marker), not robot drawing — it must not carry a robot-
   drawing name from LAW §8's banned list. Drawing itself is unchanged. */
export function NodeWheelIcon({ x, y, color = AMBER, r = 14 }: { x: number; y: number; color?: string; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="dw-glow-robotics">
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={2.6} />
      {[0, 60, 120].map((a) => (
        <line key={a}
          x1={-r * 0.82 * Math.cos(rad(a))} y1={-r * 0.82 * Math.sin(rad(a))}
          x2={r * 0.82 * Math.cos(rad(a))} y2={r * 0.82 * Math.sin(rad(a))}
          stroke={color} strokeWidth={1.8} opacity={0.8}
        />
      ))}
      <circle r={2.6} fill={color} />
    </g>
  );
}

/* a message payload: the photo frame racing camera → planner
   (slimmed in D13 — three of them convoy the 82 px pipe) */
export function PhotoFrameGlyph({ color = CYAN }: { color?: string }) {
  return (
    <g className="dw-glow-robotics">
      <rect x={-9} y={-7} width={18} height={14} rx={2} fill="var(--card)" stroke={color} strokeWidth={1.6} />
      <circle cx={4.2} cy={-2.8} r={1.5} fill={color} />
      <path d="M -7 4 L -2.5 -0.5 L 0.5 2.2 L 2.8 0 L 7 4" fill="none" stroke={color} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/* a message payload: the speed command racing planner → driver */
export function CmdArrowGlyph({ color = VIOLET }: { color?: string }) {
  return (
    <g className="dw-glow-robotics" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M -9 0 H 4" />
      <path d="M -1 -5 L 7 0 L -1 5" />
    </g>
  );
}
