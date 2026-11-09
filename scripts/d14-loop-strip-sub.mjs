/* D14 sub-sweep loop filmstrip: 8 frames at evenly spaced times across ONE
   cycle (SMIL clock paused + seeked), one row, caption "t = N s" under each,
   per locale (ar, en) at 1440x900 and 390x844, DPR 2.
   Usage: node scripts/d14-loop-strip-sub.mjs <course> <concept> <periodSeconds>
   Env: DW_BASE (default http://localhost:3119), DW_OUT
   (default docs/evidence/D/sub/d14). */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const [course, concept, periodArg] = process.argv.slice(2);
if (!course || !concept || !periodArg) throw new Error("usage: <course> <concept> <period>");
const PERIOD = Number(periodArg);
const BASE = process.env.DW_BASE ?? "http://localhost:3119";
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/sub/d14");
mkdirSync(OUT, { recursive: true });
const times = Array.from({ length: 8 }, (_, i) => +((i * PERIOD) / 8 + 0.4).toFixed(1));

const browser = await chromium.launch();
const mont = await browser.newContext({ viewport: { width: 1600, height: 150 } });
for (const [vw, vh] of [[1440, 900], [390, 844]]) {
  for (const lang of ["ar", "en"]) {
    const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/${lang}/${course}/${concept}?mode=loop`, { waitUntil: "networkidle", timeout: 120000 });
    await page.waitForTimeout(1500);
    const sel = "svg:has(animate), svg:has(animateMotion), svg:has(animateTransform)";
    const svg = page.locator(sel).first();
    await svg.waitFor({ state: "visible", timeout: 60000 });
    await page.evaluate((s) => document.querySelector(s).pauseAnimations(), sel);
    const shots = [];
    for (const t of times) {
      await page.evaluate(([s, tt]) => document.querySelector(s).setCurrentTime(tt), [sel, t]);
      await page.waitForTimeout(250);
      shots.push((await svg.screenshot()).toString("base64"));
    }
    await ctx.close();
    const figs = shots
      .map((b, i) => `<figure><img src="data:image/png;base64,${b}"><figcaption>${concept} ${lang} ${vw} t = ${times[i]} s</figcaption></figure>`)
      .join("");
    const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fff;font-family:sans-serif}main{display:flex;gap:2px}figure{margin:0;width:198px}img{width:198px;display:block}figcaption{font-size:12px;padding:2px;text-align:center}</style><main>${figs}</main>`;
    const p2 = await mont.newPage();
    await p2.setContent(html);
    await p2.waitForTimeout(500);
    await p2.screenshot({ path: resolve(OUT, `${concept}-loop-strip-${lang}-${vw}.png`), fullPage: true });
    await p2.close();
    console.log("done", lang, vw);
  }
}
await browser.close();
