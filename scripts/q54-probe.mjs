/* Q5.4 probe: py-lists EN 1440 step 1 — is the stage blank? capture console + shot */
import { chromium } from "playwright";

const url = "http://localhost:3000/?m=python&c=py-lists&mode=guided&step=1";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 })));
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 300)); });
page.on("pageerror", (e) => errors.push("PAGEERROR " + String(e).slice(0, 300)));
await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(4000);
const dialogCount = await page.evaluate(() => document.querySelectorAll('[role="dialog"]').length);
const stageText = await page.evaluate(() => {
  const d = document.querySelector('[role="dialog"]');
  return d ? d.textContent.slice(0, 200) : "NO DIALOG";
});
const svgCount = await page.evaluate(() => document.querySelectorAll('[role="dialog"] svg').length);
console.log("dialog:", dialogCount, "svg:", svgCount);
console.log("stage text:", JSON.stringify(stageText));
console.log("errors:", errors.length ? errors.slice(0, 5) : "none");
await page.screenshot({ path: "/tmp/probe-pylists-en-1440.png" });
await browser.close();
