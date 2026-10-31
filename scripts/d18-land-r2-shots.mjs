#!/usr/bin/env node
/* D18-land round 2 (ORDERS 00:56 review of a1cf5b4c — PARTIAL):
 *
 * Item A (landscape 844x390): the narration scroller showed ONE line of
 *   lesson text at rest — the learner needs >= 4. Re-shoot the three
 *   python concepts (longest narrations) AR + EN before/after the fix,
 *   and measure the truth: side-col rect, player-card height, the
 *   narration <p> VISIBLE height (clipped to the scroller), line height
 *   and the derived line count.
 * Item B (portrait 390x844, router-switch s2): the tutor FAB covered the
 *   dock's 1x / step counter. Measure the dock rect, both FAB rects, the
 *   speed pill + counter rects with centre hit-tests, and the overlaps.
 *
 * Env: SUFFIX=before|after (filename tag), DW_OUT_TXT=1 writes the probe
 * output next to the PNGs. Run: bun scripts/d18-land-r2-shots.mjs
 */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));

const SUFFIX = process.env.SUFFIX || "before";
const OUT_A = "docs/evidence/D/D18/land-fab";
const OUT_B = "docs/evidence/D/D18/fab-dock";
fs.mkdirSync(OUT_A, { recursive: true });
fs.mkdirSync(OUT_B, { recursive: true });

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const LAND_CONCEPTS = ["py-variables", "py-loops", "py-functions"];
/* helpers injected into the page context (functions do not cross the
   evaluate boundary) */
const PAGE_HELPERS = `
  window.__r2 = (o) => (o == null ? null : +o.toFixed(2));
  window.__rect = (q) => {
    const b = q.getBoundingClientRect();
    const r2 = window.__r2;
    return { t: r2(b.top), l: r2(b.left), r: r2(b.right), b: r2(b.bottom), w: r2(b.width), h: r2(b.height) };
  };
  window.__overlap = (a, b) => !!a && !!b && a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1;
`;

const browser = await launchChromium();
if (!browser) {
  console.log("chromium unavailable — environment, not code");
  process.exit(1);
}
const server = await ensureStandaloneServer();
if (!server.up) {
  console.log("standalone server did not come up — environment, not code");
  process.exit(1);
}
const BASE = server.base;

const out = { suffix: SUFFIX, base: BASE, land: [], fabdock: null };

/* ---------- item A: landscape 844x390, python concepts, AR + EN ---------- */
if (!process.env.SKIP_LAND) {
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  for (const id of LAND_CONCEPTS) {
    const course = CONCEPT_SEEDS[id].module;
    for (const lang of ["ar", "en"]) {
      const name = `${id}-844${lang === "en" ? "-en" : ""}-r2-${SUFFIX}.png`;
      await page.goto(`${BASE}/${lang}/${course}/${id}?step=3`, { waitUntil: "load", timeout: 30000 });
      await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => {
        document.getAnimations().forEach((a) => { try { a.pause(); } catch {} });
      });
      await page.waitForTimeout(700);
      const g = await page.evaluate((helpers) => {
        new Function(helpers)();
        const rect = window.__rect, r2 = window.__r2;
        const col = document.querySelector(".dw-land-side-col");
        const card = document.querySelector(".dw-land-player");
        const para = col ? col.querySelector('p[aria-live="polite"]') : null;
        const o = { concept: location.pathname };
        if (col) o.sideCol = { rect: rect(col), scrollClientH: col.clientHeight, scrollH: col.scrollHeight, scrollsAtRest: col.scrollHeight > col.clientHeight + 1 };
        if (card) o.playerCard = rect(card);
        if (para) {
          const pr = para.getBoundingClientRect();
          const cr = col.getBoundingClientRect();
          const visTop = Math.max(pr.top, cr.top);
          const visBot = Math.min(pr.bottom, cr.bottom, window.innerHeight);
          const visH = Math.max(0, visBot - visTop);
          const cs = getComputedStyle(para);
          const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.9;
          o.narration = {
            paraRect: rect(para),
            visibleH: r2(visH),
            lineHeight: r2(lh),
            fontSize: cs.fontSize,
            linesVisible: r2(visH / lh),
          };
        }
        for (const [k, sel] of [["tutorFab", "[data-tutor-fab]"], ["feedbackFab", "[data-feedback-fab]"]]) {
          const el = document.querySelector(sel);
          if (el) o[k] = rect(el);
        }
        return o;
      }, PAGE_HELPERS);
      out.land.push(g);
      await page.screenshot({ path: `${OUT_A}/${name}` });
      console.log("shot", name);
    }
  }
  await ctx.close();
}

