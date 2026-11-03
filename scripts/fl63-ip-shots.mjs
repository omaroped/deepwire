/* FL63-IP (w8b, Director IM 15:38 + re-send 16:59) — the ip-address
   BEFORE/AFTER frame walk: 5 steps × AR+EN × 390×844 / 360×740 DPR2
   (+ the desktop 1440×900 column, isMobile off) — deep-linked ?step=N,
   consent seeded BEFORE paint (the 892d0a87 lesson — html[data-terms-
   accepted] via addInitScript so the terms bar never paints), settle.
   Every frame is a full-viewport shot. A DOM probe dumps the stage
   svg's <text> lines + the bounded .dw-stage-frame's clip metrics per
   frame into ip-frames.json so the VIEWED can quote the served state
   literally.
   Env: DW_BASE (default http://127.0.0.1:3100), DW_OUT, DW_STAGE
   (before|after — names the output files), DW_LANGS, DW_STEPS, DW_WIDTH.
   Output: docs/evidence/D/FL63-IP/<stage>/ + MD5SUMS.txt. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const STAGE = process.env.DW_STAGE ?? "before";
const OUT = resolve(process.env.DW_OUT ?? `docs/evidence/D/FL63-IP/${STAGE}`);
const COURSE = "networking";
const CONCEPT = "ip-address";
const W = Number(process.env.DW_WIDTH ?? 390);
const H = W === 360 ? 740 : W === 1440 ? 900 : 844;
const DESKTOP = W >= 1024;
const PREFIX = `ip-address-${STAGE}`;

mkdirSync(OUT, { recursive: true });

const TERMS = {
  version: "beta-1",
  hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
  acceptedAt: "2026-10-30T00:00:00.000Z",
};
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const browser = await chromium.launch({
  executablePath:
    process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome",
});
const context = await browser.newContext({
  viewport: { width: W, height: H },
  deviceScaleFactor: 2,
  isMobile: !DESKTOP,
  hasTouch: !DESKTOP,
  serviceWorkers: "block",
});
await context.addInitScript(SEED);
const report = { generatedAt: new Date().toISOString(), base: BASE, concept: CONCEPT, width: W, frames: [] };
const md5 = [];
let failed = 0;

async function stageTexts(page) {
  return page.evaluate(() => {
    const frame = document.querySelector(".concept-overlay-dialog .dw-stage-frame")
      ?? document.querySelector(".dw-stage-frame");
    const svg = frame ? frame.querySelector("svg") : document.querySelector("svg");
    const out = { texts: [], terms: null, sum: null };
    if (svg) {
      for (const t of svg.querySelectorAll("text")) {
        const s = (t.textContent ?? "").trim();
        if (s) out.texts.push(s);
      }
    }
    if (frame) {
      const fr = frame.getBoundingClientRect();
      const sr = svg ? svg.getBoundingClientRect() : null;
      out.terms = {
        frame: { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1), ch: frame.clientHeight, sh: frame.scrollHeight },
        clipPx: +(frame.scrollHeight - frame.clientHeight).toFixed(1),
        svg: sr ? { t: +sr.top.toFixed(1), b: +sr.bottom.toFixed(1), h: +sr.height.toFixed(1) } : null,
        svgOver: sr ? +(sr.bottom - fr.bottom).toFixed(1) : null,
      };
      const sum = frame.querySelector("[data-dw-ip-sum]");
      const card = frame.querySelector("[data-dw-ip-sum-card]");
      const rb = (el) => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return { t: +b.top.toFixed(1), b: +b.bottom.toFixed(1) };
      };
      out.sum = { sum: rb(sum), card: rb(card), sumInTree: !!sum, cardInTree: !!card };
    }
    return out;
  }).catch(() => null);
}

const LANGS = (process.env.DW_LANGS ?? "ar,en").split(",");
const STEPS_ENV = (process.env.DW_STEPS ?? "1,2,3,4,5").split(",").map(Number);
for (const lang of LANGS) {
  for (const step of STEPS_ENV) {
    const page = await context.newPage();
    try {
      await page.goto(`${BASE}/${lang}/${COURSE}/${CONCEPT}?step=${step}`, {
        waitUntil: "domcontentloaded",
        timeout: 180000,
      });
      await page.waitForSelector('[role="dialog"]', { timeout: 180000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(2500);
      const bar = await page.evaluate(() => ({
        seeded: document.documentElement.hasAttribute("data-terms-accepted"),
        barVisible: !!document.querySelector("[data-terms-bar]"),
      }));
      if (!bar.seeded || bar.barVisible) {
        console.log(`FAIL consent s${step} ${lang}: ${JSON.stringify(bar)}`);
        failed++;
        report.frames.push({ lang, step, error: `consent ${JSON.stringify(bar)}` });
        continue;
      }
      const texts = await stageTexts(page);
      const name = `${PREFIX}-s${step}-${lang}-${W}.png`;
      await page.screenshot({ path: resolve(OUT, name) });
      const buf = await page.screenshot();
      md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
      report.frames.push({ lang, step, file: name, stageTexts: texts });
      console.log(`OK ${name} (texts ${texts ? texts.texts.length : 0}, clipPx ${texts && texts.terms ? texts.terms.clipPx : "?"})`);
    } catch (e) {
      failed++;
      report.frames.push({ lang, step, error: String(e).slice(0, 300) });
      console.log(`FAIL s${step} ${lang}: ${String(e).slice(0, 120)}`);
    } finally {
      await page.close().catch(() => {});
    }
  }
}

writeFileSync(resolve(OUT, `ip-frames-${W}.json`), JSON.stringify(report, null, 2));
if (md5.length) writeFileSync(resolve(OUT, `MD5SUMS-${W}.txt`), md5.join("\n") + "\n");
await browser.close();
console.log(`done: ${report.frames.length - failed} ok, ${failed} failed`);
process.exit(failed ? 1 : 0);
