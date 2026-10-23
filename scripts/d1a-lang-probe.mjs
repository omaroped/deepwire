import { chromium } from "playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => {
  localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en", hasHydrated: true }, version: 0 }));
  document.cookie = "lang=en; path=/; max-age=31536000; samesite=lax";
});
const page = await ctx.newPage();
await page.goto("http://localhost:3000/ar", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const url = page.url();
const banner = await page.locator('div[role="region"]').first().innerText({ timeout: 2000 }).catch(() => "NOT VISIBLE");
const htmlLang = await page.evaluate(() => document.documentElement.lang);
const title = await page.title();
const headerText = await page.locator("header, nav").first().innerText({ timeout: 2000 }).catch(() => "n/a");
console.log(JSON.stringify({ url, htmlLang, title, banner: banner.replace(/\n/g, " | "), header: headerText.replace(/\n/g, " | ").slice(0, 220) }, null, 2));
await page.locator('div[role="region"]').first().screenshot({ path: "/tmp/banner-probe.png" }).catch(() => {});
await browser.close();
