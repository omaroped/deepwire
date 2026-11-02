/* ============================================================
   RB-SENSORS PHONE FOLD LAW — the FL63 worst concept (Director
   ORDERS 20:28, w8b), the rb-slam-fold class on the census
   (docs/evidence/D/FL63/census/CENSUS.md, 300 rows, 0 failed).

   MEASURED (served production build, 390x844 + 360x740 DPR2,
   ar+en, deep-linked ?step=1..5): the .dw-stage-frame window is
   ≈ 240 css at 390 / ≈ 184 css at 360; the MSensorsStage section
   inside it is the title header (≈ 43 css) + the MStage svg
   (≈ 190/173 css) + the HTML MPanel stacked below — so on ALL
   20 surfaces (5 steps x ar/en x 390/360) the step's teaching
   text lives FULLY below the first view, 258–291 px down. The
   exiled text is §5-critical: the five-sensor legend (encoder /
   IMU / lidar / ultrasonic / camera — the colour→sensor identity
   of every drawn field: cone, FOV wedge, rays, triad, wheel
   ticks) exists ONLY in the s1 panel's swatch lane (and partial
   per-step swatch rows), and the step narration sits with it.
   At 390 the stage svg itself FITS the first view (botIn 233.5 ≤
   240) — only the text is exiled.

   LAW: every step renders the five-sensor legend as a COMPACT
   STRIP ABOVE the stage svg (inside the first view, before the
   corridor), carrying ALL FIVE §5 sensor names in BOTH locales,
   moved verbatim from the s1 panel (no duplicate lane below),
   phone-compact (12 px cells, no taller text/padding) — the
   rb-slam-fold pattern (its accepted F5 disclosure: the MPanel
   hint/rows/pills stay stacked below the map, the scroll region
   intact; at 360 the svg's own 61 px bottom clip is the
   disclosed tall-composition debt, scene-scale, never a shrink).
   Born RED: the strip does not exist — the legend is panel-only
   below the fold on every step.
   ============================================================ */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const stepsSrc = readFileSync(join(HERE, "../../src/components/animations/robotics/rb-sensors-scene-mobile-steps.tsx"), "utf8");
const chromeSrc = readFileSync(join(HERE, "../../src/components/animations/robotics/rb-sensors-scene-mobile-chrome.tsx"), "utf8");

/* the shared strip component (chrome): one definition, every step renders it */
const stripFnStart = chromeSrc.indexOf("export function MLegendStrip");
const stripSrc = stripFnStart >= 0 ? chromeSrc.slice(stripFnStart, chromeSrc.indexOf("}", chromeSrc.indexOf("</div>", stripFnStart)) + 1) : "";

const STEPS = ["MStepInsideOut", "MStepEncoder", "MStepImu", "MStepCamera", "MStepLidar"];
const bodyOf = (fn) => {
  const start = stepsSrc.indexOf(`export function ${fn}`);
  if (start < 0) return "";
  return stepsSrc.slice(start, stepsSrc.indexOf("}", stepsSrc.indexOf("</motion.div>", start)) + 1);
};
const stripOf = (body) => {
  const at = body.indexOf("<MLegendStrip");
  const stage = body.indexOf("<MStage");
  return { at, stage, src: at >= 0 && stage >= 0 ? body.slice(at, stage) : "" };
};

/* row 1 — the strip exists, ABOVE the stage svg, panel below (first view) */
for (const fn of STEPS) {
  const body = bodyOf(fn);
  const s = stripOf(body);
  const panelAt = body.indexOf("<MPanel");
  ok(`SF1 ${fn}: the five-sensor legend strip is authored ABOVE the stage svg (marker before <MStage>, MPanel below stays the disclosed scroll region)`,
    s.at >= 0 && s.stage >= 0 && panelAt > s.stage && s.at < s.stage);
}

/* row 2 — the shared strip carries ALL FIVE §5 sensor names (both locales
   ride the shared L keys: ar + en render the same five cells) and its
   data-dw-sensors-legend marker */
ok("SF2 the MLegendStrip carries all five §5 sensor names (nameEnc + nameImu + nameLidar + nameUltra + nameCam) — the colour→sensor identity of the cone/FOV/rays/triad/ticks fields",
  ["data-dw-sensors-legend", "L.nameEnc", "L.nameImu", "L.nameLidar", "L.nameUltra", "L.nameCam"].every((k) => stripSrc.includes(k)));

/* row 3 — MOVED, not duplicated: the s1 panel's five-swatch legend lane
   is gone from below the fold (the strip is the legend now); the hint,
   note and pill stay in the panel */
const s1 = bodyOf("MStepInsideOut");
const s1Panel = s1.slice(s1.indexOf("<MPanel"));
ok("SF3 the s1 MPanel no longer carries the five-swatch lane (L.nameEnc moved to the strip — no duplicate legend below the fold)",
  s1Panel.length > 0 && !s1Panel.includes("L.nameEnc"));

/* row 4 — phone-compact: 12 px cells, no taller text/padding (the strip
   must fit the ≈240 css (390) / ≈184 css (360) window beside the ≈43 css
   title header — the window never grows) */
ok("SF4 the strip is phone-compact (text-[12px] cells, no text-[12.5px]/text-[13px]/py-2/py-1.5 taller cells)",
  stripSrc.includes("text-[12px]") && !stripSrc.includes("text-[12.5px]") && !stripSrc.includes("text-[13px]") && !stripSrc.includes("py-2") && !stripSrc.includes("py-1.5"));

/* row 5 — nothing else deleted: every step's MPanel keeps its hint (the
   D18 scroll region intact), and the s1 panel keeps its note + pill */
for (const fn of STEPS) {
  const body = bodyOf(fn);
  const panel = body.slice(body.indexOf("<MPanel"));
  ok(`SF5 ${fn}: the MPanel still renders BELOW the map (hint kept — the scroll region intact)`,
    panel.length > 0 && panel.includes("MHint"));
}
ok("SF5b the s1 panel keeps its note + pill (inNote + chipAllFive) — only the swatch lane moved",
  s1Panel.includes("L.inNote") && s1Panel.includes("L.chipAllFive"));

const fail = failures();
console.log(fail === 0 ? "rb-sensors-fold: green" : `rb-sensors-fold: ${fail} FAILED`);
process.exit(fail === 0 ? 0 : 1);
