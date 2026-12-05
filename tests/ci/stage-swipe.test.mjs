/*
 * STAGE SWIPE (Omar's phone test, 2026-12-05) — the guided slide reacts
 * to a finger the way a deck does:
 *
 *   S1 pure rule (swipeIntent): a step turns only on a deliberate
 *      horizontal flick — |dx| ≥ SWIPE_MIN_PX, |dx| ≥ 1.5·|dy|, under
 *      SWIPE_MAX_MS — and the direction respects reading order (LTR:
 *      pull left = next; RTL/AR: pull right = next). Small wobbles,
 *      vertical drags and slow drags are NOT swipes.
 *   S2 real touch at 390×844, AR + EN (CDP Input.dispatchTouchEvent):
 *      a next-swipe moves ?step= forward by one, a prev-swipe back by
 *      one, a 20 px wobble and a mostly-vertical drag change nothing,
 *      and the camera transform never moves under one finger.
 *   S3 full-screen deck at 390 AR + EN and 1440 EN: the prev/next
 *      arrows sit BELOW the stage frame (no overlap with the slide —
 *      they used to float at its vertical middle and covered content);
 *      on the portrait phone the step text (title + prose) is shown
 *      under the slide, on desktop it is not.
 *   S4 journey card: the "seen" check never overlaps the "∞ loop" chip
 *      (AR put both in the same top-right corner).
 *
 * Run: bun tests/ci/stage-swipe.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server.
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");
const { swipeIntent, SWIPE_MIN_PX, SWIPE_MAX_MS } = await import(
  "file://" + path.join(repo, "src/components/concept/camera-stage-hooks.ts")
);

let failures = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

/* ---------- S1: pure rule ---------- */
const cases = [
  // dx, dy, ms, rtl, want
  [-80, 0, 200, false, "next"],
  [80, 0, 200, false, "prev"],
  [80, 0, 200, true, "next"],
  [-80, 0, 200, true, "prev"],
  [-80, 30, 200, false, "next"],
  [-(SWIPE_MIN_PX - 1), 0, 200, false, null],
  [-20, 2, 120, false, null],
  [-60, 80, 200, false, null],
  [0, 120, 200, true, null],
  [-120, 0, SWIPE_MAX_MS + 1, false, null],
];
for (const [dx, dy, ms, rtl, want] of cases) {
  const got = swipeIntent(dx, dy, ms, rtl);
  expect(`S1 swipeIntent(dx=${dx}, dy=${dy}, ${ms}ms, ${rtl ? "rtl" : "ltr"}) = ${want}`, got === want, `got ${got}`);
}

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); localStorage.setItem("deepwire-progress-v1", JSON.stringify({ state: { seen: { "ip-address": true, osi: true } }, version: 1 })); } catch {}`;

async function touchDrag(cdp, x, y, dx, dy = 0, steps = 6) {
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  for (let i = 1; i <= steps; i++) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + (dx * i) / steps, y: y + (dy * i) / steps }] });
    await new Promise((r) => setTimeout(r, 30));
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}

const browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP stage-swipe browser checks — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), up: true, async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    console.log("⊘ SKIP standalone server did not come up — environment, not code");
  } else {
    const BASE = server.base;
    const stepOf = (page) => Number(new URL(page.url()).searchParams.get("step"));
    const camOf = (page) => page.evaluate(() => getComputedStyle(document.querySelector(".dw-stage-cam")).transform);
    const stageCenter = (page) =>
      page.evaluate(() => {
        const r = document.querySelector(".dw-stage-frame").getBoundingClientRect();
        return { x: r.left + r.width / 2, y: Math.max(r.top, 0) + (Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / 2 };
      });

    for (const lang of ["ar", "en"]) {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      try {
        /* ---------- S2 ---------- */
        await page.goto(`${BASE}/${lang}/python/py-loops?step=2`, { waitUntil: "load", timeout: 30000 });
        await page.waitForSelector(".dw-stage-cam", { timeout: 15000 });
        await page.waitForTimeout(800);
        const nextDx = lang === "ar" ? 90 : -90;
        const c = await stageCenter(page);
        const cam0 = await camOf(page);
        const s0 = stepOf(page);
        await touchDrag(cdp, c.x, c.y, nextDx);
        await page.waitForTimeout(400);
        const s1 = stepOf(page);
        expect(`S2 390 ${lang}: next-swipe turns to step ${s0 + 1}`, s1 === s0 + 1, `step ${s0} → ${s1}`);
        await touchDrag(cdp, c.x, c.y, -nextDx);
        await page.waitForTimeout(400);
        const s2 = stepOf(page);
        expect(`S2 390 ${lang}: prev-swipe returns to step ${s0}`, s2 === s0, `step ${s1} → ${s2}`);
        await touchDrag(cdp, c.x, c.y, 20, 3);
        await page.waitForTimeout(300);
        expect(`S2 390 ${lang}: a 20 px wobble changes nothing`, stepOf(page) === s0, `step ${s0} → ${stepOf(page)}`);
        await touchDrag(cdp, c.x, c.y, nextDx / 2, 90);
        await page.waitForTimeout(300);
        expect(`S2 390 ${lang}: a mostly-vertical drag never turns the step`, stepOf(page) === s0, `step ${s0} → ${stepOf(page)}`);
        const cam1 = await camOf(page);
        expect(`S2 390 ${lang}: the slide never moves under one finger`, cam1 === cam0, `${cam0} → ${cam1}`);

        /* ---------- S3 (phone) ---------- */
        await page.locator(".dw-land-titlebar button[aria-pressed]").first().click();
        await page.waitForTimeout(700);
        const f = await page.evaluate(() => {
          const bar = document.querySelector("[data-dw-deck-bar]");
          const frame = document.querySelector(".dw-stage-frame");
          const cap = document.querySelector("[data-dw-focus-caption]");
          if (!bar || !frame) return null;
          const br = bar.getBoundingClientRect();
          const hr = document.querySelector(".dw-stage-holder")?.getBoundingClientRect();
          const fr0 = frame.getBoundingClientRect();
          const fr = { bottom: Math.min(fr0.bottom, hr ? hr.bottom : Infinity) };
          const btns = [...bar.querySelectorAll("button")].map((b) => b.getBoundingClientRect());
          return {
            barTop: br.top, frameBottom: fr.bottom, n: btns.length,
            inVp: btns.every((r) => r.bottom <= innerHeight && r.top >= 0),
            capShown: !!cap && cap.getBoundingClientRect().height > 40 && (cap.textContent || "").trim().length > 40,
          };
        });
        expect(`S3 390 ${lang}: deck arrows present in full screen`, !!f && f.n === 2, JSON.stringify(f));
        expect(`S3 390 ${lang}: deck arrows sit below the slide, not over it`, !!f && f.barTop >= f.frameBottom - 0.5 && f.inVp, JSON.stringify(f));
        expect(`S3 390 ${lang}: step text shows under the slide in full screen`, !!f && f.capShown, JSON.stringify(f));

        /* ---------- S4 ---------- */
        await page.goto(`${BASE}/${lang}`, { waitUntil: "load", timeout: 30000 });
        for (let i = 0; i < 12; i++) {
          await page.mouse.wheel(0, 900);
          await page.waitForTimeout(200);
        }
        await page.waitForSelector("[data-dw-card-seen]", { timeout: 15000 });
        const o = await page.evaluate(() => {
          const out = [];
          for (const s of document.querySelectorAll("[data-dw-card-seen]")) {
            const card = s.closest("article");
            const loop = card?.querySelector(".dw-card-loop");
            if (!loop) continue;
            const a = s.getBoundingClientRect();
            const b = loop.getBoundingClientRect();
            const overlap = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
            out.push({ overlap, below: a.top >= b.bottom });
          }
          return out;
        });
        expect(`S4 390 ${lang}: seen check present on seen cards`, o.length > 0, JSON.stringify(o));
        expect(`S4 390 ${lang}: seen check never covers the loop chip`, o.length > 0 && o.every((r) => !r.overlap && r.below), JSON.stringify(o));
      } catch (e) {
        expect(`S2–S4 390 ${lang}: run`, false, String(e).slice(0, 200));
      }
      await ctx.close();
    }

    /* ---------- S3 (desktop 1440) ---------- */
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      try {
        await page.goto(`${BASE}/en/python/py-loops?step=2`, { waitUntil: "load", timeout: 30000 });
        await page.waitForSelector(".dw-stage-cam", { timeout: 15000 });
        await page.waitForTimeout(800);
        await page.locator(".dw-land-titlebar button[aria-pressed]").first().click();
        await page.waitForTimeout(700);
        const f = await page.evaluate(() => {
          const bar = document.querySelector("[data-dw-deck-bar]");
          const frame = document.querySelector(".dw-stage-frame");
          const cap = document.querySelector("[data-dw-focus-caption]");
          if (!bar || !frame) return null;
          const holder = document.querySelector(".dw-stage-holder");
          const svg = frame.querySelector("svg.dw-stage-svg");
          return {
            barTop: bar.getBoundingClientRect().top,
            /* the holder clips the frame: what a learner sees ends at
               the holder's bottom edge */
            frameBottom: Math.min(frame.getBoundingClientRect().bottom, holder ? holder.getBoundingClientRect().bottom : Infinity),
            svgBottom: svg ? svg.getBoundingClientRect().bottom : null,
            capHidden: !cap || getComputedStyle(cap).display === "none",
          };
        });
        expect(`S3 1440 en: deck arrows sit below the slide`, !!f && f.barTop >= f.frameBottom - 0.5 && (f.svgBottom === null || f.svgBottom <= f.barTop + 0.5), JSON.stringify(f));
        expect(`S3 1440 en: no phone step text on desktop`, !!f && f.capHidden, JSON.stringify(f));
      } catch (e) {
        expect(`S3 1440 en: run`, false, String(e).slice(0, 200));
      }
      await ctx.close();
    }
    await browser.close();
    await server.stop?.();
  }
}

console.log(failures === 0 ? "stage-swipe: PASS" : `stage-swipe: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
