import { chromium } from "playwright";
const browser = await chromium.launch();
for (const id of ["rb-origins", "rb-laws"]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 } });
  await ctx.addInitScript(([l]) => {
    localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 }));
  }, ["ar"]);
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  page.on("pageerror", (e) => errors.push("PAGEERROR " + String(e).slice(0, 200)));
  await page.goto(`http://localhost:3000/concept/${id}`, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(4000);
  const info = await page.evaluate(() => {
    const svgs = Array.from(document.querySelectorAll("svg"));
    const dw = svgs.filter((s) => s.className?.baseVal?.includes?.("dw-stage-svg") || s.getAttribute("class")?.includes("dw-stage-svg"));
    const overlay = document.querySelector("[data-concept-overlay], main");
    return {
      totalSvgs: svgs.length,
      stageSvgs: dw.length,
      stageViewBox: dw[0]?.getAttribute("viewBox") ?? null,
      stageChildCount: dw[0]?.children.length ?? 0,
      stageVisible: dw[0] ? (dw[0].getBoundingClientRect().width + "x" + dw[0].getBoundingClientRect().height) : null,
      bodyChars: document.body.innerText.length,
    };
  });
  console.log(id, JSON.stringify(info));
  if (errors.length) console.log(id, "console errors:", errors.slice(0, 5));
  await ctx.close();
}
await browser.close();
