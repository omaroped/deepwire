/*
 * RB-SAFETY — the D13 behaviour laws for rb-safety (w5's lane, the
 * Director's 09:48 spec + the 09:54 "behaviour laws, not snapshots"
 * standard).
 *
 *   Run: bun tests/ci/rb-safety.test.mjs
 *
 * A. RING TRUTH: the warning/stop radii in metres come from the pure
 *    rb-safety-zones module, with the safety ordering warn > stop > 0
 *    for BOTH machines (a ring pair that inverts would stop too late).
 * B. THE WALK: the person's separation from the rover is a pure,
 *    strictly decreasing function of stepT over the walk pace, holds
 *    after it, ends INSIDE the stop ring (the §5 demo: the person
 *    crosses warning, then stop), and never enters the ARM's rings.
 * C. THE SPEED LAW: full speed outside the warning ring; the
 *    collaborative SLOW_MPS inside it; 0.00 m/s at/inside the stop
 *    ring — and the transitions land EXACTLY at the ring crossings
 *    of the walk geometry (separation(WARN_CROSS_T) == ROVER_WARN_M,
 *    separation(STOP_CROSS_T) == ROVER_STOP_M): the thresholds EMERGE
 *    from the rings, they are not authored numbers (the old inline
 *    `t >= 0.45 / t >= 0.8` pair crossed at the wrong instants).
 *    Speed is monotone non-increasing along the walk, and the arm's
 *    choreography decays to a full stop (the cobot ends at rest).
 * D. ONE TRUTH, RENDERED: the scene and the phone composition both
 *    read the zones module; the scene hand-types NO ring digits (the
 *    legend composes from fmtLen + the module constants — the D8
 *    prose-number law) and keeps NO inline speed thresholds; neither
 *    scene wraps its ARM_AT/M_ARM_AT arm in a translate group (an
 *    origin-carrying view plus a translate draws the arm off its
 *    rings — the double-placement bug, caught before it could ship);
 *    the s1/s2 side-view ARM_VIEW is origin-free under its translate
 *    group and its pedestal stands on the floor line;
 *    the phone speed-bar tick sits at 146·SLOW_MPS from the module.
 * E. PHONE 390: the authored composition renders the 390×680 Scene,
 *    draws the robot from rb-kit and the law from the zones module,
 *    nothing authored under 12 u, literal coordinates inside the
 *    arena, and the desktop scene owns the SSR-safe narrow branch.
 * F. FILE BUDGET: every rb-safety file ≤ 400 lines (wc -l semantics).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  ARM_WARN_M, ARM_STOP_M, ROVER_WARN_M, ROVER_STOP_M,
  ARM_AT_M, ROVER_HOME, ARM_LINKS,
  SWING_T, SWING_Q1, DECEL_T, DECEL_Q1, DECEL_Q2, interpKeys,
  WALK_START_X, WALK_END_SEP_M, WALK_PACE,
  walkX, separation, speedAt, speedAtT, stateIndexAtT,
  WARN_CROSS_T, STOP_CROSS_T, SLOW_MPS,
} from "../../src/components/animations/robotics/rb-safety-zones.ts";
import { M_COBOT_RING_PX, M_COBOT_STOP_X } from "../../src/components/animations/robotics/rb-safety-scene-mobile.tsx";
import { arDigits } from "../../src/components/animations/robotics/rb-kit/units.ts";
import { RB_SAFETY_SCENE_LABELS } from "../../src/components/animations/robotics/rb-safety-scene-labels.ts";
import { RB_SAFETY_LOOP_TEXTS } from "../../src/components/animations/ambient/robotics/rb-safety-loop-texts.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;
const clamp01 = (v) => Math.max(0, Math.min(1, v));

/* ============================================================
   A. RING TRUTH
   ============================================================ */

ok(`arm rings: warning (${ARM_WARN_M} m) > stop (${ARM_STOP_M} m) > 0`,
  ARM_WARN_M > ARM_STOP_M && ARM_STOP_M > 0);
ok(`rover rings: warning (${ROVER_WARN_M} m) > stop (${ROVER_STOP_M} m) > 0`,
  ROVER_WARN_M > ROVER_STOP_M && ROVER_STOP_M > 0);
