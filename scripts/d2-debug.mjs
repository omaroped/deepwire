import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await (await browser.newContext()).newPage();
const errs = [];
page.on("console", (m) => { if (m.type() === "error") errs.push(m.text().slice(0, 400)); });
page.on("pageerror", (e) => errs.push("PAGEERROR: " + String(e).slice(0, 400)));
await page.goto("http://localhost:3000/ar/proto/rb-kit", { waitUntil: "networkidle" });
console.log(errs.join("\n---\n") || "no client errors");
await browser.close();
