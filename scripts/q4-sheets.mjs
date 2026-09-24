/*
 * Q4 evidence — capture the /proto/phone prototypes (A: portrait, B: camera)
 * and the layout specimen at 390×844 + 1440×900, AR + EN, steps 1–5.
 * Writes PNGs + a visual-truth-style JSON into docs/evidence/Q4.1|Q4.2.
 *
 *   node scripts/q4-sheets.mjs
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT41 = resolve("docs/evidence/Q4.1");
const OUT42 = resolve("docs/evidence/Q4.2");
mkdirSync(OUT41, { recursive: true });
mkdirSync(OUT42, { recursive: true });

const LANGS = ["ar", "en"];
const VPS = [390, 1440];
const STEPS = [1, 2, 3, 4, 5];
/* sandbox drift: the package wants headless_shell-1234, the cache has
 * chromium-1243 — point at the installed binary explicitly */
const EXEC = process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome";
const browser = await chromium.launch({ executablePath: EXEC });
const findings = [];

async function settle(page) {
  await page.waitForTimeout(2400); /* fonts + measurement + spring settle */
}

async function dismissTerms(page) {
  /* the terms banner overlays the bottom of every page — accept it so
     evidence shows the surfaces, not the chrome */
  try {
    const btn = page.locator('[aria-label="إشعار الشروط"] button, [aria-label="terms notice"] button').first();
    await btn.click({ timeout: 2500 });
    await page.waitForTimeout(400);
  } catch {
    /* already dismissed or not shown */
  }
}

for (const vp of VPS) {
  const isPhone = vp <= 500;
  for (const lang of LANGS) {
    const ctx = await browser.newContext({
      viewport: { width: vp, height: isPhone ? 844 : 900 },
      hasTouch: isPhone,
      isMobile: isPhone,
    });
    const page = await ctx.newPage();
    if (lang === "en") {
      await page.addInitScript(() => {
        localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
      });
    }
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60_000 });
    await dismissTerms(page);

    /* ---------- Q4.1: prototypes A and B, steps 1–5 ---------- */
    for (const proto of ["a", "b"]) {
      for (const step of STEPS) {
        const file = `proto-${proto}-${lang}-${vp}-s${step}.png`;
        await page.goto(`${BASE}/proto/phone?proto=${proto}&step=${step}&lang=${lang}`, {
          waitUntil: "networkidle",
          timeout: 60_000,
        });
        await settle(page);
        await page.screenshot({ path: resolve(OUT41, file), fullPage: true });
        /* scroll to the right section for full-page captures */
        if (!isPhone) {
          const sec = await page.$(proto === "a" ? "section:nth-of-type(1)" : "section:nth-of-type(2)");
          if (sec) {
            await sec.scrollIntoViewIfNeeded();
            await settle(page);
            await sec.screenshot({ path: resolve(OUT41, file) });
          }
        }
        console.log(`shot ${file}`);
      }
    }
    /* one side-by-side cell for the ADR (both protos, step 1) */
    {
      const file = `proto-both-${lang}-${vp}.png`;
      await page.goto(`${BASE}/proto/phone?proto=both&step=1&lang=${lang}`, {
        waitUntil: "networkidle",
        timeout: 60_000,
      });
      await settle(page);
      await page.screenshot({ path: resolve(OUT41, file), fullPage: true });
      console.log(`shot ${file}`);
    }

    /* ---------- Q4.2: layout specimen, steps 1–4 ---------- */
    for (const step of [1, 2, 3, 4]) {
      const file = `specimen-${lang}-${vp}-s${step}.png`;
      await page.goto(`${BASE}/proto/phone?proto=specimen&step=${step}&lang=${lang}`, {
        waitUntil: "networkidle",
        timeout: 60_000,
      });
      await settle(page);
      const el = await page.$("svg.dw-stage-svg");
      if (el) {
        await el.screenshot({ path: resolve(OUT42, file) });
        console.log(`shot ${file}`);
      } else {
        findings.push({ file, issue: "no svg.dw-stage-svg found" });
      }
    }

    await ctx.close();
  }
}

await browser.close();
writeFileSync(
  resolve(OUT42, "capture-summary.json"),
  JSON.stringify({ when: new Date().toISOString(), base: BASE, findings }, null, 2)
);
console.log(`done. findings: ${findings.length}`);
