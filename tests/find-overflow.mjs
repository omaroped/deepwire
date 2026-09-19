import { chromium } from "playwright";
const browser = await chromium.launch();
for (const url of ["http://localhost:3000/?m=networking&lab=network", "http://localhost:3000/"]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  const offenders = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = [];
    for (const el of document.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > vw + 1 || r.left < -1)) {
        out.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.getAttribute("class") || "").slice(0, 60),
          left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width),
        });
      }
    }
    return { vw, count: out.length, top: out.slice(0, 8) };
  });
  console.log(url.split("?")[1] ?? "/", JSON.stringify(offenders, null, 1).slice(0, 1200));
  await page.close();
}
await browser.close();
