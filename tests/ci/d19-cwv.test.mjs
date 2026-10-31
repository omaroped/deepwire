/*
 * D19 / FINISH-LINE §6 box 1 (w6): «On a mid-range phone profile, home + 3
 * lessons: LCP < 2.5 s, CLS < 0.05, and no long task > 200 ms during a step
 * change.»
 *
 * This is the LIVE measurement law the GAPS §6.1 row ordered: it wires the two
 * D19 harnesses (`scripts/measure-d19-cwv.mjs` + `scripts/measure-step-longtasks.mjs`)
 * into test:ci as one browser law. ONE definition — every number (budgets,
 * routes, next-step labels) is read from budgets.json `d19` and the law FAILS
 * CLOSED if that block drifts away.
 *
 * THE AGREED PROFILE (docs/evidence/D/D19/README.md, "one agreed profile"):
 *   · viewport 390×844, DPR 2, mobile, touch (iPhone-class)
 *   · devtools-method throttling applied LIVE via CDP — the budget-verdict
 *     method per the ORDERS wording («Chromium devtools CLI») and the repo's
 *     M91 vitals convention:
 *       – slow 4G: 150 ms RTT, 1.6384 Mbps down, 0.75 Mbps up
 *       – 4× CPU (Emulation.setCPUThrottlingRate)
 *   · Lantern (Lighthouse simulate) is REFERENCE ONLY — it pins text LCP to
 *     webfont completion and does not credit the preloaded fonts / block
 *     period (docs/evidence/D/D19/README.md footnote); it never gates.
 *   · fresh browser context per route = the FIRST-visit experience (no
 *     seeds, the SSR-visible terms bar included — exactly what a learner in
 *     Cairo gets on their first open).
 *
 * What is measured:
 *   · every budgets.json d19.lcpRoute: LCP (last largest-contentful-paint
 *     entry; a route whose LCP observer never fires FAILS — fail closed) and
 *     CLS (layout-shift values without recent input).
 *   · every budgets.json d19.stepRoute: long-animation-frame (longtask
 *     fallback) entries during a REAL next-step click; max duration against
 *     d19.longtaskMs. A route with no step control on the phone view (the
 *     phoneHidden scene case, e.g. nat) is a LOUD recorded skip, not a
 *     failure — a control that EXISTS and janks still fails.
 *
 * Determinism, stated up front: a throttled measurement carries scheduler
 * noise. A route over budget is re-measured ONCE in a fresh context; the law
 * fails only if the route is over budget on BOTH attempts (both numbers are
 * printed and written to the JSON). The budget itself never moves — this
 * guards against one noisy scheduler slice, not against the budget.
 *
 * RED-first record: the judge is proven red BEFORE any live page loads — the
 * selftest below feeds it synthetic vitals and must see: LCP over budget →
 * FAIL, CLS over budget → FAIL, long task over budget → FAIL, LCP never
 * fired → FAIL, budgets drift → FAIL(closed), in-budget → PASS, loud skip →
 * PASS + recorded. Live red/green on real builds is recorded in
 * docs/evidence/D/D19/w6/ (lawtest-*.txt) and README-w6.md.
 *
 * Run: node tests/ci/d19-cwv.test.mjs   (builds via the shared standalone
 * harness; ~4–6 min under throttle)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT_JSON = process.env.D19_LAW_OUT || "/tmp/d19-cwv-law.json";
const SHOTS = process.env.D19_LAW_SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let failures = 0;
const ok = (m) => console.log(`  ✓ ${m}`);
const bad = (m) => { console.log(`  ✗ ${m}`); failures++; };

/* ---------- the judge (pure, shared by selftest and live phase) ---------- */

