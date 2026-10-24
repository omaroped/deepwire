/*
 * RB-KIT unit tests (Director D2 §4.1–4.3).
 *
 *   Run: bun tests/ci/rb-kit.test.mjs   (bun imports TS natively)
 *
 * Laws under test (R4):
 *   - units: the world↔screen round trip, the y-up sign
 *     convention, and the °/cm formatting boundary;
 *   - fk: the drawn joint positions equal an INDEPENDENT naive
 *     FK recomputation for every authored specimen pose;
 *   - D2b: the joint-1 mount limit [0, π] (clampQ1 + per-pose
 *     limit) and fitView's derived (never hand-placed) origins;
 *   - geometry: TRUE ray–segment intersection (hit point,
 *     parallel miss, behind-origin miss, nearest-of-many);
 *   - covarianceToEllipse: eigen footprint of a 2×2 covariance.
 */
import { strictEq, ok, failures } from "./assert.mjs";
import { clampQ1, fk, Q1_LIMIT, reachAnnulus } from "../../src/components/animations/robotics/rb-kit/fk.ts";
import { covarianceToEllipse, footprintInOccupied, rayHits, raySegmentHit } from "../../src/components/animations/robotics/rb-kit/geometry.ts";
import { fk2Points, solveIK2 } from "../../src/components/animations/robotics/rb-kit/ik.ts";
import { fitView, fmtAngle, fmtLen, makeView, q2 } from "../../src/components/animations/robotics/rb-kit/units.ts";
import { SPECIMEN_ARM_POSES } from "../../src/components/animations/robotics/rb-kit/ArmGlyph.tsx";

const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;
/* the q2 hydration law: trig outputs carry 2 decimals — assertions
   use the q2 resolution as their floor (a wrong sign/axis misses by
   O(link length), a hundredfold beyond this epsilon) */
const Q2_EPS = 0.02;

/* ---------- units: view round trip + sign convention ---------- */
const view = makeView({ x: 120, y: 300 }, 250);
const w = { x: 0.42, y: 0.31 };
const s = view.toScreen(w);
const back = view.toWorld(s);
ok("round trip world→screen→world (x)", near(q2(back.x), w.x) && near(q2(back.y), w.y));
ok("y-up sign: +y world lands ABOVE the origin (smaller screen y)", s.y < view.origin.y && s.x > view.origin.x);
ok("scale: 1 m = pxPerM px", near(q2(view.toScreen({ x: 1, y: 0 }).x - view.origin.x), 250));

/* ---------- fmt: the documented boundary ---------- */
strictEq("fmtLen cm (en)", fmtLen(0.42, "en"), "42 cm");
strictEq("fmtLen cm (ar, Arabic-Indic)", fmtLen(0.42, "ar"), "٤٢ سم");
strictEq("fmtLen m (ar)", fmtLen(1.5, "ar"), "١٫٥٠ م".replace("٫", ".")); /* toFixed decimal point */
strictEq("fmtAngle 90° (en)", fmtAngle(Math.PI / 2, "en"), "90°");
strictEq("fmtAngle 90° (ar)", fmtAngle(Math.PI / 2, "ar"), "٩٠°");
strictEq("fmtAngle negative (ar)", fmtAngle(-1.05, "ar"), "−٦٠°"); /* U+2212 law (D5) */

/* ---------- fk: 90° check + independent recomputation ---------- */
{
  const sol = fk([Math.PI / 2], [0.4]);
  ok("fk 90°: tool straight up, y = link", sol.joints[1].x === 0 && near(sol.joints[1].y, 0.4) && near(sol.abs[0], Math.PI / 2, Q2_EPS));
}

/* naive FK written independently (no shared code) — the law:
   the drawn joint positions equal fk(q) for every authored pose */
function naiveFk(q, links) {
  const pts = [{ x: 0, y: 0 }];
  let a = 0;
  for (let i = 0; i < links.length; i++) {
    a += q[i];
    pts.push({
      x: Math.round((pts[i].x + links[i] * Math.cos(a)) * 100) / 100,
      y: Math.round((pts[i].y + links[i] * Math.sin(a)) * 100) / 100,
    });
  }
  return pts;
}
for (const [pi, pose] of SPECIMEN_ARM_POSES.entries()) {
  const got = fk(pose.q, pose.links).joints;
  const want = naiveFk(pose.q, pose.links);
  ok(
    `specimen pose ${pi + 1}: fk joints == independent recomputation`,
    got.every((p, i) => near(p.x, want[i].x, Q2_EPS) && near(p.y, want[i].y, Q2_EPS))
  );
}

