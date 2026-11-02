/* FL63 (FINISH-LINE line 63, w8b, ORDERS 20:28) — rb-slam-fold style
   FIRST-VIEW census across ALL robotics concepts, 390x844 + 360x740,
   ar+en, steps 1..5 deep-linked. Measures the rb-slam-fold class on the
   SERVED production pages: inside the bounded .dw-stage-frame window,
   which of the step's OWN content (the stage svg, the text blocks that
   carry the step's teaching, in-frame controls) sits BELOW the first
   view — content the learner cannot see without scrolling INSIDE the
   fixed window (the disclosed scene-redraw debt class, never a shrink).
   Output: DW_OUT (default docs/evidence/D/FL63/census) —
   firstview-census.json + a ranking printed to stdout.
   Env: DW_BASE (default http://127.0.0.1:3100), DW_OUT, DW_LANGS, DW_WIDTHS.
   Run: bun scripts/fl63-firstview-census.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/FL63/census");
const LANGS = (process.env.DW_LANGS ?? "ar,en").split(",");
const WIDTHS = (process.env.DW_WIDTHS ?? "390,360").split(",").map(Number);
const HEIGHT = { 390: 844, 360: 740 };
const COURSE = "robotics";
const CONCEPTS = (process.env.DW_CONCEPTS ??
  "rb-actuators,rb-ai,rb-frames,rb-fsm,rb-ik,rb-kinematics,rb-localization,rb-pid,rb-planning,rb-ros,rb-safety,rb-see-think-act,rb-sensors,rb-slam,rb-vision").split(",");

mkdirSync(OUT, { recursive: true });

const TERMS = JSON.stringify({ version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" });
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(TERMS)}); } catch {}`;

const browser = await chromium.launch({
  executablePath: process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome",
});

const MEASURE = () => {
  const dlg = document.querySelector('[role="dialog"]');
  const frame = (dlg || document).querySelector(".dw-stage-frame");
  if (!frame) return { missingFrame: true };
  const fr = frame.getBoundingClientRect();
  const st = frame.scrollTop;
  const clientH = frame.clientHeight;
  const scrollH = Math.max(frame.scrollHeight, clientH);
  const toIn = (v) => +(v - fr.top + st).toFixed(1);
  const out = { clientH, scrollH, clipPx: +(scrollH - clientH).toFixed(1) };

  const svg = frame.querySelector("svg");
  if (svg) {
    const sr = svg.getBoundingClientRect();
    out.svg = { topIn: toIn(sr.top), botIn: toIn(sr.bottom), h: +sr.height.toFixed(1), clipped: sr.bottom - fr.top + st > clientH + 1 };
  }

  /* text-bearing blocks (own text) + data-dw markers + in-frame buttons:
     which sit fully below the first view (topIn >= clientH) vs cut by it */
  const below = [];
  const cut = [];
  const seen = new Set();
  const push = (arr, el, r) => {
    const dw = [...(el.attributes ?? [])].find((a) => a.name.startsWith("data-dw-"));
    const txt = (el.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 34);
    const key = `${el.tagName}|${dw ? dw.name : ""}|${txt}`;
    if (seen.has(key)) return;
    seen.add(key);
    arr.push(`${el.tagName.toLowerCase()}${dw ? `[${dw.name}]` : ""} "${txt}"`);
  };
  for (const el of frame.querySelectorAll("*")) {
    if (el.tagName === "svg" || el.closest("svg")) continue; // svg measured whole
    const own = [...(el.childNodes ?? [])].some((n) => n.nodeType === 3 && (n.textContent ?? "").trim());
    const isMark = el.tagName === "BUTTON" || [...(el.attributes ?? [])].some((a) => a.name.startsWith("data-dw-"));
    if (!own && !isMark) continue;
    const r = el.getBoundingClientRect();
    if (r.height < 4 || r.width < 4) continue;
    const topIn = r.top - fr.top + st;
    const botIn = r.bottom - fr.top + st;
    if (topIn >= clientH - 1) { if (below.length < 10) push(below, el, r); }
    else if (botIn > clientH + 1) { if (cut.length < 10) push(cut, el, r); }
  }
  out.below = below;
  out.cut = cut;
  return out;
};

const rows = [];
let failed = 0;
for (const lang of LANGS) {
  for (const W of WIDTHS) {
    const ctx = await browser.newContext({
      viewport: { width: W, height: HEIGHT[W] ?? 844 },
      deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block",
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const concept of CONCEPTS) {
      for (let step = 1; step <= 5; step++) {
        const row = { concept, lang, w: W, step };
        rows.push(row);
        try {
          await page.goto(`${BASE}/${lang}/${COURSE}/${concept}?step=${step}`, { waitUntil: "load", timeout: 45000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 30000 });
          await page.waitForTimeout(1500);
          row.m = await page.evaluate(MEASURE);
          const c = row.m.clipPx ?? 0;
          console.log(`${concept} s${step} ${lang} ${W}: clip=${c} svgClipped=${row.m.svg?.clipped ?? "-"} below=${(row.m.below ?? []).length} cut=${(row.m.cut ?? []).length}`);
        } catch (e) {
          failed++;
          row.error = String(e).slice(0, 200);
          console.log(`FAIL ${concept} s${step} ${lang} ${W}: ${row.error}`);
        }
      }
    }
    await ctx.close().catch(() => {});
  }
}
await browser.close();

/* ranking: per concept, across the 4 surfaces x 5 steps */
const rank = {};
for (const r of rows) {
  if (r.error) { (rank[r.concept] ??= { errors: 0 }); rank[r.concept].errors++; continue; }
  const k = (rank[r.concept] ??= { clip360: 0, clip390: 0, below360: 0, below390: 0, maxClip: 0, err: 0 });
  const c = r.m.clipPx ?? 0;
  const belowN = (r.m.below?.length ?? 0) + (r.m.cut?.length ?? 0);
  if (r.w === 360) { k.clip360 = Math.max(k.clip360, c); k.below360 += belowN > 0 ? 1 : 0; }
  else { k.clip390 = Math.max(k.clip390, c); k.below390 += belowN > 0 ? 1 : 0; }
  k.maxClip = Math.max(k.maxClip, c);
}
const table = Object.entries(rank).sort((a, b) => (b[1].below360 + b[1].below390) - (a[1].below360 + a[1].below390) || b[1].maxClip - a[1].maxClip);
console.log("\n=== RANK (below-fold (step,lang) surfaces desc, then maxClip) ===");
for (const [id, k] of table) console.log(`${id}: below360=${k.below360}/10 below390=${k.below390}/10 maxClip=${k.maxClip}px clip360=${k.clip360} clip390=${k.clip390} err=${k.errors ?? 0}`);

writeFileSync(resolve(OUT, "firstview-census.json"), JSON.stringify({ generatedAt: new Date().toISOString(), base: BASE, rows, rank: Object.fromEntries(table) }, null, 2));
console.log(`\nrows=${rows.length} failed=${failed} -> ${resolve(OUT, "firstview-census.json")}`);
process.exit(0);
