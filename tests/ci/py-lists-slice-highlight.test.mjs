/*
 * PY-LISTS — the SLICE-HIGHLIGHT law (ORDERS 23:03: "py-lists step 4
 * is wrong. The caption says [1:3] takes indexes 1 and 2, but the
 * highlight stays on index 0 (AR and EN). First write a law, red:
 * highlighted cells must equal the slice range.").
 *
 *   Run: bun tests/ci/py-lists-slice-highlight.test.mjs
 *
 * The slice step's selection window + hot cells are pure functions of
 * stepT (the deterministic scrub). The law reads the authored geometry
 * out of BOTH scene files (desktop 960 + mobile 390), evaluates it at
 * u ∈ {0, 0.5, 1} and demands:
 *
 *   A. the window is a CONSTANT (no u term) — the highlight may not
 *      depend on the scrub: at entry (u=0) it must already sit on the
 *      slice range, not glide in from index 0;
 *   B. the hot rule is pure geometry — no time gate (the old `u < 0.9`
 *      cut died at rest, leaving NO highlighted cells while the
 *      caption still promised indexes 1 and 2);
 *   C. the highlighted set at every sampled u is EXACTLY {1,2} — the
 *      slice range [1:3] (start included, stop excluded) that the
 *      caption (s4Hint, AR + EN) names;
 *   D. the window covers neither cell 0 nor cell 3 at any sampled u.
 *
 * BORN RED (the shipped geometry glides from cell 0 and gates hot on
 * u < 0.9): wired into test:ci only once green (d18-landscape
 * precedent). Extraction misses fail loudly — the law re-reads the
 * authored expressions verbatim, it does not guess numbers.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const failed = () => failures() > 0;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const deskSrc = readFileSync(join(ROOT, PY, "py-lists-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-lists-scene-mobile-parts.tsx"), "utf8");
const labelsSrc = readFileSync(join(ROOT, PY, "py-lists-labels.ts"), "utf8");

/* ---------- the caption names the range (keeps the law tied to it) */
{
  const ar = labelsSrc.match(/s4Hint: "([^"]+)"/);
  const en = labelsSrc.match(/s4Hint: "([^"]+)"/g);
  ok("the AR s4Hint names [1:3] with indexes 1 and 2",
    !!ar && ar[1].includes("[1:3]") && /1 و 2|1 و2/.test(ar[1]));
  ok("the EN s4Hint names [1:3] with indexes 1 and 2",
    !!en && en.length >= 1 && /\[1:3\] takes indexes 1 and 2/.test(labelsSrc));
}

/* ---------- verbatim expression extraction + safe eval ---------- */
const evalExpr = (expr, u) => {
  if (!/\bu\b/.test(expr)) return Function(`"use strict"; return (${expr});`)();
  return Function("u", `"use strict"; const clamp01 = (v) => Math.max(0, Math.min(1, v)); return (${expr});`)(u);
};

/* scene descriptor: window fn name, cell grid, cell width, hot line */
const SCENES = [
  {
    name: "desktop",
    src: deskSrc,
    winRe: /sliceWindow = \(u: number\) => \(\{ x: ([^,]+), w: ([^}]+) \}\)/,
    gridRe: /cellSpan = \(i: number\) => \(\{ a: ([\d.]+) \+ i \* ([\d.]+), b: ([\d.]+) \+ i \* ([\d.]+) \}\)/,
    cellW: null, // desktop: b−a carries the width
    hotRe: /const hot = ([^;]+);/,
  },
  {
    name: "mobile",
    src: mobSrc,
    winRe: /sliceWin = \(u: number\) => \(\{ x: ([^,]+), w: ([^}]+) \}\)/,
    gridRe: /const a = ([\d.]+) \+ i \* ([\d.]+);/,
    cellWRe: /ShelfCell key=\{it\} x=\{a\} y=\{\d+\} w=\{(\d+)\}/,
    hotRe: /const hot = ([^;]+);/,
  },
];

const SLICE = [1, 2]; // [1:3] — start included, stop excluded
const US = [0, 0.5, 1];

for (const s of SCENES) {
  const win = s.src.match(s.winRe);
  ok(`${s.name}: slice window expressions found`, !!win);
  if (!win) continue;
  const [, xExpr, wExpr] = win;

  const grid = s.src.match(s.gridRe);
  ok(`${s.name}: cell grid found`, !!grid);
  if (!grid) continue;
  const a0 = Number(grid[1]);
  const stride = Number(grid[2]);
  const cw = s.cellWRe ? Number(s.src.match(s.cellWRe)?.[1] ?? 0) : Number(grid[3]) - Number(grid[1]);
  ok(`${s.name}: cell width resolves > 0`, cw > 0);

  const hot = s.src.match(s.hotRe);
  ok(`${s.name}: hot rule found`, !!hot);
  if (!hot) continue;

  /* A. window is a constant — no scrub term */
  ok(`${s.name}: window x is a constant (no u term)`, !/\bu\b/.test(xExpr));
  ok(`${s.name}: window w is a constant (no u term)`, !/\bu\b/.test(wExpr));

  /* B. hot rule is pure geometry — no time gate */
  ok(`${s.name}: hot rule has no time gate (no "u <")`, !/u\s*</.test(hot[1]));

  /* C+D. highlighted cells == the slice range at every sampled u */
  let allOk = true;
  const detail = [];
  for (const u of US) {
    const wx = evalExpr(xExpr, u);
    const ww = evalExpr(wExpr, u);
    const lit = [];
    for (let i = 0; i < 4; i++) {
      const a = a0 + i * stride;
      if (wx < a + cw && wx + ww > a) lit.push(i);
    }
    const same = lit.length === SLICE.length && SLICE.every((v, k) => lit[k] === v);
    if (!same) { allOk = false; detail.push(`u=${u} lit=[${lit}]`); }
  }
  ok(`${s.name}: highlighted cells equal the slice range {1,2} at u∈{0,0.5,1}${detail.length ? ` [${detail.join("; ")}]` : ""}`, allOk);
}

if (failed()) {
  console.error(`py-lists-slice-highlight: ${failures()} FAILURE${failures() > 1 ? "S" : ""}`);
  process.exit(1);
}
console.log("py-lists-slice-highlight: PASS");
