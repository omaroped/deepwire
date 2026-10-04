/**
 * S076 — Course-number scanner: the mechanical law that every governed
 * number traces to src/lib/course-constants.
 *
 * R1  derivation self-check — recompute every derived table from the base
 *     constants; the module lies about itself → fail.
 * R2  scene display literals — the governed values ("3.7", "11.1", "14.8",
 *     "22.2") must never appear as standalone string literals in drones
 *     scenes; they must come from the module.
 * R3  prose near-miss — AR/EN content + drones quizzes may contain the
 *     governed values themselves, but a value within ±5% of a governed
 *     value that is NOT the governed value is a rot signature (wrong
 *     arithmetic, fat-fingered decimal) → fail. Whitelist entries need a
 *     reason string (visible escape hatch, same discipline as docs-lint).
 *
 * Run: bun scripts/scan-course-numbers.ts
 * Mutation self-test: bun scripts/scan-course-numbers.ts --plant
 *   (temporarily injects a near-miss into a quiz file, expects the scan
 *    to FAIL, restores the file — proves the detector bites)
 */
import fs from "node:fs";
import path from "node:path";
import {
  CELL_VOLTAGE_V,
  SERIES_VOLTAGES,
  seriesVoltageLabel,
  enduranceMinutes,
  maxDischargeA,
  escBandA,
  rpmNoLoad,
  MOTOR_KV,
} from "../src/lib/course-constants/index";

const failures: string[] = [];
const fail = (rule: string, msg: string) => failures.push(`[${rule}] ${msg}`);

/* ---------- R1: derivation self-check ---------- */
if (CELL_VOLTAGE_V !== 3.7) fail("R1", `CELL_VOLTAGE_V drifted: ${CELL_VOLTAGE_V}`);
for (const cells of [3, 4, 6] as const) {
  const derived = Math.round(CELL_VOLTAGE_V * cells * 10) / 10;
  if (derived !== SERIES_VOLTAGES[cells]) {
    fail("R1", `SERIES_VOLTAGES[${cells}] = ${SERIES_VOLTAGES[cells]} ≠ 3.7×${cells} = ${derived}`);
  }
  if (seriesVoltageLabel(cells) !== SERIES_VOLTAGES[cells].toFixed(1)) {
    fail("R1", `seriesVoltageLabel(${cells}) disagrees with the table`);
  }
}
if (maxDischargeA(25, 10) !== 250) fail("R1", `maxDischargeA(25,10) = ${maxDischargeA(25, 10)} ≠ 250`);
const [escLo, escHi] = escBandA(70);
if (escLo !== 80 || escHi !== 100) fail("R1", `escBandA(70) = [${escLo}, ${escHi}] ≠ [80, 100]`);
if (rpmNoLoad(520, 14.8) !== 7696) fail("R1", `rpmNoLoad(520, 14.8) = ${rpmNoLoad(520, 14.8)} ≠ 7696`);
const endurance = enduranceMinutes(10, 21);
if (Math.abs(endurance - 60 * 10 / 21) > 1e-9) fail("R1", "enduranceMinutes(10,21) drifted from 60×10÷21");

/* ---------- governed values (R2 + R3) ---------- */
const GOVERNED = [3.7, 11.1, 14.8, 22.2, 250, 520, 2.4, 5.8];
const GOVERNED_STRINGS = ["3.7", "11.1", "14.8", "22.2"];

/* ---------- R2: scene display literals ---------- */
const scenesDir = path.resolve(import.meta.dir, "../src/components/animations/drones");
for (const f of fs.readdirSync(scenesDir).filter((f) => f.endsWith("-scene.tsx"))) {
  const src = fs.readFileSync(path.join(scenesDir, f), "utf8");
  for (const v of GOVERNED_STRINGS) {
    const re = new RegExp(`(['"])${v.replace(".", "\\.")}\\1`);
    if (re.test(src)) fail("R2", `${f} retypes governed value "${v}" as a display literal — import from @/lib/course-constants`);
  }
}

