/*
 * FL33 evidence shots (w4) — the nat@390 two-tap path, before/after.
 *
 * MODE=after  — the fixed tree: the header glossary trigger visible at
 *               390 → tap 1 opens the glossary → tap 2 (the nat term
 *               card's open-concept pill) lands on /<locale>/networking/nat.
 * MODE=before — the red-birth tree (git-stash the header fix first):
 *               the toggles row has NO glossary trigger; the drawer
 *               carries it (tap 2 of 3) and nat's drawer row is
 *               max-md:hidden (phoneHidden) — the 3-tap state.
 *
 * Env: MODE=after|before  OUT=<dir>  (default docs/evidence/D/FL33/nat-390/<mode>)
 * Run from the repo root with the standalone server harness:
 *   PLAYWRIGHT_BROWSERS_PATH=... MODE=after bun scripts/fl33-nat-shots.mjs
 */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import path from "node:path";
import fs from "node:fs";

const repo = path.resolve(import.meta.dirname, "..");
const MODE = process.env.MODE || "after";
const OUT = process.env.OUT || path.join(repo, "docs/evidence/D/FL33/nat-390", MODE);
fs.mkdirSync(OUT, { recursive: true });

const { localeConceptPath } = await import("file://" + path.join(repo, "src/lib/i18n/locale-path.ts"));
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

const natTitle = (lang) =>
  lang === "ar" ? "ترجمة عناوين الشبكة NAT" : "Network Address Translation";

try {
  for (const lang of ["ar", "en"]) {
    const d = dicts[lang];
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();

    /* ---- frame 1: the home page toggles row ---- */
    await page.goto(`${server.base}/${lang}`, { waitUntil: "domcontentloaded", timeout: 30_000 });
    await page.waitForSelector("header", { timeout: 20_000 });
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(OUT, `fl33-nat-home-${lang}-390.png`) });

    if (MODE === "after") {
      /* tap 1: the header glossary trigger */
      await page.locator("header").getByRole("button", { name: d.glossary.open }).locator("visible=true").first().click({ timeout: 10_000 });
      await page.waitForSelector('[role="dialog"]', { state: "visible", timeout: 10_000 });
      await page.waitForTimeout(700);
      /* bring nat's term card into view — scrolling is not a tap */
      const pill = page.getByRole("button", { name: `${d.glossary.openConcept}: ${natTitle(lang)}` }).locator("visible=true");
      await pill.first().waitFor({ state: "visible", timeout: 10_000 });
      await pill.first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT, `fl33-nat-glossary-${lang}-390.png`) });
      /* tap 2: the pill → the canonical nat route */
      await pill.first().click({ timeout: 10_000 });
      await page.waitForURL(`**${localeConceptPath(lang, "nat")}`, { timeout: 15_000 });
      await page.waitForTimeout(1500);
      await page.screenshot({ path: path.join(OUT, `fl33-nat-landed-${lang}-390.png`) });
      console.log(`after ${lang}: home / glossary / landed → ${page.url()}`);
    } else {
      /* the red-birth state: open the drawer — the only glossary access */
      await page.locator("header button:has(svg.lucide-menu)").locator("visible=true").first().click({ timeout: 10_000 });
      await page.waitForSelector('[role="dialog"]', { state: "visible", timeout: 10_000 });
      await page.waitForTimeout(700);
      const drawerGlossary = page.getByRole("button", { name: d.glossary.open }).locator("visible=true");
      await drawerGlossary.first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(OUT, `fl33-nat-drawer-${lang}-390.png`) });
      /* tap 2 of 3: the drawer's glossary row → the dialog opens */
      await drawerGlossary.first().click({ timeout: 10_000 });
      await page.waitForTimeout(900);
      const pill = page.getByRole("button", { name: `${d.glossary.openConcept}: ${natTitle(lang)}` }).locator("visible=true");
      await pill.first().waitFor({ state: "visible", timeout: 10_000 });
      await pill.first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT, `fl33-nat-glossary-${lang}-390.png`) });
      console.log(`before ${lang}: home / drawer / glossary (3rd tap pending)`);
    }
    await ctx.close();
  }
} finally {
  await browser.close();
  await server.stop();
}
console.log("shots →", OUT);