/* v is the RESULT shape the live attempt() returns: { error, lcpMs, cls } */
function judgeRoute(v, budgets) {
  /* budgets drift fails CLOSED — the law must never run without its numbers */
  if (!budgets || !Number.isFinite(budgets.lcpMs) || !Number.isFinite(budgets.cls) || !Array.isArray(budgets.lcpRoutes)) {
    return ["budgets.json is missing the d19 block { lcpMs, cls, lcpRoutes[] } — fail closed"];
  }
  const errs = [];
  if (v.error) errs.push(`page error: ${v.error}`);
  if (!(Number.isFinite(v.lcpMs) && v.lcpMs > 0)) errs.push("LCP observer never fired (vitals 0) — measurement failure, fail closed");
  else if (v.lcpMs >= budgets.lcpMs) errs.push(`LCP ${v.lcpMs} ms ≥ budget ${budgets.lcpMs} ms`);
  if (!(Number.isFinite(v.cls) && v.cls < budgets.cls)) errs.push(`CLS ${v.cls} ≥ budget ${budgets.cls} (or unreadable) — fail closed`);
  return errs;
}

function judgeStep(r, budgets) {
  if (!budgets || !Number.isFinite(budgets.longtaskMs) || !Array.isArray(budgets.stepRoutes)) {
    return ["budgets.json is missing the d19 block { longtaskMs, stepRoutes[] } — fail closed"];
  }
  if (r.error) return [`page/probe error: ${r.error}`];
  if (r.skipped) return []; /* loud skip — printed and recorded by the caller */
  if (!Number.isFinite(r.maxLongTaskMs)) return ["no long-task sample read — measurement failure, fail closed"];
  if (r.maxLongTaskMs > budgets.longtaskMs) {
    return [`step-change long task ${Math.round(r.maxLongTaskMs)} ms > budget ${budgets.longtaskMs} ms`];
  }
  return [];
}

/* ---------- selftest: red-first proof, no server, no browser ---------- */

console.log("— selftest: the judge must fail on every over-budget scenario");
{
  const B = { lcpMs: 2500, cls: 0.05, longtaskMs: 200, lcpRoutes: ["/ar"], stepRoutes: ["/ar"] };

  const inBudget = judgeRoute({ lcpMs: 1950, cls: 0.0003 }, B);
  inBudget.length === 0 ? ok("in-budget vitals PASS") : bad(`in-budget vitals: ${inBudget.join(" | ")}`);

  let e = judgeRoute({ lcpMs: 3289, cls: 0.0003 }, B);
  e.length === 1 && e[0].includes("LCP") ? ok(`LCP over budget FAILS (${e[0].slice(0, 46)}…)`) : bad(`LCP-over not caught: ${JSON.stringify(e)}`);

  e = judgeRoute({ lcpMs: 1950, cls: 0.19 }, B);
  e.length === 1 && e[0].includes("CLS") ? ok(`CLS over budget FAILS (${e[0].slice(0, 46)}…)`) : bad(`CLS-over not caught: ${JSON.stringify(e)}`);

  e = judgeRoute({ lcpMs: 0, cls: 0 }, B);
  e.some((x) => x.includes("never fired")) ? ok("LCP never fired FAILS closed") : bad(`zero-LCP not caught: ${JSON.stringify(e)}`);

  e = judgeRoute({ lcpMs: 1950, cls: 0.0003 }, null);
  e.length === 1 && e[0].includes("fail closed") ? ok("budgets drift FAILS closed") : bad(`drift not caught: ${JSON.stringify(e)}`);

  e = judgeStep({ maxLongTaskMs: 316 }, B);
  e.length === 1 && e[0].includes("long task") ? ok(`long task over budget FAILS (${e[0].slice(0, 52)}…)`) : bad(`longtask-over not caught: ${JSON.stringify(e)}`);

  e = judgeStep({ maxLongTaskMs: 126 }, B);
  e.length === 0 ? ok("in-budget step long task PASS") : bad(`in-budget longtask: ${e.join(" | ")}`);

  e = judgeStep({ skipped: "no next-step control on the phone view (phoneHidden scene, D18)" }, B);
  e.length === 0 ? ok("loud skip PASSes (recorded, not hidden)") : bad(`loud skip judged a failure: ${JSON.stringify(e)}`);

  e = judgeStep({ error: "navigation failed" }, B);
  e.length === 1 ? ok("probe error FAILS closed") : bad("probe error not caught");
}

