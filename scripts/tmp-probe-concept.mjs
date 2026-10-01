import { chromium } from "playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 } });
await ctx.addInitScript(([l]) => {
  localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 }));
}, ["en"]);
const page = await ctx.newPage();
page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE-ERR:", m.text().slice(0, 200)); });
await page.goto("http://localhost:3000/concept/rb-origins", { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(3500);
const info = await page.evaluate(() => {
  const svgs = [...document.querySelectorAll("svg")];
  const stage = svgs.find((s) => s.getAttribute("class")?.includes("dw-stage-svg"));
  const overlay = document.querySelector("[data-audit-root]");
  return {
    title: document.title,
    svgCount: svgs.length,
    stageFound: !!stage,
    stageTexts: stage ? stage.querySelectorAll("text").length : 0,
    stageFirstTexts: stage ? [...stage.querySelectorAll("text")].slice(0, 8).map((t) => t.textContent?.slice(0, 30)) : [],
    stageOpacity: stage ? getComputedStyle(stage).opacity : null,
    stageRect: stage ? JSON.parse(JSON.stringify(stage.getBoundingClientRect())) : null,
    overlayRoot: !!overlay,
    bodyClasses: document.body.className,
    htmlDir: document.documentElement.dir,
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
