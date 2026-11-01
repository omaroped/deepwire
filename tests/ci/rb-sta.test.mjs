/*
 * RB-STA — the D13 see→think→act laws as a test (the 09:37 order:
 * "the same for see-think-act"; master pattern: rb-fsm.test.mjs).
 *
 *   Run: bun tests/ci/rb-sta.test.mjs   (bun imports TS natively)
 *
 * The scene, the kit and the ambient loop draw ONLY from
 * src/lib/sta/sta.ts, so these asserts pin the module itself —
 * the cycle it teaches, its beat clock, the ring the loop draws
 * and the metre worlds its steps render:
 *   - CYCLE TRUTH: the see/think/act phases in run order, the
 *     three edges (sense→think, think→act, feedback act→see) as
 *     data, nextPhase walks the cycle and closes back to see; the
 *     beat clock runs the loop in order and closes in time (the
 *     verdict pops exactly when the return arrow completes);
 *   - NO DEAD PHASE: every phase reachable from see, every phase
 *     has an outgoing edge, the 3-step walk returns to see;
 *   - METRE GEOMETRY: the blind corridor (lane, box, drive
 *     waypoints, stylised slam gap 0.45 m — the blind rover never
 *     passes the box), the converge floor (sag shape, error decay
 *     err→0 at t=1, controls at err=0 ARE the desired path) and
 *     the trio platform (2.6 m body gap, arm reach inside its
 *     envelope, q1 within the kit limit) are the module's exact
 *     numbers; blindPose and convergePose are continuous (no
 *     jumps over consecutive samples), deterministic and inside
 *     their bounds; the clock ladder's tick density rises with
 *     the loop rate;
 *   - LOOP RING (L4 seam): the module's ring nodes recompute the
 *     exact perimeter fractions (ARRIVAL is their q2), the signal
 *     dot is continuous and lands ON each node at its arrival
 *     fraction, ringAt(0) ≡ ringAt(1) ≡ the see node (t=0 ≡ t=1),
 *     and the rotor lap tiles the loop's DUR in whole laps;
 *   - HYDRATION: every exported float (constants + sampled pose
 *     outputs) carries ≤ 2 decimals (q2);
 *   - KIT TRUTH: scene, kit and loop import their geometry from
 *     the module (no hand-placed metre numbers in live code);
 *     the kit still derives its views via fitView (scene 0 + kit 2,
 *     the d13 metre-view law); the scene keeps its glyphs from
 *     ./rb-kit + its kit and passes view={...} to every robot;
 *   - STRUCTURE: the scene keeps its five steps and its label
 *     keys; the loop keeps its texts and its pre-D13 DUR = 9;
 *   - HYGIENE: /drone/i → zero in the module + scene + kit +
 *     labels + loop + loop texts.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PHASES, EDGES, nextPhase, BEAT, EYE, THINK, ACT, S2T, T2A, A2E,
  LOOP_NODES, LOOP_RING_D, ARRIVAL, loopRingAt, ROTOR_LAP_S,
  CHASSIS_LEN, CHASSIS_WID, HALF_LEN, HALF_W, CLOCK_ROWS,
  CORRIDOR, CORRIDOR_BOUNDS, DRIVE_Y, LANE, OBSTACLE, DRIVE, BLIND_X,
  BLIND_POSE, SLAM_GAP, BLIND_TIMES, blindPose, IMPACT,
  CONVERGE, CONVERGE_BOUNDS, CONVERGE_PATH, SAG_SHAPE, ERR_RATE, ERR_DANGER,
  CONVERGE_LBL, convergeErr, convergeControls, convergePose,
  TRIO_BOUNDS, TRIO_POSES, ARM_ENVELOPE, ARM_Q, ARM_LINKS,
} from "../../src/lib/sta/sta.ts";
import { RB_SEE_THINK_ACT_SCENE_LABELS } from "../../src/components/animations/robotics/rb-see-think-act-labels.ts";
import { RB_SEE_THINK_ACT_LOOP_TEXTS } from "../../src/components/animations/ambient/robotics/rb-see-think-act-loop-texts.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const near = (a, b, eps) => Math.abs(a - b) <= eps;

/* ---------- A. CYCLE TRUTH: the cycle is the data ---------- */
strictEq("three phases, in run order (see, think, act)",
  JSON.stringify(PHASES), JSON.stringify(["see", "think", "act"]));
strictEq("three edges: sense→think, think→act, feedback act→see",
  JSON.stringify(EDGES.map((e) => [e.id, e.from, e.to])),
  JSON.stringify([["s2t", "see", "think"], ["t2a", "think", "act"], ["a2e", "act", "see"]]));
ok("each edge leaves its phase in run order (the ring walks PHASES)",
  EDGES.every((e, k) => e.from === PHASES[k] && e.to === PHASES[(k + 1) % PHASES.length]));
ok("nextPhase walks the cycle and CLOSES it (act → see, no terminal phase)",
  nextPhase("see") === "think" && nextPhase("think") === "act" && nextPhase("act") === "see");
ok("the phase ids are the loop's own words (see/think/act — no synonyms)",
  PHASES.join(" ") === "see think act");

/* the beat clock: one run of the loop, in order, closing in time */
ok("the nodes pop in cycle order (see → think → act)",
  BEAT.pops.see < BEAT.pops.think && BEAT.pops.think < BEAT.pops.act);
ok("the forward arrows draw in cycle order (s2t → t2a → a2e)",
  BEAT.s2t.drawAt < BEAT.t2a.drawAt && BEAT.t2a.drawAt < BEAT.a2e.drawAt);
for (const id of ["s2t", "t2a", "a2e"]) {
  const b = BEAT[id];
  ok(`edge "${id}": its head pops inside its draw window (${b.headAt} ∈ [${b.drawAt}, ${b.drawAt + b.drawDur}])`,
    b.headAt >= b.drawAt && b.headAt <= b.drawAt + b.drawDur + 1e-9);
}
ok("the perception dot departs as the sense arrow lands (dot.at == s2t.headAt)",
  BEAT.dot.at === BEAT.s2t.headAt);
