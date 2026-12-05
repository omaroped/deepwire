/* ============================================================
   ArmGlyph geometry helpers — polar / arc path / badge clearance
   (split from ArmGlyph.tsx, W6-P6.1 file-size ratchet).
   ============================================================ */

import { q2 } from "./units";

/** polar point around (cx,cy) — the y-flip lives here only */
export function pol(cx: number, cy: number, r: number, aWorld: number) {
  return { x: q2(cx + r * Math.cos(aWorld)), y: q2(cy - r * Math.sin(aWorld)) };
}

/** SVG arc path from world angle a0 to a1 (CCW positive) */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const p0 = pol(cx, cy, r, a0);
  const p1 = pol(cx, cy, r, a1);
  const sweep = a1 > a0 ? 0 : 1; /* screen sweep inverts with y */
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 ${sweep} ${p1.x} ${p1.y}`;
}

/* LABELX: the joint digit must not sit on a stroke. The digit rides a
   RECTANGLE (half-w 6, half-h 9.5 at 16 u) — a diagonal link passes at
   the CORNER, so the model is exact segment-vs-rect distance (Liang-
   Barsky overlap, else endpoints + corners), not a circle approx.
   Clearance = distance − the stroke's half ink; the probe flags at
   half-ink − 0.75 (BAND_GRACE), so keeping needs ≥ 1.75. */
export type BadgeSeg = { a: { x: number; y: number }; b: { x: number; y: number }; hw: number };
export type BadgeCirc = { c: { x: number; y: number }; r: number };
function ptSegDist(px: number, py: number, s: BadgeSeg): number {
  const dx = s.b.x - s.a.x;
  const dy = s.b.y - s.a.y;
  const len2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((px - s.a.x) * dx + (py - s.a.y) * dy) / len2));
  return Math.hypot(px - (s.a.x + dx * t), py - (s.a.y + dy * t));
}
function ptRectDist(px: number, py: number, x0: number, y0: number, x1: number, y1: number): number {
  const dx = Math.max(x0 - px, 0, px - x1);
  const dy = Math.max(y0 - py, 0, py - y1);
  return Math.hypot(dx, dy);
}
export function badgeClearance(
  bp: { x: number; y: number },
  segs: BadgeSeg[],
  circles: BadgeCirc[],
  placedBadges: Array<{ x: number; y: number }> = [],
): number {
  /* generous rect: the rendered em box measures wider than the nominal
     glyph (the fallback-font metrics) — half-w 10, half-h 11 */
  const x0 = bp.x - 10, x1 = bp.x + 10, y0 = bp.y - 11, y1 = bp.y + 11;
  let min = Infinity;
  for (const s of segs) {
    const ax = s.a.x, ay = s.a.y, bx = s.b.x, by = s.b.y;
    /* Liang-Barsky: does the segment cross the rect? */
    const d = { x: bx - ax, y: by - ay };
    let t0 = 0, t1 = 1;
    let clip = true;
    for (let i = 0; i < 4; i++) {
      const p = i === 0 ? -d.x : i === 1 ? d.x : i === 2 ? -d.y : d.y;
      const q = i === 0 ? ax - x0 : i === 1 ? x1 - ax : i === 2 ? ay - y0 : y1 - ay;
      if (p === 0) { if (q < 0) { clip = false; break; } }
      else { const r = q / p; if (p < 0) { if (r > t1) { clip = false; break; } if (r > t0) t0 = r; } else { if (r < t0) { clip = false; break; } if (r < t1) t1 = r; } }
    }
    const dist = clip ? 0 : Math.min(
      ptRectDist(ax, ay, x0, y0, x1, y1),
      ptRectDist(bx, by, x0, y0, x1, y1),
      ptSegDist(x0, y0, s), ptSegDist(x1, y0, s), ptSegDist(x1, y1, s), ptSegDist(x0, y1, s),
    );
    min = Math.min(min, dist - s.hw);
  }
  for (const c of circles) {
    const d = Math.hypot(bp.x - c.c.x, bp.y - c.c.y) - (14 + c.r + 1);
    min = Math.min(min, d);
  }
  for (const pb of placedBadges) {
    const d = Math.hypot(bp.x - pb.x, bp.y - pb.y) - 29;
    min = Math.min(min, d);
  }
  return min;
}

/** a host-drawn ring (e.g. a safety-zone circle) as chords for ArmGlyph's
 *  `avoid` list, so a joint badge never sits on the ring. 48 chords keep
 *  the chord-to-arc gap under 0.3 u for every ring radius drawn in a scene. */
export function ringAvoid(c: { x: number; y: number }, r: number, n = 48) {
  return Array.from({ length: n }, (_, i) => ({
    a: pol(c.x, c.y, r, (i * 2 * Math.PI) / n),
    b: pol(c.x, c.y, r, ((i + 1) * 2 * Math.PI) / n),
  }));
}
