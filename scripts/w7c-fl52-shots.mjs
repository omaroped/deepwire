/* FL52-rows-w7c AFTER-frames — the compact 390x230 bounded-fit redraws
   (Director IM 02:59). AR+EN x 390/360 on EVERY changed step of ONE
   concept per run. Consent seeded pre-paint, fonts settled, per-frame
   geometry read from the served DOM (the phone-fit law's own measures:
   clipPx + svgOver + svg box) and stated in the report JSON.
   Knobs: FL52_CONCEPT=py-conditions FL52_STEPS=2,4,5
          FL52_OUT=docs/evidence/D/FL52/w7c/<concept>
          AUDIT_BASE_URL (external server; else ensureStandaloneServer).
   Output: <out>/<loc>-<vw>-s<step>.png + frames-report.json + MD5SUMS. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const CONCEPT = process.env.FL52_CONCEPT || "py-conditions";
const STEPS = (process.env.FL52_STEPS || "1,2,3,4,5").split(",").map(Number);
const OUT = resolve(process.env.FL52_OUT || `docs/evidence/D/FL52/w7c/${CONCEPT}`);
mkdirSync(OUT, { recursive: true });

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const CELLS = [];
for (const step of STEPS) {
  for (const loc of ["ar", "en"]) {
    for (const vw of [{ width: 390, height: 844 }, { width: 360, height: 740 }]) {
      CELLS.push({ loc, vw, step, tag: `${loc}-${vw.width}-s${step}` });
    }
  }
}

const GEOM = () => {
  const frame = document.querySelector(".dw-stage-frame");
  const svg = frame ? frame.querySelector("svg") : null;
  if (!frame || !svg) return { noStage: true };
  const fr = frame.getBoundingClientRect();
  const sr = svg.getBoundingClientRect();
  return {
    clipPx: +(frame.scrollHeight - frame.clientHeight).toFixed(1),
    svgOver: +(sr.bottom - fr.bottom).toFixed(1),
    svg: { t: +sr.top.toFixed(1), b: +sr.bottom.toFixed(1), h: +sr.height.toFixed(1) },
    frame: { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1) },
  };
};

const browser = await launchChromium();
if (!browser) { console.log("chromium unavailable"); process.exit(1); }
let server;
if (process.env.AUDIT_BASE_URL) {
  server = { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} };
} else {
  server = await ensureStandaloneServer();
}
const BASE = server.base;
const report = { concept: CONCEPT, steps: STEPS, frames: [] };

for (const cell of CELLS) {
  const ctx = await browser.newContext({ viewport: { width: cell.vw.width, height: cell.vw.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/${cell.loc}/python/${CONCEPT}?step=${cell.step}`, { waitUntil: "load", timeout: 45000 });
    await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(Number(process.env.FL52_SETTLE || 2400));
    const geom = await page.evaluate(GEOM);
    const shot = join(OUT, `${cell.tag}.png`);
    await page.screenshot({ path: shot });
    report.frames.push({ tag: cell.tag, url: `${cell.loc}/python/${CONCEPT}?step=${cell.step}`, geom });
    console.log(`${cell.tag}: clip ${geom.clipPx} svgOver ${geom.svgOver}`);
  } catch (e) {
    report.frames.push({ tag: cell.tag, error: String(e).slice(0, 160) });
    console.log(`${cell.tag}: ERROR ${String(e).slice(0, 100)}`);
  }
  await ctx.close();
}
await server.stop();
await browser.close();

writeFileSync(join(OUT, "frames-report.json"), JSON.stringify(report, null, 1) + "\n");
const { execSync } = await import("node:child_process");
const pngs = report.frames.filter((f) => !f.error).map((f) => f.tag);
if (pngs.length) {
  const sums = execSync(`md5sum ${pngs.map((t) => `${t}.png`).join(" ")}`, { cwd: OUT }).toString();
  writeFileSync(join(OUT, "MD5SUMS"), sums);
}
console.log(`done: ${pngs.length}/${CELLS.length} frames -> ${OUT}`);
process.exit(0);
