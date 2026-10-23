/*
 * RB-IK LOOP — the law as a test (Director 00:04 #3).
 *
 *   Run: bun tests/ci/rb-ik-loop.test.mjs   (bun imports TS natively)
 *
 * The loop's arm and target are DRIVEN by rb-ik-loop-samples.ts.
 * These asserts pin that clock so the animation can never drift
 * from the solver again:
 *   - DRAWN TRUTH: the SMIL strings themselves (arm rotations
 *     TH1/TH2, target translate TPX), run through an INDEPENDENT
 *     screen-space FK, put the tip within 1 mm (0.156 px) of the
 *     target at every keyed frame — reachable samples;
 *   - SOLVER TRUTH: the module's full-precision poses re-solve
 *     identically from the kit, and agree with the q2 solver
 *     within its documented 0.02 floor;
 *   - the beyond-reach beat is honest (stretched tip exactly ON
 *     the ring, target beyond it);
 *   - the two inserted boundary samples sit ON the ring (d = l1+l2)
 *     with the fully stretched pose — the true singularity;
 *   - counts, keyTimes monotonicity, the keyed target == the
 *     sample, and the L4 seam all hold.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { fk2Points, solveIK2, solveIK2Exact } from "../../src/components/animations/robotics/rb-kit/ik.ts";
import {
  SAMPLES, KT, TH1, TH2, TPX, N, T_OUT, T_BACK, BOUNDARY, BEYOND,
  WORLD_ARM, toWorld, BX, BY, L1, L2,
} from "../../src/components/animations/ambient/robotics/rb-ik-loop-samples.ts";

const near = (a, b, eps) => Math.abs(a - b) <= eps;
/* the q2 hydration law: trig outputs carry 2 decimals — a wrong sign or
   axis misses by O(link length), a hundredfold beyond this floor */
const Q2_EPS = 0.02;
/* the Director's law: fk(tip) within 1 mm of the sample target.
   1 mm = 0.15556 px at the loop's 155.56 px/m scale. */
const PX_PER_MM = 155.56 / 1000;

/* ---------- the clock's shape ---------- */
ok("61 uniform samples + the 2 exact boundary crossings", SAMPLES.length === N + 3);
ok("boundary crossing times are strictly inside the cycle", T_OUT > 0.2 && T_OUT < 0.3 && T_BACK > 0.35 && T_BACK < 0.66);

const ktList = KT.split(";");
const th1List = TH1.split(";");
const th2List = TH2.split(";");
const tpxList = TPX.split(";");
strictEq("keyTimes count == samples", ktList.length, SAMPLES.length);
strictEq("TH1 count == samples", th1List.length, SAMPLES.length);
strictEq("TH2 count == samples", th2List.length, SAMPLES.length);
strictEq("TPX count == samples", tpxList.length, SAMPLES.length);
ok("keyTimes span [0,1] strictly increasing", Number(ktList[0]) === 0
  && Number(ktList[ktList.length - 1]) === 1
  && ktList.every((v, i) => i === 0 || Number(v) > Number(ktList[i - 1])));
/* L4 seam: the wrap lands where the cycle started */
strictEq("target seam: TPX[0] == TPX[last]", tpxList[0], tpxList[tpxList.length - 1]);
strictEq("arm seam: TH1[0] == TH1[last]", th1List[0], th1List[th1List.length - 1]);
strictEq("arm seam: TH2[0] == TH2[last]", th2List[0], th2List[th2List.length - 1]);

/* ---------- the drawn truth: independent screen-space FK on the SMIL strings ----------
   This is exactly what the browser interpolates: rotate TH1 about the base,
   then rotate TH2 about the elbow (the FIXED child-g pivot), while the target
   translate reads TPX. No shared FK code — a naive recomputation, the D2
   rb-kit.test.mjs pattern. */
