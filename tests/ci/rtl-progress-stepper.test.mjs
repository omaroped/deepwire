/*
 * FL63 w6d — FINISH-LINE §5 line 77: "Arabic reads right to left
 * everywhere: arrows, steppers and progress bars too." — the
 * stepper/progress chrome legs, pinned beyond the phone-only L1/L2
 * of rtl-arrows:
 *
 *   L77-A SEMANTICS PIN (the Director's 22:57 side question, answered
 *      with a gate): on an AR phone, a ?step=2 deep link is BORN
 *      PAUSED (usePlayer playing=false, stepT=0), and the PlayerBar
 *      fill rule is fill = i < stepIndex ? 1 : i === stepIndex ? stepT
 *      : 0 (terminal-frame.tsx). So at 2/5 exactly ONE segment is
 *      filled — the STEP-1 (completed) segment — and in the RTL
 *      layout that segment is the RIGHTMOST, anchored to its RIGHT
 *      edge. The only filled segment is step 1, never the current
 *      step. This law pins that reading for EVERY phone-visible
 *      concept so the bar can never silently flip to an LTR or
 *      current-step fill.
 *
 *   L77-B DESKTOP ("everywhere"): the L1/L2 chrome assertions
 *      (next LEFT of prev + mirrored icons; step-1 segment RIGHTMOST;
 *      fills anchor RIGHT) hold at the 1440×900 desktop viewport too,
 *      AR locale, every phone-visible concept — the phone-only L1/L2
 *      of rtl-arrows did not measure this viewport.
 *
 * Born GREEN at birth (a ratchet pin over already-correct chrome,
 * same grow-only model as the L3 pin table: no row may ever be
 * removed) — no red→green is claimed; the birth log is the record.
 *
 * Run: bun tests/ci/rtl-progress-stepper.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server.
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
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

/* the in-page measurement, as a source string — evaluated with the
 * AR stepper labels injected (the rtl-arrows L1/L2 measurement shape,
 * plus the n/m counter read for the born-paused semantics pin) */
const MEASURE_SRC = `(function (PREV, NEXT) {
  const dlg = document.querySelector('[role="dialog"]');
  if (!dlg) return { err: "no-dialog" };
  const q = (label) =>
    [...dlg.querySelectorAll("button")].find((b) => (b.getAttribute("aria-label") || "").trim() === label);
  const prev = q(PREV), next = q(NEXT);
  if (!prev || !next) return { err: "no-stepper" };
  const pb = prev.getBoundingClientRect(), nb = next.getBoundingClientRect();
  const iconState = (b) => {
    const svg = b.querySelector("svg");
    if (!svg) return "no-icon";
    const cs = getComputedStyle(svg);
    return cs.scale + "|" + cs.transform;
  };
  const group = [...dlg.querySelectorAll('[role="group"]')].find((g) => g.querySelectorAll("button").length >= 3);
  if (!group) return { err: "no-progress" };
  const sEls = [...group.querySelectorAll("button")];
  const segs = sEls.map((s) => s.getBoundingClientRect());
  const fills = sEls.map((s) => {
    /* the FILL is the inner span (button > span.track > span.fill —
       the track is w-full, so querySelector("span") alone would read
       the track and every width would read 70 px); measure the fill */
    const f = s.querySelector("span > span");
    if (!f) return null;
    const fb = f.getBoundingClientRect(), sb = s.getBoundingClientRect();
    const w = +fb.width.toFixed(1);
    if (w < 0.5) return { w };
    return { w, anchorRight: Math.abs(fb.right - sb.right) <= 1.5 };
  });
  const counterEl = [...dlg.querySelectorAll("span")].find((sp) => /^\\d+\\/\\d+$/.test((sp.textContent || "").trim()));
  return {
    nextLeft: +nb.left.toFixed(1), prevLeft: +pb.left.toFixed(1),
    prevIcon: iconState(prev), nextIcon: iconState(next),
    firstL: +segs[0].left.toFixed(1), lastL: +segs[segs.length - 1].left.toFixed(1),
    fills, counter: counterEl ? counterEl.textContent.trim() : "",
  };
})`;