/* relative-angle law: q2 = 90° turns link 2 CCW from link 1 */
{
  const a = fk([0.3, Math.PI / 2], [1, 1]).abs;
  ok("angles are RELATIVE to the previous link", near(a[1] - a[0], Math.PI / 2, Q2_EPS));
}

/* ---------- D2b: the joint-1 mount limit [0, π] ---------- */
{
  ok("Q1_LIMIT = [0, π]", Q1_LIMIT.min === 0 && Q1_LIMIT.max === Math.PI);
  strictEq("clampQ1 clamps a below-floor pose to 0", clampQ1([-1.36, 0.73, 0.63])[0], 0);
  strictEq("clampQ1 clamps above π", clampQ1([4.2, 1])[0], Math.PI);
  ok("clampQ1 leaves inner joints untouched", JSON.stringify(clampQ1([1.1, -2, 0.3])) === JSON.stringify([1.1, -2, 0.3]));
  ok("clampQ1 identity inside the limit", clampQ1([0.7, 0.1])[0] === 0.7);
  for (const [pi, pose] of SPECIMEN_ARM_POSES.entries()) {
    ok(`specimen pose ${pi + 1}: q1 inside the mount limit [0, π]`, pose.q[0] >= Q1_LIMIT.min && pose.q[0] <= Q1_LIMIT.max);
  }
  /* the drawn pose IS the clamped pose: fk of clampQ1 == fk of the
     hand-clamped equivalent (a floor arm never draws below ground) */
  const c = clampQ1([-1.36, 0.73, 0.63]);
  const want = naiveFk([0, 0.73, 0.63], [0.5, 0.4, 0.28]);
  const got = fk(c, [0.5, 0.4, 0.28]).joints;
  ok("clamped pose fk == fk with q1 = 0", got.every((p, i) => near(p.x, want[i].x, Q2_EPS) && near(p.y, want[i].y, Q2_EPS)));
}

/* ---------- D2b: fitView — derived views, no hand-placed origins ---------- */
{
  const v = fitView({ minX: -1.8, minY: -0.9, maxX: 1.8, maxY: 0.9 }, 710, 400, 28);
  ok("fitView centres the bounds at the cell centre", v.toScreen({ x: 0, y: 0 }).x === 355 && v.toScreen({ x: 0, y: 0 }).y === 200);
  const right = v.toScreen({ x: 1.8, y: 0 }).x;
  const top = v.toScreen({ x: 0, y: 0.9 }).y;
  ok("fitView: binding axis gets exactly the pad", near(710 - right, 28, 0.1));
  ok("fitView: the other axis keeps ≥ pad", top >= 28 && 400 - v.toScreen({ x: 0, y: -0.9 }).y >= 28);
  ok("fitView round trip through toWorld", near(v.toWorld(v.toScreen({ x: 1.1, y: 0.4 })).x, 1.1, 0.01) && near(v.toWorld(v.toScreen({ x: 1.1, y: 0.4 })).y, 0.4, 0.01));
}

/* ---------- reachAnnulus: the |l1−l2| .. l1+l2 annulus ---------- */
{
  const r2 = reachAnnulus([0.5, 0.3]);
  ok("2-link annulus = |l1−l2| .. l1+l2", near(r2.inner, 0.2) && near(r2.outer, 0.8));
  const r3 = reachAnnulus([0.5, 0.4, 0.28]);
  ok("3-link annulus inner clamps at 0", r3.inner === 0 && near(r3.outer, 1.18));
}

/* ---------- geometry: ray–segment intersection ---------- */
{
  const seg = { a: { x: 2, y: -1 }, b: { x: 2, y: 1 } };
  const hit = raySegmentHit({ x: 0, y: 0 }, { x: 1, y: 0 }, seg);
  ok("hit: t and point exact", hit !== null && near(hit.t, 2) && near(hit.p.x, 2) && near(hit.p.y, 0));
  ok("parallel ray misses", raySegmentHit({ x: 0, y: 0 }, { x: 1, y: 0 }, { a: { x: 0, y: 1 }, b: { x: 2, y: 1 } }) === null);
  ok("segment behind the ray origin misses", raySegmentHit({ x: 0, y: 0 }, { x: 1, y: 0 }, { a: { x: -2, y: -1 }, b: { x: -2, y: 1 } }) === null);
  ok("ray past the segment ends misses", raySegmentHit({ x: 0, y: 0 }, { x: 1, y: 0 }, { a: { x: 2, y: 2 }, b: { x: 4, y: 2 } }) === null);
  /* nearest of many walls wins */
  const walls = [
    { a: { x: 3, y: -2 }, b: { x: 3, y: 2 } },
    { a: { x: 1.2, y: -2 }, b: { x: 1.2, y: 2 } },
  ];
  const nearHit = rayHits({ x: 0, y: 0 }, 0, walls);
  ok("rayHits returns the NEAREST wall", nearHit !== null && near(nearHit.t, 1.2));
  /* no wall → null (caller draws the max-range ray) */
  ok("no wall → null", rayHits({ x: 0, y: 0 }, Math.PI / 2, walls) === null);
}

