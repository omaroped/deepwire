/*
 * RB-KINEMATICS s6 HINT-LINE AIR — the hint-air law extended to s6
 * (Director ORDERS 21:40, r8).
 *
 * The r7 s4 law (rb-kinematics-s4-hint-air) pinned the s4 chainHint
 * lines. Its birth run DISCLOSED the s6 cell: the EN why-hint
 * ("position needs three numbers, orientation three more — six
 * suffice") wraps to a first line measuring 390.0 u on the 390 phone —
 * ZERO px of stage air plain, and in FOCUS mode the svg (max-width
 * 100vw − 20 px = 370 px @390) is clipped by its .dw-stage-frame, so
 * the line's tail glyph is sliced. AR holds everywhere.
 *
 * THE LAW (same instrument, new step): on the REAL production page,
 * landed on step 6 (the r5 closed-loop recipe: deep-link ?step=6, the
 * player's own Play, poll the stage until the big counter draws the
 * final ٦/6, all six pair chips x·y·z·R·P·Y are lit with no dim
 * g[opacity="0.22"] ancestor, and the verdict chip is drawn), every
 * s6 hint line in the y 40..100 band must fit inside the stage's
 * VISIBLE boundary — the tightest of the svg rect and every
 * overflow-clipping ancestor rect — with AT LEAST 4 px of air on BOTH
 * edges, in AR and EN, at 390 and 360, in BOTH the plain and the
 * focused (shipped-frame) states. The joined line text must still
 * carry the authored whyHint tail (content may wrap, never drop).
 *
 *   Run: PLAYWRIGHT_BROWSERS_PATH=$PWD/.pw-browsers \
 *        bun tests/ci/rb-kinematics-s6-hint-air.test.mjs
 *   (builds the standalone app if stale, serves it, probes Chromium)
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { RB_KINEMATICS_SCENE_LABELS } from "../../src/components/animations/robotics/rb-kinematics-scene-labels.ts";

const MIN_AIR_PX = 4;
const WIDTHS = [390, 360];
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const PLAY = { ar: "تشغيل", en: "Play" };
const FOCUS = { ar: "ملء الشاشة", en: "Fullscreen" };
const COUNTER = { ar: "٦", en: "6" };
const CHIPS = ["x", "y", "z", "R", "P", "Y"];

/* ---------- the r5 closed-loop landed recipe, step 6 ---------- */
async function ensureLanded(page, loc) {
  const verdict = RB_KINEMATICS_SCENE_LABELS[loc].verdict;
  const stateOf = () =>
    page.evaluate(({ counter, verdict, chips }) => {
      const texts = [...document.querySelectorAll("svg text")].map((t) => (t.textContent || "").trim());
      const lit = {};
      for (const c of chips) {
        const els = [...document.querySelectorAll("svg text")].filter((t) => (t.textContent || "").trim() === c);
        lit[c] = els.length > 0 && els.every((el) => !el.closest('g[opacity="0.22"]'));
      }
      const stepper = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
      return {
        counterOk: texts.includes(counter),
        allLit: chips.every((c) => lit[c]),
        verdictOk: texts.includes(verdict),
        stepper: stepper ? stepper.textContent.trim() : "?",
      };
    }, { counter: COUNTER[loc], verdict, chips: CHIPS });
  let last = "";
  await page.evaluate(({ playLabel }) => {
    const play = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === playLabel);
    if (!play) throw new Error("no play button");
    play.click();
  }, { playLabel: PLAY[loc] });
  for (let i = 0; i < 150; i++) {
    const st = await stateOf();
    last = `counter ${st.counterOk} chips ${st.allLit} verdict ${st.verdictOk} stepper ${st.stepper}`;
    if (st.counterOk && st.allLit && st.verdictOk) return last;
    await page.waitForTimeout(300);
  }
  throw new Error(`s6 ${loc} NOT LANDED (${last})`);
}