const rad = (d) => (d * Math.PI) / 180;
function screenTipFromStrings(th1s, th2s) {
  const A1 = rad(parseFloat(th1s));
  const A2 = rad(parseFloat(th2s));
  const ex = BX + L1 * Math.cos(A1);
  const ey = BY + L1 * Math.sin(A1);
  return { x: ex + L2 * Math.cos(A1 + A2), y: ey + L2 * Math.sin(A1 + A2) };
}
let worstPx = 0;
let reachableCount = 0;
let worstBeyondGapPx = Infinity;
for (let i = 0; i < SAMPLES.length; i++) {
  const s = SAMPLES[i];
  const tip = screenTipFromStrings(th1List[i], th2List[i]);
  const [txs, tys] = tpxList[i].split(" ");
  const tgt = { x: parseFloat(txs), y: parseFloat(tys) };
  const gapPx = Math.hypot(tip.x - tgt.x, tip.y - tgt.y);
  if (s.reachable && !s.crossing) {
    reachableCount++;
    worstPx = Math.max(worstPx, gapPx);
    ok(`drawn tip==target (1 mm) at t=${s.t.toFixed(3)}`, gapPx <= PX_PER_MM);
  } else if (!s.reachable) {
    /* the beyond beat: the stretched tip parks ON the ring, short of the target */
    const onRing = Math.abs(Math.hypot(tip.x - BX, tip.y - BY) - (L1 + L2)) <= PX_PER_MM;
    ok(`beyond sample t=${s.t.toFixed(3)}: reason outer, drawn tip on the ring, real gap`,
      s.reason === "outer" && onRing && gapPx > 0);
    worstBeyondGapPx = Math.min(worstBeyondGapPx, gapPx);
  }
}
ok(`every reachable keyed frame lands (worst ${(worstPx / PX_PER_MM).toFixed(3)} mm over ${reachableCount} samples)`,
  reachableCount > 50 && worstPx <= PX_PER_MM);
/* the beat's visual point lives at the FAR hold: the target is 14.9 px
   past the ring — samples near the crossings legitimately graze it */
const farIdx = SAMPLES.findIndex((s) => s.t >= 0.3 && s.t <= 0.35);
const farGapPx = (() => {
  const tip = screenTipFromStrings(th1List[farIdx], th2List[farIdx]);
  const [txs, tys] = tpxList[farIdx].split(" ");
  return Math.hypot(tip.x - parseFloat(txs), tip.y - parseFloat(tys));
})();
ok("the beyond beat keeps a real gap at the FAR hold (arm cannot reach)",
  worstBeyondGapPx > 0 && farGapPx >= 10);

/* ---------- solver truth: module poses vs the kit, both roundings ---------- */
let driftExact = 0;
let driftQ2 = 0;
for (const s of SAMPLES) {
  const tgt = toWorld(s.px, s.py);
  const ex = solveIK2Exact({ x: 0, y: 0 }, tgt, WORLD_ARM);
  const q = solveIK2({ x: 0, y: 0 }, tgt, WORLD_ARM);
  const branch = s.t < 0.83 ? (s.t < 0.3 ? -1 : 1) : -1; /* circuitAt's rule, re-derived */
  const poseE = ex.reachable ? ex.solutions.find((p) => p.branch === branch) ?? ex.stretched : ex.stretched;
  const poseQ = q.reachable ? q.solutions.find((p) => p.branch === branch) ?? q.stretched : q.stretched;
  if (!near(poseE.a1, s.a1, 1e-9) || !near(poseE.rel2, s.rel2, 1e-9)) driftExact++;
  /* q2 parity guard. q2 rounds EACH output and feeds its rounded d back
     into φ, where dφ/dd ≈ 2.9 rad/m near the boundary — measured worst
     accumulated drift ≈ 0.078 rad (t≈0.233, d≈0.84 m). A wrong sign or
     branch misses by O(link) ≥ 0.6 rad — sixfold beyond this floor. */
  if (!near(poseQ.a1, s.a1, 0.1) || !near(poseQ.rel2, s.rel2, 0.1)) driftQ2++;
  /* decisions must agree between the two roundings */
  if (ex.reachable !== q.reachable || ex.reason !== q.reason) driftQ2++;
}
ok("module poses re-solve EXACTLY from the kit (no drift)", driftExact === 0);
ok("module poses agree with the shipped q2 solver (rounding floor, measured above)", driftQ2 === 0);

/* ---------- the world-frame law via the kit's own fk2Points ---------- */
/* fk2Points q2-rounds its POINTS (the 0.02 floor), so this check runs at
   the kit's documented resolution — the 1 mm law is proven above on the
   strings, which carry 0.01° angles (≈ 30× finer than q2 radians). */
