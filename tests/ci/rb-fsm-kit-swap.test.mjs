/*
 * LAW — D13 rb-fsm: the robot is the rb-kit's and the D17 Latin rows stay
 * retired (Director IM ORDERS c58ed614 16:50: "D13 rb-fsm … robot/arm swap
 * to the rb-kit + DIRECTOR.md §5 notes … Inside rb-fsm, also clear its D17
 * Latin rows (s3 Guard, Interrupt, SICK Safety Laser Scanners; s5 Deadlock)
 * with the Arabic gloss across all three mirrors; the whitelist stays
 * frozen").
 *
 *   Run: bun tests/ci/rb-fsm-kit-swap.test.mjs
 *
 * A. DESKTOP RENDER TRUTH (rb-fsm-scene.tsx): the retired RoverMini box
 *    (a 44×24 px rect on two wheels — §4.3's "box with two eyes") is GONE;
 *    the rover is <MobileRobotGlyph> at exactly the 3 robot-bearing steps
 *    (mission / event / react), every pose a product of the pure module
 *    (missionPose(stepT) / ridePose(stepT).pose / FREEZE) and every render
 *    through the ONE module-scope fitView view (BAND_Y 356 + BAND_H 138,
 *    fit pad 24 — the corridor strip that keeps the route line where the
 *    retired pixel rover drove, 90 px/m: the 0.40 m chassis draws 36 px).
 * B. MOBILE RENDER TRUTH (rb-fsm-scene-mobile-steps.tsx): the SAME
 *    contract on the phone composition — 3 sites, module poses, view={v}
 *    (the per-step fitView windows the FL63 phone-fit redo owns).
 * C. THE RETIRED ROVER STAYS RETIRED: zero RoverMini / RoverReal /
 *    RoverFake / local Rover defs in the fsm scene, mobile, labels, data
 *    files; the ambient loop renders the state map (pills + event chips)
 *    and NO robot at all.
 * D. D17 THREE-MIRROR RETIREMENT (the Director-named rows): in ALL THREE
 *    mirrors — the authoring package (assembleAll), the emitted record
 *    (src/content/robotics/rb-fsm.ts) and the generated registry
 *    (src/generated/content/rb-fsm.ts) — the AR s3 (event) and s5 (loop)
 *    narrations + titles carry NONE of Guard / Interrupt / Deadlock /
 *    Safety Laser Scanners; the accepted gloss sentence
 *    «حساسات الأمان الليزرية مثل SICK» STAYS (SICK is the whitelisted
 *    maker, the English product name is not); the EN mirror KEEPS its
 *    English ("SICK Safety Laser Scanners" — the over-deletion guard);
 *    the three mirrors agree byte-for-byte on those two steps; and the
 *    census whitelist was NOT whitewashed (the retired tokens are still
 *    absent from ar-latin-census's ALLOW — the shrink lives in the text).
 *
 * BORN RED (birth catalog — the FL119 discipline: no second red
 * manufactured against a fixed file, the law's birth record IS the
 * born-red evidence):
 *   - @03a04d8d (72cafbe0^, the pre-swap tree, 2026-10-25): A red (no
 *     ./rb-kit import, 0 MobileRobotGlyph sites — the RoverMini era),
 *     C red (RoverMini ×3), D red (the gloss rows still in the AR mirrors).
 *   - @d74d7f04 (2808a594^, the pre-gloss tree, 2026-11-02): A/B/C green
 *     (w2's swap landed 72cafbe0→0c1c5991), D red (Guard / Interrupt /
 *     Deadlock present in all three mirrors).
 *   - GREEN at tip. Logs: docs/evidence/D/D13/w3e/law-red-*.txt
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import { assembleAll } from "../../src/lib/course-package/assemble.ts";
import { rbFsm as rbFsmEmitted } from "../../src/content/robotics/rb-fsm.ts";
import { rbFsm as rbFsmGenerated } from "../../src/generated/content/rb-fsm.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");

const RETIRED_GLOSS = ["Guard", "Interrupt", "Deadlock", "Safety Laser Scanners"];
const RETIRED_ROVER = /RoverMini|RoverReal|RoverFake|function Rover\b|class Rover\b/;
const ROBOT_BEARING_STEPS = ["mission", "event", "react"];

/* ---------- selftests (fail loud before any section) ---------- */
ok("selftest: the retired-rover pattern catches the historical box rover",
  RETIRED_ROVER.test("function RoverMini() {") && RETIRED_ROVER.test("class Rover {"));
