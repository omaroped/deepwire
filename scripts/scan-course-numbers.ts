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

if (failures.length) {
  for (const f of failures) console.error(`  ✗ ${f}`);
  console.error(`scan-course-numbers: ${failures.length} violation(s)`);
  process.exit(1);
}
console.log("scan-course-numbers: clean (R1 course-constants derivation; drones R2–R5 sections retired with the course)");