ok("the module's home positions sit where the yard draws them",
  ARM_AT_M.x > 0 && ARM_AT_M.y > 0 && ROVER_HOME.x > ARM_AT_M.x);

/* ============================================================
   B. THE WALK
   ============================================================ */

const START_SEP = WALK_START_X - ROVER_HOME.x;
ok("the walk starts outside BOTH rover rings", START_SEP > ROVER_WARN_M);
ok("the walk ends INSIDE the stop ring (the §5 demo)",
  WALK_END_SEP_M < ROVER_STOP_M);

{
  let decreasing = true;
  let holds = true;
  const steps = 400;
  for (let k = 1; k <= steps; k++) {
    const t = (k / steps) * WALK_PACE;
    if (!(separation(t) < separation(t - 1 / steps))) decreasing = false;
  }
  for (let k = 0; k <= 20; k++) {
    const t = WALK_PACE + (k / 20) * (1 - WALK_PACE);
    if (!near(separation(t), WALK_END_SEP_M)) holds = false;
  }
  ok("separation strictly decreases across the whole walk", decreasing);
  ok(`separation holds at ${WALK_END_SEP_M} m after the walk (t ${WALK_PACE}..1)`, holds);
  ok("walkX(0) is the authored start", near(walkX(0), WALK_START_X));
}

/* the person NEVER enters the arm's warning ring (the arm keeps its
   own separation — the same rule guards both machines) */
{
  let minDist = Infinity;
  for (let k = 0; k <= 200; k++) {
    const t = k / 200;
    const dx = walkX(t) - ARM_AT_M.x;
    const dy = ROVER_HOME.y - ARM_AT_M.y; /* the walk shares the arm's lane y */
    minDist = Math.min(minDist, Math.hypot(dx, dy));
  }
  ok(`the person never enters the arm's warning ring (min ${minDist.toFixed(2)} m > ${ARM_WARN_M} m)`,
    minDist > ARM_WARN_M);
}

/* ============================================================
   C. THE SPEED LAW — the thresholds EMERGE from the rings
   ============================================================ */

ok("speed outside the warning ring is full speed", speedAt(START_SEP) === 1.0);
ok("speed inside the warning ring is the collaborative SLOW_MPS", speedAt((ROVER_WARN_M + ROVER_STOP_M) / 2) === SLOW_MPS);
ok("speed at/inside the stop ring is 0", speedAt(ROVER_STOP_M) === 0 && speedAt(ROVER_STOP_M / 2) === 0);
ok("the law discriminates (positive control just outside each ring)",
  speedAt(ROVER_WARN_M + 1e-6) === 1.0 && speedAt(ROVER_STOP_M + 1e-6) === SLOW_MPS);

/* the crossings land exactly on the rings — the point of the law */
ok(`separation(WARN_CROSS_T) == ROVER_WARN_M (crossing ${WARN_CROSS_T.toFixed(4)})`,
  near(separation(WARN_CROSS_T), ROVER_WARN_M, 1e-9));
ok(`separation(STOP_CROSS_T) == ROVER_STOP_M (crossing ${STOP_CROSS_T.toFixed(4)})`,
  near(separation(STOP_CROSS_T), ROVER_STOP_M, 1e-9));
ok("both crossings sit inside the walk pace (the rings are actually crossed)",
  WARN_CROSS_T > 0 && STOP_CROSS_T > WARN_CROSS_T && STOP_CROSS_T < WALK_PACE);

/* independent recompute over a grid: speedAtT == speed(reimplemented sep) */
function sepIndependent(t) {
  const pathT = Math.min(1, clamp01(t) / WALK_PACE);
  return WALK_START_X - pathT * (WALK_START_X - (ROVER_HOME.x + WALK_END_SEP_M)) - ROVER_HOME.x;
}
function speedIndependent(t) {
  const s = sepIndependent(t);
  return s <= ROVER_STOP_M ? 0 : s <= ROVER_WARN_M ? SLOW_MPS : 1.0;
}
{
  let matches = true;
  let monotone = true;
  let prev = Infinity;
  for (let k = 0; k <= 500; k++) {
    const t = k / 500;
    if (!near(speedAtT(t), speedIndependent(t), 1e-12)) matches = false;
    const s = speedAtT(t);
    if (s > prev) monotone = false;
    prev = s;
  }
  ok(`speedAtT == the independent recompute at 501 grid points (pure in stepT)`, matches);
  ok("the rover's speed is monotone non-increasing along the walk", monotone);
}

