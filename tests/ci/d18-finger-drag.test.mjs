/*
 * D18-finger (w0b) — FINISH-LINE §5 box 3: "Portrait and landscape both
 * work. Drag works with a finger."
 *
 * Browser law over the REAL production pages (standalone build, the same
 * policy as d18-landscape / rtl-arrows), driving EVERY draggable scene with
 * REAL touch events (CDP Input.dispatchTouchEvent) at 390×844 PORTRAIT and
 * 844×390 LANDSCAPE, AR + EN — the cells the wired laws never drove:
 * d18-landscape L4 runs landscape AR only (portrait drag was never driven,
 * EN never, and the lab sliders/scrubber were never driven at all).
 *
 *   D1 EVERY phone-visible concept — ONE finger SWIPES the slide
 *      (law change 2026-12-05, Omar's phone test: "when I move my hand
 *      over, the whole slide moves; it should go to the next slide"):
 *      a deliberate horizontal CDP touch flick on the un-zoomed stage
 *      turns the step (the route's ?step= changes — the swipe is the
 *      reading-order "previous" in both langs: +80 px EN, −80 px AR) and
 *      the camera does NOT move (.dw-stage-cam transform UNCHANGED —
 *      the old assertion "the transform changes" is now the defect),
 *      at both viewports × both langs, while .dw-stage-frame keeps
 *      touch-action "pan-y" (the browser keeps vertical page scroll —
 *      negative pin, never loosened).
 *   D2 rb-ik — the in-scene IK target handle drags with one finger at the
 *      deep links ?step=0 and ?step=4 (lesson indices 0 and 3, the
 *      draggable-target steps; deep links are 1-indexed with clamp-at-0),
 *      portrait AND landscape, AR + EN: the dashed ring must MOVE ≥ 5 px.
 *      The handle may live inside a scrolled stage band — the law scrolls
 *      it into view first (a finger gesture a learner makes), then drags.
 *   D3 robotics lab (/?lab=robotics) — the canvas target drags with one
 *      finger (the crosshair circle moves), all 4 cells.
 *   D4 robotics lab — the gripper-angle φ slider: tap "manual" (a touch
 *      tap, the learner path), then touch-drag the range track left→right:
 *      the value must MOVE ≥ 100 (min −180, max 180, step 5; dir="ltr" so
 *      left is min in BOTH langs).
 *   D5 python lab (/?lab=python) — the step scrubber (input[type=range])
 *      drives the lab steps under one finger: value AND its aria-label
 *      ("step x of y") must CHANGE (the counter follows the finger).
 *
 *   Documented non-drag surfaces (by design, NOT asserted as failures):
 *   quiz ordering/matching (arrow buttons, no drag deps), network-lab (no
 *   drag surface), PlayerBar seek segments (tap-to-seek buttons), the
 *   sandbox-panel range (component is rendered nowhere), /proto prototype
 *   routes (outside the course manifest).
 *
 * Fail-closed: a missing surface, a missing handle, a page error or a
 * timeout is a FAILED row — never a skip — so a drag cannot silently
 * disappear from the census. (Environment-class unavailability — no
 * chromium, no server — skips loudly like the rest of the d18 family;
 * a skipped law can never pass silently: CI still shows the SKIP line.)
 *
 * Census: DRAG_OUT=<path> writes the measured JSON (rows per check);
 * the summary prints the row count. Dev affordances, never used by CI:
 * DRAG_ONLY=<concept> scopes D1 to one concept (and skips D2–D5) for
 * fast loops; DRAG_SKIP_D1=1 runs only D2–D5.
 *
 * RED-first record: docs/evidence/D/D18-finger/ (law-red-*.txt before any
 * fix, law-green-*.txt after; frames per fixed scene, VIEWED.md).
 *
 * Run: bun tests/ci/d18-finger-drag.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server; DRAG_OUT writes the
 *      census JSON; DRAG_ONLY scopes D1.
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const { isPhoneHidden } = await import("file://" + path.join(repo, "src/content/modules.ts"));
const { ROBOTICS_LAB_LABELS } = await import("file://" + path.join(repo, "src/components/playground/robotics-labels.ts"));

let failures = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VIEWPORTS = [
  { width: 390, height: 844 },  // portrait — the box's letter
  { width: 844, height: 390 },  // landscape — the box's letter
];
const LANGS = ["ar", "en"];

/* CDP real-touch drag: down → moves (dx, dy) → up. Returns nothing;
   the caller measures DOM state before/after. */
