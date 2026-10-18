import { chromium } from "playwright";
const url = "http://localhost:3100/audit?scene=py-exceptions&lang=en&mode=guided&step=4&stepT=0.75";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE:", m.text().slice(0, 160)); });
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 }).catch(() => {});
await page.waitForTimeout(800);
const bad = await page.evaluate(() => {
  const out = [];
  for (const c of document.querySelectorAll("circle")) {
    const r = c.getAttribute("r");
    if (r === null || r === "" || r === "undefined" || Number.isNaN(parseFloat(r))) {
      out.push({ r, parent: c.parentElement?.outerHTML.slice(0, 300) });
    }
  }
  return out;
});
console.log("BAD CIRCLES:", JSON.stringify(bad, null, 1));
await browser.close();
