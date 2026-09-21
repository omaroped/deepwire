#!/usr/bin/env bun
/* ============================================================
   S129 — bundle budget WITH DELTAS.

   The budget law:  warn at 190 KB, fail at 200 KB (gzipped
   initial-route JS). The DELTA is the information, the absolute
   number is context — every report reads like
       "187.9 KB (+3.2 KB ⚠️)"

   Baseline: docs/perf/bundle-baseline.json (committed — the
   last main-branch measurement). `--save-baseline` refreshes it
   from a live measurement; a baseline bump on main is the
   reviewer-visible moment the budget conversation happened.

   Usage:
     bun scripts/bundle-delta.mjs                       # measure :3100, compare, exit per verdict
     bun scripts/bundle-delta.mjs --base=http://…       # other server
     bun scripts/bundle-delta.mjs --save-baseline       # measure + refresh committed baseline
     bun scripts/bundle-delta.mjs --kb=187.9 --baseline-kb=184.7   # pure arithmetic (tests/CI)
   Exit codes: 0 pass/warn (⚠ printed), 1 fail (>200 KB), 2 usage/measure error.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { measureInitialJS, formatLine, verdict, WARN_KB, FAIL_KB } from "./lib/measure-initial-js.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASELINE = path.join(__dirname, "..", "docs", "perf", "bundle-baseline.json");

const argv = process.argv.slice(2);
const flag = (n) => argv.find((a) => a.startsWith(`--${n}=`));
const val = (n, d) => (flag(n) ? Number(flag(n).split("=").slice(1).join("=")) : d);
const BASE = flag("base") ? flag("base").split("=").slice(1).join("=") : process.env.AUDIT_BASE_URL || "http://localhost:3100";
const SAVE = argv.includes("--save-baseline");

function readBaseline() {
  if (!fs.existsSync(BASELINE)) return null;
  try {
    const j = JSON.parse(fs.readFileSync(BASELINE, "utf8"));
    return typeof j.kb === "number" ? j : null;
  } catch {
    return null;
  }
}

let kb;
if (flag("kb") != null) {
  kb = val("kb");
  if (!Number.isFinite(kb) || kb <= 0) {
    console.error("bundle-delta: --kb must be a positive number");
    process.exit(2);
  }
} else {
  try {
    kb = (await measureInitialJS(BASE)).kb;
  } catch (e) {
    console.error(`bundle-delta: measurement failed against ${BASE}: ${e.message}`);
    process.exit(2);
  }
}

if (SAVE) {
  if (flag("kb") != null) {
    console.error("bundle-delta: --save-baseline requires a LIVE measurement (no --kb)");
    process.exit(2);
  }
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  const record = {
    kb: Number(kb.toFixed(2)),
    measuredAt: new Date().toISOString().slice(0, 10),
    source: "scripts/bundle-delta.mjs --save-baseline (initial route, gz)",
    warnKb: WARN_KB,
    failKb: FAIL_KB,
  };
  fs.writeFileSync(BASELINE, JSON.stringify(record, null, 2) + "\n");
  console.log(`baseline refreshed → ${path.relative(process.cwd(), BASELINE)} (${record.kb} KB)`);
}

/* baseline is read AFTER a potential save so the printed line always
   carries the delta against the freshest baseline */
const baselineKb = flag("baseline-kb") != null ? val("baseline-kb") : readBaseline()?.kb ?? null;

const line = formatLine(kb, baselineKb);
const v = verdict(kb);
console.log(`Bundle budget: ${line} — ${v.mark} ${v.verdict.toUpperCase()} (warn > ${WARN_KB}, fail > ${FAIL_KB})`);
process.exit(v.exit);
