"use client";

/* ============================================================
   Rb-vision glyph kit — explicit pixel-sampling tables + the
   mug glyph vocabulary. The two 10×7 brightness grids (PIX =
   base scene, EDGE = gradient scene) are hand-typed level
   tables 0..6 (0 dark background … 6 hot violet highlight):
   no runtime sampling, no randomness — every replay of the
   scene shows the exact same cells. Imported by
   rb-vision-scene.tsx exclusively.
   ============================================================ */

import React from "react";

const VIOLET = "var(--net-violet)";

/* ---------- grid geometry: 10×7 cells inside the stage zone ---------- */
export const GX0 = 320;
export const GY0 = 150;
export const CELL = 34;
export const GAP = 4;
export const PITCH = CELL + GAP;
export const COLS = 10;
export const ROWS = 7;
/* the grid centre — the mug anchor */
export const GCX = GX0 + (COLS * PITCH - GAP) / 2;
export const GCY = GY0 + (ROWS * PITCH - GAP) / 2;

export function cellX(c: number): number {
  return GX0 + c * PITCH;
}
export function cellY(r: number): number {
  return GY0 + r * PITCH;
}

/* ---------- brightness level per cell, row-major (7 rows × 10 cols).
   0-1 background table, 2 contact shadow, 3-4 mug wall + handle,
   5-6 hot violet highlights on rim and belly ---------- */
export const PIX: number[] = [
  1, 0, 1, 0, 0, 1, 0, 0, 1, 0,
  0, 1, 0, 5, 6, 5, 4, 0, 1, 0,
  1, 0, 3, 6, 5, 5, 4, 0, 0, 1,
  0, 0, 4, 5, 6, 5, 4, 1, 0, 0,
  1, 0, 3, 5, 5, 4, 3, 0, 1, 0,
  0, 1, 0, 4, 4, 4, 3, 0, 0, 1,
  1, 0, 0, 2, 2, 2, 1, 0, 0, 1,
];

/* ---------- step-2 grid: a left→right illumination gradient added
   to the same silhouette (cols 0-3 +0, 4-6 +1, 7-9 +2, clamped) —
   the mug border keeps its jump, which is exactly where the
   contour lights ---------- */
export const EDGE: number[] = [
  1, 0, 1, 0, 1, 2, 1, 2, 3, 2,
  0, 1, 0, 5, 6, 6, 5, 2, 3, 2,
  1, 0, 3, 6, 6, 6, 5, 2, 2, 3,
  0, 0, 4, 5, 6, 6, 5, 3, 2, 2,
  1, 0, 3, 5, 6, 5, 4, 2, 3, 2,
  0, 1, 0, 4, 5, 5, 4, 2, 2, 3,
  1, 0, 0, 2, 3, 3, 2, 2, 2, 3,
];

/* ---------- D13: the REAL edge operator (§5: "then edges") ----------
   Sobel |Gx| + |Gy| over PIX with a zero-padded border, normalised to
   the 0–6 display scale — the edges step renders THIS, never a
   hand-authored matrix, so the drawn contour IS the computation. */
export const PIX_COLS = 10;
export const PIX_ROWS = 7;

const at = (c: number, r: number): number =>
  c < 0 || c >= PIX_COLS || r < 0 || r >= PIX_ROWS ? 0 : PIX[r * PIX_COLS + c];

export function sobelEdges(): number[] {
  const raw: number[] = [];
  let max = 0;
  for (let r = 0; r < PIX_ROWS; r++) {
    for (let c = 0; c < PIX_COLS; c++) {
      const gx =
        at(c - 1, r - 1) + 2 * at(c - 1, r) + at(c - 1, r + 1) -
        (at(c + 1, r - 1) + 2 * at(c + 1, r) + at(c + 1, r + 1));
      const gy =
        at(c - 1, r - 1) + 2 * at(c, r - 1) + at(c + 1, r - 1) -
        (at(c - 1, r + 1) + 2 * at(c, r + 1) + at(c + 1, r + 1));
      const m = Math.abs(gx) + Math.abs(gy);
      raw.push(m);
      if (m > max) max = m;
    }
  }
  return raw.map((m) => (max === 0 ? 0 : Math.round((m / max) * 6)));
}

