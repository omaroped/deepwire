/* S138 — the timing ledger's contract, proven on fixtures + real file append.
   Run: bun tests/ci-timings.test.mjs */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const CLI = path.join(ROOT, "scripts", "ci-timings.mjs");
let failures = 0;
const ok = (m) => console.log("  ✓ " + m);
const assert = (cond, m) => { if (cond) ok(m); else { failures++; console.error("  ✗ " + m); } };

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "timings-"));
const wr = (dir, gate, dur, status = "success") =>
  fs.writeFileSync(path.join(dir, `${gate}.json`), JSON.stringify({ gate, status, duration_s: dur, counts: {} }));
const run = (args) => spawnSync("node", [CLI, ...args], { encoding: "utf8" });

try {
  console.log("1 — fixture run: normal durations, dry mode");
  const d1 = path.join(TMP, "d1"); fs.mkdirSync(d1);
  wr(d1, "build", 300); wr(d1, "scanners", 12); wr(d1, "audit", 2300); wr(d1, "labs", 361);
  let r = run([`--dir=${d1}`, "--dry", "--run-id=test-1", "--event=pull_request"]);
  assert(r.status === 0, "exits 0");
  assert(r.stdout.includes("TOTAL_GATE_MIN=") && /TOTAL_GATE_MIN=50/.test(r.stdout), `total = 300+12+2300+361 = 2973s → 49.55 → rounds to 50 min — got "${(r.stdout.match(/TOTAL_GATE_MIN=\d+/) || ["?"])[0]}"`);
  assert(r.stdout.includes("no alerts"), "audit at 2300s (38.3min) does NOT alert");
  assert(r.stdout.includes("dry run — nothing appended"), "dry mode appends nothing");

  console.log("2 — THE ALERT: audit > 40 min");
  const d2 = path.join(TMP, "d2"); fs.mkdirSync(d2);
  wr(d2, "audit", 2500);
  r = run([`--dir=${d2}`, "--dry"]);
  assert(r.stdout.includes("⚠️  ALERT: audit ran 42 min"), "2500s audit alerts (> 40min)");
  assert(r.status === 0, "alert is a WARNING — exit stays 0 (red means FAILED, cost means cost)");

  console.log("3 — real append: schema + determinism of the row set");
  const d3 = path.join(TMP, "d3"); fs.mkdirSync(d3);
  wr(d3, "contracts-networking", 291); wr(d3, "audit", 2410, "failure");
  const csv = path.join(TMP, "ci-timings.csv");
  r = run([`--dir=${d3}`, `--csv=${csv}`, "--run-id=42", "--event=pull_request"]);
  const lines = fs.readFileSync(csv, "utf8").trim().split("\n");
  assert(lines[0] === "date,run_id,event,gate,duration_s,status,total_gate_min", "header schema exact");
  assert(lines.length === 3, "header + 2 gate rows");
  assert(lines[2].includes("contracts-networking,291,failure") === false && lines[1].includes(",failure,") && lines[2].includes(",success,"), "per-gate status rides its row");
  assert(lines[2].split(",")[6] === "45", `total min carried per row (291+2410=2701s → 45) — got ${lines[2].split(",")[6]}`);
  r = run([`--dir=${d3}`, `--csv=${csv}`, "--run-id=43", "--event=schedule"]);
  const lines2 = fs.readFileSync(csv, "utf8").trim().split("\n");
  assert(lines2.length === 5, "append-only: second run added rows, never rewrote");

  console.log("4 — hostile: no dir / unparseable reports");
  r = run([`--dir=${path.join(TMP, "missing")}`, "--dry"]);
  assert(r.status === 2, "missing dir exits 2 (usage/measure error, not a gate failure)");
  const d4 = path.join(TMP, "d4"); fs.mkdirSync(d4);
  fs.writeFileSync(path.join(d4, "x.json"), "{not json");
  r = run([`--dir=${d4}`, "--dry"]);
  assert(r.status === 2, "zero parseable reports exits 2");
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
}

console.log(failures === 0 ? "\nCI-TIMINGS CONTRACT: PASS" : `\nCI-TIMINGS CONTRACT: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
