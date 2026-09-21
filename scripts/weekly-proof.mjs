#!/usr/bin/env node
/**
 * weekly-proof.mjs — S185: the weekly proof report.
 *
 * One auto-generated digest you can read in one minute:
 *   · gate history      — from the nightly INDEX.md (S184)
 *   · flake count       — harness-error totals across recent audit reports
 *   · audit duration    — durationSec trend across the same reports
 *   · drift promotions  — rows from tests/visual/PROMOTIONS.md (D-023 ledger)
 *
 * Output: docs/ci/weekly-proof/<iso-week>.md — regenerate freely; the local
 * posting adaptation (comment on a pinned issue) rides S041.
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = path.join(import.meta.dirname, "..");
const OUT = path.join(ROOT, "docs", "ci", "weekly-proof");

const now = new Date();
/* ISO week key: e.g. 2026-W38 */
const iso = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
const dayNum = (iso.getUTCDay() + 6) % 7;
iso.setUTCDate(iso.getUTCDate() - dayNum + 3);
const firstThursday = new Date(Date.UTC(iso.getUTCFullYear(), 0, 4));
const week = `2026-W${String(1 + Math.round(((iso - firstThursday) / 86400000 - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7)).padStart(2, "0")}`;

/* ---- gate history from the nightly index ---- */
const idxPath = path.join(ROOT, "docs", "ci", "nightly", "INDEX.md");
const nights = [];
if (fs.existsSync(idxPath)) {
  for (const line of fs.readFileSync(idxPath, "utf8").split("\n")) {
    const m = line.match(/^\| (\d{4}-\d{2}-\d{2}) \| (\S+) \| ([^|]+) \| ([^|]+) \|/);
    if (m) nights.push({ date: m[1], sha: m[2], verdict: m[3].trim(), red: m[4].trim() });
  }
}
const green = nights.filter((n) => n.verdict.startsWith("GREEN")).length;
const amber = nights.filter((n) => n.verdict.startsWith("AMBER")).length;
const red = nights.filter((n) => n.verdict.startsWith("RED")).length;

/* ---- audit reports: flake + duration trend (last 10) ---- */
const arBase = path.join(ROOT, "tests", "audit", "reports");
const audits = fs.existsSync(arBase)
  ? fs.readdirSync(arBase)
      .filter((d) => d.startsWith("audit-") || d.startsWith("shard-"))
      .filter((d) => fs.existsSync(path.join(arBase, d, "report.json")))
      .sort()
      .slice(-10)
      .map((d) => {
        const r = JSON.parse(fs.readFileSync(path.join(arBase, d, "report.json"), "utf8"));
        const v = r.violations ?? [];
        return { dir: d, states: r.totalStates ?? 0, dur: r.durationSec ?? 0, harness: v.filter((x) => x.type === "harness-error").length, product: v.length - v.filter((x) => x.type === "harness-error").length };
      })
  : [];
const flakeRate = audits.length
  ? Math.round((100 * audits.reduce((a, b) => a + b.harness, 0)) / Math.max(1, audits.reduce((a, b) => a + b.states, 0)))
  : null;

/* ---- drift promotions ---- */
const promPath = path.join(ROOT, "tests", "visual", "PROMOTIONS.md");
const promos = [];
if (fs.existsSync(promPath)) {
  for (const line of fs.readFileSync(promPath, "utf8").split("\n")) {
    if (/^\|/.test(line) && !/^\|--/.test(line) && !/^\| *date/i.test(line)) promos.push(line.trim());
  }
}

const L = [];
L.push(`# Weekly proof report — ${week}`);
L.push("");
L.push(`> generated ${now.toISOString()} · sha \`${execSync("git rev-parse --short HEAD", { cwd: ROOT, encoding: "utf8" }).trim()}\``);
L.push("");
L.push("## Gate history (nightly index)");
L.push("");
L.push(nights.length ? `- ${nights.length} night(s) recorded: ${green} green · ${amber} amber (env-flake, product clean) · ${red} red` : "- no nights recorded yet (the nightly index accrues from S184 runs)");
L.push(`- red nights: ${red ? nights.filter((n) => n.verdict.startsWith("RED")).map((n) => n.date).join(", ") : "none"}`);
L.push("");
L.push("## Flake & duration (recent audit reports)");
L.push("");
if (audits.length) {
  L.push("| report | states | durationSec | harness-errors | product violations |");
  L.push("|---|---|---|---|---|");
  for (const a of audits) L.push(`| ${a.dir} | ${a.states} | ${Math.round(a.dur)} | ${a.harness} | ${a.product} |`);
  L.push("");
  L.push(`- aggregate harness-flake rate (last ${audits.length} reports): **${flakeRate}%** — the sandbox memory-pressure tax, tracked, not silenced`);
} else L.push("- no audit reports found");
L.push("");
L.push("## Drift promotions (D-023 ledger)");
L.push("");
L.push(promos.length ? `${promos.length} governed promotion row(s); last: ${promos[promos.length - 1]}` : "- zero promotions — the ledger starts honestly EMPTY (S114)");
L.push("");
L.push("## One-minute verdict");
L.push("");
L.push(`${red === 0 ? "No product red this period." : `${red} product red(s) — read the nightly files.`} Reliability trend: ${flakeRate !== null ? `${flakeRate}% env-flake on audits` : "n/a"}.`);
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, `${week}.md`), L.join("\n"));
console.log(`weekly-proof: ${week} written (${nights.length} nights, ${audits.length} audit reports, ${promos.length} promotions)`);