/* ---------- item B: portrait 390x844, router-switch s2, AR ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  const course = CONCEPT_SEEDS["router-switch"].module;
  await page.goto(`${BASE}/ar/${course}/router-switch?step=2`, { waitUntil: "load", timeout: 30000 });
  await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  /* NO getAnimations().pause() here: the tutor FAB mounts on hydration
     and its 180 ms framer entrance can be frozen at opacity ~0 by a
     pause that lands mid-flight (race) — the evidence PNG must show
     the FAB. Wait the entrance out instead; the ambient loop may be
     mid-flight, same as w2's original defect shot. */
  await page.waitForTimeout(1400);
  const g = await page.evaluate((helpers) => {
    new Function(helpers)();
    const rect = window.__rect, overlap = window.__overlap;
    const dock = document.querySelector(".dw-land-player");
    const fab = document.querySelector("[data-tutor-fab]");
    const ffb = document.querySelector("[data-feedback-fab]");
    const vh = window.innerHeight;
    const o = { concept: location.pathname, vw: window.innerWidth, vh };
    if (dock) {
      o.dock = rect(dock);
      const speed = [...dock.querySelectorAll("button")].find((b) => /1x|سرعة|speed/i.test(b.getAttribute("aria-label") || "") || /\d+x/.test(b.textContent || ""));
      if (speed) {
        o.speedPill = rect(speed);
        o.speedLabel = speed.getAttribute("aria-label");
        const el = document.elementFromPoint(o.speedPill.l + o.speedPill.w / 2, o.speedPill.t + o.speedPill.h / 2);
        o.speedHit = el ? (el.closest("button") === speed ? "speed-pill" : String(el.tagName) + "/" + (el.closest("button")?.getAttribute("aria-label") || "")) : "none";
      }
      const counter = [...dock.querySelectorAll("span")].find((s) => /^\d+\/\d+$/.test((s.textContent || "").trim()));
      if (counter) {
        o.counter = rect(counter);
        const el = document.elementFromPoint(o.counter.l + o.counter.w / 2, o.counter.t + o.counter.h / 2);
        o.counterHit = el ? (el.closest("button") === counter.closest("button") && counter.closest("button") ? "counter-ok" : String(el.tagName)) : "none";
      }
      const play = [...dock.querySelectorAll("button")].find((b) => /تشغيل|إيقاف|play|pause/i.test(b.getAttribute("aria-label") || ""));
      if (play) {
        o.playBtn = rect(play);
        const el = document.elementFromPoint(o.playBtn.l + o.playBtn.w / 2, o.playBtn.t + o.playBtn.h / 2);
        o.playHit = el ? (el.closest("button") === play ? "play-ok" : String(el.tagName) + "/" + (el.closest("button")?.getAttribute("aria-label") || "")) : "none";
      }
    }
    if (fab) o.tutorFab = rect(fab);
    if (ffb) o.feedbackFab = rect(ffb);
    o.tutorFab_overlapsDock = overlap(o.tutorFab, o.dock);
    o.tutorFab_overlapsSpeed = overlap(o.tutorFab, o.speedPill);
    o.tutorFab_overlapsCounter = overlap(o.tutorFab, o.counter);
    o.feedbackFab_overlapsDock = overlap(o.feedbackFab, o.dock);
    o.feedbackFab_overlapsPlay = overlap(o.feedbackFab, o.playBtn);
    return o;
  }, PAGE_HELPERS);
  out.fabdock = g;
  await page.screenshot({ path: `${OUT_B}/rs-s2-390-ar-r2-${SUFFIX}.png` });
  console.log("shot", `rs-s2-390-ar-r2-${SUFFIX}.png`);
  await ctx.close();
}

await browser.close();
await server.stop();

const txt = JSON.stringify(out, null, 1);
console.log(txt);
if (process.env.DW_OUT_TXT) {
  fs.writeFileSync(`${OUT_A}/narration-probe-r2-${SUFFIX}.txt`, txt + "\n");
  fs.writeFileSync(`${OUT_B}/fabdock-probe-r2-${SUFFIX}.txt`, txt + "\n");
  console.log("probe txt written");
}
