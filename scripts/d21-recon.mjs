/**
 * D21 (w6) recon — probe the THREE §4 surfaces on the real production build
 * before writing the browser laws (laws must go red for REAL defects, not
 * harness bugs):
 *   1. deep links  /ar/<course>/<concept>?step=2 and ?step=5, fresh contexts,
 *      390×844 DPR2 — no pageerror, right step shown, no step-1 flash in the
 *      dialog (title recorder scoped to [role="dialog"]).
 *   2. 2-tap paths at 390: home → drawer → concept row for every
 *      phone-visible concept (networking 10, robotics 15, python 15).
 *   3. search while typing at 390: palette via drawer, real keystrokes,
 *      AR exact name, EN name, AR/EN misspellings — expected row visible
 *      BEFORE any Enter.
 * Usage: node scripts/d21-recon.mjs   (server must be RUNNING on :3100)
 */
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = (process.env.AUDIT_BASE_URL || "http://localhost:3100").replace(/\/+$/, "");
const OUT = process.env.D21_RECON_OUT || "/tmp/d21-recon.json";
const repo = new URL("..", import.meta.url).pathname;

const { CONCEPT_SEEDS } = await import("file://" + repo + "src/content/seeds.ts");
const { MODULE_IDS, moduleSequence, isPhoneHidden } = await import("file://" + repo + "src/content/modules.ts");

const courseOf = (id) => CONCEPT_SEEDS[id]?.module;
const camel = (id) => id.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const records = {};
for (const id of Object.keys(CONCEPT_SEEDS)) {
  const mod = await import(`file://${repo}src/generated/content/${id}.ts`);
  records[id] = mod[camel(id)];
}

const PHASE = process.env.D21_PHASE || "all";
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
log("startup pid", process.pid, "phase", PHASE);
let browser = await chromium.launch();
const report = { deep: [], taps: [], search: [], timings: {} };
for (const k of ["deep", "taps", "search"]) {
  try { report[k] = JSON.parse(fs.readFileSync(OUT + "." + k, "utf8")); } catch {}
}

/* ---------- 1. deep links ---------- */
if (PHASE === "all" || PHASE === "deep") {
  const t0 = Date.now();
  const DEEP_IDS = process.env.D21_IDS ? process.env.D21_IDS.split(",") : Object.keys(CONCEPT_SEEDS);
  const LOCALES = process.env.D21_DEEP_EN === "1" ? ["ar", "en"] : ["ar"];
  for (const id of DEEP_IDS) {
    const course = courseOf(id);
    for (const locale of LOCALES) {
    const steps = records[id].steps[locale];
    for (const n of [2, 5]) {
      const want = steps[Math.min(n, steps.length) - 1]; // clamp model
      if (!browser.isConnected()) { console.log("browser died — relaunching"); browser = await chromium.launch(); }
      const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      }).catch(async () => { browser = await chromium.launch(); return browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); });
      await ctx.addInitScript((titles) => {
        window.__d21 = { seen: [] };
        const set = new Set(titles);
        const scan = (root) => {
          for (const el of root.querySelectorAll?.("*") ?? []) {
            if (el.children.length === 0 && set.has((el.textContent || "").trim())) {
              const inDialog = !!el.closest('[role="dialog"]');
              window.__d21.seen.push({ inDialog, text: (el.textContent || "").trim() });
            }
          }
        };
        scan(document);
        new MutationObserver((muts) => {
          for (const m of muts) for (const n of m.addedNodes) if (n.nodeType === 1) scan(n);
        }).observe(document, { childList: true, subtree: true });
      }, steps.map((s) => s.title));
      const page = await ctx.newPage();
      const errs = [];
      page.on("pageerror", (e) => errs.push(String(e).slice(0, 120)));
      await page.goto(`${BASE}/${locale}/${course}/${id}?step=${n}`, { waitUntil: "domcontentloaded", timeout: 30000 });
      let verdict = {};
      try {
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.waitForFunction(
          () => {
            const h2s = [...document.querySelectorAll('[role="dialog"] h2')];
            return h2s.some((h) => (h.textContent || "").trim().length > 0);
          },
          { timeout: 20000 }
        );
        verdict = await page.evaluate(() => {
          const dialog = document.querySelector('[role="dialog"]');
          const h2s = [...dialog.querySelectorAll("h2")].map((h) => (h.textContent || "").trim()).filter(Boolean);
          const dots = [...dialog.querySelectorAll('[role="group"] button')];
          const fills = dots.map((b) => {
            const span = b.querySelector("span");
            return span ? parseFloat(getComputedStyle(span).width) / b.getBoundingClientRect().width : 0;
          });
          return { h2s, fullDots: fills.filter((f) => f > 0.95).length, seen: window.__d21.seen.filter((r) => r.inDialog) };
        });
      } catch (e) {
        verdict = { error: String(e).slice(0, 140) };
      }
      report.deep.push({ id, n, locale, steps: steps.length, want: want.title, got: verdict, errs });
      fs.writeFileSync(OUT + ".deep", JSON.stringify(report.deep, null, 1));
      await ctx.close();
      if (report.deep.length % 10 === 0) log("deep", report.deep.length);
    }
    }
  }
  report.timings.deep = Math.round((Date.now() - t0) / 1000);
  console.log(`deep-link sweep done in ${report.timings.deep}s`);
}

