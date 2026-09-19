#!/usr/bin/env node
/* ============================================================
   Phase F — Deterministic lab audit orchestrator.
   Audits the three playground workbenches (full HTML surfaces,
   in-page-audit-html.js) at their declared deterministic grids:

     network : 7 scenarios × 6 phases            × {ar,en} = 84
     robotics: 6 targets × 2 elbow modes         × {ar,en} = 24
     python  : 3 programs × 5 replay phases      × {ar,en} = 30
                                                  total   = 138 states

   Violations (any):
   - bounds       : element outside the workbench root (2px tol)
   - text-overlap : pairwise inked-text intersection > 5×5 px
   - unsettled    : layout never stabilized
   - page-error   : uncaught exception / console.error
   - not-ready    : lab never reached its ready state (honesty gate)

   Usage:
     node tests/audit/run-lab-audit.mjs
     node tests/audit/run-lab-audit.mjs --labs=network --langs=ar
   Env: AUDIT_BASE_URL (default http://localhost:3000)
   ============================================================ */

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3000";

const argv = process.argv.slice(2);
const flag = (name) => argv.find((a) => a.startsWith(`--${name}=`));
const val = (name, dflt) => {
  const f = flag(name);
  return f ? f.split("=").slice(1).join("=") : dflt;
};

const LABS = (val("labs", "network,python,robotics,tutor")).split(",").map((s) => s.trim()).filter(Boolean);
const LANGS = (val("langs", "ar,en")).split(",").map((s) => s.trim()).filter(Boolean);

const GRIDS = {
  network: { states: 7, phases: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1] },
  robotics: { states: 12, phases: [0] },
  python: { states: 3, phases: [0, 0.25, 0.5, 0.75, 1] },
  tutor: { states: 2, phases: [0] },
};

const DEV_NOISE = [/Download the React DevTools/i, /\[Fast Refresh\]/i, /webpack/i, /hmr/i, /\[HMR\]/i];

const runnerFn = require("./in-page-audit-html.js");
if (typeof runnerFn !== "function") throw new Error("in-page-audit-html.js must export a function");

function ts() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

const violations = [];
let totalStates = 0;
const t0 = Date.now();

console.log(`\n▶ Phase F lab audit — labs: ${LABS.join(", ")} · langs: ${LANGS.join(", ")}`);

/* dev server check */
try {
  const res = await fetch(`${BASE_URL}/audit`, { method: "GET" });
  if (res.status >= 500) throw new Error(`dev server returned ${res.status}`);
} catch (e) {
  console.error(`✗ Dev server not healthy at ${BASE_URL} — start it first (bun run dev).`);
  process.exit(2);
}

const browser = await chromium.launch();

/* one context per (lab, lang) — asset cache shared, Pyodide loads once per page */
for (const lab of LABS) {
  const grid = GRIDS[lab];
  if (!grid) {
    console.error(`✗ unknown lab: ${lab}`);
    process.exit(2);
  }
  for (const lang of LANGS) {
    const ctx = await browser.newContext({ viewport: { width: 1400, height: 1100 } });
    const pageErrors = [];

    console.log(`\n· ${lab} [${lang}] — ${grid.states} states × ${grid.phases.length} phases`);
    for (let state = 0; state < grid.states; state++) {
      for (const phase of grid.phases) {
        const url = `${BASE_URL}/audit?lab=${lab}&state=${state}&phase=${phase}&lang=${lang}`;
        const where = { lab, lang, state, phase };
        /* fresh page per state — long-lived dev-mode renderers accumulate
           memory and crash (observed: Target crashed after ~12 reloads) */
        const page = await ctx.newPage();
        page.on("pageerror", (err) => pageErrors.push(`pageerror: ${String(err).split("\n")[0]}`));
        page.on("console", (msg) => {
          if (msg.type() === "error" && !DEV_NOISE.some((re) => re.test(msg.text()))) {
            pageErrors.push(`console.error: ${msg.text().split("\n")[0]}`);
          }
        });
        try {
          await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
          await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
          /* honesty gate: labs with async readiness must BE ready */
          if (lab === "python") {
            await page.waitForFunction(
              `document.querySelector('[data-lab="python"]')?.getAttribute("data-lab-ready") === "true"`,
              null,
              { timeout: 120000 }
            );
          } else {
            await page.waitForTimeout(250);
          }
          const res = await page.evaluate(runnerFn, { tol: 2 });
          for (const v of res.violations || []) violations.push({ ...where, ...v });
          if (res.fatal) violations.push({ ...where, type: "fatal", detail: res.fatal });
          totalStates++;
          process.stdout.write(`    state ${state} φ=${phase} — ${violations.length} violations\r`);
        } catch (err) {
          violations.push({ ...where, type: "harness-error", detail: String(err).split("\n")[0] });
          totalStates++;
        } finally {
          await page.close().catch(() => {});
        }
      }
    }
    for (const e of pageErrors) violations.push({ lab, lang, state: -1, phase: -1, type: "page-error", detail: e });
    await ctx.close();
  }
}

