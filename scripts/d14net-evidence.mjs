/* D14-net evidence — ORDERS 09:26 lane w3: per networking concept,
   full 390×844 before/after page shots (AR+EN) plus the 8-frame loop
   strips at 1280/390 (the accepted d16nat pattern: SMIL clock seeked
   via pauseAnimations+setCurrentTime; captions honest — the beat
   window at that instant from the concept's pure samples module).

   Usage:
     bun scripts/d14net-evidence.mjs <concept> before
     bun scripts/d14net-evidence.mjs <concept> after

   Reads src/components/animations/ambient/networking/<concept>-loop-samples.ts
   (must export DUR, ADDR where applicable, phaseOf). Writes
   docs/evidence/D/D14/net/<concept>/{before,after}/. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const concept = process.argv[2];
const mode = process.argv[3] ?? "after";
if (!concept) { console.error("usage: d14net-evidence.mjs <concept> <before|after>"); process.exit(2); }

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
let samples = null;
try {
  samples = await import(
    `../src/components/animations/ambient/networking/${concept}-loop-samples.ts`
  );
} catch {
  /* no samples module yet — before-mode page shots still work */
}
const DUR = samples?.DUR ?? 24;
const OUT = resolve("docs/evidence/D/D14/net", concept, mode);
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");
const failures = [];
const seen = new Map();

const acceptCookies = async (page) => {
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
};

/* ---------- 1. the full 390×844 page shots (ar + en, loop mode) ---------- */
const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${BASE}/${lang}/networking/${concept}?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await acceptCookies(page);
  await page.waitForTimeout(1800);
  const file = `${concept}-loop-${lang}-390-${mode}.png`;
  const path = resolve(OUT, file);
  await page.screenshot({ path });
  const buf = readFileSync(path);
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  const hash = md5(buf);
  if (w !== 390 || h !== 844) failures.push(`${file}: IHDR ${w}x${h}`);
  if (seen.has(hash)) failures.push(`${file}: duplicate of ${seen.get(hash)}`);
  seen.set(hash, file);
  console.log(`${file}  ${w}x${h}  ${hash.slice(0, 8)}`);
  await page.close();
}

