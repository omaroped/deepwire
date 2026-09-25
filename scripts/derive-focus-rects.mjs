/*
 * Q4.6 — focus-rect derivation pass (the ADR-0013 authoring cost).
 *
 * For the worst-first concepts (Q2.5 textsize ranking at 390) this
 * measures, per guided step, the union bbox of ALL learner-visible
 * scene text + key glyphs — in STAGE UNITS, unioned across AR+EN —
 * then clamps to the content zone (32,66,896,366: the title strip
 * and caption/toolbar band stay out of the frame requirement; the
 * overlay header and the HTML NarrationPanel carry that copy).
 *
 * Output: scripts/derived-focus.json — one Rect per concept/step
 * plus the honest k at a 390 px card (boxW=352) and the effective
 * 13 px token size it yields. src/content/focus-rects.ts is
 * generated from this data (authored-by-measurement, committed).
 *
 * Run: node scripts/derive-focus-rects.mjs   (dev server on :3000)
 */
import { chromium } from "playwright";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const BASE = process.env.DW_BASE ?? "http://localhost:3000";

/* Q2.5 ranking at 390 (textsize findings, states × langs) — worst first */
const WORST_FIRST = [
  "dr-battery",
  "dr-sky-conditions",
  "dr-gcs",
  "dr-anatomy",
  "dr-propulsion-choice",
  "dr-power-grid",
  "dr-brushless",
  "dr-rc-chain",
  "dr-four-forces",
  "dr-flight-controller",
];
const STEPS = [1, 2, 3, 4, 5];
const LANGS = ["ar", "en"];

/* sandbox survival: run per concept and MERGE into the existing JSON —
   the platform reaper kills the dev server between tool-shell calls,
   so long whole-catalog runs never finish in one go */
const arg = process.argv[2];
const TARGETS = arg ? arg.split(",").map((s) => s.trim()) : WORST_FIRST;
const OUT_FILE = resolve(here, "derived-focus.json");
const merged = existsSync(OUT_FILE) ? JSON.parse(readFileSync(OUT_FILE, "utf8")) : {};
const out = {};

/* content zone clamp (stage units) — title strip + caption/toolbar band out */
const ZONE = { x: 32, y: 66, w: 896, h: 366 };
/* 390 phone card: 390 − 24 page padding − 16 stage-frame padding ≈ 352 px */
const BOX_W = 352;
const MAX_K = 2.6;

const browser = await chromium.launch();

