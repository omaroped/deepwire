"use client";

/* ============================================================
   Rb-planning glyph kit — the 10×6 planning grid as explicit
   constants (no runtime randomness): BFS ring numbers from the
   goal, the downhill path, sample readouts, the precomputed RRT
   branches, and small glyphs (arrow, flag, mini rover).
   Imported by rb-planning-scene.tsx exclusively.
   ============================================================ */

import React from "react";

const ACC = "var(--mod-robotics)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";

/* ---------- grid geometry: 10×6 cells inside the stage zone ---------- */
export const GX0 = 190;
export const GY0 = 150;
export const CW = 58;
export const CH = 44;
export const COLS = 10;
export const ROWS = 6;
export const GOAL: [number, number] = [9, 0];
export const START: [number, number] = [0, 5];

/* ---------- cost wave: BFS ring number per cell, row-major, from the goal.
   -1 = blocked obstacle cell. Precomputed once — the wave never runs
   at runtime, the scene only replays this table. ---------- */
export const RINGS: number[] = [
  9, 8, 7, 6, 5, 4, 3, 2, 1, 0,
  10, 9, 9, -1, -1, 5, 4, 3, 2, 1,
  11, 10, 9, 8, 7, 6, 6, -1, 3, 2,
  12, 11, 10, 9, 8, 7, 7, -1, 4, 3,
  13, 12, -1, 10, 9, 8, 7, 6, 5, 4,
  14, 13, 12, 11, 10, 9, 8, 7, 6, 5,
];

export function ringAt(c: number, r: number): number {
  return RINGS[r * COLS + c];
}

export function cellCenter(c: number, r: number): [number, number] {
  return [GX0 + c * CW + CW / 2, GY0 + r * CH + CH / 2];
}

/* ---------- the downhill chain the trace step lights up ---------- */
export const PATH_CELLS: Array<[number, number]> = [
  [0, 5], [0, 4], [0, 3], [0, 2], [0, 1], [1, 1], [1, 0], [2, 0],
  [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0],
];

/* a few cells whose ring number is printed as the wave passes */
export const SAMPLES: Array<[number, number]> = [
  [8, 0], [6, 0], [4, 0], [2, 0], [0, 0], [0, 2], [0, 4],
];

/* ---------- RRT: precomputed branches from the start (10 segments;
   branch 7 is the one that reaches the goal) ---------- */
export const RRT: Array<[number, number, number, number]> = [
  [219, 392, 277, 348],
  [277, 348, 335, 260],
  [335, 260, 451, 304],
  [451, 304, 509, 216],
  [509, 216, 567, 260],
  [567, 260, 625, 172],
  [625, 172, 683, 172],
  [683, 172, 741, 172],
  [451, 304, 393, 348],
  [277, 348, 277, 304],
];
export const RRT_GOAL_BRANCH = 7;
export const RRT_NODES: Array<[number, number]> = [
  [219, 392], [277, 348], [335, 260], [451, 304], [509, 216], [567, 260],
  [625, 172], [683, 172], [741, 172], [393, 348], [277, 304],
];

/* ---------- glyphs ---------- */

export function StepArrow({ cx, cy, angle, color = GREEN }: { cx: number; cy: number; angle: number; color?: string }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${angle})`}>
      <path d="M -4.5 -4 L 6 0 L -4.5 4 Z" fill={color} opacity={0.85} />
    </g>
  );
}

export function FlagGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x} y1={y + 14} x2={x} y2={y - 14} stroke={VIOLET} strokeWidth={2.2} strokeLinecap="round" />
      <path d={`M ${x} ${y - 14} L ${x + 22} ${y - 8} L ${x} ${y - 2} Z`} fill={VIOLET} />
    </g>
  );
}

export function MiniRover({ x, y, r = 9, color = ACC }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="var(--card)" stroke={color} strokeWidth={2.2} className="dw-glow-robotics" />
      <circle cx={x} cy={y} r={r * 0.38} fill={color} />
    </g>
  );
}
