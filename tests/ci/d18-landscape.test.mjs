/*
 * D18-land (w0) — FINISH-LINE §5 box 3: "Portrait and landscape both
 * work. Drag works with a finger."
 *
 * Browser law over the REAL production pages (standalone build, same
 * policy as a11y-chrome / rtl-arrows), AR locale, LANDSCAPE phone
 * viewports 844×390 and 740×360, for every phone-visible concept.
 *
 *   L1 NO H-SCROLL  — documentElement AND .concept-overlay-dialog
 *                     scrollWidth ≤ clientWidth (+1 px tolerance).
 *   L2 STEPPER+PLAY — the guided player's prev / next / play-pause
 *                     buttons are fully inside the viewport at load
 *                     (no part below the fold) AND a center hit-test
 *                     resolves inside the button (no FAB/chrome covers
 *                     them). Terms banner is seeded accepted (the real
 *                     post-first-visit state, rtl-arrows pattern) so
 *                     the FABs that learners actually see are measured.
 *   L3 ANIMATION    — the stage frame (.dw-stage-frame, the 960×540
 *      NOT CLIPPED    animation card) is fully inside the viewport at
 *                     load, and hit-tests at its centre AND at its
 *                     bottom strip resolve INSIDE the stage wrapper —
 *                     the fixed player bar / FABs must not eat it.
 *   L5 NARRATION    — at rest the lesson narration (the aria-live
 *     AT REST         paragraph in the side column) shows at least
 *                     4 visible lines at 844×390 and 3 at 740×360,
 *                     clipped to the side-column scroller (ORDERS
 *                     00:56: a1cf5b4c PARTIAL — the controls card ate
 *                     the column, ONE line at rest). The 740×360 floor
 *                     is one line lower because the viewport is 30 px
 *                     shorter; a long narration still scrolls, but the
 *                     FIRST screen is never a title plus half a line.
 *   L4 FINGER DRAG  — touch-drag works on every draggable scene:
 *     L4a ONE FINGER swipes the slide (law change 2026-12-05, Omar's
 *         phone test): a horizontal CDP touch flick on the un-zoomed
 *         stage turns the step (?step= changes; −80 px in AR = the
 *         previous step) and .dw-stage-cam's transform stays UNCHANGED
 *         (the slide no longer slides under the finger), on every
 *         concept, while
 *         the stage keeps touch-action "pan-y" (vertical page scroll
 *         is never stolen — negative pin).
 *     L4b rb-ik's in-scene IK target handle drags with one finger at
 *         ?step=0 and ?step=3 (dashed-ring cx changes).
 *     L4c the robotics lab (/?lab=robotics) drags with one finger
 *         (crosshair cx changes).
 *     Negative pins (documented): python xyflow graphs stay inert
 *     (panOnDrag false) and the quiz has no drag by design — not
 *     asserted as failures.
 *
 * RED-first record: docs/evidence/D/D18-land/ (law-red-*.txt before
 * the fixes, law-green-*.txt after). Census JSON via LAND_OUT=<path>.
 *
 * Run: bun tests/ci/d18-landscape.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server; LAND_OUT writes
 *      the measured census JSON.
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const { isPhoneHidden } = await import("file://" + path.join(repo, "src/content/modules.ts"));

let failures = 0;
let skipped = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};
const skip = (name) => {
  console.log(`⊘ SKIP ${name}`);
  skipped++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
const PREV = "الخطوة السابقة";
const NEXT = "الخطوة التالية";
const PLAY = "تشغيل";
const PAUSE = "إيقاف مؤقت";

const VIEWPORTS = [
  { width: 844, height: 390 },
  { width: 740, height: 360 },
];

/* CDP real-touch drag: down → horizontal moves → up. Returns nothing;
   the caller measures DOM state before/after. */
async function touchDragX(cdp, x, y, dx, steps = 6) {
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  for (let i = 1; i <= steps; i++) {
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: x + (dx * i) / steps, y }],
    });
    await new Promise((r) => setTimeout(r, 30));
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}

const ids = Object.keys(CONCEPT_SEEDS).filter((x) => !isPhoneHidden(x));

