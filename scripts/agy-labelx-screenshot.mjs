// scripts/agy-labelx-screenshot.mjs
// Captures full-viewport DPR 2 screenshots for AR and EN at 1440, 390, 360 viewports.
// Output dimensions:
//   1440x900 @ 2x => 2880x1800
//   390x844  @ 2x => 780x1688
//   360x740  @ 2x => 720x1480
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { getContentRecord } from "../src/content/index.ts";

const BASE = (process.env.BASE_URL || "http://localhost:3103").replace(/\/+$/, "");
const targetConcept = process.argv[2];

if (!targetConcept) {
  console.error("Usage: bun scripts/agy-labelx-screenshot.mjs <course/concept> [stepIndex]");
  process.exit(1);
}

const stepFilter = process.argv[3] !== undefined ? parseInt(process.argv[3], 10) : null;

const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900, isMobile: false, expW: 2880, expH: 1800 },
  { name: "390", width: 390, height: 844, isMobile: true, expW: 780, expH: 1688 },
  { name: "360", width: 360, height: 740, isMobile: true, expW: 720, expH: 1480 },
];

const LOCALES = ["ar", "en"];

async function main() {
  const parts = targetConcept.split("/");
  const concept = parts.length > 1 ? parts[1] : parts[0];
  const course = parts.length > 1 ? parts[0] : (concept.startsWith("py-") ? "python" : concept.startsWith("rb-") ? "robotics" : "networking");
  const outDir = path.resolve(`docs/evidence/D/agy/labelx/${concept}`);
  fs.mkdirSync(outDir, { recursive: true });

  const record = getContentRecord(concept);
  const stepCount = record?.steps?.ar?.length || 5;
  const stepsToCapture = stepFilter !== null ? [stepFilter] : Array.from({ length: stepCount }, (_, i) => i);

  const browser = await chromium.launch({ headless: true });

  await Promise.all(VIEWPORTS.map(async (vp) => {
    for (const locale of LOCALES) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 2,
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
        serviceWorkers: "block",
      });

      const page = await context.newPage();

      for (const s of stepsToCapture) {
        const stepNum = s + 1;
        const url = `${BASE}/${locale}/${course}/${concept}?step=${stepNum}`;
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 35000 });
        await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
        await page.evaluate(() => Promise.race([
          (document.fonts ? document.fonts.ready : Promise.resolve()),
          new Promise((r) => setTimeout(r, 4000)),
        ])).catch(() => {});

        // Try clicking the step button as well to ensure state is selected
        const btn = await page.$(`button[aria-label*="${stepNum} من"], button[aria-label*="Step ${stepNum} of"], button[aria-label*="${stepNum}"]`);
        if (btn) await btn.click().catch(() => {});

        // Wait until stage animation has settled
        await page.waitForTimeout(2500);

        const filename = path.join(outDir, `s${s}-${locale}-${vp.name}.png`);
        await page.screenshot({ path: filename, fullPage: false });

        const buf = fs.readFileSync(filename);
        const w = buf.readUInt32BE(16);
        const h = buf.readUInt32BE(20);
        console.log(`Saved screenshot: ${filename} (${w}x${h}) [expected ${vp.expW}x${vp.expH}]`);
        if (w !== vp.expW || h !== vp.expH) {
          console.warn(`WARNING: Dimension mismatch for ${filename}: got ${w}x${h}, expected ${vp.expW}x${vp.expH}`);
        }
      }

      await context.close();
    }
  }));

  await browser.close();
  console.log(`Done capturing screenshots for ${course}/${concept}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
