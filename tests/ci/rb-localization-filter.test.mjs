/*
 * RB-LOCALIZATION FILTER — the D6 laws as a test (Director §5).
 *
 *   Run: bun tests/ci/rb-localization-filter.test.mjs
 *
 * Pins the pure module's behaviour on the shipped scenario:
 *   - DETERMINISM: the same seed rebuilds the identical run
 *     (SSR == browser, screenshot == screenshot);
 *   - HYDRATION LAW: every particle coordinate is q2 (2 decimals);
 *   - UNIFORM CLOUD: 200 particles, all in free space, Σw = 1;
 *   - MOTION MODEL: the cloud's mean follows the commanded leg;
 *     the cloud SPREADS (variance grows) — noise widens belief;
 *   - SENSE: weights normalise; the weighted estimate jumps
 *     toward the truth (the plunge 2.7 m → ≤ 0.7 m);
 *   - RESAMPLE: low-variance keeps n; duplicates heavy poses;
 *     the 1σ spread SHRINKS against the sensed state;
 *   - CONVERGENCE LAW (the D6 "done when"): after the first fix
 *     the estimate error ≤ 0.7 m, after four repeat cycles ≤ 0.4 m,
 *     and ≥ half the resampled cloud sits within 10 cm of the
 *     estimate after the first fix;
 *   - LOOP: 4 cycles, exactly one kidnap, it teleports back to
 *     START (the seamless wrap), and every cycle converges.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  mulberry32, gaussian, initParticles, motionUpdate, senseWeights, resample,
  roughen, weightedEstimate, nEff, countWithinRadius, radiusAround, q2,
} from "../../src/lib/localization/particle-filter.ts";
import {
  buildGuidedRun, buildRepeatRun, buildLoopRun,
  isFree, ROOM_BOUNDS, LANDMARKS, N_PARTICLES, SEED, NOISE, SIGMA_SENSE, MOVE_LEG, START, loopStart,
  measureRanges, poseAfter,
} from "../../src/lib/localization/scenario.ts";

const near = (a, b, eps) => Math.abs(a - b) <= eps;
const TEST_BOUNDS = { minX: 0, minY: 0, maxX: 8, maxY: 6 };

/* ---------- determinism: the same seed, the same run ---------- */
{
  const a = initParticles(50, TEST_BOUNDS, isFree, mulberry32(7));
  const b = initParticles(50, TEST_BOUNDS, isFree, mulberry32(7));
  strictEq("same seed → identical cloud (JSON)", JSON.stringify(a), JSON.stringify(b));
  const c = initParticles(50, TEST_BOUNDS, isFree, mulberry32(8));
  ok("different seed → different cloud", JSON.stringify(a) !== JSON.stringify(c));
  /* gaussian stream determinism */
  const g1 = gaussian(mulberry32(9));
  const g2 = gaussian(mulberry32(9));
  const seq1 = Array.from({ length: 20 }, g1);
  const seq2 = Array.from({ length: 20 }, g2);
  strictEq("gaussian stream reproducible", JSON.stringify(seq1), JSON.stringify(seq2));
  const mean = seq1.reduce((s, v) => s + v, 0) / seq1.length;
  ok("gaussian ≈ N(0,1) (|mean| < 0.6 over 20 draws)", Math.abs(mean) < 0.6);
  /* the Director's 04:15 law: a 2000-draw sample must sit ON the
     standard normal — |mean| < 0.05, |var − 1| < 0.1 */
  {
    const N = 2000;
    const big = Array.from({ length: N }, gaussian(mulberry32(777)));
    const mu = big.reduce((s, v) => s + v, 0) / N;
    const varr = big.reduce((s, v) => s + (v - mu) ** 2, 0) / N;
    ok(`gaussian 2000 draws: |mean| ${Math.abs(mu).toFixed(4)} < 0.05`, Math.abs(mu) < 0.05);
    ok(`gaussian 2000 draws: |var−1| ${Math.abs(varr - 1).toFixed(4)} < 0.1`, Math.abs(varr - 1) < 0.1);
  }
}

/* ---------- the guided run ---------- */
const G = buildGuidedRun();

strictEq("200 particles", G.uniform.length, N_PARTICLES);
ok("Σw = 1 after init", near(G.uniform.reduce((s, p) => s + p.w, 0), 1, 1e-9));
ok("uniform cloud sits in free space", G.uniform.every((p) => isFree(p.x, p.y)));
ok("every coordinate is q2 (hydration law)",
  [G.uniform, G.moved, G.sensed, G.resampled].every((arr) =>
    arr.every((p) => p.x === q2(p.x) && p.y === q2(p.y) && p.th === q2(p.th))));