/* the state word index follows the speed (no second truth) */
strictEq("stateIndex before the warning crossing", stateIndexAtT(WARN_CROSS_T - 1e-6), 0);
strictEq("stateIndex between the crossings", stateIndexAtT((WARN_CROSS_T + STOP_CROSS_T) / 2), 1);
strictEq("stateIndex after the stop crossing", stateIndexAtT(STOP_CROSS_T + 1e-6), 2);

/* the cobot's arm decays to a FULL STOP and stays there */
strictEq("the decel choreography ends at q1 = 0 rad (full stop)", interpKeys(DECEL_T, DECEL_Q1, 1), 0);
strictEq("the decel choreography ends at q2 = 0 rad (full stop)", interpKeys(DECEL_T, DECEL_Q2, 1), 0);
ok("the stop holds (flat keys to t=1)", near(interpKeys(DECEL_T, DECEL_Q1, 0.95), 0) && near(interpKeys(DECEL_T, DECEL_Q2, 1), 0));
ok("the swing starts from its authored first key (at the q2 hydration resolution)",
  near(interpKeys(SWING_T, SWING_Q1, 0), Math.round((SWING_Q1[0] * Math.PI) / 180 * 100) / 100, 1e-9));

/* ============================================================
   D. ONE TRUTH, RENDERED (source laws over comment-stripped code)
   ============================================================ */

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
const sceneSrc = strip(readFileSync(join(ROOT, "src/components/animations/robotics/rb-safety-scene.tsx"), "utf8"));
const mobSrc = strip(readFileSync(join(ROOT, "src/components/animations/robotics/rb-safety-scene-mobile.tsx"), "utf8"));

ok("the scene imports the pure zones module (one truth)",
  sceneSrc.includes('from "./rb-safety-zones"'));
ok("the phone composition imports the pure zones module (one truth)",
  mobSrc.includes('from "./rb-safety-zones"'));
ok("the scene hand-types NO ring digits (the legend composes from fmtLen + the module)",
  !/0\.(90|60|50|30)\s*m/.test(sceneSrc)
  && sceneSrc.includes("fmtLen(ARM_WARN_M") && sceneSrc.includes("fmtLen(ROVER_STOP_M"));
ok("the scene keeps NO inline speed thresholds (the crossings own the law)",
  !/>=\s*0\.45/.test(sceneSrc) && !/t\s*>=\s*0\.8/.test(sceneSrc));
ok("the phone legend composes from fmtLen + the module too",
  mobSrc.includes("fmtLen(ARM_WARN_M") && mobSrc.includes("fmtLen(ROVER_STOP_M"));
ok("NO translate group around the yard arm in the scene (the view carries the placement)",
  !sceneSrc.includes("translate(${armBase"));
ok("NO translate group around the yard arm on the phone either",
  !mobSrc.includes("translate(${armBase"));
/* the s1/s2 side-view arm IS placed by a translate group at ARM_BASE_PX,
   so its view must carry no origin of its own (a fitView origin there drew
   the arm below the floor and off its zone arcs, caught at 1440 by
   rb-label-crossing), and the kit's 24 u pedestal must stand ON the floor */
