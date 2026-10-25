import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto("http://localhost:3100/ar/robotics/rb-sensors?step=1", { waitUntil: "domcontentloaded", timeout: 45000 });
await p.waitForTimeout(2000);
const accept = p.locator(".terms-accept");
if (await accept.isVisible().catch(() => false)) { await accept.click(); await p.waitForTimeout(400); }
const playBtn = p.locator('button[aria-label="تشغيل"], button[aria-label="Play"]').first();
if (await playBtn.isVisible().catch(() => false)) { await playBtn.click(); await p.waitForTimeout(2500); }
const info = await p.evaluate(() => {
  /* the d square sits near x≈110, y≈128 in the 390 viewport */
  const el = document.elementFromPoint(110, 128);
  if (!el) return { miss: true };
  const chain = [];
  let cur = el;
  for (let i = 0; i < 4 && cur; i++) {
    chain.push({ tag: cur.tagName, cls: String(cur.className?.baseVal ?? cur.className).slice(0, 140), outer: cur.outerHTML.slice(0, 500) });
    cur = cur.parentElement;
  }
  return { chain };
});
console.log(JSON.stringify(info, null, 1));
await b.close();