/* ---------- R3: prose near-miss ---------- */
const NEAR_MISS_WHITELIST = new Set<string>([
  /* the Tattu 22000 mAh 6S real-world battery WEIGHS 3.6 kg — a mass, not a
     cell voltage; appears in dr-battery/dr-flight-time/dr-propulsion-choice AR+EN */
  "src/content/drones/dr-battery.ts:3.6",
  "src/content/drones/dr-flight-time.ts:3.6",
  "src/content/drones/dr-propulsion-choice.ts:3.6",
  /* (further entries need a reason string — same discipline as docs-lint) */
]);
const numRe = /\d+(?:\.\d+)?/g;
const contentFiles: Array<{ file: string; text: string }> = [];
for (const f of fs.readdirSync(path.resolve(import.meta.dir, "../src/content/drones")).filter((f) => f.endsWith(".ts"))) {
  contentFiles.push({ file: `src/content/drones/${f}`, text: fs.readFileSync(path.resolve(import.meta.dir, "../src/content/drones", f), "utf8") });
}
for (const f of ["drones-a.ts", "drones-b.ts"]) {
  contentFiles.push({ file: `src/content/quizzes/${f}`, text: fs.readFileSync(path.resolve(import.meta.dir, "../src/content/quizzes", f), "utf8") });
}
for (const { file, text } of contentFiles) {
  for (const m of text.matchAll(numRe)) {
    const raw = m[0];
    /* rot signature = a DECIMAL near a governed value ("22.4" vs "22.2", "5.9" vs "5.8").
       Bare integers ("6S", "11", "15") are counts/coordinates, not arithmetic rot — exempt. */
    if (!raw.includes(".")) continue;
    const n = parseFloat(raw);
    for (const g of GOVERNED) {
      if (Math.abs(n - g) <= 1e-9) continue; /* exact governed value: allowed */
      if (Math.abs(n - g) <= 0.05 * g && !NEAR_MISS_WHITELIST.has(`${file}:${raw}`)) {
        fail("R3", `${file}: near-miss ${raw} vs governed ${g} (±5%) — every number traces to the source or it does not ship`);
      }
    }
  }
}

/* ============================================================
   S119 — THE DRONES DOUBLE-LOCK (R4 + R5): "every number traces
   to the source" becomes mechanical.
   ============================================================ */

/* every numeric fact value, flattened (numbers, arrays, object leaves) */
function factNumbers(v: unknown, out: number[] = []): number[] {
  if (typeof v === "number" && Number.isFinite(v)) out.push(v);
  else if (Array.isArray(v)) for (const x of v) factNumbers(x, out);
  else if (v && typeof v === "object") for (const x of Object.values(v as Record<string, unknown>)) factNumbers(x, out);
  return out;
}
const flatten = (v: unknown) => factNumbers(v, []);

/* ---------- R4: facts ↔ course-constants cross-lock ---------- */
/* Direction 1: every fact value must derive from course-constants OR sit in
   the reasoned whitelist. A "fact" nobody can derive is a mystery number —
   exactly the invented-value class (D-013/D-017/D-019) this program kills. */
const FACTS_WHITELIST: Record<string, string> = {
  /* Tattu 22000 mAh 6S ≈ 3.6 kg — a real-world pack spec from transcript p4,
     not a derivation of the constants module (receipt: tattu-pack) */
  "22000": "Tattu pack capacity (mAh), transcript p4 — real-world spec, not derived",
  "3.6": "Tattu pack weight (kg), transcript p4 — real-world spec, not derived",
  /* the market discharge-rate range quoted in p4 ("25 45 الى 200") — market
     endpoints, not derivable arithmetic (receipt: c-rating-range) */
  "45": "C-rate range midpoint quoted in p4 — market survey value",
  "200": "C-rate range upper endpoint quoted in p4 — market survey value",
  /* six transmitter channels (receipt: rc-six-channels) — a count from p5 */
  "6": "training transmitter channel count, transcript p5",
  /* the 10000 mAh worked example pack (10 Ah expressed in mAh in the
     transcript; the module stores 10 Ah = WORKED_PACK_AH) */
  "10000": "worked-example pack capacity in mAh (10 Ah × 1000), transcript p4",
  /* brushless motors output three phases (receipt: brushless-three-phase, p3) */
  "3": "brushless motor phase count, transcript p3 («ثلاث فازات»)",
  /* the worked examples' current draws (receipts: worked-current-40a /
     worked-current-21a, p4) — example inputs, not derivable constants */
  "40": "worked-example battery draw (A), transcript p4",
  "21": "worked-example flight-time current (A), transcript p4",
};

const governedNumbers = new Set<number>([
  CELL_VOLTAGE_V,
  ...Object.values(SERIES_VOLTAGES),
  3,
  4,
  6, // series cell COUNTS — structural keys of SERIES_VOLTAGES
  maxDischargeA(25, 10), // 250
  ...escBandA(70), // 80, 100
  rpmNoLoad(520, 14.8), // 7696
  MOTOR_KV, // 520
  ...[2.4, 5.8], // LINK_FREQS_GHZ (redeclared numerically — import kept minimal)
  2, // THRUST_WEIGHT_MIN / ENDURANCE_SAFETY_FACTOR
  25, // WORKED_C_RATING
  10, // WORKED_PACK_AH
  Math.round(enduranceMinutes(10, 21) * 10) / 10, // 28.6
  enduranceMinutes(10, 21) / 2, // 14.3
]);

