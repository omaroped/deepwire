/* FL65-NET390 w3e before/after frames — the networking @390 band class.
   Per (concept): @390 s1+s3 AR+EN (the cure surface) + @360/@1440 s1
   AR+EN (the byte-identity controls — w5b's discipline: the fix must
   move NOTHING outside 390). Fresh context per width, consent seeded,
   reducedMotion (deterministic settled pixels), dialog wait, fonts,
   2.6 s settle, viewport screenshot (DPR2 phones / DPR1 desktop) +
   served geometry + md5 into frames-report-<TAG>.json.
   Usage: node scripts/w3e-net390-frames.mjs <BASE> <OUTDIR> <TAG> <CONCEPT> */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const [BASE, OUT, TAG, CONCEPT] = process.argv.slice(2);
if (!BASE || !OUT || !TAG || !CONCEPT) { console.error("usage: <BASE> <OUTDIR> <TAG> <CONCEPT>"); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

const JOBS = [
  { w: 390, h: 844, dpr: 2, steps: [1, 3] },
  { w: 360, h: 740, dpr: 2, steps: [1] },
  { w: 1440, h: 900, dpr: 1, steps: [1] },
];
const LANGS = ["ar", "en"];

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const MEASURE = () => {
  const frame = document.querySelector(".dw-stage-frame");
  if (!frame) return { noFrame: true };
  const fr = frame.getBoundingClientRect();
  const svg = frame.querySelector("svg");
  if (!svg) return { noSvg: true };
  const sr = svg.getBoundingClientRect();
  const h3 = frame.querySelector("h3");
  return {
    clipPx: +(frame.scrollHeight - frame.clientHeight).toFixed(1),
    svgOver: +(sr.bottom - fr.bottom).toFixed(1),
    svgTop: +sr.top.toFixed(1),
    svgH: +sr.height.toFixed(1),
    frameCh: frame.clientHeight,
    h3Box: h3 ? +h3.getBoundingClientRect().height.toFixed(1) : null,
    h3Scroll: h3 ? h3.scrollHeight : null,
  };
};

const browser = await chromium.launch({ executablePath: process.env.DW_CHROME || undefined, timeout: 30000 });
const report = { tag: TAG, base: BASE, concept: CONCEPT, frames: [] };

for (const { w, h, dpr, steps } of JOBS) {
  for (const lang of LANGS) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: h }, deviceScaleFactor: dpr,
      isMobile: w < 800, hasTouch: w < 800, serviceWorkers: "block",
      reducedMotion: "reduce", locale: lang === "ar" ? "ar" : "en-US",
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const step of steps) {
      const name = `net390-${TAG}-${CONCEPT}-${w}-s${step}-${lang}.png`;
      try {
        await page.goto(`${BASE}/${lang}/networking/${CONCEPT}?step=${step}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2600);
        await page.screenshot({ path: path.join(OUT, name) });
        const m = await page.evaluate(MEASURE);
        const md5 = crypto.createHash("md5").update(fs.readFileSync(path.join(OUT, name))).digest("hex");
        report.frames.push({ name, concept: CONCEPT, w, step, lang, ...m, md5 });
        console.log(`${name} clip ${m.clipPx} over ${m.svgOver} top ${m.svgTop} md5 ${md5.slice(0, 10)}`);
      } catch (e) {
        report.frames.push({ name, concept: CONCEPT, w, step, lang, error: String(e).slice(0, 140) });
        console.log(`${name} ERROR ${String(e).slice(0, 140)}`);
      }
    }
    await ctx.close();
  }
}
fs.writeFileSync(path.join(OUT, `frames-report-${TAG}.json`), JSON.stringify(report, null, 1) + "\n");
await browser.close();
console.log(`report → ${path.join(OUT, `frames-report-${TAG}.json`)}`);
