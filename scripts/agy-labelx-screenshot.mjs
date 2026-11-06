// scripts/agy-labelx-screenshot.mjs
// Captures DPR 2 screenshots for AR and EN at 1440, 390, 360 viewports.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://localhost:3103";
const targetConcept = process.argv[2];

if (!targetConcept) {
  console.error("Usage: bun scripts/agy-labelx-screenshot.mjs <course/concept> [stepIndex]");
  process.exit(1);
}

const stepFilter = process.argv[3] !== undefined ? parseInt(process.argv[3], 10) : null;

const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900, isMobile: false },
  { name: "390", width: 390, height: 844, isMobile: true },
  { name: "360", width: 360, height: 740, isMobile: true },
];

const LOCALES = ["ar", "en"];

async function main() {
  const [course, concept] = targetConcept.split("/");
  const outDir = path.resolve(`docs/evidence/D/agy/labelx/${concept}`);
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });

  for (const vp of VIEWPORTS) {
    for (const locale of LOCALES) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 2,
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
        serviceWorkers: "block",
      });

      const page = await context.newPage();
      const url = `${BASE}/${locale}/${course}/${concept}`;
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await page.waitForSelector("[data-stage-ready='true'], [data-step-count], main", { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(600);

      const stepCount = await page.evaluate(() => {
        const el = document.querySelector("[data-step-count]");
        if (el) return parseInt(el.getAttribute("data-step-count") || "1", 10);
        return 5;
      });

      const stepsToCapture = stepFilter !== null ? [stepFilter] : Array.from({ length: stepCount }, (_, i) => i);

      for (const s of stepsToCapture) {
        // Navigate to step
        await page.evaluate((stepIdx) => {
          const dots = Array.from(document.querySelectorAll("[data-step-dot], button[role='tab']"));
          if (dots[stepIdx]) {
            dots[stepIdx].click();
            return;
          }
          const btns = Array.from(document.querySelectorAll("button"));
          const nextBtn = btns.find((b) => b.getAttribute("aria-label")?.includes("next") || b.textContent?.includes("التالي") || b.textContent?.includes("Next"));
          // Alternative: window.__SET_STEP__ or similar if exists
        }, s);

        // Click specific dot if possible
        const dotSelector = `[data-step-dot='${s}'], [data-step-index='${s}']`;
        const dot = await page.$(dotSelector);
        if (dot) {
          await dot.click();
        } else {
          // Try step pills
          const pills = await page.$$("[role='tablist'] button, [data-step-pills] button");
          if (pills[s]) await pills[s].click();
        }

        await page.waitForTimeout(500);

        // Target the animation stage or container
        const stage = await page.$("[data-animation-stage], [data-stage-container], svg, main");
        const filename = path.join(outDir, `s${s}-${locale}-${vp.name}.png`);
        if (stage) {
          await stage.screenshot({ path: filename });
        } else {
          await page.screenshot({ path: filename });
        }
        console.log(`Saved screenshot: ${filename}`);
      }

      await context.close();
    }
  }

  await browser.close();
  console.log(`Done capturing screenshots for ${targetConcept}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
