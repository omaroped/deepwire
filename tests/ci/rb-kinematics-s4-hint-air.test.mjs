/*
 * RB-KINEMATICS s4 INSTRUCTION-LINE AIR — Director ORDERS 18:22 (r7).
 *
 * The r6 fleet submission (48a57942) shipped an s4 EN landed frame in
 * which the third instruction line ("… up to the tool position") runs
 * INTO the stage's right edge: in FOCUS mode the stage svg is sized by
 * `max-width: calc(100vw - 20px)` (370 px @390) while its nearest
 * overflow-hidden ancestor (.dw-stage-frame) spans only 358 px — the
 * clipper slices the line's final glyph at 374 CSS px (the frame shows
 * "positior"). Measured born-RED state: EN 390 focused air = −4.9 px,
 * EN 360 focused air = −5.5 px (AR holds ≥ 45 px everywhere).
 *
 * THE LAW: on the REAL production page, landed on step 4 (the r6
 * closed-loop seek recipe), every s4 instruction line rendered by the
 * phone Hint (the svg texts in the y 40..100 hint band) must fit inside
 * the stage's VISIBLE boundary — the tightest of the svg rect and every
 * overflow-clipping ancestor rect — with AT LEAST 4 px of air on BOTH
 * edges, in AR and EN, at 390 and 360, in BOTH the plain and the
 * focused (shipped-frame) states. The joined line text must still end
 * with the authored chainHint tail (content may wrap, never drop).
 *
 *   Run: bun tests/ci/rb-kinematics-s4-hint-air.test.mjs
 *   (builds the standalone app if stale, serves it, probes Chromium)
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { RB_KINEMATICS_SCENE_LABELS } from "../../src/components/animations/robotics/rb-kinematics-scene-labels.ts";

const MIN_AIR_PX = 4;
const WIDTHS = [390, 360];
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const PAUSE = { ar: "إيقاف مؤقت", en: "Pause" };
const FOCUS = { ar: "ملء الشاشة", en: "Fullscreen" };
const CHAIN_DONE = {
  ar: "ثلاثة حدود، وموضع واحد حتمي",
  en: "three terms, one certain position",
};
const segLabel = (loc, n) => (loc === "ar" ? `الخطوة ${n} من 6` : `Step ${n} of 6`);

/* ---------- the r6 closed-loop landed recipe (proven on this build) ---------- */
async function ensureLanded(page, loc) {
  const stateOf = () =>
    page.evaluate(({ segL }) => {
      const counterEl = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
      const btn = [...document.querySelectorAll('button[aria-label^="الخطوة"], button[aria-label^="Step "]')].find(
        (x) => x.getAttribute("aria-label") === segL
      );
      const sp = btn ? btn.querySelector("span span") : null;
      return {
        counter: counterEl ? Number(counterEl.textContent.trim().split("/")[0]) : -1,
        fill: sp ? parseFloat(sp.style.width) || 0 : -1,
      };
    }, { segL: segLabel(loc, 4) });
  const segL = segLabel(loc, 4);
  let last = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    await page.evaluate(({ segL }) => {
      const btn = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === segL);
      if (!btn) throw new Error("no segment button");
      const rect = btn.getBoundingClientRect();
      const local = document.documentElement.dir === "rtl" ? 1 - 0.9 : 0.9;
      btn.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX: rect.left + local * rect.width, clientY: rect.top + rect.height / 2 }));
    }, { segL });
    await page.waitForTimeout(450);
    const seeked = await stateOf();
    if (seeked.counter !== 4) { last = `seek counter ${seeked.counter}`; continue; }
    await page.evaluate(({ loc }) => {
      const play = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === (loc === "ar" ? "تشغيل" : "Play"));
      if (!play) throw new Error("no play button");
      play.click();
    }, { loc });
    let paused = false;
    for (let i = 0; i < 80 && !paused; i++) {
      const st = await stateOf();
      if (st.counter !== 4) break;
      if (st.fill >= 98.5) {
        await page.evaluate(({ pauseLabel }) => {
          const toggle = [...document.querySelectorAll("button")].find(
            (b) => b.getAttribute("aria-label") === pauseLabel && b.getAttribute("aria-pressed") == null
          );
          if (!toggle) throw new Error("no player pause toggle");
          toggle.click();
        }, { pauseLabel: PAUSE[loc] });
        paused = true;
        break;
      }
      await page.waitForTimeout(40);
    }
    for (let i = 0; i < 10; i++) {
      const st = await stateOf();
      const done = await page.evaluate(
        (chainDone) => [...document.querySelectorAll("svg text")].some((t) => (t.textContent || "").trim() === chainDone),
        CHAIN_DONE[loc]
      );
      last = `counter ${st.counter} fill ${st.fill.toFixed(1)}% chainDone ${done}`;
      if (st.counter === 4 && st.fill >= 98 && st.fill < 100 && done) return last;
      await page.waitForTimeout(250);
    }
  }
  throw new Error(`s4 ${loc} NOT LANDED (${last})`);
}

/* ---------- the probe: hint lines + the VISIBLE stage boundary ---------- */
async function measure(page) {
  return page.evaluate(() => {
    const svg = document.querySelector('svg[role="group"][aria-label]');
    if (!svg) return null;
    const sr = svg.getBoundingClientRect();
    /* the visible stage boundary: the tightest of the svg rect and every
       overflow-clipping ancestor (the focused .dw-stage-frame clips the
       svg 12 px inside its own right edge at 390 — that clipper IS the
       stage edge the frame shows) */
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
      if (y < 40 || y > 100) continue; /* the authored hint band (54/75/96) */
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
    const hint = RB_KINEMATICS_SCENE_LABELS[loc].chainHint;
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
      await page.goto(`${srv.base}/${loc}/robotics/rb-kinematics?step=4`, { waitUntil: "load", timeout: 30000 });
      await page.waitForSelector("[role=dialog]", { timeout: 15000 });
      await page.waitForTimeout(2000);
      const landed = await ensureLanded(page, loc);
      await page.waitForTimeout(1500);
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
console.log(`\nrb-kinematics-s4-hint-air: ${fails === 0 ? "ALL GREEN" : `${fails} FAILURES`}`);
process.exit(fails === 0 ? 0 : 1);
