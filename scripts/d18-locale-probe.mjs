/* D18 LOCALE LEAK probe (ORDERS 11:58): on an EN page, what does the
   feedback FAB badge actually render, and what is the store/html state? */
import { chromium, devices } from "playwright";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const browser = await chromium.launch();
const iphone = devices["iPhone 13"];
const page = await browser.newPage({ ...iphone, viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });

for (const route of ["/en/networking/nat?step=3", "/ar/networking/nat?step=3"]) {
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  await page.waitForTimeout(1500);
  const state = await page.evaluate(() => {
    const fab = document.querySelector("[data-feedback-fab]");
    return {
      route: location.pathname,
      htmlLang: document.documentElement.lang,
      badge: fab?.querySelector("span.rounded-full")?.textContent ?? "(badge not found)",
      fabText: (fab?.textContent || "").trim(),
      localStorageLang: localStorage.getItem("deepwire-lang-v1"),
      cookie: document.cookie.split(";").map((c) => c.trim()).filter((c) => c.startsWith("lang=")),
    };
  });
  console.log(JSON.stringify(state));
}
await browser.close();
