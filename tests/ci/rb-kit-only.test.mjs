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
 * never was a definition). */
const ALLOWED = [
  { file: "src/components/animations/ambient/robotics/rb-planning-loop.tsx", name: "RobotGlyph", reason: "byte-identical twin of the planning loop robot; w1's lane is ACTIVE (rb-localization/slam/planning) — move assigned to w1, not this law lane", owner: "w1" },
  { file: "src/components/animations/ambient/robotics/rb-localization-loop.tsx", name: "RobotGlyph", reason: "byte-identical twin of the localization loop robot; w1's lane is ACTIVE — move assigned to w1", owner: "w1" },
  { file: "src/components/animations/ambient/robotics/rb-slam-loop-parts.tsx", name: "Rover", reason: "SMIL-driven rover mirrored from the kit construction inside <animate> structure; w1's lane is ACTIVE — move assigned to w1", owner: "w1" },
  { file: "src/components/animations/ambient/robotics/rb-sensors-loop-rover.tsx", name: "Rover", reason: "SMIL rig split-file rover, dims from rb-sensors-loop-samples; move = parametrise dims through the kit; owner g2 (rb-sensors) next round", owner: "g2" },
  { file: "src/components/animations/robotics/rb-ros-kit.tsx", name: "WheelGlyph", reason: "ROS graph NODE icon (driver-node wheel), self-documented as not a robot; g2's rb-ros lane is OPEN — g2 decides icon vs kit", owner: "g2" },
  { file: "src/components/animations/robotics/rb-see-think-act-kit.tsx", name: "ActMotorGlyph", anchor: "ActMotorGlyph", reason: "actuation-node icon, self-documented as not a robot; w5's rb-see-think-act lane is OPEN", owner: "w5" },
  { file: "src/components/animations/robotics/rb-actuators-scene-motors.tsx", name: "CutawayServo", reason: "teaching cutaway panel mixing shared Lbl text with hardware; kit must not import shared (its own barrel law) — pure-drawing extraction is lead/g2 debt", owner: "lead" },
  { file: "src/components/animations/robotics/rb-actuators-scene-motors.tsx", name: "CutawayStepper", reason: "same Lbl-mixed teaching panel — lead/g2 debt", owner: "lead" },
  { file: "src/components/animations/robotics/rb-actuators-scene-motors.tsx", name: "StepperDial", reason: "same Lbl-mixed teaching panel — lead/g2 debt", owner: "lead" },
  { file: "src/components/animations/robotics/rb-actuators-scene-motors.tsx", name: "MagStep", reason: "same Lbl-mixed teaching panel — lead/g2 debt", owner: "lead" },
  { file: "src/components/animations/robotics/rb-actuators-scene.tsx", name: "WheelSpokes", anchor: "pol(cx, 430, 13, a)", reason: "raw spoke lines augmenting the KIT's wheels at the R5 view, pixel-tied to the kit axle positions — needs a kit-side aug API; lead/g2 debt", owner: "lead" },
  { file: "src/components/animations/robotics/rb-actuators-scene-mobile.tsx", name: "WheelSpokes", anchor: "spokes at the kit's axles", reason: "phone twin of the spoke augmentation — lead/g2 debt", owner: "lead" },
  { file: "src/components/animations/robotics/rb-vision-scene.tsx", name: "VisionArmPose", anchor: "Bearing x={BASE.x}", reason: "2R arm pose JSX depends on shared Bearing joint discs; kit cannot import shared — move needs Bearing in kit or a parametrised disc; owner g2 (rb-vision is done, next g2 round)", owner: "g2" },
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
strictEq("allowlist ratchet (shrink only)", ALLOWED.length, 13);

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
