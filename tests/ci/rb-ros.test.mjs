/*
 * RB-ROS — the D13 behaviour laws for rb-ros (w5's lane, ORDERS 09:35
 * + 09:48 + the 09:54 "behaviour laws, not snapshots" standard).
 *
 *   Run: bun tests/ci/rb-ros.test.mjs   (bun imports TS/TSX natively)
 *
 * A. PACKET ENGINE (the §5 note: "packets at real Hz"): the display
 *    period of every pipe is PACKET_SLOW/hz — i.e. the stage shows
 *    hz/PACKET_SLOW departures per second while the PRINTED Hz carries
 *    the real rate; the convoys tile the lap EXACTLY (count·period ==
 *    PACKET_LAP_S, no restart seam), the image:command counts equal
 *    the real 30:20 ratio at every instant, packetPhase is a pure
 *    function of (stepT, stepDur, i, hz) equal to an independent
 *    recompute over a t-grid, stays in [0,1), is lap-periodic
 *    (seamless loop restart), and at stepT=0 the packets sit EVENLY
 *    spaced (the stream is already full — nothing pops in).
 * B. HZ LABEL TRUTH: every printed Hz label — scene labels AND loop
 *    texts, Arabic AND English — parses to exactly ROS_HZ's value
 *    (٣٠/30 → 30, ٢٠/20 → 20, ٥٠/50 → 50). The honesty clause stands
 *    in both langs: the note says the DRAWING runs slower (en
 *    "slower" / ar "أبطأ"), so the stage slowdown is disclosed.
 * C. WORLD TRUTH (the step-4 sim/metal pair): the metre grid is exact
 *    (world/cell integers), the obstacle cell sits inside the world,
 *    the robot pose is inside the world, and the kit's own
 *    footprintInOccupied proves the parked chassis clears the obstacle
 *    (with a positive control AT the obstacle — a law that cannot fail
 *    is not a law). ONE fitView scale: the recomputed fit equals the
 *    scene's ROS_FIT, both column views share that one pxPerM, and
 *    they differ by a pure translation of the box placements
 *    (composition, never a second scale).
 * D. STEP CLOCK == CONTENT: the scene's TOPICS_DUR/FLOW_DUR equal the
 *    course yaml's duration for the topics/flow steps in BOTH langs
 *    (the packet phases run on the player's clock — a mismatch would
 *    desync the convoy from the step).
 * E. PHONE 390 (the authored composition, the accepted D8 pattern):
 *    the mobile file exists, renders the 390×680 Scene, draws its
 *    pipes from the SAME TopicPipe engine and its robot from rb-kit
 *    (one engine, one kit), and NOTHING it authors renders under
 *    12 u (≈ 11 px at the 358 px render — the ORDERS label floor);
 *    every literal layout coordinate stays inside the 390×680 arena,
 *    and the desktop scene owns the SSR-safe narrow branch.
 * F. FILE BUDGET: every rb-ros file ≤ 400 lines (wc -l semantics).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  ROS_HZ, PACKET_SLOW, PACKET_LAP_S, packetPeriodS, packetCount, packetPhase,
  TOPICS_DUR, FLOW_DUR,
} from "../../src/components/animations/robotics/rb-ros-kit.tsx";
import { RB_ROS_SCENE_LABELS } from "../../src/components/animations/robotics/rb-ros-scene-labels.ts";
import { RB_ROS_LOOP_TEXTS } from "../../src/components/animations/ambient/robotics/rb-ros-loop-texts.ts";
import {
  WORLD_W, WORLD_H, CELL_M, OBS_CELL, ROBOT_POSE,
  SIM_BOX, METAL_BOX, BOX_W, BOX_H, ROS_FIT, VIEW_SIM, VIEW_METAL,
} from "../../src/components/animations/robotics/rb-ros-scene.tsx";
import {
  M_DRIVER_X, M_TF_X, M_TF_CHIP_X, M_TF_NODE_HALF, M_TF2_X, M_TF_HZ_X,
} from "../../src/components/animations/robotics/rb-ros-scene-mobile.tsx";
import { footprintInOccupied } from "../../src/components/animations/robotics/rb-kit/geometry.ts";
import { fitView } from "../../src/components/animations/robotics/rb-kit/units.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const frac = (v) => v - Math.floor(v);

/* ============================================================
   A. PACKET ENGINE — real math, independent recompute
   ============================================================ */

for (const hz of [ROS_HZ.image, ROS_HZ.cmdVel, ROS_HZ.tf]) {
  ok(`period(${hz} Hz) == PACKET_SLOW/hz (${PACKET_SLOW}/${hz})`, near(packetPeriodS(hz), PACKET_SLOW / hz));
  ok(`stage rate for ${hz} Hz is ${hz}/PACKET_SLOW departures per second (the honest slowdown)`,
    near(packetPeriodS(hz) * (hz / PACKET_SLOW), 1));
}

