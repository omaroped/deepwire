/* RB2 integration — wire the 13 bespoke robotics scenes + loops into the
 * course packages, add the adr-lite escape hatch per concept, and remove
 * the stale archetype graph/labels modules + the dead pre-rebuild ambient
 * loops. Run: node scripts/rb2-integrate.mjs  (idempotent)
 * Orchestrator script — part of the RB2 wave (see worklog RB2-MAIN). */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url"; /* L17: fileURLToPath, not .pathname — %20-safe */

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONCEPTS = path.join(ROOT, "courses/robotics/concepts");
const ROB = "src/components/animations/robotics";
const AMB = "src/components/animations/ambient/robotics";

/* id → [Cap, brief section] */
const MAP = [
  ["rb-actuators", "RbActuators", "5.4"],
  ["rb-ai", "RbAi", "5.12"],
  ["rb-frames", "RbFrames", "5.8"],
  ["rb-fsm", "RbFsm", "5.2"],
  ["rb-ik", "RbIk", "5.7"],
  ["rb-kinematics", "RbKinematics", "5.6"],
  ["rb-pid", "RbPid", "5.1"],
  ["rb-planning", "RbPlanning", "5.10"],
  ["rb-ros", "RbRos", "5.3"],
  ["rb-safety", "RbSafety", "5.13"],
  ["rb-sensors", "RbSensors", "5.5"],
  ["rb-slam", "RbSlam", "5.9"],
  ["rb-vision", "RbVision", "5.11"],
];
const ID_UP = (id) => id.replace("rb-", "").toUpperCase();

const sceneYaml = (id, cap) => `concept: ${id}
bespoke: robotics/${id}-scene
guidedExport: ${cap}Scene
labels:
  module: robotics/${id}-scene-labels
  export: RB_${ID_UP(id)}_SCENE_LABELS
loop:
  module: ambient/robotics/${id}-loop
  export: ${cap}Loop
  desc:
    module: ambient/robotics/${id}-loop-texts
    export: RB_${ID_UP(id)}_LOOP_LABELS
`;

const adrLite = (id, sec) => `# ADR-lite — bespoke guided scene + ambient loop for ${id}

Decision: ${id} carries a bespoke scene module (${ROB}/${id}-scene.tsx) and a
bespoke ambient loop (${AMB}/${id}-loop.tsx) instead of a Q7.5 scene
archetype.

Context: Omar's directive (2026-10-17) — rebuild the robotics visuals at
networking-section quality: precise concepts "written and drawn", animated
step choreography matching every narration beat, zero text overlap, and a
12 s ambient loop per concept (docs/plan/anim-specs/rb2-master-brief.md
§${sec}). The archetype skeletons render bare ids without the choreography
the course narrations promise, so the Q7.5 door cannot serve this course.

Consequences: the archetype grandfather list stays frozen — this file is
the sanctioned escape hatch (docs/adding-a-concept.md). The scene and loop
live under the same laws as every bespoke module: ≤390 lines, framer-only
guided scenes (zero SMIL), engine-only SMIL loops phase-locked to 12 s,
AR-truth label modules, deterministic motion.
`;

let written = 0;
let deleted = 0;
for (const [id, cap, sec] of MAP) {
  const dir = path.join(CONCEPTS, id);
  if (!fs.existsSync(dir)) throw new Error(`missing concept dir ${id}`);
  /* scene.yaml: verify the old pointer form exists before overwriting */
  const sy = path.join(dir, "scene.yaml");
  if (!fs.existsSync(sy)) throw new Error(`missing scene.yaml for ${id}`);
  fs.writeFileSync(sy, sceneYaml(id, cap));
  written++;
  /* adr-lite escape hatch */
  fs.writeFileSync(path.join(dir, "adr-lite.md"), adrLite(id, sec));
  written++;
  /* stale archetype data modules (only if orphaned by the rewrite) */
  for (const suffix of ["-graph.ts", "-labels.ts"]) {
    const f = path.join(ROOT, ROB, `${id}${suffix}`);
    if (fs.existsSync(f)) {
      const src = fs.readFileSync(f, "utf8");
      /* never delete a module another live module imports (labels for the
         two kept bespoke scenes live in -scene-labels files, so a plain
         name check against src/ is enough) */
      const name = path.basename(f, ".ts");
      const refs = [];
      for (const rel of ["src", "tests", "scripts"]) {
        const out = execSync(
          `rg -l "${name}" ${rel} || true`, { cwd: ROOT, encoding: "utf8" },
        );
        for (const line of out.split("\n")) {
          if (line && !line.includes(`${ROB}/${name}`)) refs.push(line);
        }
      }
      if (refs.length === 0) {
        fs.rmSync(f);
        deleted++;
      } else {
        console.log(`KEEP ${id}${suffix} — referenced by:\n  ${refs.join("\n  ")}`);
      }
    }
  }
}

/* dead pre-rebuild ambient loops (old robotics batch, concepts deleted) */
const DEAD = [
  "architectures", "cognition", "distributed", "industrial", "laws",
  "middleware", "origins", "perception", "questions", "scaling",
  "service", "timeline", "transparency",
];
for (const d of DEAD) {
  for (const suffix of ["-loop.tsx", "-loop-texts.ts"]) {
    const f = path.join(ROOT, AMB, `rb-${d}${suffix}`);
    if (fs.existsSync(f)) {
      const name = `rb-${d}${suffix.replace(".tsx", "").replace(".ts", "")}`;
      const out = execSync(
        `rg -l "rb-${d}-loop" src tests scripts || true`, { cwd: ROOT, encoding: "utf8" },
      );
      const refs = out.split("\n").filter(
        (l) => l && !l.includes(`ambient/robotics/rb-${d}-loop`),
      );
      if (refs.length === 0) {
        fs.rmSync(f);
        deleted++;
      } else {
        console.log(`KEEP rb-${d}${suffix} — referenced by:\n  ${refs.join("\n  ")}`);
      }
    }
  }
}

console.log(`scene.yaml + adr-lite written: ${written} files; deleted: ${deleted} stale files`);
