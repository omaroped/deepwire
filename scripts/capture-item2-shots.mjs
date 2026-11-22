import { chromium } from "playwright";
import { mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE || "http://localhost:3102";
const ROOT = resolve(process.cwd());
const OUT_DIR = resolve(ROOT, "docs/evidence/D/agy/rb/item2");

mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: "390x844", width: 390, height: 844, isMobile: true },
  { name: "360x740", width: 360, height: 740, isMobile: true },
  { name: "1440x900", width: 1440, height: 900, isMobile: false },
];

const LOCALES = ["ar", "en"];
const CONCEPTS = ["rb-vision", "rb-ai"];

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const browser = await chromium.launch({
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

try {
  for (const vp of VIEWPORTS) {
    for (const loc of LOCALES) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 2,
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();

      for (const slug of CONCEPTS) {
        for (let step = 1; step <= 5; step++) {
          const url = `${BASE}/${loc}/robotics/${slug}?step=${step}`;
          await page.goto(url, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(1000);

          const outPath = resolve(OUT_DIR, `${slug}-${vp.name}-${loc}-s${step}.png`);
          await page.screenshot({ path: outPath, fullPage: false });
          console.log(`Captured: ${outPath}`);
        }
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
}
