/* D16-nat evidence — ORDERS 06:27 item 2: evidence in docs/evidence/D/D16/
   at the full 390x844 viewport, plus the loop strips at 1280/390 (the claim
   handoff spec). 10 page shots (s1–s5 en+ar, IHDR + md5 checked) + two
   8-frame strips of the 24 s loop (SMIL clock seeked via
   pauseAnimations+setCurrentTime, the accepted d5/d8 pattern; captions are
   honest: the beat window at that instant from nat-loop-samples.ts + the
   row truth the law test pins). */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import {
  ROW_INSIDE, ROW_OUTSIDE, DUR,
  B1_START, REWRITE_AT, OUT_END, BACK_START, INVERSE_AT, RET_END,
} from "../src/components/animations/ambient/networking/nat-loop-samples.ts";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D16");
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");

/* ---------- 1. the 10 full 390x844 page shots ---------- */
const browser = await chromium.launch();
const seen = new Map();
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/nat?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(1800);
    const file = `nat-s${step}-${lang}-390-full.png`;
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
}

/* ---------- 2. the loop strips (8 frames, both widths) ---------- */
const phaseOf = (u) =>
  u < B1_START ? "hold — the row waits"
    : u < REWRITE_AT ? "outbound — the packet leaves the host"
      : u < OUT_END ? "REWRITE at the gate: src priv→pub"
        : u < BACK_START ? "the rewritten packet rides to the server"
          : u < INVERSE_AT ? "reply — the server answers the public address"
            : u < RET_END ? "INVERSE lookup: pub→priv, the row read backwards"
              : "delivered — the row holds until the next cycle";

async function shootStrip(vp, tag, outName) {
  const page = await browser.newPage({ viewport: vp });
  await page.goto(`${BASE}/ar/networking/nat?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
  await page.evaluate(() => {
    document.querySelector('svg[viewBox="0 0 480 270"]')?.scrollIntoView({ block: "center" });
  });
  await page.waitForTimeout(300);
  const svg = page.locator('svg[viewBox="0 0 480 270"]').first();
  const box = await svg.boundingBox();
  console.log(`[${tag}] loop svg ${box.width.toFixed(0)}×${box.height.toFixed(0)}`);
  const frames = [];
  for (let i = 0; i < 8; i++) {
    const t = (i * DUR) / 8 + 0.15;
    await page.evaluate((tt) => {
      const el = document.querySelector('svg[viewBox="0 0 480 270"]');
      el.pauseAnimations?.();
      el.setCurrentTime?.(tt);
    }, t);
    await page.waitForTimeout(120);
    const f = resolve(`/tmp/d16nat-strip-${tag}-${i}.png`);
    await svg.screenshot({ path: f });
    const u = (t % DUR) / DUR;
    const cap = `t=${t.toFixed(2)}s · src ${ROW_INSIDE} → ${ROW_OUTSIDE} · ${phaseOf(u)}`;
    frames.push({ f, cap });
    console.log(`  ${tag} frame ${i}: ${cap}`);
  }
  await page.close();
  const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
  const w = Math.round(box.width);
  const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:grid;grid-template-columns:repeat(8,${w}px);gap:4px;padding:6px">
${frames.map((x) => `<figure style="margin:0;text-align:center"><img src="${b64(x.f)}" style="width:${w}px;display:block;border:1px solid #ddd"><figcaption style="font:12px monospace;padding:2px 0">${x.cap}</figcaption></figure>`).join("\n")}
</div>
<p style="padding:0 8px">nat loop (24 s, §8) @ ${tag}: ONE row of the translation table — src ${ROW_INSIDE} → ${ROW_OUTSIDE} — written on the outbound leg (rewrite at the gate, u=${REWRITE_AT}) and read BACKWARDS on the reply (the inverse lookup, u=${INVERSE_AT}); beats B1_START=${B1_START}, OUT_END=${OUT_END}, BACK_START=${BACK_START}, RET_END=${RET_END}. Each caption prints the row truth (nat-table.ts, pinned by tests/ci/nat-table.test.mjs) and the beat window at that instant (nat-loop-samples.ts). SMIL clock seeked via pauseAnimations+setCurrentTime; 8 tiles = 8 evenly spaced samples (t = i·24/8 + 0.15 s) of ONE cycle, AR loop route /ar/networking/nat?mode=loop (480×270).</p>
</body></html>`;
  if ((html.match(/<figure/g) || []).length !== 8) throw new Error(`${tag}: expected 8 tiles`);
  writeFileSync(`/tmp/d16nat-strip-${tag}.html`, html);
  const p3 = await browser.newPage({ viewport: { width: w * 8 + 24, height: 900 } });
  await p3.goto(`file:///tmp/d16nat-strip-${tag}.html`, { waitUntil: "networkidle" });
  await p3.screenshot({ path: resolve(OUT, outName), fullPage: true });
  await p3.close();
  console.log(`[${tag}] strip written: ${outName} (${(statSync(resolve(OUT, outName)).size / 1024).toFixed(0)} KB)`);
}

await shootStrip({ width: 1280, height: 800 }, "1280", "nat-loop-strip.png");
await shootStrip({ width: 390, height: 844 }, "390", "nat-loop-strip-390.png");
await browser.close();

if (failures.length) {
  console.error("FAIL:\n" + failures.join("\n"));
  process.exit(1);
}
writeFileSync(resolve(OUT, "MD5SUMS-390.md5"), [...seen.entries()].map(([h, f]) => `${h}  ${f}`).join("\n") + "\n");
console.log(`OK: ${seen.size} unique 390x844 shots + 2 strips in ${OUT}`);