/* ---------- the probe: hint lines + the VISIBLE stage boundary ---------- */
async function measure(page) {
  return page.evaluate(() => {
    const svg = document.querySelector('svg[role="group"][aria-label]');
    if (!svg) return null;
    const sr = svg.getBoundingClientRect();
    /* the visible stage boundary: the tightest of the svg rect and every
       overflow-clipping ancestor (the focused .dw-stage-frame clips the
       svg inside its own edges — that clipper IS the stage edge the
       shipped frame shows) */
    let left = sr.left, right = sr.right;
    for (let el = svg.parentElement; el && el !== document.body; el = el.parentElement) {
      const ov = getComputedStyle(el).overflowX;
      if (ov === "hidden" || ov === "clip" || ov === "auto" || ov === "scroll") {
        const r = el.getBoundingClientRect();
        if (r.right < right) right = r.right;
        if (r.left > left) left = r.left;
      }
    }
    const lines = [];
    for (const t of svg.querySelectorAll("text")) {
      const y = Number(t.getAttribute("y") || -1);
      if (y < 40 || y > 100) continue; /* the authored hint band (54/75/96 · 60/82) */
      const r = t.getBoundingClientRect();
      lines.push({
        text: (t.textContent || "").trim(),
        airL: +(r.left - left).toFixed(2),
        airR: +(right - r.right).toFixed(2),
      });
    }
    return { lines, clipL: +left.toFixed(2), clipR: +right.toFixed(2), svgW: +sr.width.toFixed(1) };
  });
}

const srv = await ensureStandaloneServer();
if (!srv.up) {
  console.log("✗ the standalone server never came up — law cannot run");
  console.log(srv.logs.slice(-12).join(""));
  process.exit(1);
}
const browser = await launchChromium();
if (!browser) {
  console.log("⊘ chromium not launchable here — browser phase skipped, environment not code");
  await srv.stop();
  process.exit(0);
}

const rows = [];
let fails = 0;
try {
  for (const loc of ["ar", "en"]) {
    const hint = RB_KINEMATICS_SCENE_LABELS[loc].s5Hint;
    const tail = hint.trim().split(/\s+/).pop();
    for (const width of WIDTHS) {
      const ctx = await browser.newContext({
        viewport: { width, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      });
      await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
      const page = await ctx.newPage();
      await page.goto(`${srv.base}/${loc}/robotics/rb-kinematics?step=6`, { waitUntil: "load", timeout: 30000 });
      await page.waitForSelector("[role=dialog]", { timeout: 15000 });
      await page.waitForTimeout(2500);
      const landed = await ensureLanded(page, loc);
      await page.waitForTimeout(1700);
      for (const state of ["plain", "focused"]) {
        if (state === "focused") {
          await page.locator(`[aria-label="${FOCUS[loc]}"]`).first().click();
          await page.waitForTimeout(2000);
        }
        const m = await measure(page);
        if (!m || m.lines.length === 0) {
          fails++;
          rows.push(`FAIL ${loc} ${width} ${state}: no hint lines found`);
          continue;
        }
        const worst = m.lines.reduce((acc, l) => Math.min(acc, l.airL, l.airR), 999);
        const joined = m.lines.map((l) => l.text).join(" ");
        const hasTail = joined.includes(tail);
        const ok = worst >= MIN_AIR_PX && hasTail;
        if (!ok) fails++;
        rows.push(
          `${ok ? "ok  " : "FAIL"} ${loc} ${width} ${state}: lines=${m.lines.length} minAir=${worst}px tail(${tail})=${hasTail} clipR=${m.clipR} svgW=${m.svgW} landed(${landed})` +
            m.lines.map((l) => `\n       w-air L${l.airL} R${l.airR} ${JSON.stringify(l.text)}`).join("")
        );
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close().catch(() => {});
  await srv.stop();
}
console.log(rows.join("\n"));
console.log(`\nrb-kinematics-s6-hint-air: ${fails === 0 ? "ALL GREEN" : `${fails} FAILURES`}`);
process.exit(fails === 0 ? 0 : 1);
