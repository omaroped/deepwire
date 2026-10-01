/* temp probe v6 — audit-probe route: verify all 5 steps render (delete after P01-AG02) */
import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const browser = await chromium.launch();

for (const lang of ["ar", "en"]) {
  for (let step = 0; step <= 4; step++) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 120)));
    await page.goto(`${BASE}/audit?scene=rb-laws&lang=${lang}&mode=guided&step=${step}&stepT=0.5`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await page.waitForTimeout(2200);
    const info = await page.evaluate(() => {
      const stage = document.querySelector("svg.dw-stage-svg");
      if (!stage) return { stage: false };
      const texts = [...stage.querySelectorAll("text")]
        .map((t) => ({ s: (t.textContent || "").trim().slice(0, 30), x: Math.round(+t.getAttribute("x")), y: Math.round(+t.getAttribute("y")) }))
        .filter((t) => t.s);
      const box = stage.getBoundingClientRect();
      return {
        stage: true,
        w: Math.round(box.width),
        texts: texts.length,
        rects: stage.querySelectorAll("rect").length,
        paths: stage.querySelectorAll("path").length,
        sample: texts.slice(0, 3),
        oob: texts.filter((t) => t.x < 0 || t.x > 960 || t.y < 0 || t.y > 540),
      };
    });
    console.log(`${lang} step${step}`, JSON.stringify(info), errors.length ? "ERR " + errors[0] : "");
    await ctx.close();
  }
}
await browser.close();
