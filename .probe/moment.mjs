import { chromium } from "playwright";
import sharp from "sharp";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3100/en/python/py-functions?step=4", { waitUntil: "domcontentloaded", timeout: 45000 });
await p.waitForTimeout(1500);
const acc = p.locator(".terms-accept");
if (await acc.isVisible().catch(() => false)) { await acc.click(); await p.waitForTimeout(300); }
await p.waitForTimeout(1600);
const shot = await p.screenshot();
const info = await p.evaluate(() => {
  const out = [];
  for (const t of document.querySelectorAll('[role="dialog"] svg text')) {
    const txt = (t.textContent ?? "").trim();
    if (txt === "count = 2" || txt === "cups = 3") {
      const r = t.getBoundingClientRect();
      out.push({ txt, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width) });
    }
  }
  return out;
});
console.log(JSON.stringify(info));
await sharp(shot).extract({ left: 700, top: 380, width: 700, height: 300 }).resize({ width: 1050 }).toFile(".probe/moment-crop.png");
await b.close();
