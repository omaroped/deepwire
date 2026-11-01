/*
 * FL33 evidence shots (w4) — the header glossary trigger at 360×740
 * (the Director's 11:40 owed item: AR+EN 360 header frames showing the
 * glossary button — the second FINISH-LINE §5 phone size, the width the
 * nat-390/ evidence did not cover).
 *
 * Frames per locale:
 *   fl33-header-<lang>-360.png          — home; the toggles row holds the
 *                                         glossary trigger at 360 (the fix).
 *   fl33-header-glossary-<lang>-360.png — tap 1 (the trigger) opens the
 *                                         glossary dialog at 360.
 *
 * Run: bun scripts/fl33-header-360-shots.mjs   (uses the standalone server)
 */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import path from "node:path";
import fs from "node:fs";

const repo = path.resolve(import.meta.dirname, "..");
const OUT = process.env.OUT || path.join(repo, "docs/evidence/D/FL33/header-360");
fs.mkdirSync(OUT, { recursive: true });

const dicts = {
  ar: (await import("file://" + path.join(repo, "src/lib/i18n/catalog/ar.ts"))).ar.ui,
  en: (await import("file://" + path.join(repo, "src/lib/i18n/catalog/en.ts"))).en.ui,
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const server = await ensureStandaloneServer(repo);
const browser = await launchChromium();
if (!browser) {
  console.log("chromium unavailable");
  process.exit(1);
}

try {
  for (const lang of ["ar", "en"]) {
    const d = dicts[lang];
    const ctx = await browser.newContext({
      viewport: { width: 360, height: 740 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();

    /* frame 1: the home header — the toggles row WITH the glossary trigger */
    await page.goto(`${server.base}/${lang}`, { waitUntil: "domcontentloaded", timeout: 30_000 });
    await page.waitForSelector("header", { timeout: 20_000 });
    await page.waitForTimeout(900);
    const trig = page.locator("header").getByRole("button", { name: d.glossary.open }).locator("visible=true").first();
    await trig.waitFor({ state: "visible", timeout: 10_000 });
    const row = await page.evaluate(() => {
      const header = document.querySelector("header");
      const r = header ? header.getBoundingClientRect() : null;
      return { headerRight: r ? +r.right.toFixed(1) : null, vw: window.innerWidth };
    });
    await page.screenshot({ path: path.join(OUT, `fl33-header-${lang}-360.png`) });

    /* frame 2: tap 1 — the glossary opens at 360 */
    await trig.click({ timeout: 10_000 });
    await page.waitForSelector('[role="dialog"]', { state: "visible", timeout: 10_000 });
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, `fl33-header-glossary-${lang}-360.png`) });
    console.log(`${lang}: trigger visible at 360 (header right ${row.headerRight} / vw ${row.vw}) → glossary open`);
    await ctx.close();
  }
} finally {
  await browser.close();
  await server.stop();
}
console.log("shots →", OUT);
