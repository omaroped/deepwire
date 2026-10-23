/* ============================================================
   RB-KIT geometry — the real math the loops must run (L5/R4).
   - raySegmentHit / rayHits: TRUE ray–segment intersection
     (lidar rays stop at the first wall — never a fixed length)
   - covarianceToEllipse: the 2×2 Gaussian ellipse the
     localization/SLAM scenes draw (1σ footprint)
   Pure + deterministic; trig outputs pass q2 (hydration law).
   ============================================================ */

import { q2, type WorldPt } from "./units";

export interface Segment { a: WorldPt; b: WorldPt }

/** First intersection of the ray o + t·d (t > 0) with segment [a,b].
 *  d is a unit vector (callers pass cos/sin of the ray angle).
 *  Returns the hit point and t, or null when the ray misses. */
export function raySegmentHit(
  o: WorldPt,
  d: WorldPt,
  seg: Segment
): { p: WorldPt; t: number } | null {
  const ex = seg.b.x - seg.a.x;
  const ey = seg.b.y - seg.a.y;
  const denom = d.x * ey - d.y * ex; /* d × e */
  if (Math.abs(denom) < 1e-12) return null; /* parallel */
  const ox = seg.a.x - o.x;
  const oy = seg.a.y - o.y;
  const t = (ox * ey - oy * ex) / denom;
  const u = (ox * d.y - oy * d.x) / denom;
  if (t <= 1e-9 || u < 0 || u > 1) return null;
  return { p: { x: q2(o.x + t * d.x), y: q2(o.y + t * d.y) }, t: q2(t) };
}

/** Nearest wall hit across all segments — what a lidar ray returns. */
export function rayHits(
  o: WorldPt,
  theta: number,
  walls: readonly Segment[]
): { p: WorldPt; t: number } | null {
  const d = { x: Math.cos(theta), y: Math.sin(theta) };
  let best: { p: WorldPt; t: number } | null = null;
  for (const seg of walls) {
    const h = raySegmentHit(o, d, seg);
    if (h && (!best || h.t < best.t)) best = h;
  }
  return best;
}

export interface Ellipse { cx: number; cy: number; a: number; b: number; th: number }

/** 1σ ellipse of a 2×2 covariance [sxx sxy; sxy syy] centred at c.
 *  Eigen decomposition: a along the major axis, b across. */
export function covarianceToEllipse(c: WorldPt, sxx: number, syy: number, sxy: number): Ellipse {
  const tr = sxx + syy;
  const det = sxx * syy - sxy * sxy;
  const disc = Math.max(0, (tr * tr) / 4 - det);
  const l1 = tr / 2 + Math.sqrt(disc); /* major eigenvalue */
  const l2 = Math.max(0, tr / 2 - Math.sqrt(disc));
  const th = Math.abs(sxy) < 1e-12 ? (sxx >= syy ? 0 : Math.PI / 2) : q2(Math.atan2(l1 - sxx, sxy));
  return { cx: c.x, cy: c.y, a: q2(Math.sqrt(l1)), b: q2(Math.sqrt(l2)), th };
}

/* ============================================================
   Occupancy-grid footprint guard (D2c). Law 1: a robot inside
   an occupied cell is false geometry. The scenes compose
   OccupancyGrid + MobileRobotGlyph as siblings, so the kit
   ships the rule once as pure math + a dev-only hook — the
   D7 SLAM scenes will reuse the same predicate.
   ============================================================ */

export interface OccupancyGridModel {
  /** row-major cells: 0 = unknown, 1 = free, 2 = occupied */
  cells: ReadonlyArray<0 | 1 | 2>;
  cols: number;
  rows: number;
  /** metres per cell */
  res: number;
  /** world position of the grid's LOWER-LEFT corner */
  origin: WorldPt;
}

/** The first occupied cell the footprint disc (centre c, radius r)
 *  overlaps, or null. Exact circle–rect test per candidate cell in
 *  the disc's bounding box; scan order is row-major so the result is
 *  deterministic. Pure — safe for render-time and tests. */
export function footprintInOccupied(
  c: WorldPt,
  r: number,
  g: OccupancyGridModel
): { col: number; row: number } | null {
  const col0 = Math.max(0, Math.floor((c.x - r - g.origin.x) / g.res));
  const col1 = Math.min(g.cols - 1, Math.floor((c.x + r - g.origin.x) / g.res));
  const row0 = Math.max(0, Math.floor((c.y - r - g.origin.y) / g.res));
  const row1 = Math.min(g.rows - 1, Math.floor((c.y + r - g.origin.y) / g.res));
  for (let row = row0; row <= row1; row++) {
    for (let col = col0; col <= col1; col++) {
      if (g.cells[row * g.cols + col] !== 2) continue;
      /* closest point of the cell rect to the disc centre */
      const rx0 = g.origin.x + col * g.res;
      const ry0 = g.origin.y + row * g.res;
      const nx = Math.max(rx0, Math.min(c.x, rx0 + g.res));
      const ny = Math.max(ry0, Math.min(c.y, ry0 + g.res));
      const dx = c.x - nx;
      const dy = c.y - ny;
      if (dx * dx + dy * dy < r * r) return { col, row };
    }
  }
  return null;
}
