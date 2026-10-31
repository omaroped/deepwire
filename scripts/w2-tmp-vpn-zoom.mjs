import { chromium } from "playwright";
const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`http://localhost:3210/${lang}/networking/vpn?step=4`, { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(4000);
  const m = await page.evaluate(() => {
    const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 200);
    const chips = [...svg.querySelectorAll("g")].filter((g) => g.querySelector("rect[rx]"));
    const out = [];
    svg.querySelectorAll("text").forEach((t) => {
      const s = (t.textContent || "");
      if (s.includes("الرد") || s.toLowerCase().includes("reply")) {
        const r = t.getBoundingClientRect();
        out.push({ text: s.slice(0, 30), w: Math.round(r.width), textLen: Math.round(t.getComputedTextLength ? t.getComputedTextLength() : 0) });
      }
    });
    return out;
  });
  console.log(lang, JSON.stringify(m));
  await page.close();
}
await browser.close();
