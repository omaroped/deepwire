#!/usr/bin/env node
/**
 * S312 — console hygiene: React key/hydration/console warnings and page
 * errors FAIL the audit leg (page errors were already fatal; WARNINGS now
 * count too). 10 concepts sampled per run. Ratchet (S300).
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
const ROOT = process.cwd();
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const BASELINE = path.join(ROOT, "tests", "motion", "console-baseline.json");
const UPDATE = process.argv.includes("--update-baseline");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));
const picks = manifest.concepts.filter((_, i) => i % 6 === 0); // ~10 spread

const browser = await chromium.launch();
const problems = [];
let checked = 0;
try {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const onWarn = (msg) => {
    const t = msg.text();
    if (/Warning:|hydrat|key prop|React does not recognize/i.test(t)) problems.push(`${page.url().slice(0, 60)}: ${t.slice(0, 120)}`);
  };
  page.on("console", onWarn);
  page.on("pageerror", (e) => problems.push(`${page.url().slice(0, 60)}: pageerror ${String(e).slice(0, 100)}`));
  for (const c of picks) {
    for (const mode of ["guided", "loop"]) {
      await page.goto(`${BASE}/audit?scene=${c.id}&lang=ar&mode=${mode}&step=0`, { waitUntil: "networkidle", timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(600);
      checked++;
    }
  }
} finally { await browser.close(); }

let baseline = { entries: [] };
try { baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")); } catch {}
const known = new Set(baseline.entries ?? []);
const fresh = problems.filter((p) => !known.has(p));
if (UPDATE) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ generatedAt: "ratchet", count: problems.length, entries: problems }, null, 2) + "\n");
  console.log(`gate-console: baseline updated — ${problems.length} warning(s) across ${checked} visits`);
  process.exit(0);
}
const fresh2 = problems.filter((p) => !known.has(p));
if (fresh2.length) { console.error(`✗ gate-console: ${fresh2.length} NEW hygiene violation(s)`); for (const p of fresh2.slice(0, 8)) console.error("  ✗ " + p); process.exit(1); }
console.log(`✓ gate-console: ${checked} visits — ${problems.length} known, 0 new`);
