/* S111/S105 triage: capture ONE frame N times solo and hash each result.
   Isolates capture variance from worker contention. */
import { chromium } from "playwright";
import crypto from "node:crypto";
import fs from "node:fs";
import { launchOptions, contextOptions } from "./render-env.mjs";
import { optimizePngBuffer } from "./visual-matrix.mjs";

const N = Number(process.argv[2] ?? 5);
const URL = process.argv[3] ?? "http://localhost:3100/audit?scene=py-loops&lang=en&theme=terminal&mode=guided&step=4&stepT=0.5";
const hashes = [];
for (let i = 0; i < N; i++) {
  const browser = await chromium.launch(launchOptions());
  const ctx = await browser.newContext(contextOptions());
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
  const runnerFn = (await import("../tests/audit/in-page-audit.js")).default ?? (await import("../tests/audit/in-page-audit.js"));
  const t0 = Date.now();
  const audit = await page.evaluate(runnerFn, { mode: "guided", phase: 0, tol: 2 });
  const el = page.locator("[data-audit-root] > svg").first();
  const shot = optimizePngBuffer(await el.screenshot({ type: "png" }), `probe-${i}`);
  const h = crypto.createHash("sha256").update(shot).digest("hex").slice(0, 12);
  hashes.push(h);
  const bad = (audit.violations || []).filter((v) => v.type !== "page-error");
  console.log(`run ${i + 1}: ${h} · audit ${Date.now() - t0}ms · violations ${bad.length} · settleInfo ${JSON.stringify(audit.settle ?? null)}`);
  await browser.close();
}
const uniq = [...new Set(hashes)];
console.log(`\n${uniq.length} distinct hash(es) across ${N} solo runs: ${uniq.join(" ")}`);
process.exit(uniq.length === 1 ? 0 : 1);
