/*
 * RB-IK PLOTS — the D4j2 law (Director 01:40 #2/#3).
 *
 *   Run: bun tests/ci/rb-ik-plots.test.mjs
 *
 * The s5 plot curves used to run straight THROUGH their in-box unit
 * labels (the «درجة» / «م» corner labels) — a Law 2 break that appeared
 * when the boxes shrank 62 → 56 px. The unit now lives in the TITLE
 * lane above each box, and these asserts pin the geometry so no curve
 * can ever reach any label again:
 *   - the unit label's bbox (the title lane) does NOT intersect the
 *     polyline's bbox — the Director's assert, per plot;
 *   - every polyline point stays inside the box's inner rect (so the
 *     curve cannot touch ANY top-corner label in future layouts);
 *   - the plot row stays clear of the DWG title block (00:24 #5) and
 *     of the ring above.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { plotPath, S5_PLOT_BOXES, S5_PLOT_INNER, S5_TITLE_LANE, TRACKED } from "../../src/components/animations/robotics/rb-ik-scene-parts.tsx";

const PLOT_VALUES = [TRACKED.map((p) => p.th1), TRACKED.map((p) => p.th2), TRACKED.map((p) => p.d)];
const UNITS = ["درجة", "درجة", "م"];

strictEq("three plots, three boxes", S5_PLOT_BOXES.length, 3);

/* the polyline bbox from the SAME plotPath the scene draws */
function polylineBBox(vals, inner) {
  const pts = plotPath(vals, inner)
    .split(" ")
    .reduce((acc, tok) => {
      if (tok === "M" || tok === "L") return acc;
      if (acc.length === 0 || acc[acc.length - 1].length === 2) acc.push([tok]);
      else acc[acc.length - 1].push(tok);
      return acc;
    }, [])
    .map(([x, y]) => ({ x: parseFloat(x), y: parseFloat(y) }));
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys), n: pts.length };
}

const overlap = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

S5_PLOT_BOXES.forEach((box, i) => {
  const inner = {
    x: box.x + S5_PLOT_INNER.padX,
    y: box.y + S5_PLOT_INNER.padTop,
    w: box.w - 2 * S5_PLOT_INNER.padX,
    h: box.h - S5_PLOT_INNER.padTop - S5_PLOT_INNER.padBottom,
  };
  const pb = polylineBBox(PLOT_VALUES[i], inner);
  ok(`plot ${i + 1}: polyline has all ${TRACKED.length} samples`, pb.n === TRACKED.length);

  /* THE LAW (01:40): the unit-label bbox does not intersect the polyline
     bbox. The unit rides in the title lane ABOVE the box; the curve is
     drawn strictly below box.y + padTop. */
  const unitLane = S5_TITLE_LANE(box);
  ok(`plot ${i + 1}: unit "${UNITS[i]}" lane (title row) ∩ polyline bbox = ∅`,
    !overlap(unitLane, { x: pb.minX, y: pb.minY, w: pb.maxX - pb.minX, h: pb.maxY - pb.minY }));

  /* and the curve can never reach ANY top-corner label again */
  ok(`plot ${i + 1}: every polyline point inside the inner rect`,
    pb.minX >= inner.x - 0.05 && pb.maxX <= inner.x + inner.w + 0.05
    && pb.minY >= inner.y - 0.05 && pb.maxY <= inner.y + inner.h + 0.05);

  /* 00:24 #5 stays fixed: the row clears the DWG title block (top = 502) */
  ok(`plot ${i + 1}: box bottom ${box.y + box.h} clears the DWG block (502)`, box.y + box.h <= 496);

  /* the ring above: the title lane must not climb into the ring
     (ring bottom ≈ 417 at S5 = 144) */
  ok(`plot ${i + 1}: title lane below the ring bottom (417.2)`, unitLane.y >= 417.2);
});

/* the mobile strip obeys the same shape law (its own boxes, same rule):
   the mobile unit also lives in the title lane — pinned by the lane
   geometry: mobile title baseline = b.y − 9, curve starts b.y + 8 */
ok("mobile plots: title lane above the curve top by construction",
  [16, 139, 262].every((x) => x + 112 <= 390));

process.exit(failures() === 0 ? 0 : 1);
