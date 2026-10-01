import { chromium } from "playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 } });
await ctx.addInitScript(([l]) => {
  localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 }));
}, ["ar"]);
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 300)); });
page.on("pageerror", (e) => errors.push("PAGEERROR " + String(e).slice(0, 300)));
await page.goto("http://localhost:3000/concept/rb-origins", { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(2500);
// scroll through the whole page to trigger lazy mounts
for (let i = 0; i < 12; i++) { await page.mouse.wheel(0, 700); await page.waitForTimeout(350); }
await page.waitForTimeout(2500);
const info = await page.evaluate(() => {
  const svgs = Array.from(document.querySelectorAll("svg"));
  const stages = svgs.filter((s) => (s.getAttribute("class") || "").includes("dw-stage-svg"));
  const boxes = svgs.filter((s) => (s.getAttribute("class") || "").includes("dw-box"));
  return {
    stages: stages.map((s) => ({ vb: s.getAttribute("viewBox"), kids: s.children.length, cls: s.getAttribute("class") })),
    boxes: boxes.length,
    textSample: document.body.innerText.slice(0, 400),
  };
});
console.log(JSON.stringify(info, null, 1));
console.log("errors:", errors.slice(0, 8));
await browser.close();
