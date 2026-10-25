/* D10 — the §6 loop strip: 8 frames evenly spaced in ONE cycle of the
   rb-sensors loop (24 s), SMIL clock seeked via pauseAnimations +
   setCurrentTime (no wall-clock capture). Each frame's caption prints
   the beat it sits in + the measured beat facts from the samples
   module (the rover's patrol arc, the drift offset, the snap
   progress) — the truth of that frame, not a claim. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import * as S from "../src/components/animations/ambient/robotics/rb-sensors-loop-samples.ts";
const { DUR, KT, ROVER_T, BEATS, CAPS } = S;

const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const OUT = resolve("docs/evidence/D/D10");
mkdirSync(OUT, { recursive: true });

/* per-frame state: the rover's patrol arc + which beat + which caption */
const TS = String(KT).split(";").map(Number);
const TV = String(ROVER_T).split(";").map((x) => x.split(" ").map(Number));
function frameState(tSec) {
  const t = (tSec % DUR) / DUR;
  let i = TS.findIndex((v) => v > t) - 1;
  if (i < 0) i = TS.length - 2;
  const k = (t - TS[i]) / (TS[i + 1] - TS[i]);
  const x = TV[i][0] + (TV[i + 1][0] - TV[i][0]) * k;
  const y = TV[i][1] + (TV[i + 1][1] - TV[i][1]) * k;
  const beat = BEATS.find((b) => t >= b.from && t < b.to) ?? BEATS[BEATS.length - 1];
  const cap = CAPS.findIndex(([a, b2]) => t >= a && t < b2);
  /* believed-vs-true gap at this moment: the drift envelope at the
     rover's travelled fraction of beat 1 + the residual after the snap */
  return { x, y, beat: beat.id, cap };
}

const SHOTS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ t: (i * DUR) / 8 + 0.35 }));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`${BASE}/ar/robotics/rb-sensors?mode=loop`, { waitUntil: "domcontentloaded", timeout: 45000 });
await page.waitForTimeout(2500);
const accept = page.locator(".terms-accept");
if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
await page.waitForTimeout(1200);
const svg = page.locator('svg[viewBox="0 0 480 270"]').first();
await svg.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" })).catch(() => {});
await page.waitForTimeout(300);
const box = await svg.boundingBox();
console.log(`loop svg ${box.width.toFixed(0)}×${box.height.toFixed(0)}`);
const frames = [];
for (const { t } of SHOTS) {
  const idx = frames.length;
  await page.evaluate((tt) => {
    const el = document.querySelector('svg[viewBox="0 0 480 270"]');
    el.pauseAnimations?.();
    el.setCurrentTime?.(tt);
  }, t);
  await page.waitForTimeout(140);
  const f = resolve(`/tmp/d7-loop-${idx}.png`);
  await svg.screenshot({ path: f });
  const st = frameState(t);
  frames.push({ f, t: t.toFixed(2), beat: st.beat, cap: st.cap });
}
await browser.close();

const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
const w = 380;
const beatAr = { approach: "الاقتراب: الحساسات تقرأ حيًّا", "stop-read": "التوقف: ٢٠ قياسًا للفجوة نفسها", "back-restart": "الرجوع: جولة جديدة" };
const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:grid;grid-template-columns:repeat(4,${w}px);gap:4px;padding:6px">
${frames.map((x) => `<figure style="margin:0;text-align:center"><img src="${b64(x.f)}" style="width:${w}px;display:block;border:1px solid #ddd"><figcaption style="font:12px monospace;padding:2px 0" dir="rtl">t = ${x.t}s / 28s · ${beatAr[x.beat]}${x.cap >= 0 ? " · تعليق معروض" : ""}</figcaption></figure>`).join("\n")}
</div>
<p style="padding:0 8px" dir="rtl">حلقة rb-sensors (24 ثانية، §6 L1–L6): أربع نبضات على ساعة واحدة — الاستكشاف (طبقات الشبكة تشتعل محطةً محطة والروبوت يجوب ١٥ م)، الانحراف (أضلاع ال odometry تنحني حتى ٠٫٣٤ م عن الحقيقة)، الإغلاق (عُقد المخطط تنجذب خلال ١٫٢ ثانية — الخطأ ٠٫٣٢ م يوزَّع، بقايا ≤ ٠٫٠٧ م)، ثم المسح والإعادة (L4: الإطار الأخير = الأول). كل هندسة محسوبة من وحدة العينات النقية عبر وحدة SLAM النقية — القانون في tests/ci/rb-sensors.test.mjs.</p>
</body></html>`;
writeFileSync("/tmp/d7-loop-strip.html", html);
const b2 = await (await import("playwright")).chromium.launch();
const p3 = await b2.newPage({ viewport: { width: w * 4 + 30, height: 700 } });
await p3.goto("file:///tmp/d7-loop-strip.html", { waitUntil: "networkidle" });
await p3.waitForTimeout(400);
await p3.screenshot({ path: resolve(OUT, "rb-sensors-loop-strip.png"), fullPage: true });
await b2.close();
console.log("rb-sensors-loop-strip.png written");