/* ---------- covarianceToEllipse: the 1σ footprint ---------- */
{
  const e = covarianceToEllipse({ x: 1, y: 2 }, 0.04, 0.01, 0);
  ok("axis-aligned covariance → θ=0, a=√sxx, b=√syy", near(e.th, 0) && near(e.a, 0.2) && near(e.b, 0.1) && e.cx === 1 && e.cy === 2);
  const d = covarianceToEllipse({ x: 0, y: 0 }, 0.05, 0.05, 0.02);
  ok("equal variances: 45° principal axis, a ≥ b", Math.abs(Math.abs(d.th) - Math.PI / 4) < 0.01 && d.a >= d.b);
}

/* ---------- footprintInOccupied: the D2c Law-1 occupancy guard ---------- */
{
  /* the specimen §C grid, rebuilt exactly: border + wall col 6 (rows ≥ 3) occupied,
     row < 2 && col < 4 unknown, everything else free */
  const cols = 10;
  const rows = 7;
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const wallCol = col === 6 && row >= 3;
    const border = col === 0 || row === 0 || col === cols - 1 || row === rows - 1;
    return border || wallCol ? 2 : row < 2 && col < 4 ? 0 : 1;
  });
  const g = { cells, cols, rows, res: 0.3, origin: { x: -1.5, y: -1.05 } };
  /* the D2c defect: pose (0.3, −0.1) sat INSIDE the wall column */
  const defect = footprintInOccupied({ x: 0.3, y: -0.1 }, 0.2, g);
  ok("old specimen pose (0.3, −0.1) is DETECTED in occupied col 6 row 3", defect !== null && defect.col === 6 && defect.row === 3);
  /* the fix: free cell (3, 4) centre clears every occupied cell */
  ok("new specimen pose (−0.45, 0.3) clears all occupied cells", footprintInOccupied({ x: -0.45, y: 0.3 }, 0.2, g) === null);
  /* a disc grazing an occupied border cell is caught, not rounded away */
  const graze = footprintInOccupied({ x: 1.15, y: 0 }, 0.2, g);
  ok("disc grazing the occupied border col 9 is detected", graze !== null && graze.col === 9);
  /* free and unknown cells never trigger */
  ok("disc fully in a free cell → null", footprintInOccupied({ x: -0.45, y: -0.45 }, 0.05, g) === null);
  ok("disc inside an UNKNOWN cell → null (unknown ≠ wall)", footprintInOccupied({ x: -1.05, y: -0.65 }, 0.05, g) === null);
  /* a disc hanging OFF the grid's left edge still clamps into range and hits the border column */
  ok("disc reaching past the grid edge hits the border wall", footprintInOccupied({ x: -1.45, y: 0 }, 0.2, g) !== null);
}

