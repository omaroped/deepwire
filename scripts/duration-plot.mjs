#!/usr/bin/env node
/* S165 — the audit-duration plot: make audit-time growth VISIBLE in data
 * before it shows in patience. Reads the append-only timings CSV
 * (docs/ops/ci-ops/ci-timings.csv — S138's ledger), renders one ASCII
 * sparkline per gate (last N runs), and flags any gate whose recent
 * median grew ≥2× against its older median (doubling = investigate).
 *
 *   node scripts/duration-plot.mjs [--csv <file>] [--runs 12]
 * Exit 0 always (a WARNING, never red — red means FAILED; this is a trend).
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_CSV = resolve(HERE, "../docs/archive/ops/ci-timings.csv");

const argv = process.argv.slice(2);
const get = (n, d) => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : d);
const csvPath = get("--csv", DEFAULT_CSV);
const RUNS = Number(get("--runs", "12"));

const raw = readFileSync(csvPath, "utf8").trim().split("\n");
const header = raw.shift().split(",");
const rows = raw.map((l) => Object.fromEntries(l.split(",").map((v, i) => [header[i], v])));

const byGate = {};
for (const r of rows) {
  const d = Number(r.duration_s);
  if (!Number.isFinite(d) || d <= 0) continue;
  (byGate[r.gate] ??= []).push({ date: r.date, d });
}

const median = (arr) => {
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

const spark = (vals) => {
  if (vals.length < 2) return vals.map((v) => String(v)).join(",") || "(n/a)";
  const blocks = "▁▂▃▄▅▆▇█";
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const span = hi - lo || 1;
  return [...vals].map((v) => blocks[Math.min(7, Math.floor(((v - lo) / span) * 7.999))]).join("") + ` (last ${vals[vals.length - 1]}s)`;
};

console.log("S165 gate-duration trend (most recent last)\n");
let doubling = 0;
for (const [gate, list] of Object.entries(byGate).sort()) {
  const recent = list.slice(-RUNS);
  const vals = recent.map((r) => r.d);
  const line = spark(vals);
  let flag = "";
  if (recent.length >= 8) {
    const half = Math.floor(recent.length / 2);
    const oldM = median(recent.slice(0, half).map((r) => r.d));
    const newM = median(recent.slice(half).map((r) => r.d));
    if (oldM > 0 && newM >= 2 * oldM) {
      flag = "  ⚠ DOUBLED";
      doubling++;
    }
  }
  console.log(`  ${gate.padEnd(18)} ${line}${flag}`);
}
console.log(`\n${Object.keys(byGate).length} gates tracked from ${rows.length} rows${doubling ? ` — ${doubling} gate(s) DOUBLED, investigate` : " — no doubling detected"}`);
process.exit(0);
