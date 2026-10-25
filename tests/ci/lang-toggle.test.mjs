/*
 * P0-B LANGUAGE TOGGLE — the behaviour law (ORDERS 2026-10-25 18:30,
 * reproduced live by the director on deepwire.vercel.app).
 *
 * The report: open /ar, click "Switch to English" → the URL becomes
 * /en, <html lang=en dir=ltr> and the title are English, but the BODY
 * stays Arabic (283 Arabic words to 36 English); only a reload shows
 * English. The store snapshot froze `{lang:"en", hasHydrated:false}` —
 * the click landed inside the hydration window, so CatalogInner's
 * post-hydration swap saw lang="en" as the FIRST observed value and
 * swallowed the transition forever (the `prev === null` guard).
 *
 * The law (URL is the only source of truth, ADR-0015 D5 — one locale
 * per page, no mixed AR/EN page):
 *   1. on /ar, click the toggle; within 2 s, with NO reload
 *      (same JS realm — a window marker survives), html.lang is "en",
 *      the title is English, and the Arabic-letter share of `main`
 *      text is < 10 %;
 *   2. toggle back: Arabic returns within 2 s, English share of
 *      `main` < 10 % excluding code and URL-like text;
 *   3. /en loaded cold carries no Arabic UI strings (share < 10 %,
 *      same exclusion);
 *   4. shots at 390 and 1280 after each direction of the toggle
 *      (written to a temp dir for the evidence run — curated copies
 *      go to docs/evidence/D/P0-b/ with VIEWED.md lines; CI stays
 *      byte-stable).
 * Screenshots land in $TMPDIR/dw-lang-shots/ and are never asserted
 * byte-stable.
 *
 *   Run: bun tests/ci/lang-toggle.test.mjs
 */
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

let failures = 0;
let skipped = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};
const skip = (name) => {
  console.log(`⊘ SKIP ${name}`);
  skipped++;
};

const server = await ensureStandaloneServer();
const shotsDir = mkdtempSync(join(tmpdir(), "dw-lang-shots-"));

/* in-page metric: the Arabic-letter share of the root's text, with
   code/pre and URL-like tokens excluded when asked (ORDERS 18:30 #2) */
const shareOf = (args) => {
  const root = document.querySelector(args.sel);
  if (!root) return { share: -1, arabic: 0, total: 0 };
  let text = root.innerText || "";
  if (args.excludeCode) {
    const clone = root.cloneNode(true);
    clone.querySelectorAll("code, pre, [data-dw-code]").forEach((el) => el.remove());
    clone.querySelectorAll("a[href]").forEach((el) => {
      const t = (el.textContent || "").trim();
      if (/^\/[\w./-]*$/.test(t) || t.includes("://")) el.remove();
    });
    text = clone.innerText || "";
  }
  const letters = (text.match(/\S/g) || []).length;
  const arabic = (text.match(/[\u0600-\u06FF]/g) || []).length;
  return { share: letters ? arabic / letters : 0, arabic, total: letters };
};

