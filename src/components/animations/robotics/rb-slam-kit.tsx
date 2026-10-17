"use client";

/* ============================================================
   Rb-slam glyph kit — rover, lidar fan, corridor walls, hit
   points, mini-map tiles. Pure geometry only (no prose here —
   labels live in rb-slam-scene-labels.ts); imported by
   rb-slam-scene.tsx exclusively.
   ============================================================ */

import React from "react";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";

/* corridor walls (true geometry) — a jog in each wall */
export const WALL_TOP = "M 140 185 L 480 185 L 480 155 L 820 155";
export const WALL_BOTTOM = "M 140 425 L 300 425 L 300 455 L 820 455";
/* ghost (drifted) copy offset */
export const GHOST_DX = 7;
export const GHOST_DY = 7;

/* lidar hit points on the walls: [x, y, popDelay s] */
export const HITS: Array<[number, number, number]> = [
  [268, 185, 0.75], [452, 185, 0.8], [600, 155, 1.7], [758, 155, 2.7],
  [232, 425, 0.85], [420, 455, 1.75], [560, 455, 1.8], [742, 455, 2.75],
];

/* scan stations along the corridor (rover dwell points) */
export const SCAN_X = [250, 470, 690];

/* rover dwell visibility windows on the shared step clock (fractions) */
export const SCAN_TIMES: Array<number[]> = [
  [0, 0.18, 0.22, 0.32, 0.36],
  [0, 0.5, 0.54, 0.62, 0.66],
  [0, 0.82, 0.86, 0.98, 1],
];

export function RoverGlyph({ x, y, color = ACC }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-24} y={-12} width={48} height={24} rx={8} fill="var(--card)" stroke={color} strokeWidth={2} className="dw-glow-robotics" />
      <circle cx={-13} cy={14} r={7} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
      <circle cx={13} cy={14} r={7} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
      <circle cx={14} cy={-1} r={3} fill={CYAN} />
      <circle cx={5} cy={-1} r={3} fill={CYAN} opacity={0.6} />
    </g>
  );
}

/* static lidar ray fan — rotation/placement handled by the scene */
export function FanGlyph({ scale = 1, color = CYAN }: { scale?: number; color?: string }) {
  return (
    <g transform={`scale(${scale})`} stroke={color} strokeWidth={1.7} strokeLinecap="round" opacity={0.85}>
      <line x1={-40} y1={0} x2={-13} y2={0} />
      <line x1={13} y1={0} x2={40} y2={0} />
      <line x1={0} y1={-40} x2={0} y2={-13} />
      <line x1={0} y1={13} x2={0} y2={40} />
      <line x1={-27} y1={-27} x2={-9} y2={-9} opacity={0.45} />
      <line x1={27} y1={-27} x2={9} y2={-9} opacity={0.45} />
      <line x1={-27} y1={27} x2={-9} y2={9} opacity={0.45} />
      <line x1={27} y1={27} x2={9} y2={9} opacity={0.45} />
    </g>
  );
}

/* mini map thumbnails for step 5 (drawn for a card at x=115..345,
   y=180..420 — the scene translates a copy per tile) */
export function MiniMapTile({ kind }: { kind: "vacuum" | "warehouse" | "indoor" }) {
  if (kind === "vacuum") {
    return (
      <g fill="none" strokeLinecap="round">
        <path d="M 138 210 L 138 390 L 322 390 L 322 210 Z" stroke="var(--ink-3)" strokeWidth={1.6} />
        <rect x={252} y={228} width={44} height={30} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <path d="M 156 368 L 156 300 L 222 300 L 222 240 L 300 240" stroke={CYAN} strokeWidth={2} strokeDasharray="5 6" />
        <circle cx={156} cy={368} r={6} fill={ACC} />
      </g>
    );
  }
  if (kind === "warehouse") {
    return (
      <g fill="none" strokeLinecap="round">
        <path d="M 138 210 L 138 390 L 322 390 L 322 210 Z" stroke="var(--ink-3)" strokeWidth={1.6} />
        {[176, 230, 284].map((x) => (
          <rect key={x} x={x} y={236} width={22} height={128} rx={3} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
        ))}
        <path d="M 156 372 L 206 372 L 206 330 L 262 330 L 262 292 L 306 292 L 306 226" stroke={CYAN} strokeWidth={2} strokeDasharray="5 6" />
        <circle cx={156} cy={372} r={6} fill={ACC} />
      </g>
    );
  }
  return (
    <g fill="none" strokeLinecap="round">
      <path d="M 138 210 L 138 390 L 322 390 L 322 210 Z" stroke="var(--ink-3)" strokeWidth={1.6} />
      <rect x={158} y={234} width={52} height={44} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <rect x={252} y={234} width={52} height={44} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <rect x={205} y={318} width={52} height={44} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <path d="M 152 372 L 152 302 L 196 302 L 196 250 L 236 250 L 236 302 L 300 302 L 300 226" stroke={CYAN} strokeWidth={2} strokeDasharray="5 6" />
      <circle cx={152} cy={372} r={6} fill={ACC} />
    </g>
  );
}