ok("selftest: the retired-gloss tokens are the Director's named rows",
  RETIRED_GLOSS.join("|") === "Guard|Interrupt|Deadlock|Safety Laser Scanners");
ok("selftest: the robot-bearing steps are the module's ids",
  ROBOT_BEARING_STEPS.join(",") === "mission,event,react");

/* ============================================================
   A. DESKTOP RENDER TRUTH
   ============================================================ */
const scene = read("src/components/animations/robotics/rb-fsm-scene.tsx");
ok("A: the scene imports the rover from the rb-kit barrel",
  scene.includes('from "./rb-kit"') && scene.includes("MobileRobotGlyph"));
const sites = scene.match(/<MobileRobotGlyph/g) ?? [];
strictEq("A: the desktop rover renders at exactly the 3 robot-bearing steps", sites.length, 3);
const siteLines = scene.split("\n").filter((l) => l.includes("<MobileRobotGlyph"));
strictEq("A: every desktop render goes through the ONE derived view",
  siteLines.filter((l) => /<MobileRobotGlyph pose=\{(pose|FREEZE)\} view=\{VIEW\} \/>/.test(l.trim())).length, 3);
ok("A: the poses are the pure module's products (missionPose / ridePose / FREEZE)",
  /from "@\/lib\/fsm\/fsm"/.test(scene) && scene.includes("missionPose") &&
  scene.includes("ridePose") && /import \{[^}]*\bFREEZE\b[^}]*\} from "@\/lib\/fsm\/fsm"/s.test(scene));
ok("A: the ONE view is the fitView over the module BOUNDS (pad 24, the corridor strip)",
  /fitView\(BOUNDS, 960, BAND_H, 24\)/.test(scene) &&
  /makeView\(\{ x: _fit\.origin\.x, y: _fit\.origin\.y \+ BAND_Y \}, _fit\.pxPerM\)/.test(scene));
strictEq("A: the corridor strip stays where the accepted composition pinned it (route line y 452)",
  JSON.stringify([scene.match(/const BAND_Y = (\d+)/)?.[1], scene.match(/const BAND_H = (\d+)/)?.[1]]),
  JSON.stringify(["356", "138"]));

/* ============================================================
   B. MOBILE RENDER TRUTH
   ============================================================ */
const MOBILE = "src/components/animations/robotics/rb-fsm-scene-mobile-steps.tsx";
if (existsSync(join(ROOT, MOBILE))) {
  const msrc = read(MOBILE);
  ok("B: the phone composition imports the rover from the rb-kit barrel",
    msrc.includes('from "./rb-kit"') && msrc.includes("MobileRobotGlyph"));
  const msites = msrc.match(/<MobileRobotGlyph/g) ?? [];
  strictEq("B: the phone rover renders at exactly the 3 robot-bearing steps", msites.length, 3);
  const mLines = msrc.split("\n").filter((l) => l.includes("<MobileRobotGlyph"));
  strictEq("B: every phone render rides the step's fitView window",
    mLines.filter((l) => /<MobileRobotGlyph pose=\{(pose|FREEZE)\} view=\{v\} \/>/.test(l.trim())).length, 3);
  ok("B: the phone poses are the pure module's products too",
    /from "@\/lib\/fsm\/fsm"/.test(msrc) && msrc.includes("missionPose") && msrc.includes("ridePose"));
} else {
  /* the file is post-FL63; on pre-FL63 birth trees it is absent — the
     sections that CAN fail there do (A + C + D); this branch keeps the
     law runnable across the whole history without lying about B. */
  ok("B: mobile steps file absent on this tree (pre-FL63 birth tree; A+C+D carry the red)", true);
}

/* ============================================================
   C. THE RETIRED ROVER STAYS RETIRED
   ============================================================ */
