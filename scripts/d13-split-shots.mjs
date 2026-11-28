/* D13-SPLIT (w2c5, ORDERS adf1af60) — the rb-fsm NO-VISUAL-CHANGE frames:
   after the rb-d13 file-budget split (rb-fsm-scene-mobile-steps.tsx 417 →
   385 lines, step data moved verbatim to rb-fsm-scene-mobile-steps-data.ts)
   the rendered rb-fsm phone composition must be pixel-identical to the
   accepted FL63-FSM frames-green set. 5 steps × AR+EN × 390×844 DPR2
   (isMobile, hasTouch), deep-linked ?step=N, consent seeded BEFORE paint
   (the 892d0a87 lesson — localStorage deepwire-terms-v1 via addInitScript
   so the terms bar never paints), fonts ready, settle. Every frame is a
   full-viewport shot. A DOM probe dumps the stage svg's box + the bounded
   .dw-stage-frame's clip metrics + the consent attrs per frame into
   rb-fsm-frames-split.json so the VIEWED can quote the served state
   literally and compare numerically against the accepted set.
   Env: DW_OUT (default docs/evidence/D/FL63-FSM/frames-green2).
   Output: <out>/rbfsm-<lang>-390-s<n>-split.png + MD5SUMS.txt. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer } from "../tests/ci/standalone-server.mjs";

const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/FL63-FSM/frames-green2");
const COURSE = "robotics";
const CONCEPT = "rb-fsm";
const W = 390;
const H = 844;
const SETTLE_MS = Number(process.env.DW_SETTLE ?? 2500);

mkdirSync(OUT, { recursive: true });

const TERMS = {
  version: "beta-1",
  hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
  acceptedAt: "2026-10-30T00:00:00.000Z",
};
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const server = await ensureStandaloneServer();
if (!server.up) {
  console.log("✗ the standalone server never came up — aborting (no frames shot)");
  await server.stop();
  process.exit(1);
}
console.log(`server up at ${server.base}`);

const browser = await chromium.launch({ timeout: 30_000 });
const context = await browser.newContext({
  viewport: { width: W, height: H },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  serviceWorkers: "block",
});
await context.addInitScript(SEED);
const report = { generatedAt: new Date().toISOString(), base: server.base, concept: CONCEPT, settleMs: SETTLE_MS, frames: [] };
const md5 = [];
let failed = 0;

async function stageTexts(page) {
  return page.evaluate(() => {
    const frame = document.querySelector(".concept-overlay-dialog .dw-stage-frame")
      ?? document.querySelector(".dw-stage-frame");
    const svg = frame ? frame.querySelector("svg") : document.querySelector("svg");
    const out = { texts: [], terms: null };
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
      await page.goto(`${server.base}/${lang}/${COURSE}/${CONCEPT}?step=${step}`, {
        waitUntil: "domcontentloaded",
        timeout: 180000,
      });
      await page.waitForSelector('[role="dialog"]', { timeout: 180000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(SETTLE_MS);
      const bar = await page.evaluate(() => ({
        seededTerms: document.documentElement.getAttribute("data-terms") ?? null,
        seededAccepted: document.documentElement.hasAttribute("data-terms-accepted"),
        barVisible: !!document.querySelector("[data-terms-bar]"),
      }));
      if (bar.barVisible) {
        console.log(`FAIL consent s${step} ${lang}: ${JSON.stringify(bar)}`);
        failed++;
        report.frames.push({ lang, step, error: `consent ${JSON.stringify(bar)}` });
        continue;
      }
      const texts = await stageTexts(page);
      const name = `rbfsm-${lang}-390-s${step}-split.png`;
      await page.screenshot({ path: resolve(OUT, name) });
      const buf = await page.screenshot();
      md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
      report.frames.push({ lang, step, file: name, consent: bar, stageTexts: texts });
      console.log(`OK ${name} (texts ${texts ? texts.texts.length : 0}, clipPx ${texts && texts.terms ? texts.terms.clipPx : "?"}, svgH ${texts && texts.terms && texts.terms.svg ? texts.terms.svg.h : "?"})`);
    } catch (e) {
      failed++;
      report.frames.push({ lang, step, error: String(e).slice(0, 300) });
      console.log(`FAIL s${step} ${lang}: ${String(e).slice(0, 120)}`);
    } finally {
      await page.close().catch(() => {});
    }
  }
}

writeFileSync(resolve(OUT, "rb-fsm-frames-split.json"), JSON.stringify(report, null, 2));
if (md5.length) writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
await browser.close();
await server.stop();
console.log(`done: ${report.frames.length - failed} ok, ${failed} failed`);
process.exit(failed ? 1 : 0);