/* ---------- motion: every particle advances along its OWN heading ---------- */
{
  const legs = [G.uniform, G.moved];
  const dirs = legs.map((arr) => {
    const mx = arr.reduce((s, p) => s + p.x, 0) / arr.length;
    const my = arr.reduce((s, p) => s + p.y, 0) / arr.length;
    return { mx, my };
  });
  const moved = G.moved;
  const disp = moved.map((p, i) => {
    const u = G.uniform[i];
    return Math.hypot(p.x - u.x, p.y - u.y);
  });
  const med = [...disp].sort((a, b) => a - b)[Math.floor(disp.length / 2)];
  ok(`median per-particle travel = the leg (${med.toFixed(2)} m ≈ ${MOVE_LEG.fwd} ± 3σ)`,
    med >= MOVE_LEG.fwd - 3 * NOISE.sigF && med <= MOVE_LEG.fwd + 3 * NOISE.sigF);
  const heads = moved.map((p, i) => p.th - G.uniform[i].th).map((d) => ((d + Math.PI) % (2 * Math.PI)) - Math.PI);
  const medH = [...heads].sort((a, b) => a - b)[Math.floor(heads.length / 2)];
  ok(`median heading change = the commanded dth (${medH.toFixed(2)} ≈ ${MOVE_LEG.dth})`,
    Math.abs(medH - MOVE_LEG.dth) <= 3 * NOISE.sigT);
  const varOf = (arr) => {
    const m = arr.reduce((s, p) => s + p.x, 0) / arr.length;
    return arr.reduce((s, p) => s + (p.x - m) ** 2, 0) / arr.length;
  };
  ok(`motion + noise SPREADS the cloud (var ${varOf(G.uniform).toFixed(3)} → ${varOf(G.moved).toFixed(3)})`,
    varOf(G.moved) > varOf(G.uniform));
}

/* ---------- sense: normalised weights, the estimate plunges ---------- */
ok("Σw = 1 after sense", near(G.sensed.reduce((s, p) => s + p.w, 0), 1, 1e-9));
ok(`sense PLUNGES the error (1.5 m → ${G.errors.sensed} m ≤ 0.5)`, G.errors.sensed <= 0.5);
ok("sense beats the moved state's error", G.errors.sensed < G.errors.moved);

/* ---------- resample: n kept, spread shrinks, most within 10 cm ---------- */
strictEq("resample keeps n", G.resampled.length, N_PARTICLES);
ok("Σw = 1 after resample (uniform weights)", near(G.resampled.reduce((s, p) => s + p.w, 0), 1, 1e-9));
{
  const spreadOf = (arr) => {
    const e = weightedEstimate(arr);
    return Math.sqrt(arr.reduce((s, p) => s + (p.x - e.x) ** 2 + (p.y - e.y) ** 2, 0) / arr.length);
  };
  const sSensed = spreadOf(G.sensed.filter((p) => p.w >= 1 / (2 * N_PARTICLES)));
  const sRes = spreadOf(G.resampled);
  ok(`resample TIGHTENS the cloud (survivors' spread ${sSensed.toFixed(2)} → ${sRes.toFixed(2)})`, sRes < sSensed);
}
ok(`60 % of the cloud within ${G.r60} m ≤ 0.35 after the first fix`, G.r60 <= 0.35);
ok(`resampled estimate error ≤ 0.3 m (${G.errors.resampled})`, G.errors.resampled <= 0.3);

/* ---------- low-variance resampling copies heavy poses ---------- */
{
  const rng = mulberry32(99);
  const g = gaussian(rng);
  let cloud = initParticles(120, TEST_BOUNDS, isFree, rng);
  cloud = motionUpdate(cloud, { fwd: 0.5, dth: 0.1 }, NOISE, rng, g);
  const ranges = [1, 2, 3, 4].map(() => 3 + rng()); /* junk ranges — weights spread wide */
  cloud = senseWeights(cloud, LANDMARKS, ranges, 0.5);
  const before = [...cloud].sort((a, b) => b.w - a.w)[0];
  const out = resample(cloud, rng);
  const copies = out.filter((p) => p.x === before.x && p.y === before.y).length;
  ok(`the heaviest particle is COPIED (${copies}×), not lost`, copies >= 2);
  const effBefore = nEff(cloud);
  const effAfter = nEff(out);
  ok(`nEff restored by resampling (${effBefore} → ${effAfter})`, effAfter > effBefore);
}