const mirrored = (s) => /matrix\(-1,/.test(s) || /^-1(\.0)?\s/.test(s) || /^-1$/.test(s.split("|")[0]);
const evalMeasure = (page) => page.evaluate(`${MEASURE_SRC}(${JSON.stringify(PREV)}, ${JSON.stringify(NEXT)})`);

const ids = Object.keys(CONCEPT_SEEDS).filter((x) => !isPhoneHidden(x));

const browser = await launchChromium();
if (!browser) {
  skip("rtl-progress-stepper browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    skip("standalone server did not come up — environment, not code");
  } else {
    const BASE = server.base;

    /* ---------- L77-A: the 2/5 born-paused semantics pin (AR 390) ---------- */
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      for (const id of ids) {
        const course = CONCEPT_SEEDS[id].module;
        try {
          await page.goto(`${BASE}/ar/${course}/${id}?step=2`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.waitForTimeout(600);
          const r = await evalMeasure(page);
          if (r.err) { expect(`L77-A ${id}: chrome readable`, false, r.err); continue; }
          const full = r.fills.filter((f) => f && f.w >= 0.5);
          expect(`L77-A ${id}: step-1 segment RIGHTMOST (rtl)`, r.firstL > r.lastL + 8, `first=${r.firstL} last=${r.lastL}`);
          expect(`L77-A ${id}: at 2/5 exactly ONE segment is filled (the completed prefix; born-paused stepT=0)`, full.length === 1, `full=${full.length} counter=${r.counter}`);
          expect(`L77-A ${id}: the one fill anchors its RIGHT edge`, full.length === 1 && full[0].anchorRight === true, JSON.stringify(full));
          expect(`L77-A ${id}: the filled segment is the FIRST (step 1), the RIGHTMOST`, r.fills[0] && r.fills[0].w >= 0.5, `fills0=${JSON.stringify(r.fills[0])}`);
        } catch (e) {
          expect(`L77-A ${id}: page loads`, false, String(e).slice(0, 100));
        }
      }
      await ctx.close();
    }

    /* ---------- L77-B: steppers + progress at the 1440 desktop (AR) ---------- */
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      for (const id of ids) {
        const course = CONCEPT_SEEDS[id].module;
        try {
          await page.goto(`${BASE}/ar/${course}/${id}?step=2`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.waitForTimeout(600);
          const r = await evalMeasure(page);
          if (r.err) { expect(`L77-B ${id}: desktop chrome readable`, false, r.err); continue; }
          expect(`L77-B ${id}: next LEFT of prev (rtl order)`, r.nextLeft < r.prevLeft - 8, `next=${r.nextLeft} prev=${r.prevLeft}`);
          expect(`L77-B ${id}: prev+next icons mirrored`, mirrored(r.prevIcon) && mirrored(r.nextIcon), `prev=${r.prevIcon} next=${r.nextIcon}`);
          expect(`L77-B ${id}: step-1 segment RIGHTMOST (rtl)`, r.firstL > r.lastL + 8, `first=${r.firstL} last=${r.lastL}`);
          const badFill = r.fills.some((f) => f && f.w >= 0.5 && !f.anchorRight);
          expect(`L77-B ${id}: fills anchor to the RIGHT edge`, !badFill, JSON.stringify(r.fills.filter((f) => f && f.w >= 0.5)));
        } catch (e) {
          expect(`L77-B ${id}: page loads`, false, String(e).slice(0, 100));
        }
      }
      await ctx.close();
    }

    await browser.close();
    await server.stop?.();
  }
}

console.log(failures === 0 && skipped === 0 ? "rtl-progress-stepper: PASS" : failures === 0 ? `rtl-progress-stepper: PASS (${skipped} skipped)` : `rtl-progress-stepper: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
