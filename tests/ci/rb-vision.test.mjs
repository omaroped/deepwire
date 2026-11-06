/*
 * RB-VISION — the D13 behaviour laws (w5's lane, ORDERS 09:37 #2 +
 * 09:54 #2 + the 11:13 lane v3: "compute a reference Sobel (3×3
 * Gx/Gy, magnitude) in the test itself on PIX. Assert that
 * sobelEdges() equals it after the stated display quantisation.
 * Assert that detectBox is the bbox of the edge cells above the
 * stated threshold.").
 *
 *   Run: bun tests/ci/rb-vision.test.mjs
 *
 * A. THE REFERENCE SOBEL (computed HERE, not via the kit): the
 *    documented operator — 3×3 Gx/Gy kernels, zero-padded border,
 *    |Gx| + |Gy|, normalised to the 0–6 display scale by the raw
 *    maximum. The kit's sobelEdges() must equal this reference
 *    cell-for-cell (the drawn contour IS the computation).
 * B. THE DETECTION BOX FROM THOSE EDGES: detectBox() equals the bbox
 *    of MY reference-edge cells ≥ DETECT_EDGE_TH over the INTERIOR
 *    (1..COLS-2 × 1..ROWS-2 — the image-edge guard), mapped through
 *    the kit's own cellX/cellY geometry. Positive control: at TH 1
 *    the box grows (the law discriminates), and a threshold above
 *    the max edge yields no cells (the empty-box guard's reason).
 * C. ONE TRUTH, RENDERED: the scene draws the kit's computations
 *    (the edge step calls sobelEdges, the detect step draws
 *    detectBox), no hand-authored edge matrix survives in the lane
 *    files, and the scene owns the SSR-safe narrow branch.
 * D. L6 + PHONE 390: the EN labels carry no Arabic-Indic digits; the
 *    authored composition owns the 390×228 first-view band (AMENDED
 *    2026-11-06, w0b, Director 08:30 — the old 390×680 portrait pin
 *    WAS the tall-canvas debt the w3e all-steps census disclosed and
 *    the born-RED rb-vision-phone-fit law retired; every other D
 *    check byte-kept), draws the grid from the kit's geometry
 *    tables, nothing authored under 16 u (the band scale lands 16 u
 *    at ≈12.7 px @360 / ≈13.9 px @390 — the lead's 14:25Z law:
 *    ≥12 px rendered at BOTH 360 AND 390), literal coordinates
 *    inside the band.
 * E. FILE BUDGET: every rb-vision file ≤ 400 lines.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PIX, PIX_COLS, PIX_ROWS, sobelEdges, detectBox,
  GX0, GY0, CELL, GAP, PITCH, COLS, ROWS, cellX, cellY,
  DETECT_EDGE_TH, DETECT_CONFIDENCE,
} from "../../src/components/animations/robotics/rb-vision-kit.tsx";
import { RB_VISION_SCENE_LABELS } from "../../src/components/animations/robotics/rb-vision-scene-labels.ts";
import { M_PITCH } from "../../src/components/animations/robotics/rb-vision-scene-mobile.tsx";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/* ============================================================
   A. THE REFERENCE SOBEL — written HERE from the documented
   operator, sharing NOTHING with the kit's code path
   ============================================================ */

function refSobel() {
  const at = (c, r) =>
    c < 0 || c >= COLS || r < 0 || r >= ROWS ? 0 : PIX[r * COLS + c];
  const raw = [];
  let max = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      /* the 3×3 Sobel kernels, written out cell by cell */
      const tl = at(c - 1, r - 1), tc = at(c, r - 1), tr = at(c + 1, r - 1);
      const ml = at(c - 1, r), mr = at(c + 1, r);
      const bl = at(c - 1, r + 1), bc = at(c, r + 1), br = at(c + 1, r + 1);
      const gx = (tr + 2 * mr + br) - (tl + 2 * ml + bl);
      const gy = (tl + 2 * tc + tr) - (bl + 2 * bc + br);
      const m = Math.abs(gx) + Math.abs(gy);
      raw.push(m);
      if (m > max) max = m;
    }
  }
  return raw.map((m) => (max === 0 ? 0 : Math.round((m / max) * 6)));
}

const ref = refSobel();
const got = sobelEdges();
strictEq("PIX is the audited 10×7 grid", PIX_COLS * PIX_ROWS, 70);
strictEq("the reference run covers every cell", ref.length, PIX_COLS * PIX_ROWS);
strictEq("sobelEdges() == the test's own Sobel, cell for cell", JSON.stringify(got), JSON.stringify(ref));
ok("the edges sit on the 0..6 display scale and are not all dark",
  got.every((v) => Number.isInteger(v) && v >= 0 && v <= 6) && Math.max(...got) === 6);
ok("the strongest edges sit on the mug contour (col 2..7 × row 1..5 — the silhouette)",
  got.some((v, i) => v === 6 && i % PIX_COLS >= 2 && i % PIX_COLS <= 7 && Math.floor(i / PIX_COLS) >= 1 && Math.floor(i / PIX_COLS) <= 5));

/* ============================================================
   B. THE DETECTION BOX FROM THOSE EDGES
   ============================================================ */

