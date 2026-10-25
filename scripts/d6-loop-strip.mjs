/* D6 loop filmstrip — 8 frames at even times across ONE 32 s cycle,
   captured by pausing the SMIL clock (svg.pauseAnimations +
   setCurrentTime — the test hook the standard asks for) and
   montaged in one row with a caption under each frame. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const OUT = resolve("docs/evidence/D/D6");
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(`${BASE}/ar/robotics/rb-localization?mode=loop`, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
const svg = page.locator("svg").filter({ has: page.locator("animateTransform") }).first();
await svg.waitFor({ state: "visible", timeout: 30000 });
await page.waitForTimeout(1200);

/* pause the SMIL clock once, then seek */
await page.evaluate(() => {
  /* seek the STAGE svg root — the one carrying the SMIL movers */
  const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animateTransform"));
  s.pauseAnimations();
});
const frames = [0, 4, 8, 12, 16, 20, 25.5, 28.5];
const caps = [
  "t=0s — البداية: سحابة متقاربة",
  "t=4s — الحركة تبعثر",
  "t=8s — دورة ٢: حركة",
  "t=12s — رصد وتقارب",
  "t=16s — دورة ٣: حركة",
  "t=20s — تقارب جديد",
  "t=25.5s — الخطف: انتشار من الصفر",
  "t=28.5s — إعادة التقارب",
];
for (let i = 0; i < frames.length; i++) {
  await page.evaluate((t) => {
    const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animateTransform"));
    s.setCurrentTime(t);
  }, frames[i]);
  await page.waitForTimeout(300);
  await svg.screenshot({ path: resolve(OUT, `strip-f${i}.png`) });
  console.log(`frame ${i} @ ${frames[i]}s`);
}
await browser.close();

/* montage: one row of 8 frames with captions (Playwright-rendered HTML) */
const rows = frames
  .map(
    (_, i) => `<figure><img src="strip-f${i}.png"><figcaption>${caps[i]}</figcaption></figure>`
  )
  .join("");
writeFileSync(
  resolve(OUT, "strip.html"),
  `<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#fff;font-family:sans-serif}
main{display:flex;gap:2px}figure{margin:0}img{width:179px;display:block}
figcaption{font-size:9px;padding:2px;text-align:center;direction:rtl}</style>
<main>${rows}</main>`
);
const b2 = await chromium.launch();
const p2 = await b2.newPage({ viewport: { width: 1456, height: 220 } });
await p2.goto(`file://${resolve(OUT, "strip.html")}`);
await p2.waitForTimeout(600);
await p2.screenshot({ path: resolve(OUT, "rb-localization-loop-strip.png"), fullPage: true });
await b2.close();
/* remove the intermediates */
const { unlinkSync } = await import("node:fs");
for (let i = 0; i < frames.length; i++) unlinkSync(resolve(OUT, `strip-f${i}.png`));
unlinkSync(resolve(OUT, "strip.html"));
console.log("strip done: rb-localization-loop-strip.png");