for (const conceptId of TARGETS) {
  out[conceptId] = [];
  for (let si = 0; si < STEPS.length; si++) {
    let union = null; // in stage units, across langs
    for (const lang of LANGS) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      if (lang === "en") {
        await page.addInitScript(() => {
          localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
        });
      }
      const url = `${BASE}/?c=${conceptId}&mode=guided&step=${STEPS[si]}`;
      let loaded = true;
      try {
        /* selector-driven waits: networkidle is flaky under dev chunk
           compiles, and a retry goto can destroy the JS context */
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
        await page.waitForSelector('[role="dialog"] svg.dw-stage-svg', { timeout: 60_000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2600);
      } catch (e) {
        console.error(`SKIP ${conceptId} s${STEPS[si]} ${lang}: ${String(e).slice(0, 90)}`);
        loaded = false;
      }
      const rect = loaded
        ? await page.evaluate(({ zone }) => {
        /* scope INSIDE the open concept overlay — the home page behind it
           also renders stage svgs (course cards) and querySelector would
           match those first (the all-identical-rect bug this fixes) */
        const svg = document.querySelector('[role="dialog"] svg.dw-stage-svg');
        if (!svg) return null;
        const sr = svg.getBoundingClientRect();
        const u = 960 / sr.width; // px → stage units
        /* effOpacity — mirrors scripts/visual-truth.mjs (incl. SMIL windows) */
        const effOpacity = (el) => {
          let op = 1;
          let n = el;
          while (n && n.nodeType === 1) {
            op *= Number(getComputedStyle(n).opacity);
            const svgEl = n.ownerSVGElement;
            if (svgEl && typeof svgEl.getCurrentTime === "function") {
              for (const a of n.children) {
                if (a.tagName !== "animate" || a.getAttribute("attributeName") !== "opacity") continue;
                const vals = (a.getAttribute("values") ?? "").split(";").map(Number);
                const kts = (a.getAttribute("keyTimes") ?? "").split(";").map(Number);
                const dur = parseFloat(a.getAttribute("dur")) || 0;
                if (vals.length === 0 || kts.length !== vals.length || dur <= 0) continue;
                const t = ((svgEl.getCurrentTime() % dur) + dur) % dur;
                let v = vals[0];
                for (let i = 0; i < kts.length - 1; i++) {
                  if (t >= kts[i] && t <= kts[i + 1]) {
                    const f = (t - kts[i]) / Math.max(1e-6, kts[i + 1] - kts[i]);
                    v = vals[i] + (vals[i + 1] - vals[i]) * f;
                    break;
                  }
                }
                op *= Math.max(0, Math.min(1, v));
              }
            }
            n = n.parentNode;
          }
          return op;
        };
        let U = null;
        const add = (r) => {
          const x = (r.left - sr.left) * u;
          const y = (r.top - sr.top) * u;
          const w = r.width * u;
          const h = r.height * u;
          U = U
            ? {
                x: Math.min(U.x, x),
                y: Math.min(U.y, y),
                r: Math.max(U.r, x + w),
                b: Math.max(U.b, y + h),
              }
            : { x, y, r: x + w, b: y + h };
        };
        for (const el of svg.querySelectorAll("svg text")) {
          const t = (el.textContent ?? "").trim();
          if (!t || effOpacity(el) < 0.35) continue;
          add(el.getBoundingClientRect());
        }
        for (const el of svg.querySelectorAll("[data-dw-key='true']")) {
          if (effOpacity(el) < 0.35) continue;
          add(el.getBoundingClientRect());
        }
        if (!U) return null;
        return { x: U.x, y: U.y, w: U.r - U.x, h: U.b - U.y };
      }, { zone: ZONE })
        : null;
      await ctx.close();
      if (!rect) continue;
      union = union
        ? {
            x: Math.min(union.x, rect.x),
            y: Math.min(union.y, rect.y),
            r: Math.max(union.r ?? union.x + union.w, rect.x + rect.w),
            b: Math.max(union.b ?? union.y + union.h, rect.y + rect.h),
          }
        : { x: rect.x, y: rect.y, r: rect.x + rect.w, b: rect.y + rect.h };
    }
    if (!union) {
      out[conceptId].push(null);
      continue;
    }
    /* clamp to the content zone, inflate a 14-unit margin */
    const M = 14;
    let x = Math.max(ZONE.x, union.x - M);
    let y = Math.max(ZONE.y, union.y - M);
    let x2 = Math.min(ZONE.x + ZONE.w, union.r + M);
    let y2 = Math.min(ZONE.y + ZONE.h, union.b + M);
    const w = Math.max(40, x2 - x);
    const h = Math.max(40, y2 - y);
    /* honest k at the 390 card */
    const s = BOX_W / 960;
    const stageH = BOX_W * 0.5625;
    const k = Math.max(1, Math.min(MAX_K, (0.96 * BOX_W) / (w * s), (0.96 * stageH) / (h * s)));
    out[conceptId].push({
      x: Math.round(x),
      y: Math.round(y),
      w: Math.round(w),
      h: Math.round(h),
      k: Number(k.toFixed(2)),
      eff13: Number((13 * s * k).toFixed(1)),
    });
  }
  console.log(conceptId, JSON.stringify(out[conceptId]));
}

await browser.close();
writeFileSync(OUT_FILE, JSON.stringify({ ...merged, ...out }, null, 2) + "\n");
console.log("merged into scripts/derived-focus.json:", Object.keys(out).join(", "));
