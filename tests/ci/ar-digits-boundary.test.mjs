/*
 * RB5-w5 (ORDERS 16:00, a65b48b3) — the ARABIC-INDIC DIGIT boundary law.
 *
 * Defect it pins: rb-kinematics's EN goldens rendered Arabic-Indic digits
 * (the guided-1 DOF counter read ٣; guided-5 showed ٦) because the DOF
 * counter call sites invoked arDigits() with NO lang argument — and
 * units.arDigits DEFAULTS to "ar". The kit's display boundary
 * (rb-kinematics-kit deg/fmtNum, the kit:68 shape
 * `lang === "ar" ? arDigits(s) : s`) is the right pattern; the counters
 * reached past it.
 *
 *   L1 RENDER — every exported display formatter of the rb-kinematics kit
 *      (deg, fmtNum, fmtM, fmtPt, intNum) emits NO U+0660–U+0669 in an EN
 *      render over a value matrix (integers, negatives, decimals), and the
 *      SAME formatter emits Arabic-Indic digits for lang="ar" whenever the
 *      rendered string carries a digit — the AR side of the boundary stays
 *      honest (digit-for-digit both ways, per lang). The lang-aware integer
 *      formatter intNum is part of the boundary surface the fix introduces:
 *      a missing export is an L1 failure, not a crash.
 *   L2 BOUNDARY — every arDigits( call site under src/ is lang-guarded:
 *      the call carries an explicit `lang` argument, or the line (or the
 *      line opening its ternary) tests `lang === "ar"`. The definition in
 *      rb-kit/units.ts is covered by the same rule (its signature names
 *      lang, its internal call sites are ternary-guarded) — no exemptions.
 *   L3 PRIMITIVE — the units.arDigits contract itself: lang="en" returns
 *      the string unchanged (L6), lang="ar" (and the documented default)
 *      maps every Western digit to Arabic-Indic. The `= "ar"` default stays
 *      (the guarded-ternary idiom depends on it) — the trap it poses for
 *      lang-blind callsites is contained by L2's guard scan, not removed.
 *
 * RED-first record: docs/evidence/D/RB5/ar-digits/law-RED.txt — four
 * unguarded sites (rb-kinematics-scene-steps.tsx:69, rb-kinematics-steps.tsx:138,
 * rb-kinematics-mobile-steps.tsx:92 and :371). The 16:00 verdict named three;
 * the fourth (StepWhy — the guided-5 golden's own DOF counter) is the same
 * defect class and is pinned by the same law.
 *
 * Run: bun tests/ci/ar-digits-boundary.test.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { ok, failures } from "./assert.mjs";

const repo = path.resolve(import.meta.dirname, "..", "..");

/* ---------- L1 — the render side: EN never emits U+0660–U+0669 ---------- */

const { deg, fmtNum, fmtM, fmtPt, intNum } = await import(
  "file://" + path.join(repo, "src/components/animations/robotics/rb-kinematics-kit.tsx")
);

const AR_DIGIT = /[\u0660-\u0669]/;
const VALUES = [0, 1, 3, 6, -2, -38, 0.42, -0.05, 123.45, -123.45];

const kitExports = { deg, fmtNum, fmtM, fmtPt, intNum };
const missing = Object.entries(kitExports).filter(([, x]) => typeof x !== "function").map(([n]) => n);
ok("L1 the kit exposes every lang-aware formatter (deg/fmtNum/fmtM/fmtPt/intNum)", missing.length === 0,
  missing.length ? "missing: " + missing.join(", ") : "");

const renderers = [
  ["deg", (v, lang) => deg(v, lang)],
  ["fmtNum", (v, lang) => fmtNum(v, lang)],
  ["fmtM", (v, lang) => fmtM(v, lang, lang === "ar" ? "م" : "m")],
  ["fmtPt", (v, lang) => fmtPt({ x: v, y: -v }, lang, lang === "ar" ? "م" : "m")],
  ["intNum", (v, lang) => intNum(v, lang)],
].filter(([n]) => !missing.includes(n));

const enHits = [];
let enScanned = 0;
for (const [name, fn] of renderers) {
  for (const v of VALUES) {
    const out = fn(v, "en");
    enScanned++;
    if (AR_DIGIT.test(out)) enHits.push(`${name}(${v}, en) -> ${JSON.stringify(out)}`);
  }
}
if (enHits.length) console.log(enHits.map((h) => "  ✗ EN hit: " + h).join("\n"));
ok(`L1 EN render surface: ${enScanned} formatter calls, 0 Arabic-Indic (U+0660–U+0669) hits`,
  enScanned === renderers.length * VALUES.length && enHits.length === 0);

/* … and the AR side stays honest: digit-bearing strings render Arabic-Indic */
const arMisses = [];
let arScanned = 0;
for (const [name, fn] of renderers) {
  for (const v of VALUES) {
    const out = fn(v, "ar");
    arScanned++;
    if (!AR_DIGIT.test(out)) arMisses.push(`${name}(${v}, ar) -> ${JSON.stringify(out)}`);
  }
}
if (arMisses.length) console.log(arMisses.map((h) => "  ✗ AR miss: " + h).join("\n"));
ok(`L1 AR render surface: ${arScanned} formatter calls, all digit-bearing`,
  arScanned === renderers.length * VALUES.length && arMisses.length === 0);