/* ---------- 1b. the desktop page shots (1280×800, ar + en, both modes) ---------- */
for (const lang of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto(`${BASE}/${lang}/networking/${concept}?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await acceptCookies(page);
  await page.waitForTimeout(1800);
  const file = `${concept}-loop-${lang}-1280-${mode}.png`;
  const path = resolve(OUT, file);
  await page.screenshot({ path });
  const buf = readFileSync(path);
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  const hash = md5(buf);
  if (w !== 1280 || h !== 800) failures.push(`${file}: IHDR ${w}x${h}`);
  if (seen.has(hash)) failures.push(`${file}: duplicate of ${seen.get(hash)}`);
  seen.set(hash, file);
  console.log(`${file}  ${w}x${h}  ${hash.slice(0, 8)}`);
  await page.close();
}

/* ---------- 2. the 8-frame loop strips (1280 + 390) ---------- */
if (mode === "after") {
  const truth = samples.ADDR
    ? `bits of ${samples.ADDR}`
    : samples.NAT_ROW
      ? `row ${samples.NAT_ROW.inside} → ${samples.NAT_ROW.outside}`
      : concept;
  const phaseOf = samples.phaseOf ?? (() => "");
  /* seek + VERIFY: a paused-SMIL seek keeps a stale compositor
     texture (captures race the raster — frames came back duplicated).
     display:none + bounding-box flush forces a FULL layer rebuild of
     the svg before the shot (verified against the /26 probe at 390). */
  async function seek(page, svgEl, t) {
    await page.evaluate((tt) => {
      const el = document.querySelector('svg[viewBox="0 0 480 270"]');
      el.pauseAnimations?.();
      el.setCurrentTime?.(tt);
      el.style.display = "none";
      void el.getBoundingClientRect();
      el.style.display = "";
      void el.getBoundingClientRect();
    }, t);
    await page.waitForFunction(
      (tt) => Math.abs(document.querySelector('svg[viewBox="0 0 480 270"]')?.getCurrentTime?.() - tt) < 0.01,
      t,
      { timeout: 2000 },
    ).catch(() => failures.push(`seek to t=${t.toFixed(2)}s did not settle`));
    await page.waitForTimeout(300);
  }
  async function shootStrip(vp, tag, outName) {
    /* one FRESH page per frame: sequential seeks + element screenshots
       on one page leave a stale compositor texture (frames duplicated);
       a fresh load + single seek + display-jiggle re-rasters cleanly */
    const frames = [];
    let box = null;
    for (let i = 0; i < 8; i++) {
      const t = (i * DUR) / 8 + 0.15;
      const page = await browser.newPage({ viewport: vp });
      await page.goto(`${BASE}/ar/networking/${concept}?mode=loop`, { waitUntil: "networkidle" });
      await page.waitForTimeout(1100);
      await acceptCookies(page);
      await page.evaluate(() => {
        document.querySelector('svg[viewBox="0 0 480 270"]')?.scrollIntoView({ block: "center" });
      });
      await page.waitForTimeout(250);
      if (i === 0) {
        box = await page.locator('svg[viewBox="0 0 480 270"]').first().boundingBox();
        console.log(`[${tag}] loop svg ${box.width.toFixed(0)}×${box.height.toFixed(0)}`);
      }
      await seek(page, null, t);
      const f = resolve(`/tmp/d14net-${concept}-strip-${tag}-${i}.png`);
      await page.locator('svg[viewBox="0 0 480 270"]').first().screenshot({ path: f });
      const u = (t % DUR) / DUR;
      const cap = `t=${t.toFixed(2)}s · ${truth} · ${phaseOf(u)}`;
      frames.push({ f, cap });
      console.log(`  ${tag} frame ${i}: ${cap}`);
      await page.close();
    }
    const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
    const w = Math.round(box.width);
    const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:grid;grid-template-columns:repeat(8,${w}px);gap:4px;padding:6px">
${frames.map((x) => `<figure style="margin:0;text-align:center"><img src="${b64(x.f)}" style="width:${w}px;display:block;border:1px solid #ddd"><figcaption style="font:12px monospace;padding:2px 0">${x.cap}</figcaption></figure>`).join("\n")}
</div>
<p style="padding:0 8px">${concept} loop (${DUR} s, §6) @ ${tag}: one clock, one cycle. Beat captions come from ${concept}-loop-samples.ts (phaseOf), the truth the law test pins (tests/ci/${concept}-loop.test.mjs). SMIL clock seeked via pauseAnimations+setCurrentTime; 8 tiles = 8 evenly spaced samples (t = i·${DUR}/8 + 0.15 s) of ONE cycle, AR loop route /ar/networking/${concept}?mode=loop (480×270).</p>
</body></html>`;
    if ((html.match(/<figure/g) || []).length !== 8) throw new Error(`${tag}: expected 8 tiles`);
    writeFileSync(`/tmp/d14net-${concept}-strip-${tag}.html`, html);
    const p3 = await browser.newPage({ viewport: { width: w * 8 + 24, height: 900 } });
    await p3.goto(`file:///tmp/d14net-${concept}-strip-${tag}.html`, { waitUntil: "networkidle" });
    await p3.screenshot({ path: resolve(OUT, outName), fullPage: true });
    await p3.close();
    console.log(`[${tag}] strip written: ${outName} (${(statSync(resolve(OUT, outName)).size / 1024).toFixed(0)} KB)`);
  }
  await shootStrip({ width: 1280, height: 800 }, "1280", `${concept}-loop-strip.png`);
  await shootStrip({ width: 390, height: 844 }, "390", `${concept}-loop-strip-390.png`);
}
await browser.close();

if (failures.length) {
  console.error("FAIL:\n" + failures.join("\n"));
  process.exit(1);
}
console.log(`OK: ${mode} evidence for ${concept} in ${OUT}`);
