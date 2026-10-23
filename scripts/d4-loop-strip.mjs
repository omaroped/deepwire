/* D4f — the §6 loop strip: 8 frames evenly spaced in ONE cycle of the
   rb-ik loop (24 s), SMIL clock seeked via pauseAnimations+setCurrentTime
   (no wall-clock capture). Per the Director (00:04 #3): each frame's
   caption prints the MEASURED tip↔target distance — computed from the
   SAME samples module the loop renders (linear interpolation between
   keyTimes, exactly what SMIL does), so the number under the frame is
   the truth of that frame, not a claim. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { SAMPLES, KT, TH1, TH2, TPX, BX, BY, L1, L2, T_OUT, T_BACK } from "../src/components/animations/ambient/robotics/rb-ik-loop-samples.ts";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D4");
mkdirSync(OUT, { recursive: true });
const DUR = 24;

/* --- per-frame state: linear interpolation between keyTimes, as SMIL does --- */
const TS = KT.split(";").map(Number);
const TH1V = TH1.split(";").map(Number);
const TH2V = TH2.split(";").map(Number);
const TPXY = TPX.split(";").map((s) => s.split(" ").map(Number));
const lerp = (a, b, k) => a + (b - a) * k;
function frameState(t) {
  let i = TS.findIndex((v) => v > t) - 1;
  if (i < 0) i = TS.length - 2; /* wrap: the seam edge */
  const k = (t - TS[i]) / (TS[i + 1] - TS[i]);
  const A1 = (lerp(TH1V[i], TH1V[i + 1], k) * Math.PI) / 180;
  const A2 = (lerp(TH2V[i], TH2V[i + 1], k) * Math.PI) / 180;
  const ex = BX + L1 * Math.cos(A1);
  const ey = BY + L1 * Math.sin(A1);
  const tip = { x: ex + L2 * Math.cos(A1 + A2), y: ey + L2 * Math.sin(A1 + A2) };
  const tgt = { x: lerp(TPXY[i][0], TPXY[i + 1][0], k), y: lerp(TPXY[i][1], TPXY[i + 1][1], k) };
  const px = 155.56; /* the loop's px-per-metre */
  return { tip, tgt, mm: (Math.hypot(tip.x - tgt.x, tip.y - tgt.y) / px) * 1000 };
}

/* 8 evenly spaced frames + 2 close-ups AT the exact boundary crossings —
   the «تفرد» chip's own evidence (arm stretched, target ON the ring) */
const SHOTS = [
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ t: (i * DUR) / 8 + 0.15, tag: "" })),
  { t: T_OUT * DUR, tag: "-boundary-out" },
  { t: T_BACK * DUR, tag: "-boundary-back" },
];

/* One strip per viewport: the caption safe-area proof the Director asked
   for (01:15 #1) — 1280 desktop and 390 phone, where the fixed FABs sit
   at the viewport corners over the loop's bottom band. */
async function shootStrip(vp, tileFrac, outName, cols) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: vp });
  await page.goto(`${BASE}/ar/robotics/rb-ik?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
  /* scroll the loop low in the viewport so the fixed FABs genuinely
     overlap its bottom band — the clipping condition being disproven */
  await page.evaluate(() => {
    const el = document.querySelector('svg[viewBox="0 0 480 270"]');
    const r = el.getBoundingClientRect();
    window.scrollBy(0, r.bottom - window.innerHeight + 40);
  });
  await page.waitForTimeout(300);
  const svg = page.locator('svg[viewBox="0 0 480 270"]').first();
  const box = await svg.boundingBox();
  console.log(`[${outName}] viewport ${vp.width}×${vp.height} — loop svg ${box.width.toFixed(0)}×${box.height.toFixed(0)} @ y ${box.y.toFixed(0)}`);
  const frames = [];
  for (const { t, tag } of SHOTS) {
    const idx = frames.length;
    await page.evaluate((tt) => {
      const el = document.querySelector('svg[viewBox="0 0 480 270"]');
      el.pauseAnimations?.();
      el.setCurrentTime?.(tt);
    }, t);
    await page.waitForTimeout(120);
    const f = resolve(`/tmp/d4-loop-${outName}-${idx}.png`);
    await svg.screenshot({ path: f });
    const st = frameState((t % DUR) / DUR);
    frames.push({ f, t: t.toFixed(2), mm: st.mm.toFixed(2), tag });
  }
  console.log(`[${outName}] ${frames.length} frames shot`);
  await browser.close();
  /* compose */
  const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
  const w = Math.round(box.width * tileFrac);
  const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:grid;grid-template-columns:repeat(${cols},${w}px);gap:4px;padding:6px">
${frames.map((x) => `<figure style="margin:0;text-align:center"><img src="${b64(x.f)}" style="width:${w}px;display:block;border:1px solid #ddd"><figcaption style="font:12px monospace;padding:2px 0">t = ${x.t}s / 24s${x.tag ? " · «تفرد» close-up" : ""} · tip↔target = ${x.mm} mm</figcaption></figure>`).join("\n")}
</div>
<p style="padding:0 8px">rb-ik loop (24 s, §6) @ ${outName}: the target and the arm run on ONE clock — 63 keyTimes (61 uniform + the 2 exact reach-boundary crossings) from the KIT's real solveIK2Exact. The elbow rotates about a CHILD g inside the translated one (true FK pivot). «تفرد» flashes only on the boundary frames; «خارج النطاق» owns the beyond-reach beat. Captions sit CENTRED in the safe area (x 240, y 250) — clear of the fixed «المساعد الذكي» / «مشاركة ملاحظة» pills at every viewport (01:15 #1). tip↔target per frame comes from the same samples module — CI law: tests/ci/rb-ik-loop.test.mjs (≤ 1 mm keyed; worst 0.087 mm).</p>
</body></html>`;
writeFileSync(`/tmp/d4-loop-strip-${outName}.html`, html);
const b2 = await (await import("playwright")).chromium.launch();
const p3 = await b2.newPage({ viewport: { width: w * cols + 24, height: 800 } });
await p3.goto(`file:///tmp/d4-loop-strip-${outName}.html`, { waitUntil: "networkidle" });
await p3.screenshot({ path: resolve(OUT, outName), fullPage: true });
await b2.close();
console.log(`[${outName}] composed`);
}

/* the Δ-readout strip (980) + the caption-proof strips (1280 desktop, 390 phone) */
await shootStrip({ width: 980, height: 600 }, 0.48, "rb-ik-loop-strip.png", 4);
await shootStrip({ width: 1280, height: 800 }, 0.44, "rb-ik-loop-strip-1280.png", 4);
await shootStrip({ width: 390, height: 844 }, 0.92, "rb-ik-loop-strip-390.png", 2);
console.log("all strips composed");
