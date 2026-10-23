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
 *   - geometry: TRUE ray–segment intersection (hit point,
 *     parallel miss, behind-origin miss, nearest-of-many);
 *   - covarianceToEllipse: eigen footprint of a 2×2 covariance.
 */
import { strictEq, ok, failures } from "./assert.mjs";
import { fk, reachAnnulus } from "../../src/components/animations/robotics/rb-kit/fk.ts";
import { covarianceToEllipse, rayHits, raySegmentHit } from "../../src/components/animations/robotics/rb-kit/geometry.ts";
import { fmtAngle, fmtLen, makeView, q2 } from "../../src/components/animations/robotics/rb-kit/units.ts";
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
strictEq("fmtAngle negative (ar)", fmtAngle(-1.05, "ar"), "-٦٠°");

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

process.exit(failures() === 0 ? 0 : 1);