/* ---------- solveIK2: the real 2-link IK (§5 rb-ik, D4a) ---------- */
{
  const ARM = { l1: 0.5, l2: 0.4 }; /* the rb-ik lesson arm, metres — unequal, so the |l1−l2| hole is 0.1 m */
  const B = { x: 0, y: 0 };
  const near2 = (a, b, eps = 0.02) => Math.abs(a - b) <= eps;

  /* ROUND TRIP: both branches land the tip on the target (q2 tolerance) */
  for (const t of [
    { x: 0.3, y: 0.2 },
    { x: -0.4, y: -0.1 },
    { x: 0.0, y: 0.5 },
    { x: 0.45, y: -0.35 },
  ]) {
    const st = solveIK2(B, t, ARM);
    if (!(st.reachable && st.reason === "ok" && st.solutions.length === 2)) {
      ok(`IK round trip finds 2 solutions at (${t.x}, ${t.y})`, false);
      continue;
    }
    const both = st.solutions.every((s) => {
      const { tip } = fk2Points(B, s, ARM);
      return near2(tip.x, t.x) && near2(tip.y, t.y);
    });
    ok(`both branches land on (${t.x}, ${t.y})`, both);
  }

  /* MIRROR branches: ±φ around the bearing, ±(π−γ) at the elbow */
  const t = { x: 0.3, y: 0.2 };
  const [minus, plus] = solveIK2(B, t, ARM).solutions;
  const base = Math.atan2(t.y, t.x);
  ok(
    "branches mirror the target bearing",
    near2(plus.a1, base + Math.abs(plus.a1 - base), 0.01) && near2(plus.a1 + minus.a1, 2 * base, 0.02) && near2(plus.rel2 + minus.rel2, 0, 0.02),
  );

  /* OUTER unreachable: past l1+l2 = 0.9 — stretched pose points at the target */
  const far = solveIK2(B, { x: 0.9, y: 0.2 }, ARM);
  ok(
    "outer target: reason outer, no solutions, stretched straight at the bearing",
    !far.reachable && far.reason === "outer" && far.solutions.length === 0
      && near2(far.stretched.a1, Math.atan2(0.2, 0.9), 0.01) && far.stretched.rel2 === 0,
  );
  const farTip = fk2Points(B, far.stretched, ARM).tip;
  ok("stretched pose reaches exactly l1+l2 toward the bearing", near2(Math.hypot(farTip.x, farTip.y), 0.9, 0.01));

  /* INNER hole: inside |l1−l2| = 0.1 */
  const inHole = solveIK2(B, { x: 0.05, y: 0.03 }, ARM);
  ok("inner hole: reason inner, unreachable", !inHole.reachable && inHole.reason === "inner" && inHole.solutions.length === 0);

  /* FOLDED fallback (Director 00:24 #6): the honest closest pose for the
     hole — rel2 = π reverses link 2 back along link 1, so the tip parks
     at |l1−l2| ON the base→target ray: the minimum reach, aimed at the
     target. Nothing the arm can do gets closer than |l1−l2| − d. */
  ok(
    "inner hole: folded = bearing with |rel2| = π",
    near2(inHole.folded.a1, Math.atan2(0.03, 0.05), 0.01) && near2(Math.abs(inHole.folded.rel2), Math.PI, 0.011),
  );
  const foldTip = fk2Points(B, inHole.folded, ARM).tip;
  ok(
    "folded tip parks at |l1−l2| = 0.10, ON the base→target ray",
    near2(Math.hypot(foldTip.x, foldTip.y), 0.1, 0.011)
      && near2(foldTip.y * 0.05 - foldTip.x * 0.03, 0, 0.01),
  );
  ok(
    "folded is the closest approach: |tip−target| = |l1−l2| − d",
    near2(Math.hypot(foldTip.x - 0.05, foldTip.y - 0.03), 0.1 - inHole.d, 0.011),
  );
  ok(
    "outer target also carries a valid folded fallback (tip at |l1−l2|)",
    near2(Math.abs(far.folded.rel2), Math.PI, 0.011)
      && near2(Math.hypot(fk2Points(B, far.folded, ARM).tip.x, fk2Points(B, far.folded, ARM).tip.y), 0.1, 0.011),
  );

  /* SINGULARITY: d = l1+l2 exactly → the arm is straight, rel2 = 0 */
  const sing = solveIK2(B, { x: 0.9, y: 0 }, ARM);
  ok(
    "boundary d = l1+l2 stays reachable with a straight elbow",
    sing.reachable && sing.solutions.every((s) => Math.abs(s.rel2) < 1e-6),
  );

  /* d = 0 GUARD (Director 23:15): equal links + target on the base —
     φ would divide by zero; the solver folds it into the inner hole */
  const eq = { l1: 0.45, l2: 0.45 };
  const zero = solveIK2(B, { x: 0, y: 0 }, eq);
  ok(
    "d = 0 with equal links → inner fold, never NaN",
    !zero.reachable && zero.reason === "inner" && zero.solutions.length === 0
      && Number.isFinite(zero.d) && Number.isFinite(zero.stretched.a1),
  );

  /* HYDRATION LAW: every emitted angle carries ≤ 2 decimals */
  const st = solveIK2(B, { x: 0.31, y: 0.27 }, ARM);
  ok(
    "all IK outputs pass q2 (2 decimals)",
    [...st.solutions.map((s) => s.a1), ...st.solutions.map((s) => s.rel2), st.d, st.outer, st.inner]
      .every((v) => Math.abs(Math.round(v * 100) - v * 100) < 1e-9),
  );
}

process.exit(failures() === 0 ? 0 : 1);
