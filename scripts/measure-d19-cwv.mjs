/**
 * D19 (w6) — Core Web Vitals on the mid-range phone profile, per FINISH-LINE §6:
 * "home + 3 lessons: LCP < 2.5 s, CLS < 0.05, and no long task > 200 ms during a
 * step change".
 *
 * Profile (same convention as the w4 D19 round + budgets.json note):
 *   · viewport 390×844, DPR 2 (iPhone-class)
 *   · devtools-method throttling applied LIVE via CDP:
 *       – slow 4G: 150 ms RTT, 1.6384 Mbps down, 0.75 Mbps up
 *       – 4× CPU (Emulation.setCPUThrottlingRate) — the mid-range phone proxy
 *
 * For each route in budgets.json d19.lcpRoutes (+ optional EN spot check):
 *   LCP  = last largest-contentful-paint entry
 *   CLS  = sum of layout-shift values without recent input
 *   long tasks during LOAD (informational; the step-change law is
 *   scripts/measure-step-longtasks.mjs — one definition, budgets.json)
 *
 * Usage: node scripts/measure-d19-cwv.mjs   (server must be RUNNING)
 * Env:   AUDIT_BASE_URL (default http://localhost:3100), THROTTLE (default 4),
 *        D19_CWV_OUT (default /tmp/d19-cwv.json), D19_SHOTS (default "" — set to
 *        a directory to save a 390 PNG per route after the vitals settle)
 * Exit:  0 within budget · 1 over budget (fails closed on budgets drift)
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const BUDGETS = JSON.parse(fs.readFileSync(path.join(ROOT, "budgets.json"), "utf8"));
const D19 = BUDGETS.d19;
if (!D19 || !Number.isFinite(D19.lcpMs) || !Number.isFinite(D19.cls) || !Array.isArray(D19.lcpRoutes)) {
  console.error("cwv: ERROR — budgets.json is missing the d19 block { lcpMs, cls, lcpRoutes[] } — gate fails closed");
  process.exit(1);
}
const BASE = (process.env.AUDIT_BASE_URL || "http://localhost:3100").replace(/\/+$/, "");
const THROTTLE = Number(process.env.THROTTLE ?? 4);
const OUT = process.env.D19_CWV_OUT || "/tmp/d19-cwv.json";
const SHOTS = process.env.D19_SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

/* EN spot check: same concept as route 1, /en prefix (budgets.json d19 covers the AR set) */
const routes = process.env.D19_ROUTES ? process.env.D19_ROUTES.split(",") : [...D19.lcpRoutes];
const enSpot = process.env.D19_EN_SPOT === "1";
if (enSpot) routes.push(routes[1].replace(/^\/ar\//, "/en/"));

const browser = await chromium.launch();
const results = [];

for (const route of routes) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await ctx.addInitScript(() => {
    window.__d19cwv = { lcp: 0, lcpEl: "", cls: 0, longTasks: [] };
    try {
      new PerformanceObserver((l) => {
        const es = l.getEntries();
        const last = es[es.length - 1];
        if (last) {
          window.__d19cwv.lcp = last.startTime;
          window.__d19cwv.lcpEl = (last.element?.tagName ?? "") + "." + (last.element?.className ?? "").toString().slice(0, 40);
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) if (!e.hadRecentInput) window.__d19cwv.cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) window.__d19cwv.longTasks.push(Math.round(e.duration));
      }).observe({ type: "longtask", buffered: true });
    } catch { /* older engine */ }
  });
  const page = await ctx.newPage();
  const client = await page.context().newCDPSession(page);
  await client.send("Emulation.setCPUThrottlingRate", { rate: THROTTLE });
  /* slow 4G, applied live (the w4 devtools-method verdicts, not Lantern) */
  await client.send("Network.enable");
  await client.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 1.6384 * 1024 * 1024 / 8,
    uploadThroughput: 750 * 1024 / 8,
  });

  const t0 = Date.now();
  let error = null;
  try {
    await page.goto(BASE + route, { waitUntil: "load", timeout: 90_000 });
    await page.waitForTimeout(3500); /* let LCP settle under throttle */
  } catch (e) {
    error = e.message?.slice(0, 120);
  }
  const v = error ? { lcp: 0, lcpEl: "", cls: 0, longTasks: [] } : await page.evaluate(() => window.__d19cwv);
  if (SHOTS && !error) {
    await page.screenshot({ path: path.join(SHOTS, `cwv-390${route.replace(/\//g, "-")}.png`) });
  }
  await ctx.close();

  const lcpOk = v.lcp > 0 && v.lcp < D19.lcpMs;
  const clsOk = v.cls < D19.cls;
  const maxLoadTask = v.longTasks.reduce((m, d) => Math.max(m, d), 0);
  results.push({
    route,
    error,
    lcpMs: Math.round(v.lcp),
    lcpOk,
    lcpElement: v.lcpEl || null,
    cls: Number(v.cls.toFixed(4)),
    clsOk,
    loadLongTasks: v.longTasks.length,
    maxLoadTaskMs: maxLoadTask,
    wallMs: Date.now() - t0,
  });
  console.log(`cwv: ${route} → ${error ? "ERROR " + error : `LCP ${Math.round(v.lcp)}ms ${lcpOk ? "✓" : "✗"} · CLS ${v.cls.toFixed(4)} ${clsOk ? "✓" : "✗"} · load long-tasks ${v.longTasks.length} (max ${maxLoadTask}ms) · wall ${((Date.now() - t0) / 1000).toFixed(1)}s`}`);
}
await browser.close();

const failures = results.filter((r) => r.error || !r.lcpOk || !r.clsOk);
fs.writeFileSync(OUT, JSON.stringify({ throttle: THROTTLE, profile: "390x844 dpr2 slow-4G(150ms/1.64Mbps)+4xCPU", budgets: { lcpMs: D19.lcpMs, cls: D19.cls }, results }, null, 2));
if (failures.length) {
  console.log(`CWV: FAIL — ${failures.length}/${results.length} routes over budget`);
  process.exit(1);
}
console.log(`CWV: PASS — all ${results.length} routes within LCP < ${D19.lcpMs}ms, CLS < ${D19.cls}`);