/* ---------- live phase: the pinned profile against the standalone build ---------- */

console.log("— live: budgets.json d19 routes on the standalone build, 390×844 DPR2, slow-4G + 4× CPU (live CDP)");

const BUDGETS = JSON.parse(fs.readFileSync(path.join(ROOT, "budgets.json"), "utf8")).d19 ?? null;
const live = [];
let server = null;
let browser = null;

try {
  server = await ensureStandaloneServer();
  if (!server.up) { console.log("✗ standalone server did not come up"); process.exit(1); }
  browser = await launchChromium();
  if (!browser) { console.log("  ⊘ no chromium — environment not code (the selftest above still ran)"); await server.stop(); process.exit(failures ? 1 : 0); }

  const throttle = async (ctx, page, { network = true } = {}) => {
    const client = await ctx.newCDPSession(page);
    await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    if (network) {
      await client.send("Network.enable");
      await client.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 150,
        downloadThroughput: 1.6384 * 1024 * 1024 / 8,
        uploadThroughput: 750 * 1024 / 8,
      });
    }
    return client;
  };

  const vitalsObservers = `
    window.__d19cwv = { lcp: 0, lcpEl: '', cls: 0 };
    try {
      new PerformanceObserver((l) => {
        const es = l.getEntries(); const last = es[es.length - 1];
        if (last) { window.__d19cwv.lcp = last.startTime; window.__d19cwv.lcpEl = (last.element?.tagName ?? '') + '.' + (last.element?.className ?? '').toString().slice(0, 40); }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__d19cwv.cls += e.value; })
        .observe({ type: 'layout-shift', buffered: true });
    } catch {}
  `;

  /* LCP + CLS per lcpRoute; over-budget routes get exactly one fresh re-measure */
  for (const route of BUDGETS.lcpRoutes) {
    const attempt = async () => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await ctx.addInitScript(vitalsObservers);
      const page = await ctx.newPage();
      await throttle(ctx, page);
      const t0 = Date.now();
      let error = null;
      try {
        await page.goto(server.base + route, { waitUntil: "load", timeout: 90_000 });
        await page.waitForTimeout(3500); /* let LCP settle under throttle */
      } catch (err) { error = String(err?.message || err).slice(0, 120); }
      const v = error ? { lcp: 0, cls: 0, lcpEl: "" } : await page.evaluate(() => window.__d19cwv);
      if (SHOTS && !error) await page.screenshot({ path: path.join(SHOTS, `cwv-390${route.replace(/\//g, "-")}.png`) });
      await ctx.close();
      return { route, error, lcpMs: Math.round(v.lcp), lcpEl: v.lcpEl || null, cls: Number((v.cls ?? 0).toFixed(4)), wallMs: Date.now() - t0 };
    };
    let r = await attempt();
    let errs = judgeRoute(r, BUDGETS);
    if (errs.length) {
      console.log(`  ↻ ${route} over/no-vitals on attempt 1 (${errs.join(" | ")}) — fresh re-measure (two-strike rule)`);
      const r2 = await attempt();
      const errs2 = judgeRoute(r2, BUDGETS);
      if (errs2.length) {
        bad(`${route}: OVER BUDGET on both attempts — attempt1 [${errs.join(" | ")}], attempt2 [${errs2.join(" | ")}]`);
        r = { ...r2, overBoth: true };
      } else {
        ok(`${route}: attempt 2 within budget (LCP ${r2.lcpMs} ms, CLS ${r2.cls}) — attempt 1 noise recorded`);
        r = { ...r2, noisyFirstAttempt: true };
        errs = [];
      }
    }
    if (!errs.length && !r.overBoth) ok(`${route}: LCP ${r.lcpMs} ms · CLS ${r.cls} ✓`);
    live.push(r);
  }

  /* step-change long tasks per stepRoute (CPU throttle only — the w4 definition) */
  const NEXT_LABELS = BUDGETS.nextStepLabels ?? ["الخطوة التالية", "Next step"];
  for (const route of BUDGETS.stepRoutes) {
    const attempt = async () => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await ctx.addInitScript(() => {
        window.__d19Loaf = [];
        const record = (e) => window.__d19Loaf.push({ dur: e.duration, start: e.startTime });
        try { new PerformanceObserver((l) => l.getEntries().forEach(record)).observe({ type: "long-animation-frame", buffered: true }); }
        catch { try { new PerformanceObserver((l) => l.getEntries().forEach(record)).observe({ type: "longtask", buffered: true }); } catch {} }
      });
      const page = await ctx.newPage();
      await throttle(ctx, page, { network: false });
      try {
        await page.goto(server.base + route, { waitUntil: "load", timeout: 60_000 });
        await page.waitForTimeout(2000); /* hydration settles before the click is attributed */
        let btn = null;
        for (const label of NEXT_LABELS) {
          const loc = page.locator(`button[aria-label*="${label}"]`).first();
          if ((await loc.count()) > 0 && (await loc.isVisible().catch(() => false))) { btn = loc; break; }
        }
        if (!btn) return { route, skipped: "no next-step control on the phone view (phoneHidden scene, D18)" };
        await page.evaluate(() => { window.__d19Loaf = []; });
        await btn.click();
        await page.waitForTimeout(2500);
        const loaf = await page.evaluate(() => window.__d19Loaf);
        return { route, maxLongTaskMs: Math.round(loaf.reduce((m, e) => Math.max(m, e.dur), 0)), samples: loaf.length };
      } catch (err) {
        return { route, error: String(err?.message || err).slice(0, 120) };
      } finally { await ctx.close(); }
    };
    let r = await attempt();
    let errs = judgeStep(r, BUDGETS);
    if (errs.length) {
      console.log(`  ↻ ${route} over budget on attempt 1 (${errs.join(" | ")}) — fresh re-measure (two-strike rule)`);
      const r2 = await attempt();
      const errs2 = judgeStep(r2, BUDGETS);
      if (errs2.length) {
        bad(`${route}: OVER BUDGET on both attempts — attempt1 [${errs.join(" | ")}], attempt2 [${errs2.join(" | ")}]`);
        r = { ...r2, overBoth: true };
      } else {
        ok(`${route}: attempt 2 within budget (max ${r2.maxLongTaskMs} ms) — attempt 1 noise recorded`);
        r = { ...r2, noisyFirstAttempt: true };
        errs = [];
      }
    }
    if (!errs.length && !r.overBoth) {
      ok(r.skipped ? `${route}: SKIPPED — ${r.skipped}` : `${route}: step-change max long task ${r.maxLongTaskMs} ms ✓ (${r.samples} samples)`);
    }
    live.push(r);
  }
} catch (e) {
  bad(`live phase error: ${String(e?.message || e).slice(0, 140)}`);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server) await server.stop();
}

fs.writeFileSync(OUT_JSON, JSON.stringify({
  profile: "390x844 dpr2 mobile touch · slow-4G(150ms/1.6384Mbps/0.75Mbps) + 4xCPU, live CDP (devtools-method — the agreed budget-verdict profile)",
  budgets: BUDGETS ? { lcpMs: BUDGETS.lcpMs, cls: BUDGETS.cls, longtaskMs: BUDGETS.longtaskMs, lcpRoutes: BUDGETS.lcpRoutes, stepRoutes: BUDGETS.stepRoutes } : null,
  results: live,
}, null, 2));

console.log("— summary");
const liveFailures = live.filter((r) => r.overBoth).length;
if (failures || liveFailures) { console.log(`d19-cwv: ${failures + liveFailures} FAILURE(S) — raw ${OUT_JSON}`); process.exit(1); }
console.log(`d19-cwv: PASS — selftest clean, ${live.length} live routes within the budgets.json d19 budgets — raw ${OUT_JSON}`);