/* the convoys tile the lap exactly — no restart seam on either pipe */
for (const hz of [ROS_HZ.image, ROS_HZ.cmdVel, ROS_HZ.tf]) {
  const n = Math.round(PACKET_LAP_S * hz / PACKET_SLOW);
  ok(`${hz} Hz admits an integer convoy on the lap (${n} packets)`, Number.isInteger(n) && n > 0);
  strictEq(`packetCount(${hz}) == lap/period recomputed`, packetCount(hz), n);
  ok(`${hz} Hz convoy tiles the lap exactly (count·period == lap)`, near(packetCount(hz) * packetPeriodS(hz), PACKET_LAP_S));
}
strictEq("the image convoy is 3 packets", packetCount(ROS_HZ.image), 3);
strictEq("the command convoy is 2 packets", packetCount(ROS_HZ.cmdVel), 2);
ok("the drawn ratio equals the real 30:20 ratio at every instant",
  near(packetCount(ROS_HZ.image) / packetCount(ROS_HZ.cmdVel), ROS_HZ.image / ROS_HZ.cmdVel));

/* packetPhase == an independent reimplementation over a grid */
function phaseIndependent(stepT, stepDur, i, hz) {
  const t = clamp01(stepT) * stepDur;
  return frac((t - i * (PACKET_SLOW / hz)) / PACKET_LAP_S);
}
{
  let checked = 0;
  let inRange = true;
  let periodic = true;
  let matches = true;
  for (let k = 0; k <= 100; k++) {
    const stepT = k / 100;
    for (const dur of [TOPICS_DUR, FLOW_DUR]) {
      for (const hz of [ROS_HZ.image, ROS_HZ.cmdVel]) {
        for (let i = 0; i < packetCount(hz); i++) {
          const p = packetPhase(stepT, dur, i, hz);
          if (!(p >= 0 && p < 1)) inRange = false;
          if (!near(p, phaseIndependent(stepT, dur, i, hz))) matches = false;
          /* lap-periodic: phase at t + one lap of stage time == phase(t)
             — the convoy restarts seamlessly (the loop law) */
          const pShift = frac((clamp01(stepT) * dur + PACKET_LAP_S - i * (PACKET_SLOW / hz)) / PACKET_LAP_S);
          if (!near(pShift, p)) periodic = false;
          checked++;
        }
      }
    }
  }
  ok(`packetPhase checked at ${checked} grid points`, checked === 1010);
  ok("packetPhase stays in [0, 1)", inRange);
  ok("packetPhase == the independent recompute everywhere (pure in stepT)", matches);
  ok("packetPhase is lap-periodic (the convoy restarts seamlessly)", periodic);
}

/* at stepT = 0 the stream is already full: packets sit EVENLY spaced
   (departure interval period/lap of the span — nothing pops in) */
{
  for (const [hz, span] of [[ROS_HZ.image, 1], [ROS_HZ.cmdVel, 1]]) {
    const phases = Array.from({ length: packetCount(hz) }, (_, i) => packetPhase(0, TOPICS_DUR, i, hz)).sort((a, b) => a - b);
    const step = 1 / packetCount(hz);
    for (let i = 1; i < phases.length; i++) {
      ok(`${hz} Hz convoy evenly spaced at stepT=0 (gap ${i})`, near(phases[i] - phases[i - 1], step, 1e-9));
    }
    ok(`${hz} Hz convoy wraps the lap evenly (last→first + 1)`, near(phases[0] + 1 - phases[phases.length - 1], step, 1e-9));
    void span;
  }
}

/* ============================================================
   B. HZ LABEL TRUTH — printed numbers == module truth, both langs
   ============================================================ */

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
function parseHz(s) {
  const digits = [...s].map((ch) => {
    const ar = AR_DIGITS.indexOf(ch);
    if (ar >= 0) return String(ar);
    return /[0-9]/.test(ch) ? ch : "";
  }).join("");
  const m = digits.match(/\d+/);
  return m ? Number(m[0]) : NaN;
}

