/**
 * LAW — FINISH-LINE §8: "The rb-kit is the only robot drawing code.
 * There are no copies inside concepts."
 *
 * Owner: w8 (docs/team/claims/CODE-w8.md). RED FIRST: this test failed on
 * origin/dev with 15 offenders (docs/evidence/D/CODE/law-a-red.txt) before the
 * fix commits. Never weaken: the only allowed future edits are ADDING strictness
 * (new banned names, shrinking ALLOWED).
 *
 * What it enforces, outside src/components/animations/robotics/rb-kit/:
 *   A. no robot-drawing component definitions: function/const named
 *      *RobotGlyph / *ArmGlyph / MobileRobot* / WheelGlyph / SpinWheel /
 *      ServoArm / ScriptArm / MiniTaskGlyph / Rover (the exact names of the
 *      historical copies — any NEW copy with these names fails);
 *   B. no robot FK/IK point-math definitions (fk, fk2, solveIK,
 *      forwardKinematics) — the kit's fk.ts / ik.ts are the only FK/IK;
 *   C. no smuggled drawing vectors inside robotics scenes: <image, <use,
 *      <canvas, getContext(, dangerouslySetInnerHTML (<defs stays legal —
 *      the repo uses it for fence hatches / SMIL clipPaths);
 *   D. the rb-kit barrel still exports the shared kit API;
 *   E. ALLOWED ratchet: every remaining historical offender is listed below
 *      with file + name + reason + owner. The list may SHRINK, never grow.
 *      Deleting an ALLOWED file without removing its entry also fails.
 *
 * Calibration vs the real tree (sub-agent scan, 2026-10-30): raw SVG shapes are
 * the repo's normal for diagram chrome (cards, pills, plots, rays) — only ROBOT
 * bodies/arms/wheels/joints and FK math are kit-owned. shadcn ui *Link and
 * non-robot glyphs (WorkerGlyph, MugGlyph, CamGlyph, node icons listed in
 * ALLOWED) are not robot drawing.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { ok, strictEq, failures } from "./assert.mjs";

const HERE = import.meta.dirname;
const ROOT = join(HERE, "..", "..");
const KIT = join(ROOT, "src/components/animations/robotics/rb-kit");
const ROBOTICS = join(ROOT, "src/components/animations/robotics");
const AMBIENT_ROBOTICS = join(ROOT, "src/components/animations/ambient/robotics");

function listFiles(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) listFiles(p, acc);
    else if (/\.(tsx|ts)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

/* ---------- D. the kit barrel still exports the shared API ---------- */
const barrel = readFileSync(join(KIT, "index.ts"), "utf8");
for (const name of [
  "ArmGlyph", "MobileRobotGlyph", "AxisTriad", "World", "OccupancyGrid",
  "covarianceToEllipse", "fk2Points", "solveIK2", "clampQ1", "fk", "Q1_LIMIT",
  "reachAnnulus", "arDigits", "fitView", "fmtAngle", "fmtLen", "makeView", "q2", "rot",
]) {
  ok(`§D ${name}: rb-kit barrel must still export ${name}`, barrel.includes(name));
}

/* ---------- A + B + C: scan everything robot-adjacent outside rb-kit/ ---------- */
const BANNED_DEF =
  /(?:function|const)\s+([A-Za-z0-9_]*(?:RobotGlyph|ArmGlyph|MobileRobot[A-Za-z0-9_]*|WheelGlyph|SpinWheel|ServoArm|ScriptArm|MiniTaskGlyph)|Rover)\b/;
