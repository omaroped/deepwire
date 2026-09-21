#!/usr/bin/env node
/* ============================================================
   S114 — the monthly drift-rate report.

   Walks tests/visual/reports/regress-check-*.json (regress mode
   only — promote runs are recorded in PROMOTIONS.md, not here)
   and prints the drift rate per month: frames compared, frames
   drifted, worst frame, and the implied promotions. The plot is
   a committed markdown table — readable in a terminal, diffable
   in review, and impossible to break with a chart dependency.

   Usage:
     node scripts/drift-rate.mjs            # table to stdout
     node scripts/drift-rate.mjs --json     # machine-readable
   The monthly ritual: run it, paste the new row into
   docs/perf/drift-rate.md, eyeball the trend.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPORTS = path.resolve(__dirname, "../tests/visual/reports");
const JSON_MODE = process.argv.includes("--json");

const files = fs
  .readdirSync(REPORTS)
  .filter((f) => /^regress-check-.*\.json$/.test(f))
  .sort();

const byMonth = new Map();
for (const f of files) {
  let r;
  try {
    r = JSON.parse(fs.readFileSync(path.join(REPORTS, f), "utf8"));
  } catch {
    continue; // a torn report is skipped, not fatal — the census notes it
  }
  if (r.mode !== "regress") continue;
  const month = (r.generatedAt ?? "").slice(0, 7); // YYYY-MM
  if (!month) continue;
  const m = byMonth.get(month) ?? { runs: 0, frames: 0, drift: 0, worst: null, worstRatio: 0, torn: 0 };
  m.runs += 1;
  m.frames += r.frames ?? 0;
  m.drift += r.drift ?? 0;
  const ratios = Object.entries(r.ratios ?? {});
  for (const [frame, ratio] of ratios) {
    if (ratio > m.worstRatio) {
      m.worstRatio = ratio;
      m.worst = frame;
    }
  }
  byMonth.set(month, m);
}

const months = [...byMonth.keys()].sort();
if (JSON_MODE) {
  console.log(JSON.stringify(Object.fromEntries(months.map((k) => [k, byMonth.get(k)])), null, 2));
  process.exit(0);
}

console.log("drift rate by month (regress runs only)\n");
console.log("| month | runs | frames | drifted | drift rate | worst frame | worst ratio |");
console.log("|-------|------|--------|---------|------------|-------------|-------------|");
for (const k of months) {
  const m = byMonth.get(k);
  const rate = m.frames ? ((m.drift / m.frames) * 100).toFixed(3) + "%" : "—";
  const worst = m.worstRatio ? (m.worstRatio * 100).toFixed(3) + "%" : "0.000%";
  console.log(`| ${k} | ${m.runs} | ${m.frames} | ${m.drift} | ${rate} | ${m.worst ?? "—"} | ${worst} |`);
}
console.log(
  "\nlaw: a month with drift > 0 and no PROMOTIONS.md rows for those frames = unexplained drift — investigate, never re-baseline blindly.",
);
