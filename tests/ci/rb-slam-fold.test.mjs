/* ============================================================
   RB-SLAM PHONE FOLD LAW — the FL17 §5 walk, next-worst concept
   after rb-frames (Director ORDERS 18:22, w8b). Run: bun
   tests/ci/rb-slam-fold.test.mjs.

   MEASURED (frame probe + 20 served frames, evidence
   docs/evidence/D/FL17/spec-rb-slam-probe/, 390×844 + 360×844
   DPR2, ar+en, deep-linked ?step=N): the D18 stage frame shows a
   FIXED 240 css window; the rb-slam mobile step block inside it
   is the MSlamStage section (title header + the 960×540 stage
   svg rendered ≈338 css at 390 / ≈308 at 360 → ≈190/173 css
   tall) + the HTML MPanel stacked below — ≈439 css total, so
   EVERY step's panel lives below the first view (the accepted
   D18 scroll region). The §5-critical VISUALS of s1–s4 (unknown
   grid, live scan fan, drifted-vs-true trails, the pose graph)
   are ON their stages. The RESULT step (s5) is the WORST class:
   §5 requires BOTH "the clean map plus the robot's pose" AND
   "Summarize localization vs mapping vs SLAM in a 3-column mini
   table" — and the mini table exists ONLY inside the below-fold
   MPanel, ≈325 css into a 240 css window at 390 (deeper at 360):
   0 % on the first view in ALL FOUR surfaces (390/360 × ar/en),
   while the narration card directly below the stage promises
   "Three problems, one table" / «ثلاث مشكلات في جدول واحد».
   Desktop draws the same table in-svg under the room
   (rb-slam-scene-steps.tsx TABLE_Y 450) — the phone has no
   wall-free slot for it on the map (the FL1-w8 scans: the
   apartment plan is wall-dense; the coverage chip already moved
   to the panel for exactly that reason), and in-svg text at the
   phone scale renders under the 12 px law.

   LAW: the s5 step must render its 3-column §5 mini table as a
   COMPACT STRIP ABOVE the stage svg (inside the first view,
   before the map), carrying ALL THREE §5 columns
   (localization / mapping / SLAM) in BOTH locales, while the
   hint/coverage panel stays stacked below the map (the disclosed
   D18 scroll region — the map keeps its full sheet there). The
   strip must be phone-compact: 12 px cells, no tall padding —
   header ≈ 48 css (390) / ≈ 100 (360, 3-line title) + strip
   ≈ 40–48 css keeps the table ON the 240 css window in all four
   surfaces. Born RED: the strip does not exist — the table is
   MPanel-only below the fold.
   ============================================================ */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const stepsSrc = readFileSync(join(HERE, "../../src/components/animations/robotics/rb-slam-scene-mobile-steps.tsx"), "utf8");

/* the s5 (MStepEverywhere) body */
const s5Start = stepsSrc.indexOf("export function MStepEverywhere");
const s5Body = stepsSrc.slice(s5Start, stepsSrc.indexOf("}", stepsSrc.indexOf("</motion.div>", s5Start)) + 1);

/* row 1 — the strip exists, ABOVE the stage svg (first view) */
const stripAt = s5Body.indexOf("data-dw-s5-table");
const stageAt = s5Body.indexOf("<MStage");
const panelAt = s5Body.indexOf("<MPanel");
ok("S5-F1 the §5 mini-table strip is authored ABOVE the stage svg (strip marker before <MStage>, panel below the map stays the disclosed scroll region)",
  stripAt >= 0 && stageAt >= 0 && panelAt >= 0 && stripAt < stageAt && stageAt < panelAt);

/* row 2 — the strip carries ALL THREE §5 columns in both locales */
const strip = stripAt >= 0 ? s5Body.slice(stripAt, stageAt) : "";
ok("S5-F2 the strip renders all three §5 columns (colLoc + colMap + colSlam labels) — the §5 'Summarize localization vs mapping vs SLAM' table",
  ["L.colLoc", "L.colMap", "L.colSlam"].every((k) => strip.includes(k)));

/* row 3 — the strip is the §5 table BODY too, not just headers: the
   mobile table's own cells (poseQ / mapQ / bothAtOnce), moved verbatim
   from the MPanel (the desktop table's locLine/mapLine/slamLine are the
   desktop's longer phrasing — the mobile strip carries the mobile
   table's accepted strings) */
ok("S5-F3 the strip carries the three §5 body cells (poseQ + mapQ + bothAtOnce) — a table, not just headers",
  ["L.poseQ", "L.mapQ", "L.bothAtOnce"].every((k) => strip.includes(k)));

/* row 4 — phone-compact: 12 px cells, no tall padding (the strip must fit
   the ≈48 css (390) / ≈100 css (360) left under the fixed 240 css window
   beside the title header — the 240 css window never grows) */
ok("S5-F4 the strip is phone-compact (text-[12px] cells, py-1 padding, no py-2/py-1.5/taller cell text)",
  strip.includes("text-[12px]") && strip.includes("py-1") && !strip.includes("py-2") && !strip.includes("py-1.5") && !strip.includes("text-[12.5px]") && !strip.includes("text-[13px]"));

/* row 5 — the panel keeps its stack below the map (no deletion of the
   hint/coverage content — the D18 scroll region stays intact) */
ok("S5-F5 the MPanel (hint + coverage + real-world pills) still renders BELOW the map — nothing deleted, the scroll region intact",
  panelAt > stageAt && s5Body.slice(panelAt).includes("MHint") && s5Body.slice(panelAt).includes("L.coverage"));

const fail = failures();
console.log(fail === 0 ? "rb-slam-fold: green" : `rb-slam-fold: ${fail} FAILED`);
process.exit(fail === 0 ? 0 : 1);
