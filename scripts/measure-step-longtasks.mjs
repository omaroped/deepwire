/**
 * D19 — long-task measurement on a step change (TEAM lane w4).
 *
 * For each lesson route: load the page in a mobile viewport (390x844, DPR 2)
 * with CPU throttling (CDP, 4x — same "mid-range phone" proxy as M91
 * tests/vitals.mjs), click the next-step control, and collect
 * long-animation-frame (LoAF) entries — falling back to longtask — for
 * D19_BUDGET_LONGTASK_MS after the click.
 *
 * Budget + routes come from budgets.json (d19 block) so the gate, the
 * evidence and this harness share ONE definition. Refuses to run on drift.
 *
 * Usage: node scripts/measure-step-longtasks.mjs   (server must be RUNNING)
 * Env:   AUDIT_BASE_URL (default http://localhost:3100), THROTTLE (default 4)
 * Exit:  0 within budget · 1 over budget or harness failure (fail closed)
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const BUDGETS = JSON.parse(fs.readFileSync(path.join(ROOT, "budgets.json"), "utf8"));
const D19 = BUDGETS.d19;
if (!D19 || !Number.isFinite(D19.longtaskMs) || !Array.isArray(D19.stepRoutes) || D19.stepRoutes.length === 0) {
  console.error("longtasks: ERROR — budgets.json is missing the d19 block { longtaskMs, stepRoutes[] } — gate fails closed");
  process.exit(1);
}
const LONGTASK_MS = D19.longtaskMs;
const BASE = (process.env.AUDIT_BASE_URL || "http://localhost:3100").replace(/\/+$/, "");
const THROTTLE = Number(process.env.THROTTLE ?? 4);
/* AR-first product; the next-step label lives in the AR catalog (ar.ts player.nextStep) */
const NEXT_LABELS = D19.nextStepLabels ?? ["الخطوة التالية", "Next step"];

const browser = await chromium.launch();
const results = [];

for (const route of D19.stepRoutes) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  await ctx.addInitScript(() => {
    window.__d19Loaf = [];
    const record = (e) => window.__d19Loaf.push({ dur: e.duration, start: e.startTime });
    try {
      new PerformanceObserver((l) => l.getEntries().forEach(record)).observe({ type: "long-animation-frame", buffered: true });
    } catch {
      try {
        new PerformanceObserver((l) => l.getEntries().forEach(record)).observe({ type: "longtask", buffered: true });
      } catch { /* older engine */ }
    }
  });
  const page = await ctx.newPage();
  const client = await page.context().newCDPSession(page);
  await client.send("Emulation.setCPUThrottlingRate", { rate: THROTTLE });

  try {
    await page.goto(BASE + route, { waitUntil: "load", timeout: 60_000 });
    /* let hydration settle before the interaction is attributed */
    await page.waitForTimeout(2000);

    let btn = null;
    for (const label of NEXT_LABELS) {
      const loc = page.locator(`button[aria-label*="${label}"]`).first();
      if ((await loc.count()) > 0 && (await loc.isVisible().catch(() => false))) { btn = loc; break; }
    }
    if (!btn) throw new Error("next-step control not found");
    await page.evaluate(() => { window.__d19Loaf = []; });
    await btn.click();
    await page.waitForTimeout(2500);

    const loaf = await page.evaluate(() => window.__d19Loaf);
    const over = loaf.filter((e) => e.dur > LONGTASK_MS);
    const max = loaf.reduce((m, e) => Math.max(m, e.dur), 0);
    results.push({ route, longTasksOverBudget: over.length, maxLongTaskMs: Math.round(max), over: over.map((e) => Math.round(e.dur)) });
  } catch (e) {
    results.push({ route, error: e.message });
  } finally {
    await ctx.close();
  }
}
await browser.close();

const failures = results.filter((r) => r.error || r.longTasksOverBudget > 0);
for (const r of results) {
  console.log(`longtasks: ${r.route} → ${r.error ? "ERROR " + r.error : `max ${r.maxLongTaskMs}ms, ${r.longTasksOverBudget} over ${LONGTASK_MS}ms [${(r.over ?? []).join(", ")}]`}`);
}
if (failures.length) {
  console.log(`LONGTASKS: FAIL — ${failures.length}/${results.length} routes over the ${LONGTASK_MS}ms budget`);
  process.exit(1);
}
console.log(`LONGTASKS: PASS — all ${results.length} routes within the ${LONGTASK_MS}ms budget`);
fs.writeFileSync(path.join(ROOT, process.env.D19_OUT ?? "/tmp/d19-longtasks.json"), JSON.stringify({ throttle: THROTTLE, longtaskMs: LONGTASK_MS, results }, null, 2));
