import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..");
const outDir = path.join(repo, "docs/evidence/D/agy/py/item3");
fs.mkdirSync(outDir, { recursive: true });

const baseUrl = process.env.AUDIT_BASE_URL || "http://localhost:3101";

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VIEWPORTS = [
  { w: 390, h: 844, name: "390" },
  { w: 360, h: 740, name: "360" },
  { w: 1440, h: 900, name: "1440" },
];

const LOCALES = ["ar", "en"];
const STEPS = [2];

const browser = await chromium.launch();

try {
  for (const vp of VIEWPORTS) {
    for (const lang of LOCALES) {
      const isMobile = vp.w < 1000;
      const ctx = await browser.newContext({
        viewport: { width: vp.w, height: vp.h },
        deviceScaleFactor: 2,
        isMobile,
        hasTouch: isMobile,
      });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();

      for (const s of STEPS) {
        const url = `${baseUrl}/${lang}/python/py-exceptions?step=${s}`;
        await page.goto(url, { waitUntil: "load", timeout: 45_000 });
        await page.waitForSelector("svg.dw-stage-svg", { timeout: 30_000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(4500); // Wait for all step animations to fully settle

        const fileName = `s${s}-${lang}-${vp.name}.png`;
        const filePath = path.join(outDir, fileName);
        await page.screenshot({ path: filePath, fullPage: false });
        const st = fs.statSync(filePath);
        console.log(`Saved screenshot: ${fileName} (${st.size} bytes)`);
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
}
