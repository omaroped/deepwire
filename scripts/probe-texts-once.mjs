import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
await page.goto("http://localhost:3100/audit?scene=dr-build-to-fly&lang=ar&mode=guided&step=3&stepT=0.5", { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
await page.waitForTimeout(1200);
const texts = await page.evaluate(() => {
  const root = document.querySelector("[data-audit-root]");
  const svg = root && root.querySelector(":scope > svg");
  return svg ? Array.from(svg.querySelectorAll("text")).map((t) => (t.textContent || "").trim()).filter(Boolean) : ["NO SVG"];
});
console.log(texts.join("\n"));
await browser.close();
