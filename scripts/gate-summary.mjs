#!/usr/bin/env node
/* ============================================================
   S133 — THE GATE-SUMMARY BOT (renderer).

   One idempotent PR comment that DELIVERS TRIAGE, not just status:
     • markdown table, RED FIRST (a failure must be the first thing
       the on-call reads at some bad hour)
     • CANCELLED renders "— skipped", never red — RED MUST MEAN
       *FAILED*, always (a cancelled run is information about
       concurrency, not about the code)
     • the failing gate's runbook first three lines are INLINED —
       the bot hands you the first triage step
     • artifact links (run-level anchor) on every row
     • deterministic: same inputs → same bytes (no timestamps)

   Inputs:
     --dir <d>            directory of gate-report JSONs
                          ({gate, status, duration_s, counts})
     --needs '<json>'     needs-context from the workflow:
                          {gate: "success"|"failure"|"cancelled", …}
                          — backstop for reports that never landed
     --artifacts-url <u>  run-level artifacts anchor (optional)
     --out <f>            write markdown to file (else stdout)

   There is NO [skip-gates] token in this repo by design: every
   path to merge passes through the gates. The bot therefore has
   no "skipped by token" state to render — skipped means CANCELLED
   and nothing else.

   Chaos-tested in tests/gate-summary.test.mjs (local legs).
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const RUNBOOKS = path.join(ROOT, "docs", "ci", "runbooks");

const argv = process.argv.slice(2);
const flag = (n) => argv.find((a) => a.startsWith(`--${n}=`));
const val = (n, d) => (flag(n) ? flag(n).split("=").slice(1).join("=") : d);

const DIR = val("dir", "gate-reports");
const ARTIFACTS = val("artifacts-url", null);
const OUT = flag("out") ? val("out") : null;

const MARKER = "<!-- gates-bot -->";
const ORDER = ["build", "scanners", "contracts", "audit", "labs", "offline", "bundle-budget"];

/* ---------- collect rows: report files are truth, needs is backstop ---------- */
function readReports() {
  const rows = new Map();
  if (fs.existsSync(DIR)) {
    for (const f of fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).sort()) {
      try {
        const j = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
        if (j && typeof j.gate === "string") rows.set(j.gate, j);
      } catch {
        /* a malformed report must not kill the summary — the needs
           backstop still gives that gate a row */
      }
    }
  }
  return rows;
}

function parseNeeds() {
  const raw = flag("needs") ? val("needs") : null;
  if (!raw) return {};
  try {
    const j = JSON.parse(raw);
    // accept both {gate: result} and GitHub's toJSON(needs) {gate: {result, …}}
    const out = {};
    for (const [k, v] of Object.entries(j)) out[k] = typeof v === "string" ? v : v?.result ?? null;
    return out;
  } catch {
    return {};
  }
}

/* ---------- presentation laws ---------- */
const ICON = { success: "✅", failure: "❌", cancelled: "⏭️" };
const LABEL = { success: "green", failure: "FAILED", cancelled: "— skipped" };
const rank = (s) => (s === "failure" ? 0 : s === "cancelled" ? 1 : 2);

function sortRows(rows) {
  // RED FIRST; cancelled next (they explain holes); green in pipeline order;
  // matrix legs (contracts-<module>) keep alphabetical order among themselves.
  return rows.sort((a, b) => {
    if (rank(a.status) !== rank(b.status)) return rank(a.status) - rank(b.status);
    const ga = a.gate.split("-")[0];
    const gb = b.gate.split("-")[0];
    if (ga !== gb) {
      const ia = ORDER.indexOf(ga), ib = ORDER.indexOf(gb);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    }
    return a.gate.localeCompare(b.gate);
  });
}

function countsText(counts) {
  if (!counts || typeof counts !== "object") return "";
  return Object.entries(counts).map(([k, v]) => `${k}=${v}`).join(" ");
}

function runbookFirst3(gate) {
  const base = gate.split("-")[0];
  const file = path.join(RUNBOOKS, `${base}.md`);
  if (!fs.existsSync(file)) return null;
  const lines = fs.readFileSync(file, "utf8").split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 3);
  return lines.length ? lines : null;
}

function render(rows, needs) {
  const L = [];
  L.push(MARKER);
  L.push("## 🚦 Gate summary");
  L.push("");
  L.push("| gate | verdict | duration | counts | artifacts |");
  L.push("|---|---|---|---|---|");

  const failing = [];
  for (const r of rows) {
    const icon = ICON[r.status] ?? "❔";
    const label = LABEL[r.status] ?? r.status;
    const dur = typeof r.duration_s === "number" ? (r.duration_s >= 90 ? `${Math.round(r.duration_s / 60)}m` : `${r.duration_s}s`) : "—";
    const link = ARTIFACTS ? `[reports](${ARTIFACTS})` : "—";
    L.push(`| ${r.gate} | ${icon} ${label} | ${dur} | ${countsText(r.counts) || "—"} | ${link} |`);
    if (r.status === "failure") failing.push(r);
  }

  // gates with a needs verdict but NO report file (cancelled before writing)
  for (const [gate, result] of Object.entries(needs)) {
    if (rows.some((r) => r.gate === gate || r.gate.startsWith(`${gate}-`))) continue;
    const icon = ICON[result] ?? "❔";
    const label = LABEL[result] ?? result;
    L.push(`| ${gate} | ${icon} ${label} | — | report never landed | — |`);
    if (result === "failure") failing.push({ gate });
  }

  L.push("");
  if (failing.length) {
    L.push("### 🧭 Triage (runbook, first steps)");
    for (const f of failing) {
      const rb = runbookFirst3(f.gate);
      L.push("");
      L.push(`**${f.gate}**`);
      if (rb) for (const l of rb) L.push(`> ${l}`);
      else L.push("> (no runbook yet — write one, then the bot delivers it)");
    }
  } else {
    L.push("All gates green — the learner-facing surface is safe.");
  }
  L.push("");
  L.push("_red means FAILED; “— skipped” means cancelled (never conflated). No skip-token exists in this repo._");
  return L.join("\n");
}

/* ---------- main ---------- */
const reports = readReports();
const needs = parseNeeds();
const needsForGaps = {};
for (const [g, r] of Object.entries(needs)) if (r) needsForGaps[g] = r;

const rows = sortRows([...reports.values()].map((r) => ({
  status: r.status ?? needsForGaps[r.gate?.split("-")[0]] ?? "failure",
  duration_s: r.duration_s,
  counts: r.counts,
  gate: r.gate,
})));

const md = render(rows, needsForGaps);
if (OUT) fs.writeFileSync(OUT, md);
else console.log(md);
process.exit(0);