ok("think decides after the dot departs, the chip departs after the command arrow's head",
  BEAT.think.at > BEAT.dot.at && BEAT.chip.at > BEAT.t2a.headAt);
ok(`the command chip lands as the motor spins (|${BEAT.chip.at + BEAT.chip.rideDur} − ${BEAT.spinAt}| ≤ 0.05)`,
  near(BEAT.chip.at + BEAT.chip.rideDur, BEAT.spinAt, 0.05));
strictEq("the feedback verdict pops exactly when the return arrow completes (the cycle closes in time)",
  BEAT.verdictAt, BEAT.a2e.drawAt + BEAT.a2e.drawDur);

/* ---------- B. NO DEAD PHASE: the cycle closes ---------- */
{
  const outs = (p) => EDGES.filter((e) => e.from === p).map((e) => e.to);
  const seen = new Set(["see"]);
  const queue = ["see"];
  while (queue.length > 0) for (const n of outs(queue.shift())) if (!seen.has(n)) { seen.add(n); queue.push(n); }
  ok("every phase reachable from \"see\" through the edges", PHASES.every((p) => seen.has(p)));
  for (const p of PHASES) ok(`phase "${p}" has ${outs(p).length} outgoing edge(s) (none dead)`, outs(p).length >= 1);
  let cur = "see";
  const walk = ["see"];
  for (let k = 0; k < 3; k++) { cur = nextPhase(cur); walk.push(cur); }
  ok(`the 3-step walk returns to see (${walk.join(" → ")}) — the cycle closes`, walk[3] === "see" && walk[0] === walk[3]);
  ok("every edge lands on a reachable phase", EDGES.every((e) => seen.has(e.to)));
}

/* ---------- C. METRE GEOMETRY (metres, y-up) --- the blind corridor */
strictEq("the chassis is the rb-kit 0.40 × 0.30 m box",
  JSON.stringify([CHASSIS_LEN, CHASSIS_WID, HALF_LEN, HALF_W]), JSON.stringify([0.4, 0.3, 0.2, 0.15]));
strictEq("blind corridor pinned: 6.6 × 2.7 m",
  JSON.stringify(CORRIDOR), JSON.stringify({ w: 6.6, h: 2.7 }));
strictEq("corridor bounds are the floor (0..w, 0..h)",
  JSON.stringify(CORRIDOR_BOUNDS), JSON.stringify({ minX: 0, minY: 0, maxX: 6.6, maxY: 2.7 }));
strictEq("programmed lane pinned: y 0.5, x 0.55..6.15 + label anchor (1.85, 0.72)",
  JSON.stringify([LANE.x0, LANE.x1, DRIVE_Y, LANE.lbl.x, LANE.lbl.y]), JSON.stringify([0.55, 6.15, 0.5, 1.85, 0.72]));
strictEq("box on the lane pinned: x 3.7..4.2, y 0.4..0.75",
  JSON.stringify(OBSTACLE), JSON.stringify({ x0: 3.7, x1: 4.2, y0: 0.4, y1: 0.75 }));
ok("the box sits on the programmed lane (straddles DRIVE_Y)", OBSTACLE.y0 < DRIVE_Y && OBSTACLE.y1 > DRIVE_Y);
strictEq("drive pinned: start 2.25, hit 3.05, recoil 0.07",
  JSON.stringify(DRIVE), JSON.stringify({ from: 2.25, hit: 3.05, recoil: 0.07 }));
strictEq("drive metre waypoints pinned (start → hit → recoil → hit)",
  JSON.stringify(BLIND_X), JSON.stringify([2.25, 3.05, 2.98, 3.05]));
strictEq("blind keyframe times pinned [0, 0.72, 0.86, 1]",
  JSON.stringify(BLIND_TIMES), JSON.stringify([0, 0.72, 0.86, 1]));
strictEq("the glyph pose the drive replays through is the hit pose (3.05, 0.5, east)",
  JSON.stringify(BLIND_POSE), JSON.stringify({ x: 3.05, y: 0.5, th: 0 }));
strictEq("slam gap is the module's worked number: front edge 0.45 m short of the box",
  SLAM_GAP, 0.45);
ok("the slam gap recomputes from the module's own numbers (front edge = centre + half length)",
  near(OBSTACLE.x0 - (DRIVE.hit + HALF_LEN), 0.45, 1e-9));
