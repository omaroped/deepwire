#!/usr/bin/env node
/* ============================================================
   S138 — THE TIMING LEDGER.

   Appends one row per gate to docs/archive/ops/ci-timings.csv (append-only)
   and prints the run's TOTAL GATE-MINUTES — free CI-cost trending.

   THE ALERT: an audit run > 40 minutes (2400s) alerts LOUDLY. The
   full-catalog audit is ~27min on the reference machine; states grow
   ≈144 per concept, so runtime creep is the leading indicator of
   catalog bloat. An alert is a WARNING (exit 0) — red must mean
   FAILED, never "expensive" — but the summary bot surfaces it and
   the weekly review reads the trend.

   Usage:
     node scripts/ci-timings.mjs --dir gate-reports [--run-id <id>] [--event <push|pull_request|schedule|workflow_dispatch>]
     node scripts/ci-timings.mjs --csv docs/archive/ops/ci-timings.csv   # override target
     node scripts/ci-timings.mjs --dry                            # print rows, append nothing

   CSV schema (docs/archive/ops/ci-timings.csv, append-only):
     date,run_id,event,gate,duration_s,status,total_gate_min
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const DEFAULT_CSV = path.join(ROOT, "docs", "archive", "ops", "ci-timings.csv");
const AUDIT_ALERT_S = 40 * 60; // S138 — the 40-minute audit alert

const argv = process.argv.slice(2);
const flag = (n) => argv.find((a) => a.startsWith(`--${n}=`));
const val = (n, d) => (flag(n) ? flag(n).split("=").slice(1).join("=") : d);
const DIR = val("dir", "gate-reports");
const CSV = flag("csv") ? path.resolve(val("csv")) : DEFAULT_CSV;
const RUN_ID = val("run-id", "local-" + new Date().toISOString().slice(0, 10));
const EVENT = val("event", "local");
const DRY = argv.includes("--dry");

if (!fs.existsSync(DIR)) {
  console.error(`ci-timings: no gate-report directory at ${DIR}`);
  process.exit(2);
}

const rows = [];
for (const f of fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).sort()) {
  try {
    const j = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
    if (j?.gate && typeof j.duration_s === "number") rows.push(j);
  } catch {
    /* malformed report → skip; the summary bot already backstops */
  }
}
if (!rows.length) {
  console.error("ci-timings: no parseable gate reports");
  process.exit(2);
}

const totalS = rows.reduce((a, r) => a + r.duration_s, 0);
const totalMin = Math.round(totalS / 60);
const date = new Date().toISOString().slice(0, 10);
const csvRows = rows.map((r) => [date, RUN_ID, EVENT, r.gate, r.duration_s, r.status ?? "unknown", totalMin].join(","));

console.log(`Timing ledger — run ${RUN_ID} (${EVENT}): ${rows.length} gates, total ${totalMin} gate-min`);
for (const r of csvRows) console.log("  " + r);

/* THE ALERT (visible, non-fatal — red means FAILED, cost means cost) */
let alerted = false;
for (const r of rows) {
  if (r.gate === "audit" && r.duration_s > AUDIT_ALERT_S) {
    alerted = true;
    console.log(`⚠️  ALERT: audit ran ${Math.round(r.duration_s / 60)} min (> ${AUDIT_ALERT_S / 60} min). States grow ≈144/concept — audit the catalog for bloat BEFORE adding concepts.`);
  }
}
if (!alerted) console.log(`no alerts (audit threshold: > ${AUDIT_ALERT_S / 60} min)`);

/* free CI-cost trending: the run's total, one line the trend reader greps */
console.log(`TOTAL_GATE_MIN=${totalMin} run=${RUN_ID} event=${EVENT}`);

if (DRY) {
  console.log("dry run — nothing appended");
} else {
  fs.mkdirSync(path.dirname(CSV), { recursive: true });
  if (!fs.existsSync(CSV)) fs.writeFileSync(CSV, "date,run_id,event,gate,duration_s,status,total_gate_min\n");
  fs.appendFileSync(CSV, csvRows.join("\n") + "\n");
  console.log(`appended ${csvRows.length} rows → ${path.relative(ROOT, CSV)}`);
}
process.exit(0);