const registry = JSON.parse(fs.readFileSync(path.resolve(import.meta.dir, "../facts/facts.json"), "utf8"));
/* Q8.1 — pin the fact shape this gate reads (value may be scalar or nested). */
interface FactEntry { value: unknown; [k: string]: unknown }
const factEntries = Object.entries<FactEntry>((registry.facts ?? {}) as Record<string, FactEntry>);
for (const [id, fact] of factEntries) {
  for (const n of flatten(fact.value)) {
    if (governedNumbers.has(n)) continue;
    if (FACTS_WHITELIST[String(n)]) continue;
    fail("R4", `facts.json [${id}]: mystery number ${n} — derives from no course constant and carries no whitelist reason (every number traces to the source)`);
  }
}
/* Direction 2: every governed constant must HAVE a receipt in the registry —
   the module may not govern numbers the facts registry doesn't vouch for. */
const registryNumbers = new Set<number>();
for (const fact of factEntries) for (const n of flatten(fact[1].value)) registryNumbers.add(n);
for (const g of [CELL_VOLTAGE_V, ...Object.values(SERIES_VOLTAGES), 2.4, 5.8, 25, 2]) {
  if (!registryNumbers.has(g)) fail("R4", `course constant ${g} has no fact receipt in facts.json — the module governs an unvouched number`);
}

/* ---------- R5: visible-text numbers in scenes ---------- */
/* A learner can only SEE JSX text content and template-literal output.
   Numbers there must match a fact value (the receipt) or course constants.
   SVG geometry attributes (x/y/d=/strokeWidth/…) are excluded by
   construction — coordinates are design, not pedagogy. */
const SCENE_R5_WHITELIST: Record<string, string> = {
  /* dr-anatomy labels the RC band inline as a fraction of its labels
     (2.4G/5.8G chips are STRING literals — R5 sees the 4 and 8 tail only
     via the band text below) — entries need a reason, same discipline */
  "src/components/animations/drones/dr-anatomy-scene.tsx:5.8": "5.8 GHz video-band chip — string form of LINK_FREQS_GHZ, receipt rc-frequencies",
  /* dr-radio-link's RSSI meter shows -92 dB — an illustrative telemetry
     example rendered as a static demo value, not a course-governed number;
     the course transcript (p6) carries no dB figure to receipt it against */
  "src/components/animations/drones/dr-radio-link-scene.tsx:92": "illustrative RSSI demo value (-92 dB) — display example, not a governed course fact",
  /* dr-propulsion-choice's motor chip reads 14" — an illustrative propeller
     size; the transcripts name no inch figure to receipt it against */
  "src/components/animations/drones/dr-propulsion-choice-scene.tsx:14": "illustrative propeller size (14 in) — display example, not a governed course fact",
  /* dr-flight-time shows the substitution step 600 ÷ 21 ≈ 28.6 — 600 is the
     DERIVED numerator 60 min × 10 Ah (WORKED_PACK_AH), not an independent fact */
  "src/components/animations/drones/dr-flight-time-scene.tsx:600": "derived numerator 60 × 10 = 600 (enduranceMinutes inputs), receipt endurance-law + worked-current-21a",
};
const stripComments = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
/* unicode escape sequences inside template literals (\u00d7 etc.) leak their
   hex digits into the number scan — decode them to their real glyphs first */