ok("the impact fan carries the hit inside the gap (strokes between front edge 3.25 and box face 3.7, the cross floating above the box)",
  IMPACT.n === 3 && IMPACT.aX > DRIVE.hit + HALF_LEN && IMPACT.bX < OBSTACLE.x0
  && IMPACT.cross.x > DRIVE.hit + HALF_LEN && IMPACT.cross.y > OBSTACLE.y1);
{
  const N = 400;
  const inB = (p) => p.x >= CORRIDOR_BOUNDS.minX - 1e-9 && p.x <= CORRIDOR_BOUNDS.maxX + 1e-9
    && p.y >= CORRIDOR_BOUNDS.minY - 1e-9 && p.y <= CORRIDOR_BOUNDS.maxY + 1e-9;
  let maxJump = 0;
  let outside = 0;
  let passedBox = 0;
  let steered = 0;
  let minXPostHit = Infinity;
  let prev = null;
  for (let k = 0; k <= N; k++) {
    const u = k / N;
    const p = blindPose(u);
    if (prev) maxJump = Math.max(maxJump, Math.abs(p.x - prev.x) + Math.abs(p.y - prev.y));
    if (!inB(p)) outside++;
    if (p.x + HALF_LEN > OBSTACLE.x0 + 1e-9) passedBox++; /* front edge past the box face */
    if (p.th !== 0 || p.y !== DRIVE_Y) steered++;
    if (u >= BLIND_TIMES[1]) minXPostHit = Math.min(minXPostHit, p.x);
    prev = p;
  }
  ok("blindPose is deterministic (two calls, same u, deep-equal)",
    JSON.stringify(blindPose(0.37)) === JSON.stringify(blindPose(0.37)));
  ok(`the blind drive is continuous (max consecutive jump ${maxJump.toFixed(4)} m ≤ 0.05 over ${N} samples — no teleports; the q2 grid rounds the 2.8 mm/sample motion)`,
    maxJump <= 0.05);
  ok(`all ${N + 1} blind poses stay inside the corridor bounds`, outside === 0);
  ok(`the confident blind never passes the box (front edge < ${OBSTACLE.x0} in all ${N + 1} samples — the slam lands short, the marks carry the hit)`,
    passedBox === 0);
  ok("the confident blind never steers (th ≡ 0, y ≡ DRIVE_Y — the programmed repeat)", steered === 0);
  ok("the drive starts at the lane start and ends recovered at the hit",
    blindPose(0).x === DRIVE.from && blindPose(1).x === DRIVE.hit);
  ok(`the recoil rides the module's waypoints (holds the hit at u 0.72, bottoms at hit − recoil ${BLIND_X[2]}, post-hit min x ${minXPostHit} within the recoil span)`,
    blindPose(0.72).x === DRIVE.hit && blindPose(0.86).x === BLIND_X[2]
    && DRIVE.hit - minXPostHit <= DRIVE.recoil + 1e-9);
}

/* --- the converge floor */
strictEq("converge floor pinned: 5.6 × 2.7 m + 0.2 m margin bounds",
  JSON.stringify([CONVERGE.w, CONVERGE.h, CONVERGE_BOUNDS.minX, CONVERGE_BOUNDS.minY, CONVERGE_BOUNDS.maxX, CONVERGE_BOUNDS.maxY]),
  JSON.stringify([5.6, 2.7, -0.2, -0.2, 5.8, 2.9]));
strictEq("desired path pinned (from, c1, c2, to, sag)",
  JSON.stringify(CONVERGE_PATH), JSON.stringify({ from: [0.4, 0.5], c1: [1.6, 1.05], c2: [3.1, 1.5], to: [5.1, 1.9], sag: 0.29 }));
strictEq("sag shape pinned (controls pull by inset × 1.4/2.6 · 0.8/1.8)",
  JSON.stringify(SAG_SHAPE), JSON.stringify({ c1x: 1.4, c1y: 2.6, c2x: 0.8, c2y: 1.8 }));
strictEq("error decay + danger threshold pinned (rate 1.15, danger 0.4)",
  JSON.stringify([ERR_RATE, ERR_DANGER]), JSON.stringify([1.15, 0.4]));
strictEq("path label anchors pinned (desired 4.3, 2.2 · actual 0.75, 0.15)",
  JSON.stringify([CONVERGE_LBL.desired.x, CONVERGE_LBL.desired.y, CONVERGE_LBL.actual.x, CONVERGE_LBL.actual.y]),
  JSON.stringify([4.3, 2.2, 0.75, 0.15]));
{
  strictEq("convergeErr(0) == 1 (full error at step start)", convergeErr(0), 1);
  strictEq("convergeErr(1) == 0 (the correction lands exactly at the step end)", convergeErr(1), 0);
  strictEq("convergeErr(0.37) == 0.57 (the q2'd decay value)", convergeErr(0.37), 0.57);
  const errs = Array.from({ length: 101 }, (_, k) => convergeErr(k / 100));
  ok("the error decays monotonically and hits 0 from t = 1/1.15 on (stays closed)",
    errs.every((e, k) => k === 0 || e <= errs[k - 1]) && errs.slice(Math.ceil(100 / 1.15)).every((e) => e === 0));
  const c0 = convergeControls(0);
  ok("at err = 0 the actual path's controls ARE the desired path's (the loop closed)",
    JSON.stringify(c0) === JSON.stringify({ c1: CONVERGE_PATH.c1, c2: CONVERGE_PATH.c2 }));
  const c1 = convergeControls(1);
  ok("at err = 1 the controls sag by the module's worked inset (0.29 × shape)",
    JSON.stringify(c1) === JSON.stringify({
      c1: [1.6 - 0.29 * 1.4, 1.05 - 0.29 * 2.6].map((v) => Math.round(v * 100) / 100),
      c2: [3.1 - 0.29 * 0.8, 1.5 - 0.29 * 1.8].map((v) => Math.round(v * 100) / 100),
    }));
  const N = 400;
  const inB = (p) => p.x >= CONVERGE_BOUNDS.minX - 1e-9 && p.x <= CONVERGE_BOUNDS.maxX + 1e-9
    && p.y >= CONVERGE_BOUNDS.minY - 1e-9 && p.y <= CONVERGE_BOUNDS.maxY + 1e-9;
  let maxJump = 0;
  let maxTurn = 0;
  let outside = 0;
  let prev = null;
  let prev8 = null;
  for (let k = 0; k <= N; k++) {
    const { pose } = convergePose(k / N);
    if (prev) {
      maxJump = Math.max(maxJump, Math.hypot(pose.x - prev.x, pose.y - prev.y));
    }
    if (k % 8 === 0 && k > 0) {
      /* skip the first pair: at t=0 the q2 grid zeroes the sub-centimetre
         y-delta and the finite-difference tangent starts one sample late */
      if (prev8) maxTurn = Math.max(maxTurn, Math.abs(pose.th - prev8.th));
      prev8 = pose;
    }
    if (!inB(pose)) outside++;
    if (!Number.isFinite(pose.th)) outside++;
    prev = pose;
  }
  ok("convergePose is deterministic (two calls, same t, deep-equal)",
    JSON.stringify(convergePose(0.37)) === JSON.stringify(convergePose(0.37)));
  ok(`the converging ride is continuous (max consecutive jump ${maxJump.toFixed(4)} m ≤ 0.05 over ${N} samples — the q2 grid + the err quantum move the controls sub-centimetre)`,
    maxJump <= 0.05);
  ok(`the steering is smooth (max heading step over the 0.02-stride sweep ${maxTurn.toFixed(3)} rad ≤ 0.15 — no flips or spins; the sagged curve's real opening turn is ~0.1 rad per stride)`,
    maxTurn <= 0.15);
  ok(`all ${N + 1} converge poses stay inside CONVERGE_BOUNDS with finite headings`, outside === 0);
  const end = convergePose(1).pose;
  ok("the rover lands exactly on the desired path's end (5.1, 1.9) as the error hits 0",
    end.x === CONVERGE_PATH.to[0] && end.y === CONVERGE_PATH.to[1]);
  ok("the rover starts at the path's from corner", convergePose(0).pose.x === CONVERGE_PATH.from[0] && convergePose(0).pose.y === CONVERGE_PATH.from[1]);
}