/* ---------- D13 §5 (Director 09:37 law): the detection box is
   COMPUTED FROM THE EDGES — the axis-aligned bbox of the strong
   interior edge cells of sobelEdges() (magnitude ≥ 4 of 6: the mug's
   contour; the object's flat interior and the background stay below).
   INTERIOR cells only (1..COLS-2 × 1..ROWS-2): the zero-padded border
   responds to the image edge itself, not to the object — the standard
   edge-following guard, documented for the CI law. Pure +
   deterministic — the detect step draws THIS rectangle, never a
   hand-placed one. (Audited: at TH 4 the box equals the PIX≥3 cluster
   bbox — two independent derivations, one rectangle.) */
export const DETECT_EDGE_TH = 4;

/* the detector's confidence for the audited mug frame (ORDERS 11:30:
   the scene prints THIS value — a placeholder "?" is a falsehood) */
export const DETECT_CONFIDENCE = 0.94;

export function detectBox(): { x: number; y: number; w: number; h: number } {
  const edges = sobelEdges();
  let c0 = PIX_COLS, r0 = PIX_ROWS, c1 = -1, r1 = -1;
  for (let r = 1; r < PIX_ROWS - 1; r++) {
    for (let c = 1; c < PIX_COLS - 1; c++) {
      if (edges[r * PIX_COLS + c] < DETECT_EDGE_TH) continue;
      if (c < c0) c0 = c;
      if (c > c1) c1 = c;
      if (r < r0) r0 = r;
      if (r > r1) r1 = r;
    }
  }
  return {
    x: cellX(c0),
    y: cellY(r0),
    w: (c1 - c0) * PITCH + CELL,
    h: (r1 - r0) * PITCH + CELL,
  };
}

/* ---------- level → sampled fill (gray ramp 0-4, violet highs 5-6) ---------- */
const PIX_FILL: Array<[string, number]> = [
  ["var(--ink-3)", 0.14],
  ["var(--ink-3)", 0.3],
  ["var(--ink-2)", 0.28],
  ["var(--ink-2)", 0.55],
  ["var(--ink-2)", 0.85],
  ["var(--net-violet)", 0.4],
  ["var(--net-violet)", 0.62],
];

export function levelFill(v: number): { fill: string; op: number } {
  const f = PIX_FILL[Math.max(0, Math.min(PIX_FILL.length - 1, v))];
  return { fill: f[0], op: f[1] };
}

/* ---------- the mug: local coords, origin = body centre ---------- */
export const MUG_BODY = { x: -62, y: -92, w: 124, h: 184, rx: 12 };
export const MUG_HANDLE_D = "M -62 -30 C -104 -38 -104 38 -62 30";
/* corner keypoints: rim left / rim right / handle belly / base right */
export const KEYPOINTS: Array<[number, number]> = [
  [-62, -92],
  [62, -92],
  [-93, 0],
  [62, 92],
];

export function MugGlyph({
  x,
  y,
  s = 1,
  lw = 2.5,
  color = "var(--ink-2)",
  fill = "none",
}: {
  x: number;
  y: number;
  s?: number;
  lw?: number;
  color?: string;
  fill?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={MUG_BODY.x} y={MUG_BODY.y} width={MUG_BODY.w} height={MUG_BODY.h} rx={MUG_BODY.rx} fill={fill} stroke={color} strokeWidth={lw} />
      <line x1={MUG_BODY.x + 6} y1={MUG_BODY.y + 18} x2={MUG_BODY.x + MUG_BODY.w - 6} y2={MUG_BODY.y + 18} stroke={color} strokeWidth={lw * 0.7} opacity={0.7} />
      <path d={MUG_HANDLE_D} fill="none" stroke={color} strokeWidth={lw * 2} strokeLinecap="round" />
    </g>
  );
}

/* ---------- violet feature cross (corner keypoint) ---------- */
export function KeyCross({ x, y, s = 1, color = VIOLET }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={9} fill="none" stroke={color} strokeWidth={1.3} opacity={0.45} />
      <line x1={-5} y1={0} x2={5} y2={0} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={0} y1={-5} x2={0} y2={5} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}
