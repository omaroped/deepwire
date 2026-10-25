/* ============================================================
   RB-KIT frames — the ONE frame-triad + colour code every
   robotics lesson shares (Director §5 rb-frames: "using the
   same colors in every robotics lesson"). Frame identity is a
   CSS-var token, never a hex: world / base / camera. (The
   legacy tool frame is purged — D8: every frame a lesson names
   is a node of the tree world→base→camera→ball.)
   Geometry lives in screen px (the caller maps world→screen
   through its View). Pure + deterministic; q2 on derived attrs.
   Extracted from the D5 rb-kinematics kit (lead, D8).
   ============================================================ */

import React from "react";

/** The frame colour contract: one token per frame identity.
 *  world = amber, base = robotics accent, camera = violet. Scenes
 *  MUST consume these tokens — a lesson that invents its own frame
 *  colours breaks the one-style law (R5). */
export const FRAME_COLORS = {
  world: "var(--net-amber)",
  base: "var(--mod-robotics)",
  camera: "var(--net-violet)",
} as const;

export type FrameId = "world" | "base" | "camera";

/** AxisTriad — a small x/y axis pair at (x, y) screen px.
 *  `identity` picks the colour token (every frame is monochrome in
 *  its token). `labels` prints the x/y letters (bidi-safe Latin
 *  islands). */
export function AxisTriad({
  x,
  y,
  len = 20,
  gap = 4,
  identity,
  labels = false,
  /* the x/y letters' authored size — the kit default 9 u is a desktop
     triad letter; phone compositions (~341 px render) pass 14.5 u so
     the letters clear the 12 px vt bar (the rb-frames 390 lane) */
  labelSize = 9,
}: {
  x: number;
  y: number;
  len?: number;
  gap?: number;
  identity: FrameId;
  labels?: boolean;
  labelSize?: number;
}) {
  const c = FRAME_COLORS[identity];
  const ix = x + gap;
  const iy = y - gap;
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      <line x1={ix} y1={y} x2={x + len} y2={y} stroke={c} strokeWidth={1.6} />
      <polygon points={`${x + len + 4},${y} ${x + len - 2},${y - 2.6} ${x + len - 2},${y + 2.6}`} fill={c} />
      <line x1={x} y1={iy} x2={x} y2={y - len} stroke={c} strokeWidth={1.6} />
      <polygon points={`${x},${y - len - 4} ${x - 2.6},${y - len + 2} ${x + 2.6},${y - len + 2}`} fill={c} />
      {labels ? (
        <g className="svg-lbl" fontSize={labelSize} fill="var(--ink-3)" textAnchor="middle">
          <text x={x + len + 10} y={y} dominantBaseline="central">x</text>
          <text x={x} y={y - len - 9} dominantBaseline="central">y</text>
        </g>
      ) : null}
    </g>
  );
}
