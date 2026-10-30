/**
 * D19 (w6) — ONE diagnosis CLI for the mid-range phone profile
 * (ORDERS 03:15 cleanup: the seven one-off probes fold in here).
 *
 * Subcommands (server must be RUNNING, env AUDIT_BASE_URL default :3100):
 *   cwv      [route]        LCP/CLS/long-tasks for one route (default /ar)
 *   lcp      [route…]       LCP candidates, FCP, TTFB, latest resources, CDP metrics
 *   fonts    [route]        stylesheet + font arrival timeline (who blocks first paint)
 *   cls                     layout-shift sources with rects (who moves, when)
 *   paint    [route]        screenshots at ~1.3 s / ~3.2 s / ~5.5 s (early/mid/late)
 *   offline  [outDir]       first-visit → network cut → replay + fallback screenshots
 *
 * Shared: THROTTLE (default 4× CPU) + slow-4G (150 ms RTT, 1.64 Mbps down,
 * 0.75 Mbps up) — the budgets.json d19 note's devtools-method profile.
 * Exit 0 unless a subcommand throws (diagnosis is read-only — no verdicts).
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = (process.env.AUDIT_BASE_URL || "http://localhost:3100").replace(/\/+$/, "");
const THROTTLE = Number(process.env.THROTTLE ?? 4);
const SLOW_4G = { offline: false, latency: 150, downloadThroughput: 1.6384 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 };

const [cmd, ...args] = process.argv.slice(2);
const browser = await chromium.launch();

async function newPhonePage(ctxOpts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, ...ctxOpts });
  const page = await ctx.newPage();
  const client = await page.context().newCDPSession(page);
  await client.send("Emulation.setCPUThrottlingRate", { rate: THROTTLE });
  await client.send("Network.enable");
  await client.send("Network.emulateNetworkConditions", SLOW_4G);
  return { ctx, page, client };
}

try {
  if (cmd === "cwv") {
    const route = args[0] || "/ar";
    const { ctx, page } = await newPhonePage();
    await page.addInitScript(() => {
      window.__v = { lcp: 0, cls: 0, tasks: [] };
      new PerformanceObserver((l) => { const e = l.getEntries(); if (e.length) window.__v.lcp = e[e.length - 1].startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__v.cls += e.value; }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__v.tasks.push(Math.round(e.duration)); }).observe({ type: "longtask", buffered: true });
    });
    await page.goto(BASE + route, { waitUntil: "load", timeout: 90_000 });
    await page.waitForTimeout(3500);
    const v = await page.evaluate(() => window.__v);
    console.log(`${route}: LCP ${Math.round(v.lcp)}ms · CLS ${v.cls.toFixed(4)} · long tasks ${v.tasks.length} (max ${Math.max(0, ...v.tasks)}ms)`);
    await ctx.close();
  } else if (cmd === "lcp") {
    for (const route of args.length ? args : ["/ar/networking/nat"]) {
      const { ctx, page, client } = await newPhonePage();
      await page.addInitScript(() => {
        window.__diag = { lcp: [], fcp: 0, fontsDone: 0 };
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) window.__diag.lcp.push({ t: Math.round(e.startTime), size: Math.round(e.size), tag: e.element?.tagName ?? "?", text: (e.element?.textContent ?? "").trim().slice(0, 50) });
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === "first-contentful-paint") window.__diag.fcp = Math.round(e.startTime); }).observe({ type: "paint", buffered: true });
      });
      await page.goto(BASE + route, { waitUntil: "load", timeout: 90_000 });
      await page.waitForTimeout(3000);
      const d = await page.evaluate(() => window.__diag);
      const nav = await page.evaluate(() => { const n = performance.getEntriesByType("navigation")[0]; return { ttfb: Math.round(n.responseStart), html: Math.round(n.responseEnd) }; });
      const res = await page.evaluate(() => performance.getEntriesByType("resource").map((r) => ({ n: r.name.split("/").pop().slice(0, 40), k: r.initiatorType, s: Math.round(r.startTime), e: Math.round(r.responseEnd), kb: Math.round((r.transferSize || 0) / 102.4) / 10 })).sort((a, b) => b.e - a.e).slice(0, 10));
      console.log(`\n=== ${route} === TTFB ${nav.ttfb} · HTML done ${nav.html} · FCP ${d.fcp}`);
      for (const c of d.lcp) console.log(`  LCP candidate ${c.t}ms size=${c.size} <${c.tag}> "${c.text}"`);
      console.log("  latest resources:");
      for (const r of res) console.log(`   ${r.e}ms ← ${r.n} (${r.k}, ${r.kb}KB)`);
      await ctx.close();
    }
  } else if (cmd === "fonts") {
    const route = args[0] || "/ar/networking/nat";
    const { ctx, page } = await newPhonePage();
    await page.goto(BASE + route, { waitUntil: "load", timeout: 90_000 });
    await page.waitForTimeout(2500);
    const d = await page.evaluate(() => {
      const f = (r) => ({ n: r.name.split("/").pop().slice(0, 52), s: Math.round(r.startTime), e: Math.round(r.responseEnd), kb: Math.round((r.transferSize || 0) / 102.4) / 10 });
      const all = performance.getEntriesByType("resource");
      return {
        fcp: Math.round(performance.getEntriesByType("paint").find((p) => p.name === "first-contentful-paint")?.startTime ?? -1),
        css: all.filter((r) => r.initiatorType === "link" || r.name.endsWith(".css")).map(f),
        fonts: all.filter((r) => /\.woff2?$/.test(r.name)).map(f),
      };
    });
    console.log(`${route}: FCP ${d.fcp}ms`);
    for (const c of d.css) console.log(`  css  ${c.s}→${c.e}ms ${c.kb}KB ${c.n}`);
    for (const f of d.fonts) console.log(`  font ${f.s}→${f.e}ms ${f.kb}KB ${f.n}`);
    await ctx.close();
  } else if (cmd === "cls") {
    const { ctx, page } = await newPhonePage();
    await page.addInitScript(() => {
      window.__cls = [];
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) {
          if (e.hadRecentInput) continue;
          window.__cls.push({ t: Math.round(e.startTime), v: Number(e.value.toFixed(4)), sources: (e.sources ?? []).slice(0, 3).map((s) => ({ tag: s.node?.tagName, cls: (s.node?.className ?? "").toString().slice(0, 50), text: (s.node?.textContent ?? "").trim().slice(0, 40), prev: s.previousRect, curr: s.currentRect })) });
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(BASE + (args[0] || "/ar"), { waitUntil: "load", timeout: 90_000 });
    await page.waitForTimeout(6000);
    const shifts = await page.evaluate(() => window.__cls);
    let total = 0;
    for (const s of shifts) {
      total += s.v;
      console.log(`\nshift @${s.t}ms value=${s.v}`);
      for (const src of s.sources) console.log(`  <${src.tag} class="${src.cls}"> "${src.text}" ${JSON.stringify(src.prev)} → ${JSON.stringify(src.curr)}`);
    }
    console.log(`\nTOTAL CLS ${total.toFixed(4)}`);
    await ctx.close();
  } else if (cmd === "paint") {
    const route = args[0] || "/ar/networking/nat";
    const out = args[1] || "/tmp/d19-paint";
    fs.mkdirSync(out, { recursive: true });
    const { ctx, page } = await newPhonePage();
    await page.goto(BASE + route, { waitUntil: "commit", timeout: 90_000 });
    await page.waitForTimeout(1300);
    await page.screenshot({ path: path.join(out, "early.png") });
    await page.waitForTimeout(1900);
    await page.screenshot({ path: path.join(out, "mid.png") });
    await page.waitForTimeout(2300);
    await page.screenshot({ path: path.join(out, "late.png") });
    console.log(`paint states → ${out}/early|mid|late.png`);
    await ctx.close();
  } else if (cmd === "offline") {
    const out = args[0] || "/tmp/d19-offline-shots";
    fs.mkdirSync(out, { recursive: true });
    const { ctx, page } = await newPhonePage();
    await page.goto(BASE + "/ar", { waitUntil: "load", timeout: 90_000 });
    await page.waitForTimeout(2500);
    await page.goto(BASE + "/ar/robotics/rb-ik", { waitUntil: "load", timeout: 90_000 });
    await page.waitForTimeout(2500);
    const sw = await page.evaluate(async () => ((await navigator.serviceWorker.ready).active ? "active" : "none"));
    await ctx.setOffline(true);
    await page.goto(BASE + "/ar/robotics/rb-ik", { waitUntil: "load", timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(out, "offline-visited-replay-390.png") });
    await page.goto(BASE + "/ar/offline", { waitUntil: "load", timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(out, "offline-page-390.png") });
    console.log(`SW ${sw} · offline proof → ${out} (visited replay + offline page)`);
    await ctx.close();
  } else {
    console.log("usage: node scripts/perf-diagnose.mjs <cwv|lcp|fonts|cls|paint|offline> [args]");
    console.log("  env: AUDIT_BASE_URL (default :3100), THROTTLE (default 4)");
  }
} finally {
  await browser.close();
}
