/* W2 SHELL — the loop-shell evidence shots (ORDERS 17:25 + the 18:23
   review): every concept in the shell lane, AR and EN, at the FULL
   390 viewport, loop mode — the frames where the ≥12 px RENDER law
   is now provable by eye. The vt run (visual-truth.json in the same
   folder) carries the counts; these PNGs carry the pixels. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const CONCEPTS = ["rb-kinematics", "rb-localization", "rb-pid", "rb-actuators", "rb-frames", "rb-planning"];
const OUT = resolve("docs/evidence/D/shell");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  for (const c of CONCEPTS) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/robotics/${c}?mode=loop`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(2200);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(400);
    }
    await page.waitForTimeout(1500);
    /* the loop stage at the settled narrow composition — pause the
       clock at a mid-cycle beat so captions are up (the readable
       frame, not a blank hold) */
    await page.evaluate(() => {
      const el = document.querySelector('svg[viewBox="0 0 480 270"]');
      el?.pauseAnimations?.();
      el?.setCurrentTime?.(6.2);
    });
    await page.waitForTimeout(350);
    const f = resolve(OUT, `w2-loop-shell-${c}-${lang}-390.png`);
    await page.screenshot({ path: f, fullPage: true });
    console.log(`shot ${c}/${lang} → ${f}`);
    await page.close();
  }
}
await browser.close();
console.log("done");