ok("the s1/s2 arm view is origin-free (the translate group places the base)",
  /const ARM_VIEW: View = \(\(\) => \{[\s\S]*?return makeView\(\{ x: 0, y: 0 \}, v\.pxPerM\);/.test(sceneSrc));
ok("the s1/s2 pedestal ground line sits on the floor line (base = FLOOR_Y - 24)",
  sceneSrc.includes("const ARM_BASE_PX = { x: 360, y: FLOOR_Y - 24 };"));
ok("the phone speed-bar tick sits at 146·SLOW_MPS (from the module)",
  mobSrc.includes("146 * SLOW_MPS") || sceneSrc.includes("146 * SLOW_MPS"));
ok("the scene's yard arm rides ARM_AT (the desktop twin of the phone's M_ARM_AT)",
  sceneSrc.includes("view={ARM_AT}") && mobSrc.includes("M_ARM_AT"));

/* ORDERS 10:32 check — the s2 picture maps from the module through the
   same metre→px scale as every drawn ring: the green collaboration arc
   IS the arm's warning ring at the cobot base, and the person stops
   exactly ON it (never inside — the B2 walk law, drawn). */
ok("the desktop s2 arc radius comes from the module (no hand-drawn 150 px)",
  sceneSrc.includes("ARM_WARN_M * ARM_VIEW.pxPerM") && !/A 150 150/.test(sceneSrc));
ok("the phone s2 arc radius comes from the module too",
  mobSrc.includes("ARM_WARN_M * M_ARM_PX") && !/A 135 135/.test(mobSrc));
ok("the s2 person's stop x is module-derived on both compositions (never a literal)",
  sceneSrc.includes("COBOT_STOP_X") && !/x: \[800, 640, 540, 470, 450\]/.test(sceneSrc)
  && mobSrc.includes("M_COBOT_STOP_X") && !/x: \[350, 300, 268, 262\]/.test(mobSrc));
{
  /* the phone stop x == the cobot base + the module ring through ONE scale */
  strictEq("the phone person stops exactly ON the module warning ring",
    M_COBOT_STOP_X, 178 + M_COBOT_RING_PX);
  ok("the phone ring radius is a positive pixel radius derived from the 0.9 m law",
    M_COBOT_RING_PX > 0 && M_COBOT_RING_PX < 390);
}

/* ============================================================
   E. PHONE 390 — the authored composition (the D8 pattern)
   ============================================================ */

ok("the mobile composition renders the 390×680 Scene",
  mobSrc.includes("w={390}") && mobSrc.includes("h={680}"));
ok("the phone robot is the rb-kit ArmGlyph/MobileRobotGlyph (one kit)",
  mobSrc.includes('from "./rb-kit"'));
{
  const sizes = [...mobSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...mobSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
}
{
  const xs = [...mobSrc.matchAll(/(?:^|[^.\w])x=\{(\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...mobSrc.matchAll(/(?:^|[^.\w])y=\{(\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..680`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 680));
}
ok("the desktop scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("RbSafetyMobileScene"));

/* ============================================================
   F2. L6 LOCALE DIGITS (ORDERS 10:43): EN renders Latin digits
   everywhere — the arm's joint badges route through the kit's
   locale formatter, and no EN label carries U+0660–U+0669.
   ============================================================ */

strictEq("arDigits('1', 'en') stays Latin", arDigits("1", "en"), "1");
strictEq("arDigits('2', 'ar') is Arabic-Indic", arDigits("2", "ar"), "\u0662");
strictEq("arDigits('1') defaults to ar (every existing caller stays truthful)", arDigits("1"), "\u0661");
{
  const arm = readFileSync(join(ROOT, "src/components/animations/robotics/rb-kit/ArmGlyph.tsx"), "utf8");
  ok("the kit arm's joint-number badge forwards its lang to the formatter",
    arm.includes("arDigits(String(i + 1), lang)"));
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(RB_SAFETY_SCENE_LABELS.en)) {
    ok(`rb-safety EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
  for (const [name, T] of Object.entries(RB_SAFETY_LOOP_TEXTS.en)) {
    ok(`rb-safety EN loop text ${name} carries no Arabic-Indic digits`, noArabicDigits(T));
  }
}

/* ============================================================
   F. FILE BUDGET
   ============================================================ */

for (const f of [
  "rb-safety-zones.ts", "rb-safety-kit.tsx", "rb-safety-scene.tsx",
  "rb-safety-scene-mobile.tsx", "rb-safety-scene-labels.ts",
]) {
  const p = join(ROOT, "src/components/animations/robotics", f);
  const s = readFileSync(p, "utf8");
  const n = s.endsWith("\n") ? s.split("\n").length - 1 : s.split("\n").length;
  ok(`rb-safety file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
