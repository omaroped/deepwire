/* Task 3-d probe — py-functions PHONE scene at 390×844.
   For steps 1/3/5 (EN) + step 5 (AR): goto ?step=N, wait for the
   narrow flip + settle (~6.5 s), assert the LARGEST svg viewBox is
   "0 0 390 680", capture pageerror events, screenshot to .probe-3d/. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = "http://localhost:3100";
const OUT = resolve(".probe-3d");
mkdirSync(OUT, { recursive: true });

const SHOTS = [
  { lang: "en", step: 1 },
  { lang: "en", step: 3 },
  { lang: "en", step: 5 },
  { lang: "ar", step: 5 },
];

const browser = await chromium.launch();
const report = [];
for (const { lang, step } of SHOTS) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`${BASE}/${lang}/python/py-functions?step=${step}`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1500);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
  await page.waitForTimeout(5000); /* narrow flip + framer settle */
  const vb = await page
    .locator("svg[viewBox]")
    .evaluateAll((svgs) => {
      let best = null, bestArea = 0;
      for (const s of svgs) {
        const [, , w, h] = (s.getAttribute("viewBox") ?? "0 0 0 0").split(/\s+/).map(Number);
        const a = (w || 0) * (h || 0);
        if (a > bestArea) { bestArea = a; best = s; }
      }
      if (best) {
        best.style.scrollMarginTop = "88px";
        best.scrollIntoView({ block: "start", behavior: "instant" });
        return best.getAttribute("viewBox");
      }
      return null;
    })
    .catch((e) => `EVAL-ERR ${String(e).slice(0, 120)}`);
  await page.waitForTimeout(400);
  const file = resolve(OUT, `py-functions-s${step}-${lang}-390.png`);
  await page.screenshot({ path: file, timeout: 30000 });
  const pass = vb === "0 0 390 680";
  report.push({ lang, step, viewBox: vb, pageerrors: errors, pass, file });
  console.log(`s${step} ${lang} viewBox=${vb} pass=${pass} pageerrors=${errors.length}`);
  await page.close();
}
await browser.close();
writeFileSync(resolve(OUT, "probe-report.json"), JSON.stringify(report, null, 2));
const bad = report.filter((r) => !r.pass);
console.log(`PROBE ${bad.length === 0 ? "PASS" : "FAIL"} (${report.length} shots)`);
process.exit(bad.length === 0 ? 0 : 1);
