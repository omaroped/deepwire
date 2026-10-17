"use client";

/* ============================================================
   Rb-sensors glyph kit — sensor-card mini glyphs (encoder wheel,
   IMU level bubble, camera eye, LiDAR ray fan) + the LiDAR range
   geometry (wall hit points, schematic distance chips, fan hold
   angles). Pure geometry only — prose lives in
   rb-sensors-scene-labels.ts; imported by rb-sensors-scene.tsx
   exclusively.
   ============================================================ */

import React from "react";

/* degrees from (dx, dy) — 0 = +x, y down (deterministic atan2) */
const deg = (dx: number, dy: number) => (Math.atan2(dy, dx) * 180) / Math.PI;

/* LiDAR step: rover anchors at (480, 330); three hits on the two
   walls + corner room (top wall y=170, right wall x=760).
   dist = schematic readout; at = the fan-hold second (3.2s sweep)
   the reading lands on. (cx, cy) = chip center off the wall. */
export const LIDAR_HITS = [
  { x: 620, y: 170, cx: 620, cy: 140, dist: "1.24 m", at: 1.6 },
  { x: 760, y: 260, cx: 824, cy: 300, dist: "2.10 m", at: 2.66 },
  { x: 300, y: 170, cx: 300, cy: 140, dist: "0.87 m", at: 0.55 },
];

/* fan hold angles in sweep order: far-left wall, top wall, right wall */
export function rayAngles(): number[] {
  return [deg(-180, -160), deg(140, -160), deg(280, -70)];
}

/* ---------- sensor-card mini glyphs (card-local coords) ---------- */

export function CardGlyph({ kind, cx, cy, color }: { kind: string; cx: number; cy: number; color: string }) {
  if (kind === "enc") {
    /* encoder: spoked wheel */
    return (
      <g stroke={color} fill="none" strokeWidth={2}>
        <circle cx={cx} cy={cy} r={15} />
        <path d={`M ${cx - 10.6} ${cy - 10.6} L ${cx + 10.6} ${cy + 10.6} M ${cx - 10.6} ${cy + 10.6} L ${cx + 10.6} ${cy - 10.6}`} />
        <circle cx={cx} cy={cy} r={3} fill={color} stroke="none" />
      </g>
    );
  }
  if (kind === "imu") {
    /* IMU: level bubble */
    return (
      <g stroke={color} fill="none" strokeWidth={2}>
        <rect x={cx - 17} y={cy - 9} width={34} height={18} rx={9} />
        <line x1={cx - 9} y1={cy} x2={cx + 9} y2={cy} strokeWidth={1.2} opacity={0.6} />
        <circle cx={cx} cy={cy} r={3.4} fill={color} stroke="none" />
      </g>
    );
  }
  if (kind === "cam") {
    /* camera: eye */
    return (
      <g stroke={color} fill="none" strokeWidth={2}>
        <ellipse cx={cx} cy={cy} rx={17} ry={11} />
        <circle cx={cx} cy={cy} r={4.5} fill={color} stroke="none" />
      </g>
    );
  }
  /* lidar: ray fan */
  return (
    <g stroke={color} strokeWidth={2} strokeLinecap="round" fill="none">
      <line x1={cx + 5} y1={cy} x2={cx + 17} y2={cy} />
      <line x1={cx + 4.5} y1={cy + 4.2} x2={cx + 15.4} y2={cy + 7.2} />
      <line x1={cx + 4.5} y1={cy - 4.2} x2={cx + 15.4} y2={cy - 7.2} />
      <path d={`M ${cx + 9.2} ${cy - 7.7} A 12 12 0 0 1 ${cx + 9.2} ${cy + 7.7}`} strokeWidth={1.4} opacity={0.55} />
      <circle cx={cx} cy={cy} r={2.6} fill={color} stroke="none" />
    </g>
  );
}
