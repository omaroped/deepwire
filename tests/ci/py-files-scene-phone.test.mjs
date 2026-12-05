/*
 * PY-FILES — the PHONE (390) scene laws (D14-py phone lane,
 * ORDERS 17-c).
 *
 *   Run: bun tests/ci/py-files-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyFilesMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    390×680 Scene; every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680.
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PyFilesLabels catalog rides through (the
 *    Arabic line DATA literals come from py-files-scene-texts, inside
 *    data-dw-code islands); the EN labels carry no Arabic-Indic digits.
 *    (Section D — the un-hide — is NOT asserted here: the parent owns
 *    that law and flips meta/hidden-concepts in its own commit.)
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_FILES_SCENE_LABELS } from "../../src/components/animations/python/py-files-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-files-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-files-scene-mobile.tsx"), "utf8");
const mobStepsSrc = readFileSync(join(ROOT, PY, "py-files-scene-mobile-steps.tsx"), "utf8");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyFilesMobileScene"));

/* ============================================================
   B. authored at the phone (390×230, ≥16 u, coords in bounds)
   ============================================================ */

/* PHONE-FIT: ALL five steps ride the compact 390×230 bounded-fit
   redraws — the 680 canvas retired with its last steps (TIGHTER: the
   whole phone surface now fits the 240 px band frame, never weakened) */
ok("the mobile composition renders the compact 390×230 Scene and no 680 canvas remains",
  mobSrc.includes("w={390}") && mobSrc.includes("h={230}") && !mobSrc.includes("h={680}") && !mobStepsSrc.includes("h={680}"));
/* FL65-w8b: the census-red s1+s3 ride the compact 390×230 bounded-fit
   redraw (the FL27/w7c pattern) — the whole body fits the band frame */
ok("the census-red steps ride the compact 390×230 bounded-fit redraw (routed)",
  mobStepsSrc.includes("w={390}") && mobStepsSrc.includes("h={230}")
  && mobSrc.includes("PyFilesDoorsFit") && mobSrc.includes("PyFilesReadsFit"));
{
  const sizes = [...mobSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...mobSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...mobSrc.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...mobSrc.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..230`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 230));
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile file imports the typed labels (no inline catalog)",
  mobSrc.includes("py-files-labels") && !mobSrc.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_FILES_SCENE_LABELS.en)) {
    ok(`py-files EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}

/* ============================================================
   D. the un-hide — SKIPPED here: the parent owns the un-hide law
   (meta.yaml phoneHidden + hidden-concepts.test.mjs move in the
   parent's commit, not the scene sub-agent's).
   ============================================================ */

/* ============================================================
   F. FL65-reopens2 — the s1 door-band crossing pins (ORDERS 00:37,
   the watcher's frame reads; re-verified LIVE on the tip by the
   born-RED labelx bank docs/evidence/D/FL65/w8b/reopens2/
   labelx-born-red.txt: mode∩caption ×6, the KeyCard glyph ON the
   append caption ×6). The compact band under the D15 grid is
   ~144..186 above the DWG plate (top 186): the two 16 u text lanes
   (mode + caption) need a >= 20 u pitch (the Plex glyph boxes
   measure ±10 u at 16 u — the born-RED probe's own numbers), the
   caption box must clear the plate, the mode lane must clear the
   vars table, and the key must NOT fly the door band. LAYOUT ONLY
   — no text shrunk (both lanes stay 16 u, the captions keep their
   verbatim strings), nothing hidden: the key glyph is re-seated
   INSIDE the panel band beside the mode argument it names, the
   lamp beat keeps the r→w→a tour, the decorative door-card rects
   retire (disclosed — the stroked cards are what the captions
   crossed).
   ============================================================ */
{
  const modeY = Number((mobStepsSrc.match(/x=\{d\.x\} y=\{(\d+)\} size=\{16\} weight=\{800\}/) || [])[1]);
  const capY = Number((mobStepsSrc.match(/x=\{d\.x\} y=\{(\d+)\} size=\{16\} fill=\{d\.c\}>\{d\.cap\}/) || [])[1]);
  const tableY = Number((mobStepsSrc.match(/<PyVarsTable x=\{16\} y=\{(\d+)\}/) || [])[1]);
  const panelY = Number((mobStepsSrc.match(/<PyCodePanel x=\{16\} y=\{(\d+)\}/) || [])[1]);
  const tableH = 1 * 20 + 40; /* PyVarsTable: rows.length * rowH + 40 — the s1 call passes rowH 20 and ONE census row */
  ok("s1 door-band geometry readable (mode/caption/table/panel ys)", Number.isFinite(modeY) && Number.isFinite(capY) && Number.isFinite(tableY) && Number.isFinite(panelY));
  ok(`s1 mode∩caption pitch >= 20 u (capY ${capY} − modeY ${modeY})`, Number.isFinite(modeY) && Number.isFinite(capY) && capY - modeY >= 20);
  ok(`s1 mode lane clears the vars table (modeY ${modeY} − 10 >= tableY ${tableY} + ${tableH})`, Number.isFinite(modeY) && Number.isFinite(tableY) && modeY - 10 >= tableY + tableH);
  ok(`s1 caption box clears the DWG plate top 186 (capY ${capY} + 10 <= 185)`, Number.isFinite(capY) && capY + 10 <= 185);
  ok("s1 the key does not fly the door band (the y-keyframe flight retired)", !mobStepsSrc.includes("y: [210,"));
  {
    const seat = mobStepsSrc.match(/translate\((\d+) (\d+)\)/);
    ok("s1 the key is seated inside the panel band beside the mode argument",
      !!seat && Number(seat[2]) >= panelY && Number(seat[2]) + 12 <= panelY + 32 && Number(seat[1]) >= 280);
  }
  ok("s1 the three door captions remain on stage (anti-hide: doorRead/doorWrite/doorAppend)",
    mobStepsSrc.includes("L.doorRead") && mobStepsSrc.includes("L.doorWrite") && mobStepsSrc.includes("L.doorAppend"));
  ok("s1 the three mode letters remain (anti-hide: readMode/writeMode/appendMode)",
    mobStepsSrc.includes("L.readMode") && mobStepsSrc.includes("L.writeMode") && mobStepsSrc.includes("L.appendMode"));
}

/* ============================================================
   E. file budget
   ============================================================ */

for (const [f, src] of [
  ["py-files-scene.tsx", sceneSrc],
  ["py-files-scene-mobile.tsx", mobSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-files file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
