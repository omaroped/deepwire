/* FL65-w5b before/after band frames — the shared 360 stage band.
   Per (concept × lang × width): fresh context, consent seeded,
   reducedMotion (deterministic settled pixels), deep link, dialog
   wait, fonts, 2.6 s settle, viewport screenshot (DPR2 phones /
   DPR1 desktop) + served geometry into frames-report.json.
   Usage: node scripts/w5b-fl65-band-frames.mjs <BASE> <OUTDIR> <TAG> */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const [BASE, OUT, TAG] = process.argv.slice(2);
if (!BASE || !OUT || !TAG) { console.error("usage: <BASE> <OUTDIR> <TAG>"); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

const CONCEPTS = [
  { id: "osi", course: "networking" },
  { id: "dhcp", course: "networking" },
  { id: "dns", course: "networking" },
  { id: "rb-slam", course: "robotics" },
];
const WIDTHS = [
  { w: 360, h: 740, dpr: 2 },
  { w: 390, h: 844, dpr: 2 },
  { w: 1440, h: 900, dpr: 1 },
];
const LANGS = ["ar", "en"];
const STEP = 1;

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const MEASURE = () => {
  const frame = document.querySelector(".dw-stage-frame");
  if (!frame) return { noFrame: true };
  const fr = frame.getBoundingClientRect();
  const svg = frame.querySelector("svg");
  if (!svg) return { noSvg: true };
  const sr = svg.getBoundingClientRect();
  return {
    clipPx: +(frame.scrollHeight - frame.clientHeight).toFixed(1),
    svgOver: +(sr.bottom - fr.bottom).toFixed(1),
    svgH: +sr.height.toFixed(1),
    frameCh: frame.clientHeight,
  };
};

const browser = await chromium.launch({ executablePath: process.env.DW_CHROME || undefined, timeout: 30000 });
const report = { tag: TAG, base: BASE, frames: [] };

for (const { w, h, dpr } of WIDTHS) {
  for (const lang of LANGS) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: h }, deviceScaleFactor: dpr,
      isMobile: w < 800, hasTouch: w < 800, serviceWorkers: "block",
      reducedMotion: "reduce", locale: lang === "ar" ? "ar" : "en-US",
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const c of CONCEPTS) {
      const name = `fl65-${TAG}-${c.id}-${w}-${lang}.png`;
      try {
        await page.goto(`${BASE}/${lang}/${c.course}/${c.id}?step=${STEP}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2600);
        await page.screenshot({ path: path.join(OUT, name) });
        const m = await page.evaluate(MEASURE);
        const md5 = crypto.createHash("md5").update(fs.readFileSync(path.join(OUT, name))).digest("hex");
        report.frames.push({ name, concept: c.id, w, lang, ...m, md5 });
        console.log(`${name} clip ${m.clipPx} svgOver ${m.svgOver} md5 ${md5.slice(0, 10)}`);
      } catch (e) {
        report.frames.push({ name, concept: c.id, w, lang, error: String(e).slice(0, 140) });
        console.log(`${name} ERROR ${String(e).slice(0, 140)}`);
      }
    }
    await ctx.close();
  }
}
fs.writeFileSync(path.join(OUT, `frames-report-${TAG}.json`), JSON.stringify(report, null, 1) + "\n");
await browser.close();
console.log(`done: ${report.frames.length} frames → ${OUT}`);
