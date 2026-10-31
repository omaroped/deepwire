import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3210/ar/networking/packets?step=2", { waitUntil: "networkidle", timeout: 90000 });
await page.waitForTimeout(5000);
const pb = page.locator('[aria-label="إيقاف مؤقت"]').first();
if (await pb.isVisible().catch(() => false)) { await pb.click().catch(() => {}); await page.waitForTimeout(900); }
const svg = await page.evaluate(() => {
  const s = [...document.querySelectorAll("svg")].find((x) => x.getBoundingClientRect().height > 200);
  const b = s.getBoundingClientRect();
  return { l: b.left, t: b.top, w: b.width, h: b.height };
});
await page.screenshot({ path: "/tmp/pk-s2-note.png", clip: { x: svg.l + (560/960)*svg.w, y: svg.t + (300/540)*svg.h, width: (180/960)*svg.w, height: (160/540)*svg.h } });
await browser.close();
