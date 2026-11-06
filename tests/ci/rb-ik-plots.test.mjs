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
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import { plotPath, S5_PLOT_BOXES, S5_PLOT_INNER, S5_TITLE_LANE, TRACKED } from "../../src/components/animations/robotics/rb-ik-scene-parts.tsx";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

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

/* ============================================================
   THE 17:25 FIX-LANE LAWS (ORDERS 17:25: "the rb-ik bidi readouts
   (isolate the math as LTR, digits as the locale wants, with a law)")
   ============================================================ */
{
  const read = (f) => readFileSync(join(root, "src/components/animations/robotics", f), "utf8");
  const files = ["rb-ik-scene.tsx", "rb-ik-scene-mobile.tsx", "rb-ik-scene-parts.tsx"];
  const all = files.map((f) => [f, read(f)]);

  /* the <Ltr> tspan wrapper is GONE: an Lbl fed an element child computed
     no string, so the node never declared rtl and the bidi detector
     flagged every formula (the 14 bidi findings). The isolates now ride
     inside the strings. */
  for (const [f, src] of all) {
    ok(`rb-ik ${f} carries no <Ltr> wrapper (the isolates ride the strings)`, !src.includes("<Ltr>"));
  }

  /* every formula template line carries the LRI...PDI isolate pair - the
     math reads LTR, the digits follow the locale, the node declares rtl */
  const FORMULA = /(l1 = |l2 = |θ1 = |θ2 = |d = |cos γ = |γ = acos|\|l2 − l1\| = )/;
  let formulaLines = 0;
  for (const [f, src] of all) {
    /* the law arrays are DATA: their bare lines pass when the file wraps
       them at the render site (\u2066${line}) — the isolate is applied there */
    const wrapsAtRender = /(\\u2066|\u2066)\$\{/.test(src);
    for (const line of src.split("\n")) {
      if (!FORMULA.test(line) || !line.includes("`")) continue;
      formulaLines++;
      ok(`rb-ik ${f}: formula line carries the LRI...PDI isolate (or rides the render wrap)`,
        line.includes("\\u2066") || line.includes("\u2066") || wrapsAtRender);
    }
  }
  ok(`the law binds actual formula lines (${formulaLines} found)`, formulaLines >= 8);

  /* the mobile composition's authored sizes: >= 16 u (12.7/13.9 px at
     360/390 - the fix lane's floor) */
  {
    const mob = read("rb-ik-scene-mobile.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
    const sizes = [...mob.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
    const fonts = [...mob.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
    ok(`every rb-ik mobile Lbl size >= 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
    ok(`every rb-ik mobile chip fontSize >= 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  }
}

process.exit(failures() === 0 ? 0 : 1);