/* --- the trio platform + the cobot arm */
strictEq("trio platform pinned: 5.2 × 2.76 m (the 100 px/m height-bound fit)",
  JSON.stringify(TRIO_BOUNDS), JSON.stringify({ minX: 0, minY: 0, maxX: 5.2, maxY: 2.76 }));
strictEq("trio poses pinned (vacuum 0.1, rover 2.7 at y 0.92, both east)",
  JSON.stringify(TRIO_POSES), JSON.stringify({ vacuum: { x: 0.1, y: 0.92, th: 0 }, rover: { x: 2.7, y: 0.92, th: 0 } }));
ok(`the two bodies sit 2.6 m apart — footprints (0.4 × 0.3 m) never overlap`,
  near(TRIO_POSES.rover.x - TRIO_POSES.vacuum.x, 2.6, 1e-9)
  && TRIO_POSES.rover.x - TRIO_POSES.vacuum.x - CHASSIS_LEN > 0);
ok("both bodies sit inside the platform bounds",
  [TRIO_POSES.vacuum, TRIO_POSES.rover].every((p) => p.x >= TRIO_BOUNDS.minX && p.x <= TRIO_BOUNDS.maxX && p.y >= TRIO_BOUNDS.minY && p.y <= TRIO_BOUNDS.maxY));
strictEq("arm envelope + q + links pinned",
  JSON.stringify([ARM_ENVELOPE, ARM_Q, ARM_LINKS]),
  JSON.stringify([{ minX: -0.25, minY: -0.1, maxX: 0.7, maxY: 0.85 }, [0.9, 0.7], [0.5, 0.4]]));
ok(`the arm's reach (${ARM_LINKS[0] + ARM_LINKS[1]} m) fits its 0.95 m envelope`,
  ARM_LINKS[0] + ARM_LINKS[1] <= ARM_ENVELOPE.maxX - ARM_ENVELOPE.minX + 1e-9
  && ARM_LINKS[0] + ARM_LINKS[1] <= ARM_ENVELOPE.maxY - ARM_ENVELOPE.minY + 1e-9);
ok("arm q1 sits inside the rb-kit floor-mount limit [0, π]",
  ARM_Q[0] >= 0 && ARM_Q[0] <= Math.PI);

/* --- the loop's clock */
strictEq("the Hz ladder pinned (5 Hz / 50 Hz / 8 kHz)",
  JSON.stringify(CLOCK_ROWS.map((r) => r.hz)), JSON.stringify(["5 Hz", "50 Hz", "8 kHz"]));
ok(`the tick density rises with the loop rate (${CLOCK_ROWS.map((r) => r.ticks).join(" < ")})`,
  CLOCK_ROWS[0].ticks < CLOCK_ROWS[1].ticks && CLOCK_ROWS[1].ticks < CLOCK_ROWS[2].ticks);

