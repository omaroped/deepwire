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

/* ---------- verdict ---------- */
if (failures.length) {
  console.error(`scan-course-numbers: ${failures.length} violation(s)`);
  for (const f of failures) console.error("  ✗ " + f);
  process.exit(1);
}
console.log("scan-course-numbers: clean (R1 derivation, R2 scene literals, R3 prose near-miss)");

/* ---------- mutation self-test ---------- */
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
}