await browser.close();

/* ---------- reporting ---------- */

const secs = ((Date.now() - t0) / 1000).toFixed(1);
const byType = {};
for (const v of violations) byType[v.type] = (byType[v.type] || 0) + 1;

const reportDir = path.join(__dirname, "reports", `lab-audit-${ts()}`);
fs.mkdirSync(reportDir, { recursive: true });
fs.writeFileSync(
  path.join(reportDir, "report.json"),
  JSON.stringify({ generatedAt: new Date().toISOString(), labs: LABS, langs: LANGS, totalStates, durationSec: Number(secs), violationCount: violations.length, byType, violations }, null, 2)
);

const lines = [];
lines.push(`# Phase F Lab Audit Report`);
lines.push(``);
lines.push(`- generated: ${new Date().toISOString()}`);
lines.push(`- labs: ${LABS.join(", ")}`);
lines.push(`- total audited states: ${totalStates}`);
lines.push(`- duration: ${secs}s`);
lines.push(`- violations: **${violations.length}** ${JSON.stringify(byType)}`);
lines.push(``);
if (violations.length) {
  lines.push(`## Violations`);
  lines.push(``);
  const seen = new Set();
  for (const v of violations) {
    const key = `${v.lab}|${v.lang}|${v.type}|${v.element || ""}|${v.element2 || ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const loc = `${v.lab} [${v.lang}] state ${v.state} φ=${v.phase}`;
    if (v.type === "text-overlap") {
      lines.push(`- **text-overlap** ${loc} — ${v.element} ✕ ${v.element2} (${v.intersection?.w}×${v.intersection?.h}px)`);
    } else if (v.type === "bounds") {
      lines.push(`- **bounds** ${loc} — ${v.element} overflows ${v.side} by ${v.overflowPx}px ${JSON.stringify(v.bbox)}`);
    } else {
      lines.push(`- **${v.type}** ${loc} — ${v.detail ?? ""} ${v.element ?? ""}`);
    }
    if (seen.size >= 200) break;
  }
} else {
  lines.push(`## ✅ ZERO VIOLATIONS — all lab states clean`);
}
fs.writeFileSync(path.join(reportDir, "report.md"), lines.join("\n") + "\n");

console.log(`\n`);
console.log(`══════════════════════════════════════════════`);
console.log(`  LAB AUDIT COMPLETE — ${totalStates} states in ${secs}s`);
console.log(`  violations: ${violations.length} ${JSON.stringify(byType)}`);
if (violations.length) {
  const seen = new Set();
  for (const v of violations) {
    const key = `${v.lab}|${v.lang}|${v.type}|${v.element || ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const loc = `${v.lab} [${v.lang}] state ${v.state} φ=${v.phase}`;
    console.log(`  ✗ [${v.type}] ${loc} — ${v.element || v.detail || ""}${v.element2 ? " ✕ " + v.element2 : ""}`);
    if (seen.size >= 40) { console.log(`  … see ${reportDir}`); break; }
  }
} else {
  console.log(`  ✅ ZERO VIOLATIONS`);
}
console.log(`  report: ${reportDir}`);
console.log(`══════════════════════════════════════════════\n`);

process.exit(violations.length === 0 ? 0 : 1);
