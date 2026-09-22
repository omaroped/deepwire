#!/usr/bin/env node
/* ============================================================
   S140 — THE MONTHLY CI COST CAP.

   Reads the timing ledger (docs/archive/ops/ci-timings.csv, appended per
   run by the summary job) and compares THIS MONTH'S total
   gate-minutes against the cap.

   Cap law: 3000 gate-minutes/month (≈50 full pipeline runs on the
   graph's reference durations). Exceeding the cap ALERTS — it is a
   WARNING (exit 0), not a gate failure: red means FAILED, cost
   means cost. The alert's job is to force a conversation before
   the bill forces one.

   Usage:
     node scripts/ci-cost-cap.mjs [--csv docs/archive/ops/ci-timings.csv] [--cap 3000] [--month 2026-09]
   Exit: 0 (under cap / alert-but-warning / empty ledger), 2 (usage error).
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const argv = process.argv.slice(2);
const flag = (n) => argv.find((a) => a.startsWith(`--${n}=`));
const num = (n, d) => (flag(n) ? Number(flag(n).split("=").slice(1).join("=")) : d);
const str = (n, d) => (flag(n) ? flag(n).split("=").slice(1).join("=") : d);
const CSV = flag("csv") ? path.resolve(str("csv")) : path.join(ROOT, "docs", "archive", "ops", "ci-timings.csv");
const CAP = num("cap", 3000);
const now = new Date();
const MONTH = str("month", `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`);

if (!fs.existsSync(CSV)) {
  console.log(`cost-cap: no ledger at ${path.relative(ROOT, CSV)} yet — nothing to trend (cap ${CAP} min stands).`);
  process.exit(0);
}
const lines = fs.readFileSync(CSV, "utf8").trim().split("\n").slice(1).filter(Boolean);
if (!lines.length) {
  console.log(`cost-cap: ledger is empty — cap ${CAP} min/month stands.`);
  process.exit(0);
}

let monthTotal = 0;
let runIds = new Set();
for (const line of lines) {
  const [date, runId, , , durationS] = line.split(",");
  if (typeof date === "string" && date.startsWith(MONTH)) {
    monthTotal += Number(durationS) || 0;
    runIds.add(runId);
  }
}
const totalMin = Math.round(monthTotal / 60);
const pct = Math.round((totalMin / CAP) * 100);
console.log(`cost-cap · ${MONTH}: ${totalMin} gate-min across ${runIds.size} runs — ${pct}% of the ${CAP} min cap`);
if (totalMin > CAP) {
  console.log(`⚠️  ALERT: monthly CI cost ${totalMin} min EXCEEDS the ${CAP} min cap. Profile before adding: the audit grows ≈144 states/concept; sharding beats sprawling.`);
} else if (pct >= 80) {
  console.log(`⚠️  approaching the cap (≥80%) — review the ci-timings trend before the next wave.`);
} else {
  console.log("under cap — carry on.");
}
process.exit(0);