let browser = await launchChromium();
if (!browser) {
  skip("d18-landscape browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    skip("standalone server did not come up — environment, not code");
  } else {
    const BASE = server.base;
    const census = {};

    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      const rows = [];
      census[`${vp.width}x${vp.height}`] = rows;

      for (const id of ids) {
        const course = CONCEPT_SEEDS[id].module;
        const row = { id, checks: {} };
        rows.push(row);
        try {
          await page.goto(`${BASE}/ar/${course}/${id}?step=3`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.waitForTimeout(700);
          const m = await page.evaluate(({ PREV, NEXT, PLAY, PAUSE }) => {
            const vw = window.innerWidth, vh = window.innerHeight;
            const de = document.documentElement;
            const dlg = document.querySelector(".concept-overlay-dialog");
            const out = {
              vw, vh,
              hscroll: {
                doc: de.scrollWidth - de.clientWidth,
                dlg: dlg ? dlg.scrollWidth - dlg.clientWidth : null,
              },
            };
            const inVp = (r) => r.top >= -1 && r.left >= -1 && r.right <= vw + 1 && r.bottom <= vh + 1;
            const hitOK = (r) => {
              const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
              return !!el && (el === document.body ? false : true) &&
                (el.closest("button") === null ? false : true) &&
                (() => {
                  const b = el.closest("button");
                  return b && (b.getAttribute("aria-label") === PREV || b.getAttribute("aria-label") === NEXT || b.getAttribute("aria-label") === PLAY || b.getAttribute("aria-label") === PAUSE);
                })();
            };
            const dlgEl = document.querySelector('[role="dialog"]');
            const btns = [...dlgEl.querySelectorAll("button")];
            const byLabel = (l) => btns.find((b) => (b.getAttribute("aria-label") || "").trim() === l);
            const controls = {};
            for (const [key, label] of [["prev", PREV], ["next", NEXT], ["play", PLAY], ["pause", PAUSE]]) {
              const b = byLabel(label);
              if (!b) continue;
              const r = b.getBoundingClientRect();
              controls[key === "play" || key === "pause" ? "playpause" : key] = {
                found: true,
                rect: { t: +r.top.toFixed(1), l: +r.left.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1) },
                inVp: inVp(r),
                hit: hitOK(r),
              };
            }
            out.controls = controls;

            const frame = document.querySelector(".dw-stage-frame");
            if (frame) {
              const fr = frame.getBoundingClientRect();
              out.stage = {
                rect: { t: +fr.top.toFixed(1), l: +fr.left.toFixed(1), r: +fr.right.toFixed(1), b: +fr.bottom.toFixed(1) },
                inVp: inVp(fr),
                camTransform: null,
              };
              const wrap = frame.parentElement;
              const hitIn = (x, y) => {
                const el = document.elementFromPoint(x, y);
                if (!el) return false;
                let n = el;
                while (n) { if (n === wrap) return true; n = n.parentElement; }
                return false;
              };
              out.stage.hitCenter = hitIn(fr.left + fr.width / 2, fr.top + fr.height / 2);
              out.stage.hitBottom = hitIn(fr.left + fr.width / 2, Math.min(fr.bottom - 12, vh - 2));
              const cam = document.querySelector(".dw-stage-cam");
              if (cam) out.stage.camTransform = getComputedStyle(cam).transform;
            } else {
              out.stage = { missing: true };
            }
            out.stageTouchAction = frame ? getComputedStyle(frame).touchAction : null;
            /* L5 — narration lines visible at rest (clipped to the
               side-column scroller; the FAB band ends the scroller
               above the pills, so the clip IS what a learner sees) */
            const sideCol = document.querySelector(".dw-land-side-col");
            const para = sideCol ? sideCol.querySelector('p[aria-live="polite"]') : null;
            if (sideCol && para) {
              const cr = sideCol.getBoundingClientRect();
              const pr = para.getBoundingClientRect();
              const visH = Math.max(0, Math.min(pr.bottom, cr.bottom, vh) - Math.max(pr.top, cr.top));
              const lh = parseFloat(getComputedStyle(para).lineHeight) || 1;
              out.narration = { visibleH: +visH.toFixed(1), lineHeight: +lh.toFixed(1), lines: +(visH / lh).toFixed(2) };
            } else {
              out.narration = null;
            }
            return out;
          }, { PREV, NEXT, PLAY, PAUSE });

          row.checks.L1 = m.hscroll.doc <= 1 && (m.hscroll.dlg === null || m.hscroll.dlg <= 1);
          row.checks.L1_detail = m.hscroll;
          const pp = m.controls.playpause || {};
          row.checks.L2 =
            !!m.controls.prev?.found && !!m.controls.next?.found && !!pp.found &&
            m.controls.prev.inVp && m.controls.prev.hit &&
            m.controls.next.inVp && m.controls.next.hit &&
            pp.inVp && pp.hit;
          row.controls = m.controls;
          row.checks.L3 = !!m.stage && !m.stage.missing && m.stage.inVp && m.stage.hitCenter && m.stage.hitBottom;
          row.stage = m.stage;
          row.stageTouchAction = m.stageTouchAction;
          row.narration = m.narration;
          row.checks.L5 = !!m.narration && m.narration.lines >= (vp.height >= 380 ? 4 : 3);

          /* L4a — one-finger horizontal stage pan (real CDP touch) */
          if (m.stage && !m.stage.missing && m.stage.camTransform !== null) {
            const fr = m.stage.rect;
            /* drag point: centre of the VISIBLE part of the stage */
            const visTop = Math.max(fr.t, 0);
            const visBot = Math.min(fr.b, m.vh);
            const dy = visBot > visTop ? (visTop + visBot) / 2 : Math.min(fr.t + 20, m.vh - 10);
            const cx = (fr.l + fr.r) / 2;
            const before = m.stage.camTransform;
            const stepBefore = new URL(page.url()).searchParams.get("step");
            await touchDragX(cdp, cx, dy, -80);
            await page.waitForTimeout(400);
            const after = await page.evaluate(() => {
              const cam = document.querySelector(".dw-stage-cam");
              return cam ? getComputedStyle(cam).transform : null;
            });
            const stepAfter = new URL(page.url()).searchParams.get("step");
            row.checks.L4a = before === after && stepAfter !== stepBefore;
            row.stage.stepBefore = stepBefore;
            row.stage.stepAfter = stepAfter;
            row.stage.camBefore = before;
            row.stage.camAfter = after;
          } else {
            row.checks.L4a = false;
            row.checks.L4a_err = "no-stage-cam";
          }
        } catch (e) {
          row.err = String(e).slice(0, 140);
          row.checks = { L1: false, L2: false, L3: false, L5: false, L4a: false };
        }
      }
      await ctx.close();
    }

    /* ---------- L4b: rb-ik in-scene handle, lesson steps 1 and 4 ----------
       Deep links are 1-indexed with clamp-at-0 (?step=N → lesson index
       N−1, ?step=0 → index 0): the draggable IK target lives on lesson
       indices 0 and 3 → ?step=0 and ?step=4. Probed live (census-red
       counter readout 1/5..5/5); no assertion is loosened — the ring
       must still MOVE under one finger. */
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      for (const step of [0, 4]) {
        const key = `rb-ik@${step}`;
        try {
          await page.goto(`${BASE}/ar/robotics/rb-ik?step=${step}`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.waitForTimeout(700);
          const before = await page.evaluate(() => {
            const ring = document.querySelector('.dw-stage-frame circle[stroke-dasharray="3 4"]');
            if (!ring) return null;
            const r = ring.getBoundingClientRect();
            return { x: +(r.left + r.width / 2).toFixed(1), y: +(r.top + r.height / 2).toFixed(1) };
          });
          if (!before) {
            expect(`L4b ${vp.width} ${key}: handle present`, false, "dashed ring not found");
            continue;
          }
          /* the handle must be ON-SCREEN to be finger-draggable: the
             lesson is one screen in landscape (L3), so no scroll is
             needed — an off-viewport ring was exactly the pre-fix red. */
          if (before.y < 0 || before.y > vp.height) {
            expect(`L4b ${vp.width} ${key}: handle on-screen`, false, `ring y=${before.y} outside ${vp.height}`);
            continue;
          }
          await touchDragX(cdp, before.x, before.y, 40, 6);
          await page.waitForTimeout(350);
          const after = await page.evaluate(() => {
            const ring = document.querySelector('.dw-stage-frame circle[stroke-dasharray="3 4"]');
            if (!ring) return null;
            const r = ring.getBoundingClientRect();
            return { x: +(r.left + r.width / 2).toFixed(1), y: +(r.top + r.height / 2).toFixed(1) };
          });
          const moved = before && after && Math.abs(after.x - before.x) + Math.abs(after.y - before.y) > 5;
          expect(`L4b ${vp.width} ${key}: one-finger drag moves the IK target`, !!moved, `before=${JSON.stringify(before)} after=${JSON.stringify(after)}`);
        } catch (e) {
          expect(`L4b ${vp.width} ${key}: page loads`, false, String(e).slice(0, 100));
        }
      }
      await ctx.close();
    }

    /* ---------- L4c: robotics lab drag ---------- */
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      try {
        await page.goto(`${BASE}/ar?lab=robotics`, { waitUntil: "load", timeout: 30000 });
        await page.waitForSelector('[data-lab="robotics"]', { timeout: 15000 });
        await page.waitForTimeout(900);
        /* the lab lives on a scrollable playground page (not the one-screen
           lesson): a finger scrolls to it first, then drags — the probe
           scrolls the surface into view exactly like a learner. */
        await page.evaluate(() => {
          document.querySelector('[data-lab="robotics"] .touch-none')?.scrollIntoView({ block: "center" });
        });
        await page.waitForTimeout(400);
        const before = await page.evaluate(() => {
          const el = document.querySelector('[data-lab="robotics"] .touch-none');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          const c = document.querySelector('[data-lab="robotics"] circle[r="15"]');
          const cb = c ? c.getBoundingClientRect() : null;
          return { drag: { x: r.left + r.width / 2, y: r.top + r.height / 2 }, cross: cb ? { x: +(cb.left + cb.width / 2).toFixed(1), y: +(cb.top + cb.height / 2).toFixed(1) } : null };
        });
        if (!before || !before.cross) {
          expect(`L4c ${vp.width}: lab stage + crosshair present`, false, JSON.stringify(before));
        } else {
          await touchDragX(cdp, before.drag.x, before.drag.y, 60, 6);
          await page.waitForTimeout(350);
          const after = await page.evaluate(() => {
            const c = document.querySelector('[data-lab="robotics"] circle[r="15"]');
            const cb = c.getBoundingClientRect();
            return { x: +(cb.left + cb.width / 2).toFixed(1), y: +(cb.top + cb.height / 2).toFixed(1) };
          });
          const moved = Math.abs(after.x - before.cross.x) + Math.abs(after.y - before.cross.y) > 5;
          expect(`L4c ${vp.width}: one-finger drag moves the lab target`, moved, `before=${JSON.stringify(before.cross)} after=${JSON.stringify(after)}`);
        }
      } catch (e) {
        expect(`L4c ${vp.width}: lab page loads`, false, String(e).slice(0, 100));
      }
      await ctx.close();
    }

    /* ---------- verdicts ---------- */
    for (const vp of VIEWPORTS) {
      const rows = census[`${vp.width}x${vp.height}`];
      expect(`census ${vp.width}x${vp.height}: covers ${ids.length} phone-visible concepts`, rows.length === ids.length, `got ${rows.length}`);
      for (const r of rows) {
        if (r.err) {
          expect(`L1 ${vp.width} ${r.id}: page loads`, false, r.err);
          continue;
        }
        expect(`L1 ${vp.width}x${vp.height} ${r.id}: no horizontal scroll`, r.checks.L1, JSON.stringify(r.checks.L1_detail));
        expect(`L2 ${vp.width}x${vp.height} ${r.id}: stepper+play in-viewport & unobscured`, r.checks.L2, JSON.stringify(r.controls));
        expect(`L3 ${vp.width}x${vp.height} ${r.id}: animation fully visible & unobscured`, r.checks.L3, JSON.stringify(r.stage && r.stage.rect));
        expect(`L5 ${vp.width}x${vp.height} ${r.id}: narration >= ${vp.height >= 380 ? 4 : 3} lines at rest`, r.checks.L5, JSON.stringify(r.narration));
        expect(`L4a ${vp.width}x${vp.height} ${r.id}: one-finger swipe turns the step, slide stays still`, r.checks.L4a, r.checks.L4a_err || `step ${r.stage?.stepBefore} → ${r.stage?.stepAfter}, cam ${r.stage?.camBefore} → ${r.stage?.camAfter}`);
        expect(`L4a-neg ${vp.width}x${vp.height} ${r.id}: stage touch-action stays pan-y`, r.stageTouchAction === "pan-y", `got ${r.stageTouchAction}`);
      }
    }

    if (process.env.LAND_OUT) {
      fs.mkdirSync(path.dirname(process.env.LAND_OUT), { recursive: true });
      fs.writeFileSync(process.env.LAND_OUT, JSON.stringify(census, null, 1));
    }
    await browser.close();
    await server.stop?.();
  }
}

console.log(failures === 0 && skipped === 0 ? "d18-landscape: PASS" : failures === 0 ? `d18-landscape: PASS (${skipped} skipped)` : `d18-landscape: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
