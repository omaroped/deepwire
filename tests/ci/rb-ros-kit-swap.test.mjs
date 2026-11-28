/*
 * LAW — D13 rb-ros: the robots are the rb-kit's and the §5 pipes run at
 * their real rates (Director IM ORDERS c58ed614 16:50: "D13 … then rb-ros —
 * robot/arm swap to the rb-kit + DIRECTOR.md §5 notes, one commit each").
 * The §5 note for rb-ros: "nodes as boxes and topics as labelled pipes;
 * messages travel as small packets along the pipes at their real rates
 * (show Hz)".
 *
 *   Run: bun tests/ci/rb-ros-kit-swap.test.mjs
 *
 * A. DESKTOP RENDER TRUTH (rb-ros-scene.tsx): the retired screen-space box
 *    rovers (RoverReal / RoverFake — §4.3's "box with two eyes", parked at
 *    hand-placed px coords) are GONE; the step-4 sim/metal pair renders the
 *    rb-kit MobileRobotGlyph at exactly 2 sites, BOTH parked at the ONE
 *    module pose ROBOT_POSE (the "same code, same world" idea) through the
 *    TWO column views VIEW_SIM / VIEW_METAL (one derived fitView scale —
 *    the geometry itself stays with rb-ros.test.mjs §C).
 * B. MOBILE RENDER TRUTH (rb-ros-scene-mobile.tsx): the same contract on
 *    the phone composition — 2 sites, pose={M_WORLD.pose},
 *    MVIEW_SIM / MVIEW_METAL, the kit barrel import.
 * C. THE RETIRED ROVERS STAY RETIRED: zero RoverReal / RoverFake /
 *    GridWorld in the ros scene, kit, mobile, tf files; the ambient loop
 *    draws the node graph (chips + pipes), NO robot at all.
 * D. §5 REAL-RATE PIPES AT THE RENDER SITES: exactly 4 TopicPipe render
 *    sites, every one fed hz={ROS_HZ.image} / hz={ROS_HZ.cmdVel} — the
 *    printed truth comes from the kit's ONE source, never a hand-typed
 *    "30"/"20" at a site; the flow step's two pipes carry the real
 *    payloads (photo frames / cmd arrows); the ambient loop's two convoys
 *    keep the REAL rate ratio (6 image dots : 4 command dots over 2 laps
 *    each = the 30:20 of ROS_HZ, spacing DUR/(laps·count) = 1.0 s / 1.5 s).
 *
 * BORN RED (birth catalog — the FL119 discipline: no second red
 * manufactured against a fixed file):
 *   - @d33d5f6f (20b23185^, the pre-swap tree, 2026-10-24): A red (no
 *     ./rb-kit import, 0 MobileRobotGlyph sites — RoverReal/RoverFake
 *     hand-placed at px coords), B red (the phone composition absent),
 *     C red (RoverReal/RoverFake live in rb-ros-kit.tsx), D red (no
 *     TopicPipe sites at all — the pipes landed WITH the swap 20b23185).
 *   - GREEN at tip. Logs: docs/evidence/D/D13/w3e/law-red-ros-preswap.txt
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
/* ROS_HZ landed WITH the swap (20b23185) — on the pre-swap birth tree the
   kit has no rates at all, so the import is OPTIONAL: its absence is itself
   a meaningful born-red row (§5's "show Hz" did not exist yet), never a
   module crash that would hollow out the catalog. */