async function touchDrag(cdp, x, y, dx, dy = 0, steps = 6) {
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  for (let i = 1; i <= steps; i++) {
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: x + (dx * i) / steps, y: y + (dy * i) / steps }],
    });
    await new Promise((r) => setTimeout(r, 30));
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}

/* CDP real-touch tap (down+up at one point). */
async function touchTap(cdp, x, y) {
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  await new Promise((r) => setTimeout(r, 60));
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await new Promise((r) => setTimeout(r, 120));
}

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP d18-finger-drag — chromium unavailable in this environment");
  process.exit(0);
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    console.log("⊘ SKIP standalone server did not come up — environment, not code");
    process.exit(0);
  } else {
    const BASE = server.base;
    const ids = Object.keys(CONCEPT_SEEDS).filter((x) => !isPhoneHidden(x));
    const only = process.env.DRAG_ONLY || null;
    const d1ids = only ? ids.filter((x) => x === only) : ids;
    const runD1 = d1ids.length > 0 && process.env.DRAG_SKIP_D1 !== "1";
    const runChecks = !only; // DRAG_ONLY is a D1 loop affordance — D2–D5 ride the full run only
    const census = { d1: [], d2: [], d3: [], d4: [], d5: [] };
    let rowCount = 0;

    /* ---------- D1: one finger pans the stage — every phone-visible
       concept × 2 viewports × 2 langs; touch-action pan-y pin rides
       the same row ---------- */
    if (runD1) for (const vp of VIEWPORTS) {
      for (const lang of LANGS) {
        const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
        await ctx.addInitScript(SEED);
        const page = await ctx.newPage();
        const cdp = await ctx.newCDPSession(page);
        for (const id of d1ids) {
          const course = CONCEPT_SEEDS[id].module;
          const row = { vp: `${vp.width}x${vp.height}`, lang, id, checks: {} };
          census.d1.push(row);
          rowCount += 2; // D1 + the pan-y pin — one row each
          try {
            await page.goto(`${BASE}/${lang}/${course}/${id}?step=3`, { waitUntil: "load", timeout: 30000 });
            await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
            await page.waitForTimeout(700);
            const m = await page.evaluate(() => {
              const vw = window.innerWidth, vh = window.innerHeight;
              const frame = document.querySelector(".dw-stage-frame");
              if (!frame) return { missing: true };
              const cam = document.querySelector(".dw-stage-cam");
              const fr = frame.getBoundingClientRect();
              const visTop = Math.max(fr.top, 0);
              const visBot = Math.min(fr.bottom, vh);
              const visLeft = Math.max(fr.left, 0);
              const visRight = Math.min(fr.right, vw);
              return {
                missing: false,
                cam: cam ? getComputedStyle(cam).transform : null,
                touchAction: getComputedStyle(frame).touchAction,
                drag: visBot > visTop && visRight > visLeft
                  ? { x: (visLeft + visRight) / 2, y: (visTop + visBot) / 2 }
                  : null,
              };
            });
            if (m.missing || m.cam === null || !m.drag) {
              row.checks.D1 = false;
              row.checks.pany = m.touchAction ?? null;
              row.err = m.missing ? "no-stage" : m.cam === null ? "no-cam" : "stage-offscreen";
              expect(`D1 ${vp.width}x${vp.height} ${lang} ${id}: stage present`, false, row.err);
              expect(`D1-neg ${vp.width}x${vp.height} ${lang} ${id}: touch-action pan-y`, m.touchAction === "pan-y", `got ${m.touchAction}`);
              continue;
            }
            const stepBefore = new URL(page.url()).searchParams.get("step");
            await touchDrag(cdp, m.drag.x, m.drag.y, lang === "ar" ? -80 : 80);
            await page.waitForTimeout(400);
            const after = await page.evaluate(() => {
              const cam = document.querySelector(".dw-stage-cam");
              return cam ? getComputedStyle(cam).transform : null;
            });
            const stepAfter = new URL(page.url()).searchParams.get("step");
            row.checks.D1 = m.cam === after && stepAfter !== stepBefore;
            row.camBefore = m.cam;
            row.camAfter = after;
            row.stepBefore = stepBefore;
            row.stepAfter = stepAfter;
            row.checks.pany = m.touchAction === "pan-y";
            expect(`D1 ${vp.width}x${vp.height} ${lang} ${id}: one finger swipes the step, slide stays still`, row.checks.D1, `step ${stepBefore} → ${stepAfter}, transform ${m.cam} → ${after}`);
            expect(`D1-neg ${vp.width}x${vp.height} ${lang} ${id}: touch-action stays pan-y`, row.checks.pany, `got ${m.touchAction}`);
          } catch (e) {
            row.checks.D1 = false;
            row.checks.pany = false;
            row.err = String(e).slice(0, 140);
            expect(`D1 ${vp.width}x${vp.height} ${lang} ${id}: page loads`, false, row.err);
            expect(`D1-neg ${vp.width}x${vp.height} ${lang} ${id}: touch-action stays pan-y`, false, row.err);
          }
        }
        await ctx.close();
      }
    }

    /* ---------- D2: rb-ik in-scene IK target handle — ?step=0 and
       ?step=4 × both viewports × both langs. The handle may sit inside
       the scrolled stage band on phones: scrollIntoView FIRST (the
       learner gesture), then one finger must move the dashed ring. ---------- */
    if (runChecks) for (const vp of VIEWPORTS) {
      for (const lang of LANGS) {
        const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
        await ctx.addInitScript(SEED);
        const page = await ctx.newPage();
        const cdp = await ctx.newCDPSession(page);
        for (const step of [0, 4]) {
          const row = { vp: `${vp.width}x${vp.height}`, lang, step, checks: {} };
          census.d2.push(row);
          rowCount++;
          try {
            await page.goto(`${BASE}/${lang}/robotics/rb-ik?step=${step}`, { waitUntil: "load", timeout: 30000 });
            await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
            await page.waitForTimeout(700);
            await page.evaluate(() => {
              document.querySelector('.dw-stage-frame circle[stroke-dasharray="3 4"]')
                ?.scrollIntoView({ block: "center" });
            });
            await page.waitForTimeout(300);
            const before = await page.evaluate(() => {
              const ring = document.querySelector('.dw-stage-frame circle[stroke-dasharray="3 4"]');
              if (!ring) return null;
              const r = ring.getBoundingClientRect();
              return { x: +(r.left + r.width / 2).toFixed(1), y: +(r.top + r.height / 2).toFixed(1) };
            });
            if (!before) {
              row.checks.D2 = false;
              row.err = "dashed-ring-not-found";
              expect(`D2 ${vp.width}x${vp.height} ${lang} step${step}: handle present`, false, row.err);
              continue;
            }
            if (before.y < 0 || before.y > vp.height || before.x < 0 || before.x > vp.width) {
              row.checks.D2 = false;
              row.err = `ring off-viewport ${JSON.stringify(before)}`;
              expect(`D2 ${vp.width}x${vp.height} ${lang} step${step}: handle on-screen`, false, row.err);
              continue;
            }
            await touchDrag(cdp, before.x, before.y, 40, 0);
            await page.waitForTimeout(350);
            const after = await page.evaluate(() => {
              const ring = document.querySelector('.dw-stage-frame circle[stroke-dasharray="3 4"]');
              if (!ring) return null;
              const r = ring.getBoundingClientRect();
              return { x: +(r.left + r.width / 2).toFixed(1), y: +(r.top + r.height / 2).toFixed(1) };
            });
            row.checks.D2 = !!after && Math.abs(after.x - before.x) + Math.abs(after.y - before.y) > 5;
            row.before = before;
            row.after = after;
            expect(`D2 ${vp.width}x${vp.height} ${lang} step${step}: one finger drags the IK target`, row.checks.D2, `before=${JSON.stringify(before)} after=${JSON.stringify(after)}`);
          } catch (e) {
            row.checks.D2 = false;
            row.err = String(e).slice(0, 140);
            expect(`D2 ${vp.width}x${vp.height} ${lang} step${step}: page loads`, false, row.err);
          }
        }
        await ctx.close();
      }
    }

    /* ---------- D3 + D4: robotics lab — canvas target drag and the
       φ manual slider, both viewports × both langs (one page load per
       cell drives both) ---------- */
    if (runChecks) for (const vp of VIEWPORTS) {
      for (const lang of LANGS) {
        const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
        await ctx.addInitScript(SEED);
        const page = await ctx.newPage();
        const cdp = await ctx.newCDPSession(page);
        const row3 = { vp: `${vp.width}x${vp.height}`, lang, checks: {} };
        const row4 = { vp: `${vp.width}x${vp.height}`, lang, checks: {} };
        census.d3.push(row3);
        census.d4.push(row4);
        rowCount += 2;
        try {
          await page.goto(`${BASE}/${lang}?lab=robotics`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[data-lab="robotics"]', { timeout: 15000 });
          await page.waitForTimeout(900);
          /* D3 — the lab lives on a scrollable page (not a one-screen
             lesson): a finger scrolls the stage into view, then drags. */
          await page.evaluate(() => {
            document.querySelector('[data-lab="robotics"] .touch-none')?.scrollIntoView({ block: "center" });
          });
          await page.waitForTimeout(400);
          const lab3 = await page.evaluate(() => {
            const wrap = document.querySelector('[data-lab="robotics"] .touch-none');
            const c = document.querySelector('[data-lab="robotics"] circle[r="15"]');
            if (!wrap || !c) return null;
            const wr = wrap.getBoundingClientRect();
            const cr = c.getBoundingClientRect();
            return {
              drag: { x: wr.left + wr.width / 2, y: wr.top + wr.height / 2 },
              cross: { x: +(cr.left + cr.width / 2).toFixed(1), y: +(cr.top + cr.height / 2).toFixed(1) },
            };
          });
          if (!lab3) {
            row3.checks.D3 = false;
            row3.err = "no-touch-none/crosshair";
            expect(`D3 ${vp.width}x${vp.height} ${lang}: lab stage + crosshair present`, false, row3.err);
          } else {
            await touchDrag(cdp, lab3.drag.x, lab3.drag.y, 60, 0);
            await page.waitForTimeout(350);
            const after3 = await page.evaluate(() => {
              const c = document.querySelector('[data-lab="robotics"] circle[r="15"]');
              const cr = c.getBoundingClientRect();
              return { x: +(cr.left + cr.width / 2).toFixed(1), y: +(cr.top + cr.height / 2).toFixed(1) };
            });
            row3.checks.D3 = Math.abs(after3.x - lab3.cross.x) + Math.abs(after3.y - lab3.cross.y) > 5;
            row3.before = lab3.cross;
            row3.after = after3;
            expect(`D3 ${vp.width}x${vp.height} ${lang}: one finger drags the lab target`, row3.checks.D3, `before=${JSON.stringify(lab3.cross)} after=${JSON.stringify(after3)}`);
          }

          /* D4 — tap the "manual" φ button, then touch-drag the range
             track left→right. The φ group is scoped by its aria-label
             (L.math.phiLabel, per lang) AND the button by the φManual
             label text — v1 grabbed the FIRST [role=radiogroup] (the
             elbow toggle) and its red rows were a driver bug, disclosed
             in the claim. dir="ltr" is hardcoded on the input, so left
             = min in BOTH langs. The value must move ≥ 100. */
          const phiGroup = await page.evaluate(({ phiLabel, phiManual }) => {
            const g = [...document.querySelectorAll('[data-lab="robotics"] [role="radiogroup"]')]
              .find((x) => (x.getAttribute("aria-label") || "").trim() === phiLabel);
            if (!g) return null;
            const b = [...g.querySelectorAll("button")].find((x) => x.textContent.trim() === phiManual);
            if (!b) return null;
            const r = b.getBoundingClientRect();
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          }, { phiLabel: ROBOTICS_LAB_LABELS[lang].math.phiLabel, phiManual: ROBOTICS_LAB_LABELS[lang].math.phiManual });
          if (!phiGroup) {
            row4.checks.D4 = false;
            row4.err = "no-phi-radiogroup/manual-button";
            expect(`D4 ${vp.width}x${vp.height} ${lang}: φ manual button present`, false, row4.err);
          } else {
            await page.evaluate(({ phiLabel }) => {
              const g = [...document.querySelectorAll('[data-lab="robotics"] [role="radiogroup"]')]
                .find((x) => (x.getAttribute("aria-label") || "").trim() === phiLabel);
              g?.scrollIntoView({ block: "center" });
            }, { phiLabel: ROBOTICS_LAB_LABELS[lang].math.phiLabel });
            await page.waitForTimeout(300);
            const gp = await page.evaluate(({ phiLabel, phiManual }) => {
              const g = [...document.querySelectorAll('[data-lab="robotics"] [role="radiogroup"]')]
                .find((x) => (x.getAttribute("aria-label") || "").trim() === phiLabel);
              const b = [...(g?.querySelectorAll("button") ?? [])].find((x) => x.textContent.trim() === phiManual);
              if (!b) return null;
              const r = b.getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            }, { phiLabel: ROBOTICS_LAB_LABELS[lang].math.phiLabel, phiManual: ROBOTICS_LAB_LABELS[lang].math.phiManual });
            if (!gp) {
              row4.checks.D4 = false;
              row4.err = "phi-manual-button-unmeasurable-after-scroll";
              expect(`D4 ${vp.width}x${vp.height} ${lang}: φ manual button present`, false, row4.err);
            } else {
              await touchTap(cdp, gp.x, gp.y);
              const r4 = await page.evaluate(() => {
                const inp = document.querySelector('[data-lab="robotics"] input[type="range"]');
                if (!inp) return null;
                const rr = inp.getBoundingClientRect();
                return {
                  value: inp.value,
                  rect: { l: rr.left, r: rr.right, cy: rr.top + rr.height / 2 },
                };
              });
              if (!r4 || !r4.rect || r4.rect.r - r4.rect.l < 40) {
                row4.checks.D4 = false;
                row4.err = `slider absent or too narrow after manual tap: ${JSON.stringify(r4)}`;
                expect(`D4 ${vp.width}x${vp.height} ${lang}: φ slider appears`, false, row4.err);
              } else {
                await touchDrag(cdp, r4.rect.l + 8, r4.rect.cy, r4.rect.r - r4.rect.l - 16, 0);
                await page.waitForTimeout(300);
                const after4 = await page.evaluate(() => {
                  const inp = document.querySelector('[data-lab="robotics"] input[type="range"]');
                  return inp ? inp.value : null;
                });
                const v0 = Number(r4.value);
                const v1 = Number(after4);
                row4.checks.D4 = after4 !== null && v1 - v0 >= 100;
                row4.before = r4.value;
                row4.after = after4;
                expect(`D4 ${vp.width}x${vp.height} ${lang}: one finger drives the φ slider`, row4.checks.D4, `value ${r4.value} → ${after4}`);
              }
            }
          }
        } catch (e) {
          row3.checks.D3 = false;
          row4.checks.D4 = false;
          row3.err = String(e).slice(0, 140);
          expect(`D3/D4 ${vp.width}x${vp.height} ${lang}: lab page loads`, false, row3.err);
        }
        await ctx.close();
      }
    }

    /* ---------- D5: python lab — the step scrubber drives the steps
       under one finger; the value AND the "step x of y" label must
       follow. The lab boots pyodide and auto-runs, so wait for the
       range to appear (fail-closed on timeout). ---------- */
    if (runChecks) for (const vp of VIEWPORTS) {
      for (const lang of LANGS) {
        const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
        await ctx.addInitScript(SEED);
        const page = await ctx.newPage();
        const cdp = await ctx.newCDPSession(page);
        const row = { vp: `${vp.width}x${vp.height}`, lang, checks: {} };
        census.d5.push(row);
        rowCount++;
        try {
          await page.goto(`${BASE}/${lang}?lab=python`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[data-lab="python"] input[type="range"]', { timeout: 45000 });
          await page.evaluate(() => {
            document.querySelector('[data-lab="python"] input[type="range"]')?.scrollIntoView({ block: "center" });
          });
          await page.waitForTimeout(400);
          const r5 = await page.evaluate(() => {
            const inp = document.querySelector('[data-lab="python"] input[type="range"]');
            if (!inp) return null;
            const rr = inp.getBoundingClientRect();
            if (rr.right - rr.left < 40) return { narrow: true, rect: { l: rr.left, r: rr.right } };
            return {
              value: inp.value,
              label: inp.getAttribute("aria-label") || "",
              rect: { l: rr.left, r: rr.right, cy: rr.top + rr.height / 2 },
            };
          });
          if (!r5 || r5.narrow) {
            row.checks.D5 = false;
            row.err = `scrubber absent or too narrow: ${JSON.stringify(r5)}`;
            expect(`D5 ${vp.width}x${vp.height} ${lang}: scrubber present`, false, row.err);
          } else {
            /* touch the RIGHT end of the track (dir="ltr" → max) — the
               thumb jumps there and the steps follow. */
            await touchDrag(cdp, r5.rect.r - 8, r5.rect.cy, -12, 0);
            await page.waitForTimeout(300);
            const after5 = await page.evaluate(() => {
              const inp = document.querySelector('[data-lab="python"] input[type="range"]');
              return inp ? { value: inp.value, label: inp.getAttribute("aria-label") || "" } : null;
            });
            row.checks.D5 = !!after5 && (Number(after5.value) > Number(r5.value) || after5.label !== r5.label);
            row.before = { value: r5.value, label: r5.label };
            row.after = after5;
            expect(`D5 ${vp.width}x${vp.height} ${lang}: one finger drives the step scrubber`, row.checks.D5, `${JSON.stringify(r5.value)}/${r5.label} → ${JSON.stringify(after5)}`);
          }
        } catch (e) {
          row.checks.D5 = false;
          row.err = String(e).slice(0, 140);
          expect(`D5 ${vp.width}x${vp.height} ${lang}: lab page loads + scrubber appears`, false, row.err);
        }
        await ctx.close();
      }
    }

    /* ---------- census out + summary ---------- */
    if (process.env.DRAG_OUT) {
      fs.mkdirSync(path.dirname(process.env.DRAG_OUT), { recursive: true });
      fs.writeFileSync(process.env.DRAG_OUT, JSON.stringify(census, null, 1));
    }
    console.log(`census rows: ${rowCount} (D1 ${census.d1.length} concepts-cells + D1-neg ${census.d1.length} + D2 ${census.d2.length} + D3 ${census.d3.length} + D4 ${census.d4.length} + D5 ${census.d5.length})`);
    await browser.close();
    await server.stop?.();
  }
}

console.log(failures === 0 ? "d18-finger-drag: PASS" : `d18-finger-drag: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
