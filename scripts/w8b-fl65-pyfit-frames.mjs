/* FL65-w8b phone-fit frames — the PYTHON compact-redraw evidence.
   Per (concept x step x lang x width): fresh context, consent seeded,
   reducedMotion (deterministic settled pixels), deep link, dialog wait,
   fonts, 2.6 s settle, viewport screenshot (DPR2 phones) + served
   geometry into frames-report.json + MD5SUMS.txt.
   Usage: node scripts/w8b-fl65-pyfit-frames.mjs <BASE> <OUTROOT> <TAG>
   Knobs: PF_IDS=py-conditions,py-dicts  PF_STEPS=1,3 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const [BASE, OUTROOT, TAG] = process.argv.slice(2);
if (!BASE || !OUTROOT || !TAG) { console.error("usage: <BASE> <OUTROOT> <TAG>"); process.exit(1); }

const IDS = (process.env.PF_IDS || "py-conditions").split(",").map((s) => s.trim());
const STEPS = (process.env.PF_STEPS || "1,3").split(",").map(Number);
const WIDTHS = [
  { w: 360, h: 740, dpr: 2 },
  { w: 390, h: 844, dpr: 2 },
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
  return {
    clipPx: +(frame.scrollHeight - frame.clientHeight).toFixed(1),
    svgOver: +(sr.bottom - fr.bottom).toFixed(1),
    svgH: +sr.height.toFixed(1),
    frameCh: frame.clientHeight,
  };
};

const browser = await chromium.launch({ executablePath: process.env.DW_CHROME || undefined, timeout: 30000 });
const report = { tag: TAG, base: BASE, frames: [] };
const md5s = [];

for (const id of IDS) {
  const OUT = path.join(OUTROOT, id);
  fs.mkdirSync(OUT, { recursive: true });
  for (const width of WIDTHS) {
    for (const lang of LANGS) {
      const ctx = await browser.newContext({ viewport: { width: width.w, height: width.h }, deviceScaleFactor: width.dpr, isMobile: true, hasTouch: true, serviceWorkers: "block", reducedMotion: "reduce" });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      for (const step of STEPS) {
        const name = `${id}-w${width.w}-s${step}-${lang}-${TAG}.png`;
        await page.goto(`${BASE}/${lang}/python/${id}?step=${step}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2600);
        const m = await page.evaluate(MEASURE);
        await page.screenshot({ path: path.join(OUT, name) });
        const md5 = crypto.createHash("md5").update(fs.readFileSync(path.join(OUT, name))).digest("hex");
        md5s.push(`${md5}  ${id}/${name}`);
        report.frames.push({ id, lang, w: width.w, step, ...m, file: `docs/evidence/D/FL65/w8b/frames/${id}/${name}` });
        console.log(`${id} w${width.w} s${step} ${lang}: clip ${m.clipPx} svgOver ${m.svgOver} svgH ${m.svgH} → ${name}`);
      }
      await ctx.close();
    }
  }
  fs.writeFileSync(path.join(OUT, `MD5SUMS-${TAG}.txt`), md5s.filter((l) => l.includes(`${id}/`)).join("\n") + "\n");
}
fs.mkdirSync(OUTROOT, { recursive: true });
fs.writeFileSync(path.join(OUTROOT, `frames-report-${TAG}.json`), JSON.stringify(report, null, 1) + "\n");
console.log(`frames: ${report.frames.length} → ${OUTROOT}`);
await browser.close();
