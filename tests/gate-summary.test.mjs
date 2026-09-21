/* S133 — the gate-summary bot's presentation laws, chaos-tested on fixtures.
   Run: bun tests/gate-summary.test.mjs */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const CLI = path.join(ROOT, "scripts", "gate-summary.mjs");
let failures = 0;
const ok = (m) => console.log("  ✓ " + m);
const assert = (cond, m) => { if (cond) ok(m); else { failures++; console.error("  ✗ " + m); } };

const TMP = fs.mkdtempSync(path.join(ROOT, "tmp-gates-"));
const writeReport = (dir, name, j) => fs.writeFileSync(path.join(dir, name), JSON.stringify(j));
const run = (dir, needs) => spawnSync("node", [CLI, `--dir=${dir}`, `--needs=${needs}`,
  "--artifacts-url=https://ci.example/run/42#artifacts"], { encoding: "utf8" }).stdout;

try {
  console.log("1 — CHAOS: all-green pipeline");
  const d1 = path.join(TMP, "all-green"); fs.mkdirSync(d1);
  for (const g of ["build", "scanners", "audit", "labs", "offline", "bundle-budget"])
    writeReport(d1, `${g}.json`, { gate: g, status: "success", duration_s: g === "audit" ? 2400 : 12, counts: { scenes: 62 } });
  for (const m of ["networking", "robotics", "python", "drones"])
    writeReport(d1, `contracts-${m}.json`, { gate: `contracts-${m}`, status: "success", duration_s: 300, counts: { clauses: 517 } });
  let md = run(d1, "{}");
  assert(md.startsWith("<!-- gates-bot -->"), "comment carries the idempotent HTML marker");
  assert(md.includes("All gates green"), "green pipeline renders the green sentence");
  assert(md.indexOf("build") < md.indexOf("audit"), "green rows stay in pipeline order");
  assert(md.includes("517"), "clause counts surface in the table");

  console.log("2 — CHAOS: labs FAILS, offline was CANCELLED by the runner");
  const d2 = path.join(TMP, "chaos"); fs.mkdirSync(d2);
  writeReport(d2, "build.json", { gate: "build", status: "success", duration_s: 150, counts: {} });
  writeReport(d2, "labs.json", { gate: "labs", status: "failure", duration_s: 1801, counts: { states: 184, violations: 3 } });
  writeReport(d2, "offline.json", { gate: "offline", status: "cancelled", duration_s: 45, counts: null });
  md = run(d2, '{"audit":"cancelled"}'); // audit never wrote a report; needs backstop fills it
  const labsIdx = md.indexOf("labs");
  const auditIdx = md.indexOf("| audit");
  const buildIdx = md.indexOf("| build");
  assert(md.indexOf("❌ FAILED") !== -1 && md.indexOf("❌ FAILED") < buildIdx, "RED FIRST — failure is the first row, ahead of green");
  assert(md.includes("— skipped") && !md.slice(md.indexOf("— skipped") - 20, md.indexOf("— skipped")).includes("❌"), "cancelled renders '— skipped', never red");
  assert(md.includes("🧭 Triage"), "a failing gate triggers the triage section");
  assert(md.includes("> Check the drift-rate ledger") || md.includes("> Pyodide failures"), "runbook first-3-lines are INLINED as triage");
  assert(auditIdx !== -1 && md.slice(auditIdx, auditIdx + 60).includes("— skipped"), "needs-backstop fills the report-less gate as cancelled");

  console.log("3 — determinism: same inputs → same bytes");
  const md2 = run(d2, '{"audit":"cancelled"}');
  assert(md === md2, "two runs, byte-identical markdown (no timestamps)");

  console.log("4 — no [skip-gates] token exists anywhere in the workflow");
  const wf = fs.readFileSync(path.join(ROOT, ".github/workflows/ci.yml"), "utf8");
  assert(!/skip[-_ ]?gates/i.test(wf.replace(/no \[skip-gates\] token|No skip-gates/gi, "")), "no skip-token machinery in ci.yml");
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
}

console.log(failures === 0 ? "\nGATE-SUMMARY LAWS: PASS" : `\nGATE-SUMMARY LAWS: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
