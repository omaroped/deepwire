#!/usr/bin/env node

/* ============================================================
   Step 8 — deterministic scene/loop screenshot harness.
   Uses the /audit probe route (single scene mount, zero chrome)
   with SMIL phase-freezing for loop captures:
     - guided: /audit?scene=X&mode=guided&step=N&stepT=T
     - loop:   /audit?scene=X&mode=loop  → pauseAnimations()
               + setCurrentTime(phase) before the shot
   Theme injected via localStorage (store-version law: version 1).
   Usage:
     node scripts/shot8.mjs --scenes=ip-address,rb-origins \
       --themes=paper,terminal --lang=ar --steps=2 --phase=0.35
   ============================================================ */

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const argv = process.argv.slice(2);
const flag = (n) => argv.find((a) => a.startsWith(`--${n}=`));
const val = (n, d) => (flag(n) ? flag(n).split("=").slice(1).join("=") : d);

const SCENES = val("scenes", "ip-address").split(",").map((s) => s.trim()).filter(Boolean);
const THEMES = val("themes", "paper,terminal").split(",").filter(Boolean);
const LANG = val("lang", "ar");
const STEP = Number(val("steps", "2"));
const STEPT = Number(val("stepT", "1"));
const PHASE = Number(val("phase", "0.35"));
const BASE = process.env.SHOT_BASE_URL || "http://localhost:3100";
const OUT = val("out", "tests/visual/shots8");

fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 } });
const page = await ctx.newPage();

await page.addInitScript(
  ({ theme, lang }) => {
    localStorage.setItem("deepwire-theme-v1", JSON.stringify({ state: { theme }, version: 1 }));
    localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang }, version: 1 }));
  },
  { theme: THEMES[0], lang: LANG }
);

async function setTheme(theme) {
  await page.evaluate((t) => {
    localStorage.setItem("deepwire-theme-v1", JSON.stringify({ state: { theme: t }, version: 1 }));
    document.documentElement.setAttribute("data-theme", t);
  }, theme);
}

for (const scene of SCENES) {
  for (const theme of THEMES) {
    /* guided */
    const gUrl = `${BASE}/audit?scene=${scene}&lang=${LANG}&mode=guided&step=${STEP}&stepT=${STEPT}`;
    await page.goto(gUrl, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
    await setTheme(theme);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(700);
    /* element shot: exact crop to the scene svg — no page void */
    const gSvg = page.locator("[data-audit-root] > svg");
    await gSvg.screenshot({ path: path.join(OUT, `${scene}-guided-${theme}.png`) });

    /* loop, phase-frozen */
    const lUrl = `${BASE}/audit?scene=${scene}&lang=${LANG}&mode=loop`;
    await page.goto(lUrl, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
    await setTheme(theme);
    await page.evaluate((ph) => {
      const stage = document.querySelector("[data-audit-root] > svg");
      if (stage && stage.pauseAnimations) {
        stage.pauseAnimations();
        stage.setCurrentTime(ph);
      }
    }, PHASE);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    const lSvg = page.locator("[data-audit-root] > svg");
    await lSvg.screenshot({ path: path.join(OUT, `${scene}-loop-${theme}.png`) });
    console.log(`✓ ${scene} ${theme} (guided step ${STEP} @${STEPT}, loop @${PHASE})`);
  }
}

await browser.close();
console.log(`\nshots → ${OUT}`);