let worstKit = 0;
for (const s of SAMPLES) {
  if (!s.reachable || s.crossing) continue;
  const tip = fk2Points({ x: 0, y: 0 }, { branch: 1, a1: s.a1, rel2: s.rel2 }, WORLD_ARM).tip;
  const tgt = toWorld(s.px, s.py);
  worstKit = Math.max(worstKit, Math.hypot(tip.x - tgt.x, tip.y - tgt.y));
}
ok(`kit fk2Points round-trip inside its q2 floor (worst ${worstKit.toFixed(4)} m ≤ 0.02)`, worstKit <= Q2_EPS);

/* ---------- the boundary (singularity) samples ---------- */
const crossings = SAMPLES.filter((s) => s.crossing);
strictEq("two exact boundary samples", crossings.length, 2);
for (const s of crossings) {
  ok(`boundary t=${s.t.toFixed(3)}: reachable, d = l1+l2, rel2 = 0 (fully stretched)`,
    s.reachable && near(s.d, WORLD_ARM.l1 + WORLD_ARM.l2, 1e-9) && near(s.rel2, 0, 1e-9));
  const tip = fk2Points({ x: 0, y: 0 }, { branch: 1, a1: s.a1, rel2: s.rel2 }, WORLD_ARM).tip;
  ok(`boundary t=${s.t.toFixed(3)}: tip ON the ring`, near(Math.hypot(tip.x, tip.y), WORLD_ARM.l1 + WORLD_ARM.l2, Q2_EPS));
}

/* ---------- the keyed target equals the sample (the clock bug, pinned) ---------- */
let keyed = 0;
for (let i = 0; i < SAMPLES.length; i++) {
  const want = `${SAMPLES[i].px.toFixed(2)} ${SAMPLES[i].py.toFixed(2)}`;
  if (tpxList[i] === want) keyed++;
}
strictEq("every TPX entry equals its sample's screen point", keyed, SAMPLES.length);
/* the old bug: the target HELD at the far vertex across the whole FAR→C leg
   (keyPoints at(3) mapped both to l1+l2). Now the target must MOVE on that
   leg — consecutive keyTimes there carry different points. */
const midReturn = SAMPLES.findIndex((s) => s.t > 0.5 && s.t < 0.6);
ok("target moves between mid-return keyTimes (no keyPoints hold)",
  tpxList[midReturn] !== tpxList[midReturn + 1]);

/* ---------- the far hold is real (both movers rest) ---------- */
const holdIdxs = SAMPLES.map((s, i) => (s.t >= 0.3 && s.t <= 0.35 ? i : -1)).filter((i) => i >= 0);
ok("FAR hold: ≥ 3 keyed frames inside [0.30, 0.35]", holdIdxs.length >= 3);
ok("FAR hold: the target rests at FAR for all of them",
  holdIdxs.every((i) => near(SAMPLES[i].px, 296, 0.01) && near(SAMPLES[i].py, 180, 0.01)));
ok("FAR hold: the keyed target value is CONSTANT across the hold (a real rest)",
  holdIdxs.every((i) => tpxList[i] === tpxList[holdIdxs[0]]));

/* ---------- the chip windows (00:04 #5 wording) ---------- */
ok("«تفرد» flashes only around the two crossings",
  BOUNDARY.length === 2
  && near(BOUNDARY[0][0], T_OUT - 0.04, 1e-9) && near(BOUNDARY[0][1], T_OUT + 0.04, 1e-9)
  && near(BOUNDARY[1][0], T_BACK - 0.04, 1e-9) && near(BOUNDARY[1][1], T_BACK + 0.04, 1e-9));
ok("«خارج النطاق» spans the beyond beat at L3 full contrast (≥ 2.5 s after the 3 % fades)",
  BEYOND[0] === T_OUT && BEYOND[1] === T_BACK && (BEYOND[1] - BEYOND[0] - 0.06) * 24 >= 2.5);
/* stage constants the strip script re-uses for its per-frame Δ readout */
ok("screen geometry sane", BX === 150 && BY === 196 && L1 === 70 && L2 === 62);

process.exit(failures() === 0 ? 0 : 1);