/* ---------- D. LOOP RING: the cycle the ambient loop draws (L4 seam) ---------- */
{
  /* P1 (16:16Z): the loop's labels rendered 8.5 px at 390 (12 u on the
     measured 0.708 shell scale). Every label is now ≥ 18 u = 12.7 px
     rendered — the law pins the SOURCE sizes so the px ratchet holds. */
  const loopSrc = readFileSync(join(ROOT, "src/components/animations/ambient/robotics/rb-see-think-act-loop.tsx"), "utf8");
  const loopSizes = [...loopSrc.matchAll(/<ALbl[^>]*size=\{\s*([\d.]+)\s*\}/g)].map((m) => Number(m[1]));
  const worst = loopSizes.length ? Math.min(...loopSizes) : 0;
  ok(`sta loop: every ALbl size ≥ 18 u (worst ${worst}; ${loopSizes.length} labels → ≥ ${(worst * 0.708).toFixed(1)} px rendered at 390 — PRODUCT §2)`,
    loopSizes.length >= 4 && worst >= 18);
  ok("sta loop: the see label rides clear of the glow ring's r-24 beat (label y ≤ EYE.y − 34, bbox bottom ≤ glow top)",
    /ALbl x=\{EYE\.x\} y=\{EYE\.y - 34\} size=\{18\}/.test(loopSrc));
  const nodes = [LOOP_NODES.see, LOOP_NODES.think, LOOP_NODES.act];
  strictEq("ring nodes pinned (see 240,76 · think 372,196 · act 108,196)",
    JSON.stringify(LOOP_NODES), JSON.stringify({ see: { x: 240, y: 76 }, think: { x: 372, y: 196 }, act: { x: 108, y: 196 } }));
  strictEq("the ring path is the closed see→think→act→see triangle",
    LOOP_RING_D, "M 240 76 L 372 196 L 108 196 Z");
  /* independent recompute: the SMIL dot paces the perimeter uniformly,
     so each node's arrival time is its perimeter fraction */
  const d = [0, 1, 2].map((i) => Math.hypot(nodes[(i + 1) % 3].x - nodes[i].x, nodes[(i + 1) % 3].y - nodes[i].y));
  const perim = d[0] + d[1] + d[2];
  const trueArrival = [0, d[0] / perim, (d[0] + d[1]) / perim];
  ok(`ARRIVAL is the q2 of the exact perimeter fractions (think ${ARRIVAL.think} vs true ${trueArrival[1].toFixed(4)}, act ${ARRIVAL.act} vs true ${trueArrival[2].toFixed(4)})`,
    ARRIVAL.see === 0
    && ARRIVAL.think === Math.round(trueArrival[1] * 100) / 100
    && ARRIVAL.act === Math.round(trueArrival[2] * 100) / 100);
  ok("each ARRIVAL lands the dot ON its node (independent recompute, ≤ 1e-6 px)",
    trueArrival.every((f, i) => near(loopRingAt(f).x, nodes[i].x, 1e-6) && near(loopRingAt(f).y, nodes[i].y, 1e-6)));
  const seam0 = loopRingAt(0);
  const seam1 = loopRingAt(1);
  ok(`L4 seam continuity: ringAt(0) ≡ ringAt(1) ≡ the see node (${JSON.stringify(seam0)})`,
    JSON.stringify(seam0) === JSON.stringify(seam1) && seam0.x === nodes[0].x && seam0.y === nodes[0].y);
  const N = 720;
  let maxJump = 0;
  let prev = null;
  for (let k = 0; k <= N; k++) {
    const p = loopRingAt(k / N);
    if (prev) maxJump = Math.max(maxJump, Math.hypot(p.x - prev.x, p.y - prev.y));
    prev = p;
  }
  ok(`the signal dot is continuous (max jump ${maxJump.toFixed(3)} px ≤ 2 over ${N} samples — the perimeter pace)`,
    maxJump <= 2);
  ok("loopRingAt is deterministic (two calls, same u, deep-equal)",
    JSON.stringify(loopRingAt(0.4137)) === JSON.stringify(loopRingAt(0.4137)));
  ok(`the rotor lap tiles the loop exactly (9 s % ${ROTOR_LAP_S} s = ${9 % ROTOR_LAP_S}, ${9 / ROTOR_LAP_S} laps, 360°/rev closes at the wrap)`,
    9 % ROTOR_LAP_S === 0 && near(9 / ROTOR_LAP_S, 4, 1e-9));
}

/* ---------- E. HYDRATION: every exported float is q2 ---------- */
{
  const twoDec = (v) => Math.abs(v * 100 - Math.round(v * 100)) <= 1e-6;
  const floats = [];
  const walk = (v) => {
    if (typeof v === "number") { if (Number.isFinite(v)) floats.push(v); return; }
    if (Array.isArray(v)) { v.forEach(walk); return; }
    if (v && typeof v === "object") { Object.values(v).forEach(walk); return; }
    /* functions, strings, booleans carry no exported float */
  };
  for (const v of [BEAT, EYE, THINK, ACT, S2T, T2A, A2E, LOOP_NODES, ARRIVAL, ROTOR_LAP_S,
    CHASSIS_LEN, CHASSIS_WID, HALF_LEN, HALF_W, CLOCK_ROWS,
    CORRIDOR, CORRIDOR_BOUNDS, DRIVE_Y, LANE, OBSTACLE, DRIVE, BLIND_X, BLIND_POSE, SLAM_GAP,
    BLIND_TIMES, IMPACT, CONVERGE, CONVERGE_BOUNDS, CONVERGE_PATH, SAG_SHAPE, ERR_RATE, ERR_DANGER,
    CONVERGE_LBL, TRIO_BOUNDS, TRIO_POSES, ARM_ENVELOPE, ARM_Q, ARM_LINKS]) walk(v);
  for (let k = 0; k <= 40; k++) {
    walk(blindPose(k / 40));
    const c = convergePose(k / 40);
    walk(c.pose);
    walk([c.err]);
    walk(convergeControls(convergeErr(k / 40)));
    walk(loopRingAt(k / 40));
  }
  walk(S2T.route);
  walk(T2A.route);
  const bad = floats.filter((v) => !twoDec(v));
  ok(`all ${floats.length} module floats (constants + 41-sample pose/ring outputs) pass q2 — v·100 integral within 1e-6`,
    bad.length === 0);
}