for (const lang of ["ar", "en"]) {
  const L = RB_ROS_SCENE_LABELS[lang];
  strictEq(`scene labels ${lang}: hzImage parses to ROS_HZ.image`, parseHz(L.hzImage), ROS_HZ.image);
  strictEq(`scene labels ${lang}: hzCmd parses to ROS_HZ.cmdVel`, parseHz(L.hzCmd), ROS_HZ.cmdVel);
  strictEq(`scene labels ${lang}: hzTf parses to ROS_HZ.tf`, parseHz(L.hzTf), ROS_HZ.tf);
  const T = RB_ROS_LOOP_TEXTS[lang];
  strictEq(`loop texts ${lang}: hzImage parses to ROS_HZ.image`, parseHz(T.hzImage), ROS_HZ.image);
  strictEq(`loop texts ${lang}: hzCmd parses to ROS_HZ.cmdVel`, parseHz(T.hzCmd), ROS_HZ.cmdVel);
  ok(`scene labels ${lang}: the rate note discloses the stage slowdown`,
    lang === "en" ? L.rateNote.includes("slower") : L.rateNote.includes("أبطأ"));
}

/* ============================================================
   C. WORLD TRUTH — grid, obstacle, footprint, ONE fitView scale
   ============================================================ */

const cols = Math.round(WORLD_W / CELL_M);
const rows = Math.round(WORLD_H / CELL_M);
ok("the metre grid is exact (world/cell are near-integers)",
  near(WORLD_W / CELL_M, cols, 1e-9) && near(WORLD_H / CELL_M, rows, 1e-9) && cols === 8 && rows === 3);
ok("the obstacle cell sits inside the world",
  OBS_CELL.c >= 0 && OBS_CELL.c < cols && OBS_CELL.r >= 0 && OBS_CELL.r < rows);
ok("the robot pose sits inside the world",
  ROBOT_POSE.x > 0 && ROBOT_POSE.x < WORLD_W && ROBOT_POSE.y > 0 && ROBOT_POSE.y < WORLD_H);

/* the kit's own law: the parked chassis clears the obstacle cell.
   Disc radius = the chassis half-diagonal (0.40 × 0.30 m body) —
   contains the rotated rect at any heading. */
const chassisR = Math.hypot(0.4, 0.3) / 2;
const cells = Array.from({ length: cols * rows }, () => 0);
cells[OBS_CELL.r * cols + OBS_CELL.c] = 2;
const yard = { cells, cols, rows, res: CELL_M, origin: { x: 0, y: 0 } };
strictEq("the parked chassis clears the obstacle (kit footprintInOccupied)",
  footprintInOccupied({ x: ROBOT_POSE.x, y: ROBOT_POSE.y }, chassisR, yard), null);
/* positive control: the same law MUST fire at the obstacle centre */
const hit = footprintInOccupied(
  { x: (OBS_CELL.c + 0.5) * CELL_M, y: (OBS_CELL.r + 0.5) * CELL_M }, chassisR, yard);
ok("positive control: the detector fires at the obstacle centre (a law that can fail)",
  hit !== null && hit.col === OBS_CELL.c && hit.row === OBS_CELL.r);

/* ONE fitView scale; the columns differ by translation only */
{
  const refit = fitView({ minX: 0, minY: 0, maxX: WORLD_W, maxY: WORLD_H }, BOX_W, BOX_H, 12);
  ok("ROS_FIT == recomputed fitView(world, box, 12) (derived, never hand-placed)",
    near(ROS_FIT.pxPerM, refit.pxPerM) && near(ROS_FIT.origin.x, refit.origin.x) && near(ROS_FIT.origin.y, refit.origin.y));
  ok("ONE scale across the scene: both column views share ROS_FIT.pxPerM",
    near(VIEW_SIM.pxPerM, ROS_FIT.pxPerM) && near(VIEW_METAL.pxPerM, ROS_FIT.pxPerM));
  ok("the columns are a pure translation (composition, never a second scale)",
    near(VIEW_METAL.origin.x - VIEW_SIM.origin.x, METAL_BOX.cx - SIM_BOX.cx)
    && near(VIEW_METAL.origin.y - VIEW_SIM.origin.y, METAL_BOX.cy - SIM_BOX.cy));
}

/* ============================================================
   D. STEP CLOCK == CONTENT (the yaml the player actually runs)
   ============================================================ */

{
  const yaml = readFileSync(join(ROOT, "courses/robotics/concepts/rb-ros/content.yaml"), "utf8");
  const durOf = (id) => [...yaml.matchAll(new RegExp(`id: ${id}\\n(?:[\\s\\S]{0,400}?)duration: (\\d+)`, "g"))].map((m) => Number(m[1]));
  const topics = durOf("topics");
  const flow = durOf("flow");
  ok(`yaml carries the topics duration for both langs (${topics.join(", ")})`, topics.length === 2);
  ok(`yaml carries the flow duration for both langs (${flow.join(", ")})`, flow.length === 2);
  for (const d of topics) strictEq(`yaml topics duration == TOPICS_DUR`, d, TOPICS_DUR);
  for (const d of flow) strictEq(`yaml flow duration == FLOW_DUR`, d, FLOW_DUR);
}

