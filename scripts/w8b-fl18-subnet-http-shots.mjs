/* FL18 subnet-http (w8b, ORDERS 20:40 arbitration) — the AFTER frame walk for
   the two arbitrated classes at the width where their rows live (1440×900):
   subnetting s1 (the broadcast-ripple r 150→120 fix) and http-https s3 (the
   «articles/7» label end-anchor 120→150 fix). Consent seeded BEFORE paint
   (the 892d0a87 lesson), fonts capped at 6 s (fallback-is-the-truth), rest
   state (3.5 s settle after load — the guided scenes' one-shot entrances end
   in quiescence per the motion law). Every frame is a full-viewport shot,
   md5'd from the bytes ON DISK (re-read after write — the c4 double-shot
   race lesson). A DOM probe dumps the served geometry per frame (the ripple
   circles' r attributes / the label + glyph bboxes) into the report json so
   the VIEWED can quote the served state literally.
   Env: DW_BASE (default http://127.0.0.1:3100), DW_CONCEPT, DW_STEP, DW_OUT.
   Output: <DW_OUT>/{concept}-s{step}-{ar|en}-1440.png + frames-report.json
   (+ MD5SUMS appended by the caller per class). */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const CONCEPT = process.env.DW_CONCEPT ?? "subnetting";
const STEP = Number(process.env.DW_STEP ?? 1);
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/FL18/frames-w8b-subnet-http");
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
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  isMobile: false,
  hasTouch: false,
  serviceWorkers: "block",
});
await context.addInitScript(SEED);
const report = { generatedAt: new Date().toISOString(), base: BASE, concept: CONCEPT, step: STEP, width: 1440, frames: [] };
const md5 = [];
let failed = 0;

for (const lang of ["ar", "en"]) {
  const url = `${BASE}/${lang}/networking/${CONCEPT}?step=${STEP}`;
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
  const fnt = await page.evaluate(() => Promise.race([
    document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none"),
    new Promise((r) => setTimeout(() => r("capped"), 6000)),
  ])).catch(() => "err");
  await page.waitForTimeout(3500); /* rest: entrances end in quiescence */
  const probe = await page.evaluate(() => {
    const frame = document.querySelector(".concept-overlay-dialog .dw-stage-frame")
      ?? document.querySelector(".dw-stage-frame");
    const svg = frame ? frame.querySelector("svg") : document.querySelector("svg");
    const out = { stage: false, texts: [], circles: [], paths: [], labels: [] };
    if (!svg) return out;
    out.stage = true;
    for (const t of svg.querySelectorAll("text")) {
      const b = t.getBoundingClientRect();
      out.texts.push({ s: (t.textContent || "").slice(0, 40), x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) });
    }
    for (const c of svg.querySelectorAll("circle")) {
      const st = getComputedStyle(c);
      const b = c.getBoundingClientRect();
      out.circles.push({ r: c.getAttribute("r"), sw: st.strokeWidth, x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width) });
    }
    for (const p of svg.querySelectorAll("path")) {
      const d = p.getAttribute("d") || "";
      if (d.length < 80) out.paths.push({ d, sw: getComputedStyle(p).strokeWidth });
    }
    return out;
  }).catch(() => ({ stage: false, err: "probe failed" }));
  const file = resolve(OUT, `${CONCEPT}-s${STEP}-${lang}-1440.png`);
  await page.screenshot({ path: file, fullPage: false });
  const hash = createHash("md5").update(readFileSync(file)).digest("hex");
  const ok = probe.stage && fnt !== "err";
  if (!ok) failed++;
  report.frames.push({ lang, url, file, md5: hash, fonts: fnt, probe });
  md5.push(`${hash}  ${CONCEPT}-s${STEP}-${lang}-1440.png`);
  await page.close();
  console.log(`${ok ? "✓" : "✗"} ${CONCEPT}-s${STEP}-${lang}-1440.png md5=${hash.slice(0, 12)}… fonts=${fnt} texts=${probe.texts?.length ?? 0}`);
}
await browser.close();
writeFileSync(resolve(OUT, `frames-report-${CONCEPT}-s${STEP}.json`), JSON.stringify(report, null, 1));
writeFileSync(resolve(OUT, `MD5SUMS-${CONCEPT}-s${STEP}.txt`), md5.join("\n") + "\n");
console.log(`frames: ${report.frames.length} (failed ${failed}) → ${OUT}`);
if (failed) process.exit(1);