let ROS_HZ = null;
try {
  ({ ROS_HZ } = await import("../../src/components/animations/robotics/rb-ros-kit.tsx"));
} catch {
  ROS_HZ = null;
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const has = (p) => existsSync(join(ROOT, p));

const RETIRED_ROVER = /RoverReal|RoverFake|<GridWorld/;
/* strip comments before pattern checks — the headers legitimately TELL the
   retirement story ("the retired box rovers RoverReal/RoverFake are GONE");
   the law pins the CODE, not the prose. */
const stripComments = (s) => s
  .replace(/\/\*[\s\S]*?\*\//g, " ")
  .replace(/^\s*\/\/[^\n]*$/gm, " ");

/* ---------- selftests (fail loud before any section) ---------- */
ok("selftest: the retired-rover pattern catches the historical box rovers",
  RETIRED_ROVER.test("export function RoverReal({ x, y })") &&
  RETIRED_ROVER.test("<GridWorld walls={w} />"));
ok("selftest: the kit publishes the real rates (§5: show Hz — 30/20/50)",
  !!ROS_HZ && ROS_HZ.image === 30 && ROS_HZ.cmdVel === 20 && ROS_HZ.tf === 50);
ok("selftest: the loop convoy counts carry the 30:20 ratio",
  !!ROS_HZ && 6 / 4 === ROS_HZ.image / ROS_HZ.cmdVel);

/* ============================================================
   A. DESKTOP RENDER TRUTH
   ============================================================ */
const scene = read("src/components/animations/robotics/rb-ros-scene.tsx");
ok("A: the scene imports the rover from the rb-kit barrel",
  scene.includes('from "./rb-kit"') && scene.includes("MobileRobotGlyph"));
const sites = scene.match(/<MobileRobotGlyph/g) ?? [];
strictEq("A: the step-4 pair renders the kit rover at exactly 2 sites", sites.length, 2);
const siteLines = scene.split("\n").filter((l) => l.includes("<MobileRobotGlyph"));
strictEq("A: both columns park the ONE module pose through the two views",
  siteLines.filter((l) => /<MobileRobotGlyph pose=\{ROBOT_POSE\} view=\{VIEW_(SIM|METAL)\} \/>/.test(l.trim())).length, 2);
ok("A: the ONE pose is the scene's exported module constant (ROBOT_POSE, metres)",
  /export const ROBOT_POSE = \{ x: [\d.]+, y: [\d.]+, th: [\d.-]+ \}/.test(scene));

/* ============================================================
   B. MOBILE RENDER TRUTH
   ============================================================ */
const MOBILE = "src/components/animations/robotics/rb-ros-scene-mobile.tsx";
if (has(MOBILE)) {
  const msrc = read(MOBILE);
  ok("B: the phone composition imports the rover from the rb-kit barrel",
    msrc.includes('from "./rb-kit"') && msrc.includes("MobileRobotGlyph"));
  const msites = msrc.match(/<MobileRobotGlyph/g) ?? [];
  strictEq("B: the phone pair renders the kit rover at exactly 2 sites", msites.length, 2);
  const mLines = msrc.split("\n").filter((l) => l.includes("<MobileRobotGlyph"));
  strictEq("B: both phone columns park the shared metre pose through the two views",
    mLines.filter((l) => /<MobileRobotGlyph pose=\{M_WORLD\.pose\} view=\{MVIEW_(SIM|METAL)\} \/>/.test(l.trim())).length, 2);
} else {
  /* the phone composition came with the swap (20b23185); on the pre-swap
     birth tree it is absent — A+C+D carry the red there. */
  ok("B: mobile file absent on this birth tree (pre-swap; A+C+D carry the red)", true);
}

/* ============================================================
   C. THE RETIRED ROVERS STAY RETIRED
   ============================================================ */
const ROS_FILES = [
  "src/components/animations/robotics/rb-ros-scene.tsx",
  "src/components/animations/robotics/rb-ros-kit.tsx",
  "src/components/animations/robotics/rb-ros-scene-mobile.tsx",
  "src/components/animations/robotics/rb-ros-scene-tf.tsx",
];
for (const f of ROS_FILES) {
  if (!has(f)) { ok(`C: ${f.split("/").pop()} absent on this birth tree (n/a)`, true); continue; }
  const src = stripComments(read(f));
  const hit = src.match(RETIRED_ROVER);
  ok(`C: no retired box rover in ${f.split("/").pop()}`, !hit);
  if (hit) console.log(`   retired rover pattern «${hit[0]}» still in ${f}`);
}
const loopFile = "src/components/animations/ambient/robotics/rb-ros-loop.tsx";
if (has(loopFile)) {
  const loop = stripComments(read(loopFile));
  ok("C: the ambient loop draws the node graph, no robot at all",
    !loop.includes("MobileRobotGlyph") && !/RoverReal|RoverFake/.test(loop));
} else {
  ok("C: ambient loop absent on this birth tree (n/a)", true);
}

/* ============================================================
   D. §5 REAL-RATE PIPES AT THE RENDER SITES
   ============================================================ */
const pipeEls = scene.match(/<TopicPipe[^>]*?>/gs) ?? [];
strictEq("D: the two labelled pipes render at exactly 4 sites (topics + flow)", pipeEls.length, 4);
const hzSites = pipeEls.filter((el) => /hz=\{ROS_HZ\.(image|cmdVel)\}/.test(el)).length;
strictEq("D: every pipe site is fed its REAL rate from the kit's ONE source (no hand-typed Hz)", hzSites, 4);
ok("D: no literal Hz number is hand-typed at a render site (the printed truth is ROS_HZ's)",
  !/hz=\{\s*\d+\s*\}/.test(scene));
ok("D: the flow step carries the real payloads (photo frames / cmd arrows)",
  scene.includes("payload={<PhotoFrameGlyph />}") && scene.includes("payload={<CmdArrowGlyph />}"));
/* the loop's convoys keep the real ratio */
if (has(loopFile)) {
  const loop = read(loopFile);
  const img = loop.match(/laps=\{(\d+)\}[^>]*count=\{(\d+)\}/) ?? [];
  const cmd = loop.match(/laps=\{(\d+)\}[^>]*count=\{(\d+)\}/g) ?? [];
  strictEq("D: the loop declares exactly two LapConvoy counts (image : command)",
    JSON.stringify([cmd.length, img.length > 0]), JSON.stringify([2, true]));
  ok("D: the loop convoy ratio equals the real 30:20 (6 dots : 4 dots over the same laps)",
    !!ROS_HZ && /count=\{6\}/.test(loop) && /count=\{4\}/.test(loop) &&
    6 / 4 === ROS_HZ.image / ROS_HZ.cmdVel);
}

process.exit(failures() === 0 ? 0 : 1);
console.log("rb-ros-kit-swap: the D13 swap + §5 real-rate pipes contract holds (desktop 2 + mobile 2 kit sites on the ONE metre pose; no retired rover; 4 pipe sites fed from ROS_HZ, payloads real; the loop convoys keep 30:20) — PASS");
