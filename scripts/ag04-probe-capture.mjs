#!/usr/bin/env node
/* AG04 sweep helper: capture rb-perception audit-probe states
   (5 steps x AR/EN x stepT 0/1) + a mobile-width shot. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";

const out = "/home/z/my-project/upload/peers/sweep/p01-ag04/probe";
mkdirSync(out, { recursive: true });
const BASE = "http://localhost:3000";
const id = "rb-perception";

const browser = await chromium.launch();

async function shot(qs, file, w = 1000, h = 620) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/audit?scene=${id}&${qs}`, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForFunction(() => window.__AUDIT_MOUNTED === true, null, { timeout: 15000 });
    await page.waitForTimeout(600);
    const el = page.locator("svg").first();
    await el.screenshot({ path: path.join(out, file) });
    console.log("ok", file);
  } catch (e) {
    console.log("FAIL", file, String(e).slice(0, 160));
  }
  await ctx.close();
}

for (const lang of ["en", "ar"]) {
  for (let step = 0; step < 5; step++) {
    await shot(`lang=${lang}&mode=guided&step=${step}&stepT=0`, `${id}-${lang}-s${step}-t0.png`);
    await shot(`lang=${lang}&mode=guided&step=${step}&stepT=1`, `${id}-${lang}-s${step}-t1.png`);
  }
}
/* mobile-width sanity (probe renders 960 svg; page at 390 shows scroll) */
await shot("lang=ar&mode=guided&step=0&stepT=1", `${id}-ar-s0-mobile.png`, 390, 700);
await shot("lang=en&mode=guided&step=1&stepT=1", `${id}-en-s1-mobile.png`, 390, 700);
await browser.close();
console.log("done", id);