/* ---------- L2 — the source boundary: every arDigits( site is lang-guarded ---------- */

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(tsx?|mjs)$/.test(e.name)) yield p;
  }
}

const SRC = path.join(repo, "src");
const violations = [];
for (const file of walk(SRC)) {
  const rel = path.relative(repo, file);
  /* strip BLOCK comments first (newlines preserved so line numbers stay
     true — a docblock that merely MENTIONS arDigits( is not a call site),
     then per-line // comments */
  const text = fs.readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const code = raw.replace(/\/\/.*$/, "");
    if (!code.includes("arDigits(")) continue;
    // extract the FULL argument list (one nesting level deep: String(i + 1))
    let args = "";
    const start = code.indexOf("arDigits(") + "arDigits(".length;
    for (let depth = 1, k = start; k < code.length; k++) {
      const ch = code[k];
      if (ch === "(") depth++;
      else if (ch === ")") { depth--; if (depth === 0) break; }
      args += ch;
    }
    const explicitLang = /\blang\b/.test(args);
    const ternaryHere = /\blang\s*===?\s*["']ar["']/.test(code);
    // multi-line ternary: walk up through `?`/`:` plumbing to the head line
    // that opens the ternary — the guard (`lang === "ar"`) lives there
    let guardedAbove = false;
    for (let j = i - 1; j >= 0 && j >= i - 6; j--) {
      const prev = lines[j].trim();
      if (!prev) continue;
      if (/^[?:]/.test(prev)) continue;
      guardedAbove = /\blang\s*===?\s*["']ar["']/.test(prev);
      break;
    }
    if (!(explicitLang || ternaryHere || guardedAbove)) violations.push(`${rel}:${i + 1}: ${raw.trim()}`);
  }
}
if (violations.length) console.log(violations.map((v) => "  ✗ unguarded arDigits site: " + v).join("\n"));
ok("L2 every arDigits( call site under src/ is lang-guarded", violations.length === 0);

/* ---------- L3 — the units primitive itself: the per-lang contract ---------- */
/* (the `= "ar"` default STAYS — the guarded-ternary idiom across the scenes
   calls arDigits with one arg inside `lang === "ar" ?` branches; the trap
   is contained by L2's guard scan, not by the signature) */

const { arDigits } = await import(
  "file://" + path.join(repo, "src/components/animations/robotics/rb-kit/units.ts")
);
ok("L3 arDigits(s, en) returns s unchanged (L6: EN renders Latin digits)",
  arDigits("6-42", "en") === "6-42");
ok("L3 arDigits(s, ar) maps every Western digit to Arabic-Indic",
  arDigits("0123456789", "ar") === "٠١٢٣٤٥٦٧٨٩");
ok("L3 arDigits default call is AR (documented trap: guarded callsites only)",
  arDigits("6") === "٦");

/* ---------- L4 — the labels tree: ONE digit system per locale (R6) ---------- */
/* Defect it pins (Director 04:40, 7e14d8a9 PARTIAL): the rb-kinematics s6 DOF
   card drew the counter «٦» (intNum) beside the readout "6 ← 3" — Arabic-Indic
   and Western digits in ONE card. R6: never mix digit systems in one label.
   The AR locale tree of rb-kinematics-scene-labels.ts must carry ZERO Western
   digits; digit-bearing values come from the intNum/arDigits formatters at
   render, not from hand-typed literals. The exact-string pin is the truth pin
   for the s6 readout (the w6d dns convention: the pin MOVES with the accepted
   string, it is never loosened). */

const { RB_KINEMATICS_SCENE_LABELS } = await import(
  "file://" + path.join(repo, "src/components/animations/robotics/rb-kinematics-scene-labels.ts")
);

const WESTERN = /[0-9]/;
const arEntries = Object.entries(RB_KINEMATICS_SCENE_LABELS.ar).filter(([, v]) => typeof v === "string");
const westernHits = arEntries.filter(([, v]) => WESTERN.test(v)).map(([k, v]) => `${k}: ${JSON.stringify(v)}`);
if (westernHits.length) console.log(westernHits.map((h) => "  ✗ Western digit in an AR label: " + h).join("\n"));
ok(`L4 rb-kinematics AR labels: ${arEntries.length} strings, 0 Western digits (one digit system per R6)`,
  arEntries.length >= 20 && westernHits.length === 0);
ok("L4 s6 DOF readout truth pin: ar «٣ ← ٦» (source in true reading order, dns RTL-forward convention — Arabic-Indic digits form one RTL run with the arrow, so the render puts ٣ first-read at the right and ← points forward)",
  RB_KINEMATICS_SCENE_LABELS.ar.dofFromTo === "٣ ← ٦");
ok("L4 s6 DOF readout truth pin: en \"3 → 6\" stays byte-identical",
  RB_KINEMATICS_SCENE_LABELS.en.dofFromTo === "3 → 6");

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "\nAR-DIGITS BOUNDARY LAW: GREEN" : `\nAR-DIGITS BOUNDARY LAW: RED — ${f} failure(s)`);
process.exit(f === 0 ? 0 : 1);