const decodeEscapes = (s: string) => s.replace(/\\u([0-9a-fA-F]{4})/g, (_m, h) => String.fromCharCode(parseInt(h, 16)));
const stripGeometry = (s: string) =>
  s
    .replace(/d\s*=\s*(\{["'`][\s\S]*?["'`]\}|"[\s\S]*?"|`[\s\S]*?`)/g, " ") // path data, all forms, multiline
    .replace(/[a-zA-Z-]+\s*=\s*\{`[^`[^`]*`\}/g, " ") // attr={template} — attribute templates are geometry or code-built strings, not text nodes
    .replace(/\+=\s*`[^`[^`]*`/g, " ") // path-building statements (staticPath += `L ...`)
    .replace(/\b(x1|x2|y1|y2|cx|cy|r|rx|ry|x|y|width|height|strokeWidth|fontSize|dur|speed|opacity|offset|gap|stepT|phase|dir|delay|duration|points|viewBox|cells|level|turns|count|index|i|n|a|b)\s*=\s*\{?\s*-?\d+(?:\.\d+)?\s*\}?/g, " ");
const textExtract = (s: string) => {
  const chunks: string[] = [];
  for (const m of s.matchAll(/`[^`]*`/g)) chunks.push(m[0]); // template literals (rendered output)
  for (const m of s.matchAll(/>\s*([^<>{}]+?)\s*</g)) chunks.push(m[1]); // JSX text nodes
  /* keep only WORDY chunks — a visible teaching number sits inside text
     (≥ 3 consecutive Latin letters, e.g. "520KV", or any Arabic letter) —
     but CODE-shaped chunks (arrow functions → waypoint arrays, return
     statements) are geometry/tooling, not pedagogy; lone displayed digits
     are pinned mechanically by readoutEquals anyway. */
  return chunks
    .filter((c) => /[\u0600-\u06FF]|[A-Za-z]{3,}/.test(c))
    .filter((c) => !(c.includes("=>") || /\breturn\b/.test(c) || /^\s*[-\w]*\s*=\s*[[{]/.test(c)))
    .join("\n");
};
for (const f of fs.readdirSync(scenesDir).filter((f) => f.endsWith("-scene.tsx"))) {
  const file = `src/components/animations/drones/${f}`;
  const visible = textExtract(decodeEscapes(stripGeometry(stripComments(fs.readFileSync(path.join(scenesDir, f), "utf8")))));
  for (const m of visible.matchAll(numRe)) {
    const raw = m[0];
    const n = parseFloat(raw);
    if (!Number.isFinite(n) || n <= 2) continue; // indices, tiny multipliers
    if (governedNumbers.has(n)) continue;
    if (registryNumbers.has(n)) continue; // a fact receipt vouches for it
    if (FACTS_WHITELIST[String(n)]) continue;
    if (SCENE_R5_WHITELIST[`${file}:${raw}`]) continue;
    fail("R5", `${file}: visible number ${raw} matches no fact receipt or course constant — the learner sees an unvouched number`);
  }
}

/* ---------- verdict ---------- */
if (failures.length) {
  console.error(`scan-course-numbers: ${failures.length} violation(s)`);
  for (const f of failures) console.error("  ✗ " + f);
  process.exit(1);
}
console.log("scan-course-numbers: clean (R1 derivation, R2 scene literals, R3 prose near-miss, R4 facts double-lock, R5 visible-text numbers)");

/* ---------- S119 mutation self-test ---------- */
if (process.argv.includes("--plant")) {
  const quizPath = path.resolve(import.meta.dir, "../src/content/quizzes/drones-b.ts");
  const original = fs.readFileSync(quizPath, "utf8");
  const planted = original.replace("22.2", "22.4");
  if (planted === original) {
    console.error("plant: could not find 22.2 in drones-b.ts to corrupt");
    process.exit(2);
  }
  fs.writeFileSync(quizPath, planted);
  const { execFileSync } = await import("node:child_process");
  let bit = false;
  try {
    execFileSync("bun", [path.resolve(import.meta.dir, "scan-course-numbers.ts")], { stdio: "pipe" });
  } catch {
    bit = true; /* non-zero exit = the detector caught the plant */
  } finally {
    fs.writeFileSync(quizPath, original);
  }
  if (!bit) {
    console.error("plant: scanner PASSED with a planted near-miss — the detector is blind");
    process.exit(1);
  }
  console.log("plant: near-miss 22.4 correctly failed the scan (file restored) — detector proven");

  /* S119 plant: a MYSTERY NUMBER in the facts registry must fail R4 */
  const factsPath = path.resolve(import.meta.dir, "../facts/facts.json");
  const factsOriginal = fs.readFileSync(factsPath, "utf8");
  const factsJson = JSON.parse(factsOriginal);
  factsJson.facts["cell-voltage"].value = 3.9; // a "3.9 V cell" exists in no source
  fs.writeFileSync(factsPath, JSON.stringify(factsJson, null, 2) + "\n");
  let bit2 = false;
  try {
    execFileSync("bun", [path.resolve(import.meta.dir, "scan-course-numbers.ts")], { stdio: "pipe" });
  } catch {
    bit2 = true;
  } finally {
    fs.writeFileSync(factsPath, factsOriginal);
  }
  if (!bit2) {
    console.error("plant: scanner PASSED with a mystery fact value 3.9 — the double-lock is decorative");
    process.exit(1);
  }
  console.log("plant: mystery fact value 3.9 correctly failed R4 (file restored) — double-lock proven");
}
