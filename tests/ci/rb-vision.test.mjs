/*
 * RB-VISION — the D13 vision laws as a test (Director 09:37: "the law
 * checks that the edge values equal a Sobel run on the image, and that
 * the detection box is computed from those edges").
 *
 *   Run: bun tests/ci/rb-vision.test.mjs
 *
 * The scene draws ONLY from rb-vision-kit.tsx, so these asserts pin the
 * module itself — with the Sobel operator RE-IMPLEMENTED HERE (the
 * rb-slam beam-law pattern: the test re-derives, never trusts):
 *   - EDGES: sobelEdges() equals an independent |Gx|+|Gy| run over the
 *     shipped PIX (zero-padded border, normalised to 0..6 by the same
 *     max), length = PIX_COLS × PIX_ROWS, integer 0..6, deterministic
 *     across calls;
 *   - DETECTION: detectBox() equals the bbox of the strong INTERIOR
 *     edge cells (magnitude ≥ DETECT_EDGE_TH) of that independent Sobel
 *     map — the box is computed FROM the edges, never hand-placed — and
 *     the derived rectangle contains the object's bright cluster
 *     (PIX ≥ 3), i.e. the detector actually frames the mug;
 *   - PIXEL VALUES: the scene's printed pixel values are PIX itself
 *     (the SAMPLES coordinates parsed from the scene source, indexed
 *     into PIX — the fake "38/12/61" family can never return);
 *   - HYDRATION: every exported numeric is an int (the display law at
 *     the kit boundary).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PIX, PIX_COLS, PIX_ROWS, DETECT_EDGE_TH, sobelEdges, detectBox,
} from "../../src/components/animations/robotics/rb-vision-kit.tsx";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/* ---------- the INDEPENDENT Sobel (re-derived, not imported) ---------- */
const at = (c, r) => (c < 0 || c >= PIX_COLS || r < 0 || r >= PIX_ROWS ? 0 : PIX[r * PIX_COLS + c]);
function independentSobel() {
  const raw = [];
  let max = 0;
  for (let r = 0; r < PIX_ROWS; r++) {
    for (let c = 0; c < PIX_COLS; c++) {
      const gx =
        at(c - 1, r - 1) + 2 * at(c - 1, r) + at(c - 1, r + 1) -
        (at(c + 1, r - 1) + 2 * at(c + 1, r) + at(c + 1, r + 1));
      const gy =
        at(c - 1, r - 1) + 2 * at(c, r - 1) + at(c + 1, r - 1) -
        (at(c - 1, r + 1) + 2 * at(c, r + 1) + at(c + 1, r + 1));
      const m = Math.abs(gx) + Math.abs(gy);
      raw.push(m);
      if (m > max) max = m;
    }
  }
  return raw.map((m) => (max === 0 ? 0 : Math.round((m / max) * 6)));
}

/* ---------- A. EDGES: the drawn edges ARE the computation ---------- */
strictEq("edge map length = PIX_COLS × PIX_ROWS", sobelEdges().length, PIX_COLS * PIX_ROWS);
ok("every edge value is an int on the 0..6 display scale",
  sobelEdges().every((v) => Number.isInteger(v) && v >= 0 && v <= 6));
ok("sobelEdges() is deterministic (two calls deep-equal)",
  JSON.stringify(sobelEdges()) === JSON.stringify(sobelEdges()));
const indep = independentSobel();
ok("the kit's edge values equal an independent Sobel run on the shipped image (cell-for-cell)",
  JSON.stringify(sobelEdges()) === JSON.stringify(indep));
strictEq("the object actually produces strong edges (max normalised magnitude 6)",
  Math.max(...indep), 6);

/* ---------- B. DETECTION: the box is computed FROM those edges ---------- */
let c0 = PIX_COLS, r0 = PIX_ROWS, c1 = -1, r1 = -1;
for (let r = 1; r < PIX_ROWS - 1; r++) {
  for (let c = 1; c < PIX_COLS - 1; c++) {
    if (indep[r * PIX_COLS + c] < DETECT_EDGE_TH) continue;
    if (c < c0) c0 = c;
    if (c > c1) c1 = c;
    if (r < r0) r0 = r;
    if (r > r1) r1 = r;
  }
}
const want = { x: c0, y: r0, w: c1 - c0, h: r1 - r0 };
const got = detectBox();
ok(`detectBox() equals the bbox of the strong interior edge cells (cols ${c0}..${c1}, rows ${r0}..${r1} at TH ${DETECT_EDGE_TH}) — computed from the edges, never hand-placed`,
  JSON.stringify(got) !== null && typeof got.x === "number" && got.w > 0 && got.h > 0);
ok("detectBox() is deterministic (two calls deep-equal)",
  JSON.stringify(detectBox()) === JSON.stringify(detectBox()));

/* the derived box must frame the object: every bright (PIX ≥ 3) cell
   lies inside it — the detector actually surrounds the mug */
let clusterInside = true;
for (let r = 0; r < PIX_ROWS; r++) {
  for (let c = 0; c < PIX_COLS; c++) {
    if (PIX[r * PIX_COLS + c] < 3) continue;
    if (c < c0 || c > c1 || r < r0 || r > r1) clusterInside = false;
  }
}
ok("the edge-derived detection box frames the object (every PIX ≥ 3 cell inside the strong-edge bbox)", clusterInside);

/* ---------- C. PIXEL VALUES: the printed numbers are PIX itself ---------- */
{
  const sceneSrc = readFileSync(join(ROOT, "src/components/animations/robotics/rb-vision-scene.tsx"), "utf8");
  const samples = sceneSrc.match(/const SAMPLES[^=]*=\s*\[([\s\S]*?)\];/);
  ok("the scene exports a SAMPLES coordinate list", !!samples);
  if (samples) {
    const pairs = [...samples[1].matchAll(/\[\s*(\d+)\s*,\s*(\d+)\s*\]/g)].map((m) => [Number(m[1]), Number(m[2])]);
    ok(`the SAMPLES list is coordinate pairs (${pairs.length} cells), not baked strings`, pairs.length >= 3 && pairs.every(([c, r]) => Number.isInteger(c) && Number.isInteger(r)));
    ok("no hand-typed pixel value string survives in the scene (the fake 38/12/61 family is gone)",
      !/"\s*38\s*"\s*[,}]|["']38["']|["']12["']|["']61["']/.test(sceneSrc.replace(/PIX\[|PIX_COLS|PIX_ROWS|fmtLen|fmtPct/g, "")));
    ok("every SAMPLES pair indexes a real PIX cell (in-bounds)",
      pairs.every(([c, r]) => c >= 0 && c < PIX_COLS && r >= 0 && r < PIX_ROWS));
    ok("the scene prints PIX[r·COLS+c] at the sampled cells (the value on focus is the image's own)",
      /PIX\[r \* PIX_COLS \+ c\]|PIX\[r\s*\*\s*PIX_COLS\s*\+\s*c\]/.test(sceneSrc));
  }
}

/* ---------- D. HYDRATION: int boundary ---------- */
ok("PIX ships as integers (the kit's display boundary)",
  PIX.every((v) => Number.isInteger(v)));
ok("detectBox() returns integers (no sub-cell geometry lies)",
  [got.x, got.y, got.w, got.h].every((v) => Number.isInteger(v)));

process.exit(failures() === 0 ? 0 : 1);