/* ---------- 2. two-tap paths ---------- */
if (PHASE === "all" || PHASE === "taps") {
  const t0 = Date.now();
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await ctx.addInitScript((paused) => {
    localStorage.setItem("deepwire-terms-v1", JSON.stringify({ version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" }));
    if (paused) localStorage.setItem("deepwire-settings-v1", JSON.stringify({ state: { paused: true, cameraHintDismissed: true, tiltHintDismissed: true }, version: 1 }));
  }, process.env.D21_PAUSED === "1");
  const page = await ctx.newPage();
  const TAP_COURSES = process.env.D21_COURSE ? [process.env.D21_COURSE] : MODULE_IDS;
  for (const course of TAP_COURSES) {
    for (const id of moduleSequence(course)) {
      if (isPhoneHidden(id)) continue;
      await page.goto(`${BASE}/ar`, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.waitForSelector("header", { timeout: 20000 });
      const r = { course, id, ok: false, paused: process.env.D21_PAUSED === "1" };
      try {
        // tap 1 — the drawer
        await page.locator('header button.lg\\:hidden').last().tap({ timeout: 8000 });
        await page.waitForSelector('[role="dialog"][aria-modal="true"]', { timeout: 8000 });
        // tap 2 — the concept row (a real <a> to the canonical route)
        await page.locator(`[role="dialog"] a[href="/ar/${course}/${id}"]`).tap({ timeout: 8000 });
        await page.waitForURL(`**/ar/${course}/${id}`, { timeout: 20000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        r.ok = true;
      } catch (e) {
        r.error = String(e).slice(0, 140);
      }
      report.taps.push(r);
      fs.writeFileSync(OUT + ".taps", JSON.stringify(report.taps, null, 1));
      if (report.taps.length % 5 === 0) log("taps", report.taps.length);
    }
  }
  await ctx.close();
  report.timings.taps = Math.round((Date.now() - t0) / 1000);
  console.log(`2-tap sweep done in ${report.timings.taps}s`);
}

/* ---------- 3. search while typing ---------- */
if (PHASE === "all" || PHASE === "search") {
  const t0 = Date.now();
  const queries = [];
  for (const course of MODULE_IDS) {
    const id = moduleSequence(course)[0];
    const seed = CONCEPT_SEEDS[id];
    const enTypo = (title) => {
      const words = title.split(/[^A-Za-z]+/).filter((w) => w.length >= 6).sort((a, b) => b.length - a.length);
      if (!words.length) return null;
      const w = words[0], i = Math.floor(w.length / 2);
      return w.slice(0, i) + w.slice(i + 1);
    };
    const arTypo = (title) => {
      if (title.includes("ة")) return title.replace("ة", "ه");
      const m = /[أإآ]/.exec(title);
      if (m) return title.replace(m[0], "ا");
      for (const w of title.split(/\s+/)) if (w.length >= 5) return title.replace(w, w.slice(0, -1));
      return null;
    };
    for (const [q, label] of [[seed.title, "ar-exact"], [seed.titleEn, "en-exact"], [arTypo(seed.title), "ar-typo"], [enTypo(seed.titleEn), "en-typo"]]) {
      if (q) queries.push({ q, id, label, course });
    }
  }
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await ctx.addInitScript((paused) => {
    localStorage.setItem("deepwire-terms-v1", JSON.stringify({ version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" }));
    if (paused) localStorage.setItem("deepwire-settings-v1", JSON.stringify({ state: { paused: true, cameraHintDismissed: true, tiltHintDismissed: true }, version: 1 }));
  }, process.env.D21_PAUSED === "1");
  const page = await ctx.newPage();
  for (const { q, id, label, course } of queries) {
    await page.goto(`${BASE}/ar`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForSelector("header", { timeout: 20000 });
    const r = { q, id, label, ok: false, paused: process.env.D21_PAUSED === "1" };
    try {
      await page.locator('header button.lg\\:hidden').last().tap({ timeout: 8000 });
      await page.waitForSelector('[role="dialog"][aria-modal="true"]', { timeout: 8000 });
      await page.locator('[role="dialog"] button', { hasText: /بحث|search/i }).first().tap({ timeout: 8000 });
      await page.waitForSelector("[cmdk-input]", { timeout: 8000 });
      const input = page.locator("[cmdk-input]");
      await input.click();
      await input.pressSequentially(q, { delay: 25 });
      await page.waitForTimeout(180); // let cmdk recompute — NO Enter anywhere
      const seed = CONCEPT_SEEDS[id];
      const wanted = [seed.title, seed.titleEn, seed.tagline, seed.taglineEn];
      const items = await page.evaluate((wanted) => {
        return [...document.querySelectorAll("[cmdk-item]")]
          .filter((el) => el.offsetParent !== null)
          .map((el) => (el.textContent || "").trim());
      }, wanted);
      r.ok = items.some((t) => wanted.some((w) => t.includes(w)));
      if (!r.ok) r.items = items.slice(0, 6);
    } catch (e) {
      r.error = String(e).slice(0, 140);
    }
    report.search.push(r);
    fs.writeFileSync(OUT + ".search", JSON.stringify(report.search, null, 1));
    if (report.search.length % 5 === 0) log("search", report.search.length);
  }
  await ctx.close();
  report.timings.search = Math.round((Date.now() - t0) / 1000);
  console.log(`search sweep done in ${report.timings.search}s`);
}

await browser.close();

/* ---------- summary ---------- */
fs.writeFileSync(OUT + ".deep", JSON.stringify(report.deep, null, 2));
fs.writeFileSync(OUT + ".taps", JSON.stringify(report.taps, null, 2));
fs.writeFileSync(OUT + ".search", JSON.stringify(report.search, null, 2));
fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
const deepFail = report.deep.filter((r) => {
  if (r.got.error) return true;
  if (r.errs?.length) return true;
  const h2 = (r.got.h2s || []).find((t) => r.want === t);
  return !h2;
});
const tapFail = report.taps.filter((r) => !r.ok);
const searchFail = report.search.filter((r) => !r.ok);
console.log(`\nDEEP: ${report.deep.length - deepFail.length}/${report.deep.length} ok`);
for (const r of deepFail.slice(0, 12)) console.log(`  ✗ ${r.id} ?step=${r.n} steps=${r.steps} want="${r.want}" got=${JSON.stringify(r.got).slice(0, 160)} errs=${JSON.stringify(r.errs)}`);
console.log(`TAPS: ${report.taps.length - tapFail.length}/${report.taps.length} ok`);
for (const r of tapFail.slice(0, 8)) console.log(`  ✗ ${r.course}/${r.id} ${r.error || ""}`);
console.log(`SEARCH: ${report.search.length - searchFail.length}/${report.search.length} ok`);
for (const r of searchFail.slice(0, 12)) console.log(`  ✗ [${r.label}] "${r.q}" → ${r.id} ${r.error || "no row"} items=${JSON.stringify(r.items ?? []).slice(0, 200)}`);
console.log(`\nreport: ${OUT}`);
