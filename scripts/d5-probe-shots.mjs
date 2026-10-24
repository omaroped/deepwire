/* D5 evidence addendum — the audit probe renders the scene at an exact
   stepT (deterministic), which the real route cannot show: the guided
   player does not auto-advance stepT on load. These shots capture each
   step's COMPLETED state (stepT=1) plus the chain step mid-choreography
   (stepT=0.5, term 2 landing) — the teaching point of §5's new step. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
const BASE = "http://localhost:3001";
const OUT = resolve("docs/evidence/D/D5");
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

async function shoot(url, sel, path, vp, settle = 1800) {
  const page = await browser.newPage({ viewport: vp });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  await page.waitForTimeout(settle);
  await page.locator(sel).first().screenshot({ path });
  await page.close();
  console.log(path.split("/").pop(), "done");
}

const D = { width: 1440, height: 900 };
const M = { width: 390, height: 844 };

/* completed states (stepT=1) for every guided step, AR 1440 */
for (const s of [0, 1, 2, 3, 4, 5]) {
  await shoot(
    `${BASE}/audit?scene=rb-kinematics&lang=ar&mode=guided&step=${s}&stepT=1`,
    'svg[viewBox="0 0 960 540"]',
    resolve(OUT, `rb-kinematics-s${s + 1}-ar-1440-t1.png`),
    D, s === 3 ? 2400 : 1800
  );
}
/* the chain step's teaching point, extra angles: mid-choreography AR,
   done-state EN 1440, done-state AR 390 (mobile composition) */
await shoot(
  `${BASE}/audit?scene=rb-kinematics&lang=ar&mode=guided&step=3&stepT=0.5`,
  'svg[viewBox="0 0 960 540"]',
  resolve(OUT, "rb-kinematics-s4-ar-1440-t05.png"), D, 1800
);
await shoot(
  `${BASE}/audit?scene=rb-kinematics&lang=en&mode=guided&step=3&stepT=1`,
  'svg[viewBox="0 0 960 540"]',
  resolve(OUT, "rb-kinematics-s4-en-1440-t1.png"), D, 2400
);
await shoot(
  `${BASE}/audit?scene=rb-kinematics&lang=ar&mode=guided&step=3&stepT=1`,
  "svg.dw-stage-svg",
  resolve(OUT, "rb-kinematics-s4-ar-390-t1.png"), M, 2400
);
await browser.close();
console.log("probe shots complete");