const FK_DEF = /(?:function|const)\s+(?:fk2?|solveIK2?|forwardKinematics[A-Za-z0-9_]*)\b/;
const SMUGGLED = /<image\b|<use\b|<canvas\b|getContext\s*\(|dangerouslySetInnerHTML/;

/* Historical offenders the owning lane still has to move (ratchet: shrink only).
 * Each entry: file relative to ROOT, name, reason, owner, anchor (a string that
 * must still exist in the file — for entries whose banned-name def is gone or
 * never was a definition).
 *
 * Retired 2026-11-01 per ORDERS 02:20 (drive the list to 0 with the owners;
 * w8 does each move, owner messaged first, one entry per commit, push each):
 *   - rb-planning-loop.tsx RobotGlyph: drawing verbatim into
 *     rb-kit/loop-rovers.tsx as LoopRobotGlyph (scene passes its samples'
 *     CH_W/CH_H/ACC; kit imports nothing shared); owner w1 messaged
 *     (msgs/20261101T0230Z-w8-to-w1.md). 8 → 7.
 *   - rb-localization-loop.tsx RobotGlyph: the byte-identical twin — same
 *     kit LoopRobotGlyph, both usage sites (robot-a + robot-b); same msg. 7 → 6.
 *   - rb-slam-loop-parts.tsx Rover: drawing verbatim into the kit's
 *     LoopRover (dims + palette as props, the puck tick line x2 as the one
 *     parametrisation); rb-slam-loop.tsx renders it with the same consts.
 *     Same msg. 6 → 5.
 *   - rb-sensors-loop-rover.tsx Rover: same kit LoopRover (owner g2 RETIRED —
 *     Director messaged first, msgs/20261101T0250Z-w8-to-director.md); the
 *     puck-tick expression stays scene-side as the tickX2 prop. 5 → 4.
 *   - rb-see-think-act-kit.tsx ActMotorGlyph: drawing VERBATIM into
 *     rb-kit/actuator-glyphs.tsx as ActMotorIcon (ACT as a prop; renamed per
 *     the WheelGlyph→NodeWheelIcon precedent); w5 messaged
 *     (msgs/20261101T0310Z-w8-to-w5.md). 4 → 3.
 *   - rb-actuators-scene.tsx WheelSpokes: the kit-side aug API landed
 *     (rb-kit/wheel-glyphs.tsx WheelSpokes — view + cy/r/strokeWidth props,
 *     the kit's own pol + view math); scene composes it at the same axles.
 *     Lead messaged with the rovers. 3 → 2.
 *   - rb-actuators-scene-mobile.tsx WheelSpokes: the phone twin rides the
 *     same kit aug (cy 190, r 9, strokeWidth 2). Same msg. 2 → 1.
 *   - rb-vision-scene.tsx VisionArmPose: the pose JSX verbatim into
 *     rb-kit/vision-arm.tsx (file now .tsx) with the kit's own JointDisc —
 *     geometry byte-identical to the shared Bearing's passive variant, so
 *     the kit still imports nothing shared. Owner g2 RETIRED; Director
 *     messaged first (msgs/20261101T0250Z-w8-to-director.md). 1 → 0.
 *     THE ALLOWED LIST IS EMPTY — every robot drawing lives in rb-kit.
 *
 * Retired 2026-10-30 per ORDERS 06:15 task 2 (owner gone or free — w8 did the
 * debt, list SHRANK 13 → 8, never grows):
 *   - rb-ros-kit.tsx WheelGlyph: ROS graph DRIVER-NODE icon, never robot drawing
 *     — renamed NodeWheelIcon (drawing byte-identical); entry dead.
 *   - rb-actuators-scene-motors.tsx CutawayServo/CutawayStepper/StepperDial/
 *     MagStep: drawing moved verbatim into rb-kit/actuator-glyphs.tsx; the
 *     scene keeps only the N/S shared-Lbl composition (kit cannot import
 *     shared). grep proof in docs/evidence/D/CODE/ratchet-retire-grep-proof.txt.
 *   - w1 (loop rovers ×3) and w5 (ActMotorGlyph) were ASKED FIRST per the same
 *     order (docs/team/msgs/20261030T0528Z-w8-to-w1.md / -w8-to-w5.md); their
 *     entries stay until they say otherwise. */
const ALLOWED = [
];

const scanFiles = [...listFiles(ROBOTICS), ...listFiles(AMBIENT_ROBOTICS)]
  .filter((p) => !p.startsWith(KIT + "/"));

for (const f of scanFiles) {
  const rel = relative(ROOT, f).replaceAll("\\", "/");
  const src = readFileSync(f, "utf8");
  const defHit = src.match(BANNED_DEF);
  if (defHit) {
    const allowedHere = ALLOWED.filter((a) => a.file === rel);
    // suppression is per-NAME: the matched definition must itself be the allowed one
    const stillThere = allowedHere.some((a) => a.name === defHit[1] && src.includes(a.anchor ?? a.name));
    if (!(allowedHere.length > 0 && stillThere)) {
      ok(`${rel}: defines robot drawing "${defHit[1]}" outside rb-kit (§8)`, false);
    }
  } else {
    // no banned definition in this file → every ALLOWED entry must still be anchored
    for (const a of ALLOWED.filter((x) => x.file === rel)) {
      ok(`§E ${rel}: ALLOWED entry is stale — "${a.anchor ?? a.name}" is gone, shrink the list`, src.includes(a.anchor ?? a.name));
    }
  }
  ok(`${rel}: defines FK/IK point math outside rb-kit — import fk/fk2Points/solveIK2 (§8)`, !FK_DEF.test(src));
  ok(`${rel}: smuggled drawing vector (<image/<use/<canvas/getContext/dangerouslySetInnerHTML) inside a robotics scene (§8)`, !SMUGGLED.test(src));
}

// the ratchet itself: the ALLOWED list must not have grown past this committed size
// (13 at birth a7516844 → 8 after the ORDERS 06:15 retire; shrink-only)
strictEq("allowlist ratchet (shrink only)", ALLOWED.length, 0);

// no ALLOWED entry may point at a file that no longer exists
for (const a of ALLOWED) {
  ok(`§E ALLOWED entry points at a missing file: ${a.file}`, existsSync(join(ROOT, a.file)));
}

/* ---------- verdict ---------- */
const n = failures();
console.log(`rb-kit-only: ${scanFiles.length} files scanned · allowlist ${ALLOWED.length}`);
if (n > 0) {
  console.error(`rb-kit-only: ✗ ${n} failure(s) — robot drawing outside rb-kit`);
  process.exit(1);
}
console.log("rb-kit-only: ✓ rb-kit is the only robot drawing code");
process.exit(0);