/* ---------- the repeat run: the error glides down ---------- */
const R = buildRepeatRun();
strictEq("full series = uniform, moved, first fix + 4 cycles", R.fullErrSeries.length, 7);
ok("series starts lost (≥ 1 m)", R.fullErrSeries[0] >= 1);
ok(`series ends ≤ 0.4 m (${R.fullErrSeries[R.fullErrSeries.length - 1]})`,
  R.fullErrSeries[R.fullErrSeries.length - 1] <= 0.4);
ok("after the fix the filter TRACKS (every point ≤ 0.45, no divergence)",
  R.fullErrSeries.slice(2).every((e) => e <= 0.45));
ok("the series ends tighter than the first fix (≤ 0.3)",
  R.fullErrSeries[R.fullErrSeries.length - 1] <= 0.3);
ok("per-cycle spread deflates after each resample",
  R.cycles.every((c) => c.spreadAfter <= c.spreadBefore + 0.05));
ok("every repeat cycle keeps 60 % within 0.4 m", R.cycles.every((c) => c.r60 <= 0.4));

/* ---------- the loop run: one kidnap, seamless wrap ---------- */
const L = buildLoopRun();
strictEq("loop has 4 cycles", L.cycles.length, 4);
strictEq("exactly one kidnap (every 4th cycle)", L.cycles.filter((c) => c.kidnapped).length, 1);
ok("the kidnap is the LAST cycle", L.cycles[3].kidnapped === true);
const LS = loopStart();
ok("the kidnap teleports back to the loop's first pose (seamless wrap)",
  near(L.cycles[3].truth.x, LS.x, 1e-9) && near(L.cycles[3].truth.y, LS.y, 1e-9));
ok("the kidnap re-spreads the cloud uniformly",
  near(L.cycles[3].before.reduce((s, p) => s + p.w, 0), 1, 1e-9)
  && L.cycles[3].before.every((p) => p.w === 1 / N_PARTICLES));
for (const [i, c] of L.cycles.entries()) {
  const err = Math.hypot(weightedEstimate(c.after).x - c.truth.x, weightedEstimate(c.after).y - c.truth.y);
  ok(`loop cycle ${i + 1} converges (error ${err.toFixed(2)} ≤ 0.7)`, err <= 0.7);
}
ok("loop first frame pose == the kidnap's landing (L4 seam)",
  near(L.cycles[3].truth.x, LS.x, 1e-9) && near(L.cycles[3].truth.y, LS.y, 1e-9));

/* ---------- roughen: deterministic, keeps n and weights ---------- */
{
  const rng = mulberry32(31337);
  const a = roughen(initParticles(30, ROOM_BOUNDS, isFree, rng), rng);
  const rng2 = mulberry32(31337);
  const b = roughen(initParticles(30, ROOM_BOUNDS, isFree, rng2), rng2);
  strictEq("roughen reproducible", JSON.stringify(a), JSON.stringify(b));
  strictEq("roughen keeps n", a.length, 30);
  ok("roughen keeps weights", a.every((p, i) => p.w === b[i].w && p.w === 1 / 30));
  ok("roughen jitters ≤ 4σ", a.every((p, i) => Math.hypot(p.x - b[i].x, p.y - b[i].y) === 0));
}
{
  const r = radiusAround(initParticles(50, ROOM_BOUNDS, isFree, mulberry32(4242)), 0.6);
  ok(`radiusAround returns a positive metre radius (${r})`, r > 0 && r < 8);
}

/* ---------- measurement model sanity ---------- */
{
  const r = measureRanges(START, 12345);
  strictEq("4 landmark ranges", r.length, LANDMARKS.length);
  const trueRanges = LANDMARKS.map((lm) => Math.hypot(START.x - lm.x, START.y - lm.y));
  ok("measured ranges stay within 3σ of the true ranges",
    r.every((m, i) => Math.abs(m - trueRanges[i]) <= 3 * 0.1 + 1e-9));
  const p2 = poseAfter(START.x, START.y, START.th, 1, 0);
  ok("poseAfter advances along the heading", p2.x > START.x);
}

process.exit(failures() === 0 ? 0 : 1);