const FSM_FILES = [
  "src/components/animations/robotics/rb-fsm-scene.tsx",
  "src/components/animations/robotics/rb-fsm-scene-mobile.tsx",
  "src/components/animations/robotics/rb-fsm-scene-mobile-steps.tsx",
  "src/components/animations/robotics/rb-fsm-scene-mobile-steps-data.ts",
  "src/components/animations/robotics/rb-fsm-scene-labels.ts",
];
for (const f of FSM_FILES) {
  if (!existsSync(join(ROOT, f))) { ok(`C: ${f.split("/").pop()} absent on this birth tree (n/a)`, true); continue; }
  const src = read(f);
  const hit = src.match(RETIRED_ROVER);
  ok(`C: no retired box rover in ${f.split("/").pop()}`, !hit);
  if (hit) console.log(`   retired rover pattern «${hit[0]}» still in ${f}`);
}
const loopFile = "src/components/animations/ambient/robotics/rb-fsm-loop.tsx";
if (existsSync(join(ROOT, loopFile))) {
  const loop = read(loopFile);
  ok("C: the ambient loop draws the state map, no robot at all",
    !loop.includes("MobileRobotGlyph") && !RETIRED_ROVER.test(loop));
} else {
  ok("C: ambient loop absent on this birth tree (n/a)", true);
}

/* ============================================================
   D. D17 THREE-MIRROR RETIREMENT — the Director-named rows
   ============================================================ */
const stepsOf = (rec) => rec?.steps?.ar ?? [];
const stepBy = (rec, id) => stepsOf(rec).find((s) => s?.id === id) ?? null;
const narr = (s) => `${s?.title ?? ""}\n${s?.narration ?? ""}`;

const roboticsEntry = [...assembleAll("courses")].find(([cid]) => cid === "robotics");
const authoring = roboticsEntry?.[1]?.concepts?.find((c) => c?.meta?.id === "rb-fsm")?.content ?? null;
ok("D: the authoring package carries rb-fsm", !!authoring);

const MIRRORS = [
  ["authoring (courses yaml)", authoring],
  ["emitted (src/content)", rbFsmEmitted],
  ["generated (src/generated)", rbFsmGenerated],
];
for (const [name, rec] of MIRRORS) {
  if (!rec) { ok(`D: ${name} present`, false); continue; }
  for (const sid of ["event", "loop"]) {
    const s = stepBy(rec, sid);
    if (!s) { ok(`D: ${name} has the «${sid}» step`, false); continue; }
    const text = narr(s);
    const bad = RETIRED_GLOSS.filter((t) => text.includes(t));
    ok(`D: ${name} AR «${sid}» carries none of ${RETIRED_GLOSS.join("/")}`, bad.length === 0);
    if (bad.length) console.log(`   ${name} ${sid}: «${bad.join("», «")}» still in the AR mirror`);
  }
}
/* the accepted gloss sentence STAYS (w6d 2808a594's exact wording) */
for (const [name, rec] of MIRRORS) {
  const s = rec && stepBy(rec, "event");
  ok(`D: ${name} keeps the accepted gloss «حساسات الأمان الليزرية مثل SICK»`,
    !!s && s.narration.includes("حساسات الأمان الليزرية مثل SICK"));
}
/* over-deletion guard: the EN mirror keeps its real English */
{
  const enSteps = rbFsmEmitted?.steps?.en ?? [];
  const enS3 = enSteps.find((s) => s?.id === "event");
  ok("D: the EN mirror keeps «SICK Safety Laser Scanners» (English prose is English)",
    !!enS3 && enS3.narration.includes("SICK Safety Laser Scanners"));
}
/* the three mirrors agree byte-for-byte on the two steps (1:1 assert) */
{
  const pairUp = (rec) => ["event", "loop"].map((sid) => {
    const s = stepBy(rec, sid);
    return s ? `${sid}|${s.title}|${s.narration}` : `MISSING:${sid}`;
  }).join("~");
  const a = authoring ? pairUp(authoring) : "";
  const e = pairUp(rbFsmEmitted);
  const g = pairUp(rbFsmGenerated);
  strictEq("D: the three mirrors agree byte-for-byte on s3+s5 (yaml → record → registry)",
    JSON.stringify([a, g]), JSON.stringify([e, e]));
}
/* the census whitelist was NOT whitewashed: the retired tokens are still
   outside ar-latin-census's ALLOW — the shrink lives in the text */
{
  const censusSrc = read("tests/ci/ar-latin-census.test.mjs");
  for (const t of RETIRED_GLOSS) {
    ok(`D: the census whitelist stays frozen (no "${t}" entry added)`,
      !censusSrc.includes(`"${t}"`));
  }
}

process.exit(failures() === 0 ? 0 : 1);
console.log("rb-fsm-kit-swap: the D13 swap contract holds (desktop 3 + mobile 3 kit sites, module poses, one derived view; no retired rover; the D17 gloss rows retired in all three mirrors with the whitelist frozen) — PASS");
process.exit(0);
