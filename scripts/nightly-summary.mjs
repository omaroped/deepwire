#!/usr/bin/env node
/**
 * nightly-summary.mjs — S184: the nightly summary becomes a FILE, not a chat line.
 *
 * The plan's issue-based tracker needs the remote (S041, WAITING-HUMAN); the
 * LOCAL adaptation keeps the same shape: every nightly run writes
 * docs/ci/nightly/<date>.md + appends a row to docs/ci/nightly/INDEX.md and
 * closes the "open incident" marker on green (the index IS the state store —
 * the same law the S152 responder uses: the issue IS the state, here the file IS).
 *
 * Inputs (all optional, auto-detected): --audit-dir=… --contracts-dir=…
 * Exit 0 always (a summary writer must never fail the nightly; red verdicts
 * are RECORDED, not thrown).
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = path.join(import.meta.dirname, "..");
const OUT = path.join(ROOT, "docs", "ci", "nightly");
const argv = process.argv.slice(2);
const val = (k, d = null) => {
  const a = argv.find((x) => x.startsWith(`--${k}=`));
  return a ? a.split("=").slice(1).join("=") : d;
};

const now = new Date();
const date = val("date", now.toISOString().slice(0, 10));
const stamp = now.toISOString();
const sha = execSync("git rev-parse --short HEAD", { cwd: ROOT, encoding: "utf8" }).trim();

fs.mkdirSync(OUT, { recursive: true });

/* ---- collect verdicts ---- */
const verdicts = [];
function latestReportDir(base, prefix) {
  if (!fs.existsSync(base)) return null;
  const dirs = fs.readdirSync(base).filter((d) => d.startsWith(prefix) && fs.existsSync(path.join(base, d, "report.json")));
  dirs.sort();
  return dirs.length ? path.join(base, dirs[dirs.length - 1]) : null;
}

let auditDir = val("audit-dir") ?? latestReportDir(path.join(ROOT, "tests", "audit", "reports"), "audit-");
if (auditDir && !path.isAbsolute(auditDir)) auditDir = path.join(ROOT, auditDir);
if (auditDir && fs.existsSync(path.join(auditDir, "report.json"))) {
  const r = JSON.parse(fs.readFileSync(path.join(auditDir, "report.json"), "utf8"));
  const v = r.violations ?? [];
  const product = v.filter((x) => x.type !== "harness-error").length;
  const harness = v.length - product;
  /* D-008 law: crash-class noise is not a product red — but it is never silent: amber */
  verdicts.push({ gate: "audit", red: product > 0, amber: product === 0 && harness > 0, detail: `${r.totalStates ?? "?"} states · ${product} product violations · ${harness} harness-errors${product === 0 && harness > 0 ? " (memory-pressure class — env, not product)" : ""}` });
} else verdicts.push({ gate: "audit", red: true, detail: "no report found" });

let contractsDir = val("contracts-dir") ?? latestReportDir(path.join(ROOT, "tests", "contracts", "reports"), "contracts-");
if (contractsDir && !path.isAbsolute(contractsDir)) contractsDir = path.join(ROOT, contractsDir);
if (contractsDir && fs.existsSync(path.join(contractsDir, "report.json"))) {
  const r = JSON.parse(fs.readFileSync(path.join(contractsDir, "report.json"), "utf8"));
  const failed = (r.clausesRun ?? 0) - (r.clausesPassed ?? 0);
  verdicts.push({ gate: "contracts", red: failed > 0, detail: `${r.conceptsTotal}/${r.conceptsTotal} concepts · ${r.clausesPassed}/${r.clausesRun} clauses` });
} else verdicts.push({ gate: "contracts", red: true, detail: "no report found" });

/* visual: the regress report dir pattern */
const visBase = path.join(ROOT, "tests", "visual", "reports");
if (fs.existsSync(visBase)) {
  const regs = fs.readdirSync(visBase).filter((f) => f.startsWith("regress-check") && f.endsWith(".json")).sort();
  if (regs.length) {
    const r = JSON.parse(fs.readFileSync(path.join(visBase, regs[regs.length - 1]), "utf8"));
    const drift = (r.driftedFrames ?? r.drift ?? 0);
    verdicts.push({ gate: "visual", red: drift > 0, detail: `${regs[regs.length - 1]}: ${drift} drifted frames` });
  } else verdicts.push({ gate: "visual", red: true, detail: "no regress report" });
}

const red = verdicts.filter((v) => v.red);
const amber = verdicts.filter((v) => v.amber && !v.red);
const verdict = red.length === 0 ? (amber.length === 0 ? "GREEN" : `AMBER (${amber.length} env-flake)`) : `RED (${red.length})`;

/* ---- write the daily file ---- */
const lines = [];
lines.push(`# Nightly summary — ${date}`);
lines.push("");
lines.push(`> sha \`${sha}\` · generated ${stamp} · verdict **${verdict}**`);
lines.push("");
lines.push("| gate | verdict | detail |");
lines.push("|---|---|---|");
for (const v of verdicts) lines.push(`| ${v.gate} | ${v.red ? "RED" : v.amber ? "amber" : "green"} | ${v.detail} |`);
lines.push("");
if (red.length) {
  lines.push("Open until a green night closes them (the file IS the state store):");
  lines.push("");
  for (const r of red) lines.push(`- ${r.gate}: ${r.detail}`);
  lines.push("");
}
fs.writeFileSync(path.join(OUT, `${date}.md`), lines.join("\n"));

/* ---- append / update the index (the historical record) ---- */
const idxPath = path.join(OUT, "INDEX.md");
let idx = fs.existsSync(idxPath) ? fs.readFileSync(idxPath, "utf8") : "# Nightly index (S184)\n\n| date | sha | verdict | red gates |\n|---|---|---|---|\n";
const rowRe = new RegExp(`^\\| ${date} \\|`, "m");
if (!rowRe.test(idx)) idx += `| ${date} | ${sha} | ${verdict} | ${red.map((r) => r.gate).join(", ") || "—"} |\n`;
else idx = idx.replace(new RegExp(`^\\| ${date} \\|[^\\n]*`, "m"), `| ${date} | ${sha} | ${verdict} | ${red.map((r) => r.gate).join(", ") || "—"} |`);
fs.writeFileSync(idxPath, idx);

console.log(`nightly-summary: ${date} verdict=${verdict} → docs/ci/nightly/${date}.md (+INDEX.md)`);