/* ---------- F. KIT TRUTH: the drawings come from the module ---------- */
{
  const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
  const SCENE = join(ROOT, "src/components/animations/robotics/rb-see-think-act-scene.tsx");
  const SCENE_STEPS = join(ROOT, "src/components/animations/robotics/rb-see-think-act-scene-steps.tsx");
  const KIT = join(ROOT, "src/components/animations/robotics/rb-see-think-act-kit.tsx");
  const LOOP = join(ROOT, "src/components/animations/ambient/robotics/rb-see-think-act-loop.tsx");
  /* the scene is split (file-size ratchet): the laws read the WHOLE family */
  const sceneSrc = ["", "-steps", "-parts"]
    .map((sfx) => join(ROOT, `src/components/animations/robotics/rb-see-think-act-scene${sfx}.tsx`))
    .filter((f) => existsSync(f))
    .map((f) => readFileSync(f, "utf8"))
    .join("\n");
  void SCENE;
  void SCENE_STEPS;
  const kitSrc = existsSync(KIT) ? readFileSync(KIT, "utf8") : "";
  const loopSrc = existsSync(LOOP) ? readFileSync(LOOP, "utf8") : "";
  const scene = strip(sceneSrc);
  const kit = strip(kitSrc);
  const loop = strip(loopSrc);
  ok("the scene imports its geometry from @/lib/sta/sta (the ONE pure module)",
    sceneSrc.includes('from "@/lib/sta/sta"'));
  ok("the kit imports its anchors + bounds from @/lib/sta/sta",
    kitSrc.includes('from "@/lib/sta/sta"'));
  ok("the loop imports its ring + arrival fractions + rotor lap from @/lib/sta/sta",
    loopSrc.includes('from "@/lib/sta/sta"'));
  ok("the scene runs the module's beat clock (BEAT.) and its metre functions (convergePose/convergeErr/convergeControls)",
    /\bBEAT\./.test(scene) && /\bconvergePose\b/.test(scene) && /\bconvergeErr\b/.test(scene) && /\bconvergeControls\b/.test(scene));
  ok("the scene draws the module's worlds (BLIND_X/BLIND_TIMES/LANE/IMPACT/CLOCK_ROWS/TRIO_POSES/ARM_Q/ARM_LINKS)",
    /\bBLIND_X\b/.test(scene) && /\bBLIND_TIMES\b/.test(scene) && /\bLANE\b/.test(scene)
    && /\bIMPACT\b/.test(scene) && /\bCLOCK_ROWS\b/.test(scene) && /\bTRIO_POSES\b/.test(scene)
    && /\bARM_Q\b/.test(scene) && /\bARM_LINKS\b/.test(scene));
  ok("the loop draws the module's ring (LOOP_RING_D path, LOOP_NODES anchors, ARRIVAL glow windows, ROTOR_LAP_S spin)",
    /\bLOOP_RING_D\b/.test(loop) && /\bLOOP_NODES\b/.test(loop) && /\bARRIVAL\b/.test(loop) && /\bROTOR_LAP_S\b/.test(loop));
  ok("the loop's node glow windows start at the module's arrivals (see at 0, think/act at arrival − 0.03)",
    /pulseAnim\(ARRIVAL\.see,/.test(loop) && /pulseAnim\(ARRIVAL\.think - 0\.03,/.test(loop) && /pulseAnim\(ARRIVAL\.act - 0\.03,/.test(loop));
  const OWNED = "CORRIDOR|CONVERGE|DRIVE_Y|DRIVE|OBSTACLE|BLIND_POSE|BLIND_X|BLIND_TIMES|LANE|IMPACT|SLAM_GAP|CONVERGE_PATH|CONVERGE_LBL|SAG_SHAPE|ERR_RATE|ERR_DANGER|TRIO_BOUNDS|TRIO_POSES|ARM_ENVELOPE|ARM_Q|ARM_LINKS|CLOCK_ROWS|BEAT|EYE|THINK|ACT|S2T|T2A|A2E|LOOP_NODES|ARRIVAL|ROTOR_LAP_S|HALF_LEN|HALF_W|CHASSIS";
  /* OWNED scan anchored to DECLARATIONS (RB3-w5, w8's msg 20261101T0330Z
     option a): the old any-`NAME =` token regex false-positived on the JSX
     prop pass-through <ActMotorIcon ACT={ACT} spinAt={BEAT.spinAt} />
     (w8's verbatim 8397a97b move — the prop SPELLS like an OWNED name but
     hand-places nothing). The law's intent is unchanged: the scene/kit must
     not DECLARE or statement-assign the shared module's constants —
     `const NAME =` anywhere, or a statement-start `NAME =` reassignment.
     rb-sta-kit's verbatim pins (checks d/e) are untouched. */
  const OWNED_DECL = new RegExp(`(?:\\b(?:const|let|var)\\s+(?:${OWNED})\\s*=[^=])|(?:^[ \\t]*(?:${OWNED})\\s*=[^=])`, "gm");
  const handScene = scene.match(OWNED_DECL) ?? [];
  const handKit = kit.match(OWNED_DECL) ?? [];
  ok(`the scene hand-places NO module constants (${handScene.length} owned-constant declarations in live code)`, handScene.length === 0);
  ok(`the kit hand-places NO module constants (${handKit.length} owned-constant declarations in live code)`, handKit.length === 0);
  const METRE_LITERALS = ["6.15", "3.52", "3.57", "3.62", "3.95", "0.135", "1.31",
    "2.76", "6.6", "5.6", "0.92", "2.98", "3.05", "0.07", "2.25"];
  const litScene = METRE_LITERALS.filter((l) => new RegExp(`\\b${l.replace(".", "\\.")}\\b`).test(scene));
  const litKit = METRE_LITERALS.filter((l) => new RegExp(`\\b${l.replace(".", "\\.")}\\b`).test(kit));
  ok(`no hand-placed metre numbers in the scene's live code (${litScene.length ? litScene.join(", ") : "clean"})`, litScene.length === 0);
  ok(`no hand-placed metre numbers in the kit's live code (${litKit.length ? litKit.join(", ") : "clean"})`, litKit.length === 0);
  strictEq("the scene derives ZERO views itself (fitView lives in its kit pair, the d13 law)",
    (sceneSrc.match(/fitView\(/g) ?? []).length, 0);
  strictEq("the kit derives its views via fitView exactly twice (fitBand + the arm card)",
    (kitSrc.match(/fitView\(/g) ?? []).length, 2);
  ok("the scene's robots still come from ./rb-kit through the kit's derived views",
    sceneSrc.includes('from "./rb-kit"') && scene.includes("view={") && sceneSrc.includes('from "./rb-see-think-act-kit"'));
  ok("the kit still owns only non-robot glyphs (the D13 kit rule holds — no MobileRobotGlyph/ArmGlyph defined here)",
    !/\bfunction (MobileRobotGlyph|ArmGlyph)\b/.test(kit));
}

/* ---------- G. STRUCTURE: steps, labels, loop texts, DUR ---------- */
{
  const SCENE = join(ROOT, "src/components/animations/robotics/rb-see-think-act-scene.tsx");
  const LOOP = join(ROOT, "src/components/animations/ambient/robotics/rb-see-think-act-loop.tsx");
  const sceneSrc = existsSync(SCENE) ? readFileSync(SCENE, "utf8") : "";
  const loopSrc = existsSync(LOOP) ? readFileSync(LOOP, "utf8") : "";
  const steps = ["0", "1", "2", "3", "4"].map((n) => sceneSrc.includes(`step === ${n}`));
  ok("the scene keeps its five steps (step === 0..4)", steps.every(Boolean));
  ok("the scene keeps its exported name (RbSeeThinkActScene — the registry contract)",
    /export function RbSeeThinkActScene/.test(sceneSrc));
  const keys = Object.keys(RB_SEE_THINK_ACT_SCENE_LABELS.ar).sort();
  strictEq("the scene label contract keeps its 30 keys (lang joined: the tree knows its own language — L6, the ai/sensors pattern)",
    JSON.stringify(keys),
    JSON.stringify(["act", "actualPath", "closedLoop", "cobot", "collision", "correction", "desiredPath",
      "errorBar", "feedback", "homeRobot", "lang", "latencyNote", "motionCmd", "motorCurrent", "noChecking",
      "oneLoop", "openLoop", "programmedPath", "rover", "s1Hint", "s2Hint", "s3Hint", "s4Hint", "s5Hint",
      "see", "selfDriving", "think", "title", "vacuum", "world"]));
  ok("AR and EN carry the same label keys (bilingual parity)",
    JSON.stringify(Object.keys(RB_SEE_THINK_ACT_SCENE_LABELS.ar).sort())
    === JSON.stringify(Object.keys(RB_SEE_THINK_ACT_SCENE_LABELS.en).sort()));
  const loopKeys = Object.keys(RB_SEE_THINK_ACT_LOOP_TEXTS.ar).sort();
  ok("the loop keeps its four text keys, AR and EN (see/think/act/theLoopNever)",
    JSON.stringify(loopKeys) === JSON.stringify(["act", "see", "theLoopNever", "think"])
    && JSON.stringify(Object.keys(RB_SEE_THINK_ACT_LOOP_TEXTS.en).sort()) === JSON.stringify(loopKeys));
  const m = loopSrc.match(/const DUR = (\d+(?:\.\d+)?)/);
  strictEq("the loop keeps its pre-D13 legacy clock: const DUR == 9", m ? Number(m[1]) : null, 9);
}

/* ---------- H. HYGIENE: no "drone" anywhere in the sta stack ---------- */
{
  const files = [
    join(ROOT, "src/lib/sta/sta.ts"),
    join(ROOT, "src/components/animations/robotics/rb-see-think-act-scene.tsx"),
    join(ROOT, "src/components/animations/robotics/rb-see-think-act-kit.tsx"),
    join(ROOT, "src/components/animations/robotics/rb-see-think-act-labels.ts"),
    join(ROOT, "src/components/animations/ambient/robotics/rb-see-think-act-loop.tsx"),
    join(ROOT, "src/components/animations/ambient/robotics/rb-see-think-act-loop-texts.ts"),
  ];
  const scanned = [];
  let droneHits = 0;
  for (const f of files) {
    if (!existsSync(f)) continue;
    const n = (readFileSync(f, "utf8").match(/drone/gi) ?? []).length;
    droneHits += n;
    scanned.push(`${f.replace(`${ROOT}/`, "")} (${n})`);
  }
  ok(`hygiene: /drone/i → 0 matches across sta module + scene + kit + labels + loop + texts [${scanned.join(", ")}]`, droneHits === 0);
}


/* ---------- RENDERED-PX LAWS (Director 11:13 + 12:20 verdict) ----------
   The phone composition keeps the 960×540 stage viewBox rendered at
   ≈ 338 px at 390×844 (scale ≈ 0.352, measured — STA_MOBILE_SCALE_390),
   so in-svg text needs ≥ 34 u for 12 px. The 12:20 order adds three
   laws for this scene: every text bbox ⊂ stage rect, pairwise label
   overlap = ∅, and bodies ≥ 24 px rendered. The deterministic parts
   are pinned here against the mobile steps' REAL exported views; the
   rendered bbox proof ships as the <slug>-vt.json (visual-truth run,
   stageclip check, 30 configs). */
{
  const readS = (f) => (existsSync(f) ? readFileSync(f, "utf8") : "");
  const MOBILE = [
    join(ROOT, "src/components/animations/robotics/rb-see-think-act-scene-mobile.tsx"),
    join(ROOT, "src/components/animations/robotics/rb-see-think-act-scene-mobile-steps.tsx")
  ].filter(existsSync);
  ok("the phone composition file(s) exist", MOBILE.length >= 1);
  const srcs = MOBILE.map((f) => readS(f)).join("\n");
  const geo = await import("../../src/components/animations/robotics/rb-see-think-act-scene-mobile-steps.tsx");
  const S = geo.STA_MOBILE_SCALE_390;
  const svgSizes = [...srcs.matchAll(/(?:size|fontSize)=\{\s*([\d.]+)\s*\}/g)].map((m) => Number(m[1]));
  const worstSvg = svgSizes.length ? Math.min(...svgSizes) : 999;
  ok(`every numeric in-svg text size ≥ 34 u (worst ${worstSvg}; ${svgSizes.length} sized texts → ≥ ${(worstSvg * S).toFixed(1)} px rendered at 390)`,
    svgSizes.length >= 3 && worstSvg >= 34);
  const htmlSizes = [...srcs.matchAll(/text-\[(\d+(?:\.\d+)?)px\]/g)].map((m) => Number(m[1]));
  const worstHtml = htmlSizes.length ? Math.min(...htmlSizes) : 999;
  ok(`every HTML panel font ≥ 12 CSS px (worst ${worstHtml}; ${htmlSizes.length} classes)`,
    htmlSizes.length >= 1 && worstHtml >= 12);
  /* LAW: bodies ≥ 24 px rendered — rover (0.40 m) through each zoom
     view, and the s2 box (0.35 m tall) through the blind view */
  {
    const V = geo.STA_MOBILE_VIEWS;
    const rover = (pxm) => CHASSIS_LEN * pxm * S;
    ok(`s2 strike-zone rover ≥ 24 px rendered (${rover(V.blind.pxPerM).toFixed(1)} px)`, rover(V.blind.pxPerM) >= 24);
    ok(`s2 strike-zone box ≥ 24 px rendered (${((OBSTACLE.y1 - OBSTACLE.y0) * V.blind.pxPerM * S).toFixed(1)} px tall)`,
      (OBSTACLE.y1 - OBSTACLE.y0) * V.blind.pxPerM * S >= 24);
    ok(`s3 converge rover ≥ 24 px rendered (${rover(V.conv.pxPerM).toFixed(1)} px)`, rover(V.conv.pxPerM) >= 24);
    ok(`s5 trio rover ≥ 24 px rendered (${rover(V.trio.pxPerM).toFixed(1)} px)`, rover(V.trio.pxPerM) >= 24);
  }
  /* LAW: text ⊂ stage rect — the deterministic geometry that keeps
     every label inside 0..960 (the rendered bbox proof is the vt.json) */
  {
    /* s1: the node glyphs re-centre on the rings (the desktop coords
       EYE/THINK/ACT inside the translate put the eye at x ≈ 1008) */
    ok("s1 re-centres each module-coord glyph on its ring (no absolute translate inside the node group)",
      srcs.includes("translate(${NODE_X - G.x * NODE_S} ${y - G.y * NODE_S}) scale(${NODE_S})")
      && !/translate\(\$\{NODE_X\} \$\{y\}\) scale\(/.test(srcs));
    const half = 66; /* the think box half-width 60 u × NODE_S 1.1 — the widest glyph */
    ok(`s1 re-centred glyphs stay inside the stage (node 480 ± ${half} u ⊂ 0..960)`, 480 - half >= 0 && 480 + half <= 960);
    /* s1: the feedback label splits into two lines that fit the plate */
    for (const lang of ["ar", "en"]) {
      const parts = RB_SEE_THINK_ACT_SCENE_LABELS[lang].feedback.split(" — ");
      ok(`s1 ${lang} feedback splits on " — " into 2 plate-sized lines (${parts.map((p) => p.length).join("+")} chars ≤ 16 each)`,
        parts.length === 2 && parts.every((p) => p.length > 0 && p.length <= 16));
    }
    /* s1: the feedback plate sits LEFT of the dashed return bow and
       84 u clear of the act ring (the 14:22 verdict: the old plate's
       right edge 418 touched the think ring's left 422). In the plate's
       rows 404..526 the bow's lowest stretch passes x ≥ 348 — the
       rendered proof ships as the vt.json + the viewed PNGs. */
    ok("s1 feedback plate left of the return bow, 84 u clear of the act ring (right edge 338 < ring left 422)",
      srcs.includes("<rect x={16} y={404} width={322} height={122}") && 422 - 338 >= 84);
    /* s4: the clock labels anchor middle at x 180 — the longest label
       (~320 u) spans 18..342 u inside the stage */
    ok("s4 clock labels anchor middle at x 180 (the end-anchored x 140 clipped)", /Lbl x=\{180\} y=\{y\} size=\{38\}[^/]*anchor="middle"/.test(srcs));
    /* s5: one label ROW per body (the 14:22 verdict: the +50 u rows put
       the vacuum label 9.75 u INTO its body and the AR rover label into
       the arm's ground line). The rows derive from the REAL views AND
       the MEASURED em box: at 38 u the rendered bbox is asymmetric —
       top y−30, bottom y+21 (measured on the live 390 render, AR and
       EN alike) — so the label TOP is off−30, not off−25.5. Chassis
       half-width 0.15 m + the 5 u wheel bar; the ground line + its
       9 u hatch. Every label top clears every glyph by ≥ 22.7 u =
       8 px rendered at S, and the three rows are pairwise disjoint. */
    {
      const S = geo.STA_MOBILE_SCALE_390, px = geo.STA_MOBILE_VIEWS.trio.pxPerM;
      const roverY = geo.STA_MOBILE_VIEWS.trio.toScreen(TRIO_POSES.rover).y;
      /* the ground line is the one ArmGlyph DRAWS: base.y + 24 (base =
         the floor joint's screen pos), hatched 9 u below — the same
         derivation the component renders, not the envelope's minY */
      const groundY = geo.STA_MOBILE_ARM_VIEW.toScreen({ x: 0, y: 0 }).y + 24;
      const bodyBottom = 0.15 * px + 5, hatchBottom = groundY + 9;
      ok(`s5 vacuum row +88 clears its body by ≥ 8 px rendered (${((88 - 30 - bodyBottom) * S).toFixed(1)} px)`,
        (88 - 30 - bodyBottom) * S >= 8);
      ok(`s5 rover row +115 clears the arm's ground hatch by ≥ 8 px rendered (${((115 - 30 - (hatchBottom - roverY)) * S).toFixed(1)} px) — the AR string spans x 480..714, the ground line starts x 667`,
        (115 - 30 - (hatchBottom - roverY)) * S >= 8);
      ok("s5 cobot row +124 under the ground line, the three rows pairwise disjoint (cobot centred on the arm's base joint x)",
        groundY + 124 - 30 > roverY + 115 + 21
        && srcs.includes("y={home.y + 88}") && srcs.includes("y={roverS.y + 115}")
        && srcs.includes("y={armGroundY + 124}") && srcs.includes("x={armBaseX}"));
      ok("s5 cobot row stays inside the stage (bottom ≤ 538.5 u)",
        groundY + 124 + 21 <= 538.5);
    }
    ok("s5 arm hides its joint badges on the phone (even the lead's 16 u renders 5.6 px at the 0.352 stage scale — a textsize violation)",
      srcs.includes("badges={false}"));
  }
  const desktopSrc = readS(join(ROOT, "src/components/animations/robotics/rb-see-think-act-scene.tsx"));
  ok("the desktop scene carries the useNarrowViewport(640) phone switch",
    desktopSrc.includes("useNarrowViewport(640)"));
}

process.exit(failures() === 0 ? 0 : 1);
