/*
 * Q4.6 — phone composition (ADR-0013 Option B) QA:
 *   1. 390 + authored concept (py-lists): spring camera mounts, honest
 *      badge shows k > 1, dock row sits BELOW the stage (outside the svg).
 *   2. 390 + unauthored concept (dr-gcs): NO camera — clean fallback,
 *      but the dock still moves below the stage (chrome never covers
 *      scene content on phone).
 *   3. 1440 desktop: no camera, no dock row — the classic overlay pill
 *      (Q1.5 safe zone law unchanged).
 *   4. AR on 390: bidi law intact under the camera transform.
 *   5. Loop mode on phone: no camera (ambient has no per-step rects).
 * Run: node tests/qa/q46-phone-composition.test.mjs  (dev server :3000)
 */
import { chromium } from "playwright";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
let failures = 0;
const expect = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();

/* ---------- 1+4: phone, authored concept, AR + EN ---------- */
for (const lang of ["ar", "en"]) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await ctx.newPage();
  if (lang === "en") {
    await page.addInitScript(() => {
      localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
    });
  }
  await page.goto(`${BASE}/?c=py-lists&mode=guided&step=1`, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForSelector('[role="dialog"] svg.dw-stage-svg', { timeout: 60_000 });
  await page.waitForTimeout(2200); // camera mount + spring settle

  const cam = await page.evaluate(() => {
    const el = document.querySelector('[role="dialog"] [data-dw-focus-camera="true"]');
    if (!el) return null;
    const inner = el.firstElementChild;
    const m = inner ? new DOMMatrixReadOnly(getComputedStyle(inner).transform) : null;
    const badge = document.querySelector('[role="dialog"] [data-dw-camera-badge="true"]');
    const dockRow = document.querySelector('[role="dialog"] [data-dw-dock-row="true"]');
    const stage = el.closest(".dw-stage-frame");
    return {
      hasCam: true,
      k: m ? Math.hypot(m.a, m.b) : 0,
      badge: badge ? badge.textContent.trim() : null,
      dockRow: !!dockRow,
      dockBelow: dockRow && stage ? dockRow.getBoundingClientRect().top >= stage.getBoundingClientRect().bottom - 2 : false,
    };
  });
  expect(`[${lang}] camera mounts on authored step (390)`, !!cam && cam.hasCam);
  expect(`[${lang}] effective scale k > 1.3 (fit math ran)`, !!cam && cam.k > 1.3, cam ? `k=${cam.k.toFixed(2)}` : "");
  expect(`[${lang}] honest badge shows camera ×k`, !!cam && !!cam.badge && /camera ×\d+\.\d{2}$/.test(cam.badge), cam?.badge ?? "");
  expect(`[${lang}] dock row rendered below the stage frame`, !!cam && cam.dockRow && cam.dockBelow);

  if (lang === "ar") {
    /* bidi law survives the camera transform */
    const rtlOk = await page.evaluate(() => {
      const nodes = document.querySelectorAll('[role="dialog"] svg.dw-stage-svg text');
      for (const n of nodes) {
        const t = (n.textContent ?? "").trim();
        if (!/[\u0600-\u06FF]/.test(t)) continue;
        if (getComputedStyle(n).direction !== "rtl") return false;
        return true;
      }
      return false;
    });
    expect("[ar] Arabic labels still compute direction:rtl under the camera", rtlOk);
  }
  await ctx.close();
}

/* ---------- 2: phone, unauthored concept → clean fallback ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/?c=dr-gcs&mode=guided&step=1`, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForSelector('[role="dialog"] svg.dw-stage-svg', { timeout: 60_000 });
  await page.waitForTimeout(1600);
  const state = await page.evaluate(() => ({
    cam: !!document.querySelector('[role="dialog"] [data-dw-focus-camera="true"]'),
    badge: !!document.querySelector('[role="dialog"] [data-dw-camera-badge="true"]'),
    dockRow: !!document.querySelector('[role="dialog"] [data-dw-dock-row="true"]'),
  }));
  expect("unauthored concept → camera stays OFF (no guess)", state.cam === false && state.badge === false);
  expect("unauthored concept → dock still below the stage on phone", state.dockRow === true);
  await ctx.close();
}

/* ---------- 3: desktop unchanged ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/?c=py-lists&mode=guided&step=1`, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForSelector('[role="dialog"] svg.dw-stage-svg', { timeout: 60_000 });
  await page.waitForTimeout(1600);
  const state = await page.evaluate(() => ({
    cam: !!document.querySelector('[role="dialog"] [data-dw-focus-camera="true"]'),
    dockRow: !!document.querySelector('[role="dialog"] [data-dw-dock-row="true"]'),
    dockOverlay: !!document.querySelector('[role="dialog"] .absolute.bottom-2.right-2'),
  }));
  expect("desktop → no camera, no dock row", state.cam === false && state.dockRow === false);
  expect("desktop → overlay dock pill intact (Q1.5 law)", state.dockOverlay === true);
  await ctx.close();
}

/* ---------- 5: loop mode → no camera ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/?c=py-lists&mode=loop`, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForSelector('[role="dialog"] svg.dw-stage-svg', { timeout: 60_000 });
  await page.waitForTimeout(1600);
  const cam = await page.evaluate(() => !!document.querySelector('[role="dialog"] [data-dw-focus-camera="true"]'));
  expect("loop mode → no camera (no per-step rects)", cam === false);
  await ctx.close();
}

await browser.close();
console.log(failures === 0 ? "Q4.6 phone composition: PASS" : `Q4.6 phone composition: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
