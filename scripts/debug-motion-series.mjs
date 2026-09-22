#!/usr/bin/env node
/* one-off Gate E triage probe: dump path-shape stats for a tag in one state.
   Usage: TAGF=rect node scripts/debug-motion-series.mjs <concept> <step>       */
import { chromium } from "playwright";

const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const CONCEPT = process.argv[2] || "dr-types";
const STEP = process.argv[3] || "2";
const TAGF = (process.env.TAGF || "circle").toLowerCase();

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
const page = await ctx.newPage();
await page.goto(`${BASE_URL}/audit?scene=${CONCEPT}&lang=ar&mode=guided&step=${STEP}&stepT=0.5&live=1`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });

const body = async () => {
  const root = document.querySelector("[data-audit-root]");
  const stage = root.querySelector(":scope > svg");
  try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  const els = [...stage.querySelectorAll("circle")].filter((el) => !el.closest("defs")).slice(0, 40);
  const series = els.map((el) => ({ el, xs: [], ys: [], os: [] }));
  const t0 = performance.now();
  await new Promise((resolve) => {
    function frame(now) {
      const m = stage.getScreenCTM().inverse();
      for (const s of series) {
        const b = s.el.getBoundingClientRect();
        const p = stage.createSVGPoint();
        p.x = (b.left + b.right) / 2; p.y = (b.top + b.bottom) / 2;
        const q = p.matrixTransform(m);
        s.xs.push(q.x); s.ys.push(q.y);
        s.os.push(parseFloat(getComputedStyle(s.el).opacity) || 0);
      }
      if (now - t0 < 2200) requestAnimationFrame(frame); else resolve();
    }
    requestAnimationFrame(frame);
  });

  return series.map((s) => {
    const xs = s.xs.filter(Number.isFinite);
    const ys = s.ys.filter(Number.isFinite);
    const jumps = [];
    for (let k = 1; k < s.xs.length; k++) {
      if (!Number.isFinite(s.xs[k]) || !Number.isFinite(s.xs[k - 1])) continue;
      const d = Math.hypot(s.xs[k] - s.xs[k - 1], s.ys[k] - s.ys[k - 1]);
      if (d > 5) jumps.push({ k, d: Math.round(d), from: `${Math.round(s.xs[k - 1])},${Math.round(s.ys[k - 1])}`, to: `${Math.round(s.xs[k])},${Math.round(s.ys[k])}` });
    }
    const shape = {
      startX: Math.round(xs[0]), endX: Math.round(xs[xs.length - 1]),
      spanX: Math.round(Math.max(...xs) - Math.min(...xs)),
      startY: Math.round(ys[0]), endY: Math.round(ys[ys.length - 1]),
      spanY: Math.round(Math.max(...ys) - Math.min(...ys)),
      opStart: Math.round(s.os[0] * 100) / 100, opEnd: Math.round(s.os[s.os.length - 1] * 100) / 100,
    };
    const chain = [];
    let cur = s.el;
    for (let d2 = 0; d2 < 5 && cur && cur.tagName; d2++) {
      const t = cur.getAttribute && cur.getAttribute("transform");
      const cls = cur.getAttribute && cur.getAttribute("data-motion-map");
      chain.push(cur.tagName.toLowerCase() + (t ? `[t=${t.slice(0, 28)}]` : "") + (cls ? `[${cls}]` : ""));
      cur = cur.parentElement;
    }
    return { shape, chain, jumps: jumps.slice(0, 3) };
  });
};
/* bake the tag filter literal into the serialized source */
const src = body.toString().replace('querySelectorAll("circle")', `querySelectorAll(${JSON.stringify(TAGF)})`);
const res = await page.evaluate(new Function(`return (${src})`)());

for (const s of res) {
  const travel = Math.max(s.shape.spanX, s.shape.spanY);
  if (s.jumps.length || travel >= 2) console.log(JSON.stringify(s));
}
await browser.close();
