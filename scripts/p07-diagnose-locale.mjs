import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 810 } });
await ctx.addInitScript(() => {
  localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
});
const p = await ctx.newPage();
const urls = [];
p.on("framenavigated", f => urls.push(f.url()));
await p.goto("http://localhost:3000/concept/rb-cognition", { waitUntil: "networkidle", timeout: 60000 });
await p.waitForTimeout(4000);
const lang = await p.evaluate(() => document.documentElement.lang);
const store = await p.evaluate(() => localStorage.getItem("deepwire-lang-v1"));
const h = await p.evaluate(() => document.querySelector("h1,h2")?.textContent?.slice(0, 60));
console.log("final:", p.url(), "| html.lang:", lang, "| store:", store, "| heading:", h);
console.log("navs:", urls.slice(0, 5).join(" => "));
await b.close();