/* ============================================================
   E. PHONE 390 — the authored composition (the D8 pattern)
   ============================================================ */

const M_PATH = join(ROOT, "src/components/animations/robotics/rb-ros-scene-mobile.tsx");
const msrc = readFileSync(M_PATH, "utf8");
ok("the mobile composition renders the 390×228 band (the FL65-RBFIT phone-fit contract; the old 390×680 portrait left with the rb-ik 6b578a8d band pattern — w0b, the scene owner)",
  msrc.includes('viewBox="0 0 390 228"'));
ok("the phone pipes are the SAME TopicPipe engine (one engine, no copy)",
  msrc.includes("TopicPipe") && msrc.includes('from "./rb-ros-kit"'));
ok("the phone robot is the rb-kit MobileRobotGlyph (one kit)",
  msrc.includes("MobileRobotGlyph") && msrc.includes('from "./rb-kit"'));
{
  const sizes = [...msrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...msrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
}
{
  /* every literal layout coordinate inside the 390×680 arena */
  const xs = [...msrc.matchAll(/(?:^|[^.\w])x=\{(\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...msrc.matchAll(/(?:^|[^.\w])y=\{(\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..680`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 680));
}
{
  const scene = readFileSync(join(ROOT, "src/components/animations/robotics/rb-ros-scene.tsx"), "utf8");
  ok("the desktop scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
    scene.includes("useNarrowViewport(640)"));
  ok("the branch hands the phone to the authored composition",
    scene.includes("RbRosMobileScene"));
}

/* ORDERS 10:43 (L6, "check rb-ros while you are there"): EN labels
   carry no Arabic-Indic digits — the printed numbers stay Latin in EN */
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(RB_ROS_SCENE_LABELS.en)) {
    ok(`rb-ros EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
  for (const [name, T] of Object.entries(RB_ROS_LOOP_TEXTS.en)) {
    ok(`rb-ros EN loop text ${name} carries no Arabic-Indic digits`, noArabicDigits(T));
  }
}

/* ORDERS 10:19 fixes 1+2, CI-pinned: the wheel belongs to /driver, the
   TF chain is centred, the tf2 + rate pills ride the tree's span.
   2026-10-30 w1: the icon follows w8's accepted rename WheelGlyph →
   NodeWheelIcon (7813d94 — byte-identical drawing, name-only change for
   the §8.2 rb-kit-only law); the pinned meaning is unchanged: the wheel
   icon still rides M_DRIVER_X inside the /driver column. */
{
  strictEq("the wheel column IS the /driver column (one M_DRIVER_X)", M_DRIVER_X, 298);
  const wheelUses = (msrc.match(/M_DRIVER_X/g) ?? []).length;
  ok(`M_DRIVER_X drives both the /driver chip and its wheel (${wheelUses} uses)`,
    wheelUses >= 2 && /NodeWheelIcon x=\{M_DRIVER_X\}/.test(msrc));
  strictEq("the TF chain is centred on the composition centre", M_TF_X, 195);
  ok("the tf2 + rate pills ride INSIDE the tree's span (anchored, not floating)",
    M_TF2_X >= M_TF_X - M_TF_NODE_HALF && M_TF2_X <= M_TF_X + M_TF_NODE_HALF
    && M_TF_HZ_X >= M_TF_X - M_TF_NODE_HALF && M_TF_HZ_X <= M_TF_X + M_TF_NODE_HALF);
  /* The widest transform chip (EN "base → camera", 16 px / 500) measures
     about 128 u, so its half is 64: the lane minus that half must clear the
     node's right edge by >= 4 u. The old ">= 100 from the centre" let the
     chips sit 13 u over the world/base nodes on the 390 phone. */
  ok("the transform chips' lane clears the node column (no bbox overlap)",
    M_TF_CHIP_X - 64 >= M_TF_X + M_TF_NODE_HALF + 4);
}

/* ============================================================
   F. FILE BUDGET — every rb-ros file ≤ 400 lines
   ============================================================ */

for (const f of [
  "rb-ros-kit.tsx", "rb-ros-scene.tsx", "rb-ros-scene-tf.tsx",
  "rb-ros-scene-mobile.tsx", "rb-ros-scene-labels.ts",
]) {
  const p = join(ROOT, "src/components/animations/robotics", f);
  const s = readFileSync(p, "utf8");
  const n = s.endsWith("\n") ? s.split("\n").length - 1 : s.split("\n").length;
  ok(`rb-ros file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