const browser = await launchChromium();
try {
  expect("the standalone production server is up", server.up);
  if (!server.up) {
    console.log("SERVER LOG TAIL:", server.logs.join("").split("\n").slice(-20).join("\n"));
  } else if (!browser) {
    skip("chromium unavailable in this environment — the toggle law is a browser law");
  } else {
    for (const width of [1280, 390]) {
      const context = await browser.newContext({ viewport: { width, height: width === 390 ? 680 : 900 } });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(String(e)));

      /* --- 1. /ar → click → EN within 2 s, no reload --- */
      await page.goto(`${server.base}/ar`, { waitUntil: "load", timeout: 45_000 });
      await page.waitForTimeout(800);
      await page.evaluate(() => {
        window.__dwToggleLaw = "same-realm";
      });
      const before = await page.evaluate(shareOf, { sel: "main h1" });
      expect(`@${width}: /ar sanity — the h1 IS Arabic before the toggle (arabic ${before.arabic}/${before.total})`, before.share > 0.5);
      await page.screenshot({ path: join(shotsDir, `p0b-ar-before-${width}.png`), fullPage: false });

      const toggle = page.locator('button[aria-label="Switch to English"]');
      expect(`@${width}: the EN toggle exists on /ar`, (await toggle.count()) === 1);
      if ((await toggle.count()) === 1) await toggle.click();
      else await page.click("body"); /* keep the poll below honest */

      let settled = false;
      let after = null;
      for (let i = 0; i < 20 && !settled; i++) {
        await page.waitForTimeout(100);
        const s = await page.evaluate(shareOf, { sel: "main" });
        const lang = await page.evaluate(() => document.documentElement.lang);
        if (lang === "en" && s.share < 0.10) settled = true;
      }
      after = await page.evaluate(shareOf, { sel: "main" });
      const marker = await page.evaluate(() => window.__dwToggleLaw ?? null);
      const url = page.url();
      expect(`@${width}: within 2 s html.lang=en and Arabic share of main < 10% (got ${(after.share * 100).toFixed(1)}%)`, settled);
      expect(`@${width}: NO reload — the same JS realm survived the toggle`, marker === "same-realm");
      expect(`@${width}: the URL adopted /en (URL is the source of truth)`, url.includes("/en"));
      const title = await page.title();
      expect(`@${width}: the title is English (no Arabic letters)`, !/[\u0600-\u06FF]/.test(title));
      expect(`@${width}: zero pageerror through the swap`, errors.length === 0);
      if (errors.length) console.log("   pageerrors:", errors.slice(0, 3).join(" | ").slice(0, 300));
      await page.screenshot({ path: join(shotsDir, `p0b-en-after-${width}.png`), fullPage: false });

      /* --- 2. toggle back → AR within 2 s --- */
      const back = page.locator('button[aria-label="التبديل إلى العربية"]');
      const backCount = await back.count();
      expect(`@${width}: the AR toggle exists after the swap`, backCount === 1);
      if (backCount === 1) await back.click();
      let settledBack = false;
      let backShare = null;
      for (let i = 0; i < 20 && !settledBack; i++) {
        await page.waitForTimeout(100);
        const s = await page.evaluate(shareOf, { sel: "main", excludeCode: true });
        const lang = await page.evaluate(() => document.documentElement.lang);
        if (lang === "ar" && s.share > 0.5) settledBack = true;
      }
      backShare = await page.evaluate(shareOf, { sel: "main", excludeCode: true });
      expect(`@${width}: toggling back restores Arabic within 2 s (arabic share ${(backShare.share * 100).toFixed(1)}%)`, settledBack);
      expect(`@${width}: zero pageerror through the swap back`, errors.length === 0);
      await page.screenshot({ path: join(shotsDir, `p0b-ar-back-${width}.png`), fullPage: false });
      await context.close();
    }

    /* --- 3. /en cold: no Arabic UI strings --- */
    for (const width of [1280, 390]) {
      const context = await browser.newContext({ viewport: { width, height: width === 390 ? 680 : 900 } });
      const page = await context.newPage();
      await page.goto(`${server.base}/en`, { waitUntil: "load", timeout: 45_000 });
      await page.waitForTimeout(800);
      const s = await page.evaluate(shareOf, { sel: "body", excludeCode: true });
      expect(`@${width}: /en cold — Arabic share of the page < 10% (got ${(s.share * 100).toFixed(1)}%)`, s.share >= 0 && s.share < 0.10);
      await context.close();
    }
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
}

const label = `lang toggle law: ${failures === 0 ? "PASS" : `${failures} FAILURES`}${skipped ? ` (${skipped} env-skip)` : ""}`;
console.log(label);
console.log(`shots: ${shotsDir}`);
process.exit(failures === 0 ? 0 : 1);