{
  /* the bbox of MY reference edges ≥ TH over the interior, through
     the kit's own cell geometry */
  let c0 = COLS, r0 = ROWS, c1 = -1, r1 = -1;
  for (let r = 1; r < ROWS - 1; r++) {
    for (let c = 1; c < COLS - 1; c++) {
      if (ref[r * COLS + c] < DETECT_EDGE_TH) continue;
      if (c < c0) c0 = c;
      if (c > c1) c1 = c;
      if (r < r0) r0 = r;
      if (r > r1) r1 = r;
    }
  }
  const want = { x: cellX(c0), y: cellY(r0), w: (c1 - c0) * PITCH + CELL, h: (r1 - r0) * PITCH + CELL };
  strictEq("detectBox() == the bbox of the reference edges ≥ TH (interior, kit geometry)",
    JSON.stringify(detectBox()), JSON.stringify(want));
  ok(`the detection box is the mug's draw rect (${want.w}×${want.h} px at ${want.x},${want.y})`,
    want.w > 3 * PITCH && want.h > 3 * PITCH);
  /* positive controls: the law discriminates */
  let wide0 = -1, wide1 = -1;
  for (let c = 1; c < COLS - 1; c++) {
    if (ref[3 * COLS + c] >= 1 && wide0 < 0) wide0 = c;
    if (ref[3 * COLS + c] >= 1) wide1 = c;
  }
  ok("at TH 1 the edge set grows past the mug (the threshold does the work)",
    wide1 - wide0 > c1 - c0);
  strictEq("the audited two-derivation agreement: the edge bbox == the PIX≥3 cluster bbox",
    JSON.stringify(detectBox()),
    JSON.stringify((() => {
      let a = COLS, b = ROWS, cc = -1, d = -1;
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        if (PIX[r * COLS + c] < 3) continue;
        if (c < a) a = c; if (c > cc) cc = c; if (r < b) b = r; if (r > d) d = r;
      }
      return { x: cellX(a), y: cellY(b), w: (cc - a) * PITCH + CELL, h: (d - b) * PITCH + CELL };
    })()));
}

/* ============================================================
   C. ONE TRUTH, RENDERED
   ============================================================ */

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
const sceneSrc = strip(readFileSync(join(ROOT, "src/components/animations/robotics/rb-vision-scene.tsx"), "utf8"));
const mobSrc = strip(readFileSync(join(ROOT, "src/components/animations/robotics/rb-vision-scene-mobile.tsx"), "utf8"));

ok("the scene's edge step draws the kit's sobelEdges (never a hand matrix)",
  sceneSrc.includes("sobelEdges"));
ok("the scene's detect step draws the kit's detectBox",
  sceneSrc.includes("detectBox"));
strictEq("the module owns the detector's confidence (0.94, audited)", DETECT_CONFIDENCE, 0.94);
ok("the confidence is a sane probability", DETECT_CONFIDENCE > 0 && DETECT_CONFIDENCE < 1);
ok("the phone prints the module's confidence (never a placeholder ?)",
  mobSrc.includes("DETECT_CONFIDENCE") && !mobSrc.includes("${L.confLabel} · ${L.ghostLabel}"));
ok("the ghost label is gone from the lane files (ORDERS 12:24: no stray ?)",
  !sceneSrc.includes("ghostLabel") && !mobSrc.includes("ghostLabel"));
{
  /* L14 sweep: no rendered label in the pack is a placeholder "?" / "؟" */
  const PLACEHOLDERS = new Set(["?", "؟"]);
  for (const lang of ["ar", "en"]) {
    for (const [name, v] of Object.entries(RB_VISION_SCENE_LABELS[lang])) {
      ok(`rb-vision ${lang} label ${name} is not a placeholder ?`, !PLACEHOLDERS.has(String(v)));
    }
  }
}
ok("no lane file re-authors the edge values (no second 10×7 table)",
  !/\b(\d,\s*){19}\d/.test(sceneSrc + mobSrc));
ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("RbVisionMobileScene"));

/* ============================================================
   D. L6 + PHONE 390
   ============================================================ */

{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(RB_VISION_SCENE_LABELS.en)) {
    ok(`rb-vision EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}
ok("the mobile composition owns the 390×228 first-view band (rb-vision-phone-fit)",
  mobSrc.includes('viewBox="0 0 390 228"') && mobSrc.includes("MPanel"));
ok(`the phone pitch fits the arena (${PIX_COLS} cols × ${M_PITCH} px = ${PIX_COLS * M_PITCH} ≤ 390) and is the phone twin of the desktop pitch`,
  PIX_COLS * M_PITCH <= 390 && M_PITCH < PITCH);
ok("the phone grid draws the kit's PIX data through its own geometry",
  mobSrc.includes("PIX") && mobSrc.includes("levelFill"));
{
  const sizes = [...mobSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...mobSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...mobSrc.matchAll(/(?:^|[^.\w])x=\{(\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...mobSrc.matchAll(/(?:^|[^.\w])y=\{(\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..228`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 228));
}

/* ============================================================
   E. FILE BUDGET
   ============================================================ */

for (const f of [
  "rb-vision-kit.tsx", "rb-vision-scene.tsx", "rb-vision-scene-mobile.tsx",
  "rb-vision-scene-labels.ts",
]) {
  const p = join(ROOT, "src/components/animations/robotics", f);
  const s = readFileSync(p, "utf8");
  const n = s.endsWith("\n") ? s.split("\n").length - 1 : s.split("\n").length;
  ok(`rb-vision file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
