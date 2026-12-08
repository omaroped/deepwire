/*
 * FINISH-LINE §4 line 33 (w4) — "From the home page, any concept
 * takes at most 2 taps."
 *
 * The law walks ALL 45 concepts from the home page at 390×844 (touch)
 * and 1440×900, in AR and EN — 180 rows — and COUNTS TAPS: every click
 * on a real, visible interactive element the learner must perform to
 * land on the concept's canonical route. Scrolling and typing are not
 * taps. A row FAILS when its cheapest walked path needs 3 or more taps.
 *
 * Paths walked per row (ascending expected taps, first success wins —
 * the recorded count is the cheapest path that actually landed):
 *
 *   390 (phone — the module tabs stay in the drawer, but the glossary
 *        trigger rides the header toggles row at every width since the
 *        FL33 fix; before it the phone glossary path was 3 taps):
 *     drawer row   (2 taps): hamburger → the concept's drawer row
 *                  (DrawerConcepts renders it for every phone-visible
 *                  concept; phone-hidden rows are max-md:hidden).
 *     glossary     (2 taps): the header glossary trigger → the term
 *                  card's open-concept pill.
 *     palette      (3 taps): hamburger → the drawer's search row →
 *                  type the concept name → the concept row.
 *
 *   1440 (desktop — header tabs, cards and the surface triggers are
 *         all visible):
 *     journey card (1 tap): the concept card of the active module.
 *     glossary     (2 taps): header glossary trigger → the pill.
 *     palette      (2 taps): header search trigger → type → the row.
 *
 * Navigation is asserted, not assumed: every row must land on the
 * canonical route /<locale>/<course>/<concept> (localeConceptPath).
 *
 * Harness policy = a11y-chrome / search-nav-browser: shared
 * standalone-server build, real chromium, skip (env, not code) when
 * the browser cannot launch here. Wait discipline is theirs too:
 * domcontentloaded → header → open-tap → dialog visible → settle →
 * tap → waitForURL.
 *
 * Shard env (evidence runs; CI runs the full matrix unsharded):
 *   HOME_TWO_TAPS_VW=390,1440   HOME_TWO_TAPS_LANG=ar,en
 *
 * Run: bun tests/ci/home-two-taps.test.mjs
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import path from "node:path";
import fs from "node:fs";

const repo = path.resolve(import.meta.dirname, "..", "..");
const { CONCEPT_SEEDS, ALL_CONCEPT_IDS } = await import(
  "file://" + path.join(repo, "src/content/seeds.ts")
);
const { localeConceptPath } = await import(
  "file://" + path.join(repo, "src/lib/i18n/locale-path.ts")
);
const { courseOfConcept } = await import(
  "file://" + path.join(repo, "src/content/modules.ts")
);
const { ar: dictAr } = await import("file://" + path.join(repo, "src/lib/i18n/catalog/ar.ts"));
const { en: dictEn } = await import("file://" + path.join(repo, "src/lib/i18n/catalog/en.ts"));

/* the components read useCatalog().ui — the law reads the same .ui tree */
const DICT = { ar: dictAr.ui, en: dictEn.ui };
const VIEWPORTS = {
  "390": { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  "1440": { viewport: { width: 1440, height: 900 } },
};
const VW_SHARD = (process.env.HOME_TWO_TAPS_VW || "390,1440").split(",").filter((v) => VIEWPORTS[v]);
const LANG_SHARD = (process.env.HOME_TWO_TAPS_LANG || "ar,en").split(",").filter((l) => l === "ar" || l === "en");

/* terms seed — the same consent-free learner state search-nav-browser uses */
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try {
   localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))});
 } catch {}`;

let failures = 0;
const rows = [];
const fail = (line) => {
  console.log(line);
  failures++;
};

const titleOf = (id, lang) => (lang === "ar" ? CONCEPT_SEEDS[id].title : CONCEPT_SEEDS[id].titleEn);

/* one tap = one counted click; the walk returns the tap count of the
   cheapest path that actually landed (or the best effort when none did) */
async function walkRow(page, { id, lang, vw, base }) {
  const d = DICT[lang];
  const expectedPath = localeConceptPath(lang, id);
  const title = titleOf(id, lang);
  let taps = 0;

  const landed = async () => {
    try {
      await page.waitForURL((u) => u.pathname === expectedPath, { timeout: 12_000 });
      return new URL(page.url()).pathname === expectedPath;
    } catch {
      return false;
    }
  };
  const click = async (loc) => {
    await loc.first().waitFor({ state: "visible", timeout: 10_000 });
    await loc.first().click({ timeout: 10_000 });
    taps++;
  };
  const home = async () => {
    await page.goto(`${base}/${lang}`, { waitUntil: "domcontentloaded", timeout: 30_000 });
    await page.waitForSelector("header", { timeout: 20_000 });
  };
  const settleSheet = async () => {
    /* the drawer sets aria-modal; the glossary/palette Radix dialogs do
       not — wait on the dialog ROLE, then settle (search-nav-browser
       discipline); the concrete target re-waits after */
    await page.waitForSelector('[role="dialog"]', { state: "visible", timeout: 10_000 });
    await page.waitForTimeout(500);
  };
  const openDrawer = async () => {
    /* the LOGO also carries aria-label=d.nav.home — target the hamburger
       by its Menu glyph, never by the shared label */
    await click(page.locator('header button:has(svg.lucide-menu)').locator("visible=true"));
    await settleSheet();
  };

  if (vw === "390") {
    /* ---- path 1: drawer row (2 taps; phone-visible concepts only) ---- */
    try {
      taps = 0;
      await home();
      await openDrawer();
      /* scoped to the drawer dialog: since the SEO pass the journey cards
         are <a href> to the same lesson URL, so an unscoped match can hit
         the card behind the drawer (two matches → strict-mode miss) */
      const row = page.locator(`[role="dialog"] a[href="${expectedPath}"]`).locator("visible=true");
      if ((await row.count()) > 0) {
        await click(row);
        if (await landed()) return { taps, path: "drawer-row" };
      }
    } catch { /* fall through */ }

    /* ---- path 2: header glossary trigger → term pill (2 taps; the
            trigger is scoped to <header> — the drawer's redundant row
            must never win the match) ---- */
    try {
      taps = 0;
      await home();
      await click(page.locator("header").getByRole("button", { name: d.glossary.open }).locator("visible=true"));
      await settleSheet();
      const pill = page.getByRole("button", { name: `${d.glossary.openConcept}: ${title}` }).locator("visible=true");
      await pill.first().waitFor({ state: "visible", timeout: 10_000 });
      await click(pill);
      if (await landed()) return { taps, path: "glossary" };
    } catch { /* fall through */ }

    /* ---- path 3: drawer → search row → type → concept row (3 taps) ---- */
    try {
      taps = 0;
      await home();
      await openDrawer();
      await click(page.getByRole("button", { name: d.palette.open }).locator("visible=true"));
      await settleSheet();
      const input = page.locator("input").first();
      await input.waitFor({ state: "visible", timeout: 10_000 });
      const focused = await input.evaluate((el) => document.activeElement === el);
      if (!focused) await click(input);
      await input.pressSequentially(title, { delay: 25, timeout: 20_000 });
      await page.waitForTimeout(400);
      const resultRow = page.locator("[cmdk-item]").filter({ hasText: title }).locator("visible=true");
      await click(resultRow);
      if (await landed()) return { taps, path: "palette" };
    } catch { /* fall through */ }

    return { taps, path: "none" };
  }

  /* ---- 1440 ---- */
  /* ---- path 1: journey card (1 tap; the active module's concepts) ---- */
  try {
    taps = 0;
    await home();
    const card = page.getByRole("link", { name: `${d.journey.startLearning}: ${title}` }).locator("visible=true");
    if ((await card.count()) > 0) {
      await click(card);
      if (await landed()) return { taps, path: "card" };
    }
  } catch { /* fall through */ }

  /* ---- path 2: header glossary → term pill (2 taps) ---- */
  try {
    taps = 0;
    await home();
    await click(page.getByRole("button", { name: d.glossary.open }).locator("visible=true"));
    await settleSheet();
    const pill = page.getByRole("button", { name: `${d.glossary.openConcept}: ${title}` }).locator("visible=true");
    await pill.first().waitFor({ state: "visible", timeout: 10_000 });
    await click(pill);
    if (await landed()) return { taps, path: "glossary" };
  } catch { /* fall through */ }

  /* ---- path 3: header search → type → concept row (2 taps) ---- */
  try {
    taps = 0;
    await home();
    await click(page.getByRole("button", { name: d.palette.open }).locator("visible=true"));
    await settleSheet();
    const input = page.locator("input").first();
    await input.waitFor({ state: "visible", timeout: 10_000 });
    const focused = await input.evaluate((el) => document.activeElement === el);
    if (!focused) await click(input);
    await input.pressSequentially(title, { delay: 25, timeout: 20_000 });
    await page.waitForTimeout(400);
    const resultRow = page.locator("[cmdk-item]").filter({ hasText: title }).locator("visible=true");
    await click(resultRow);
    if (await landed()) return { taps, path: "palette" };
  } catch { /* fall through */ }

  return { taps, path: "none" };
}

/* ---------- main ---------- */
const server = await ensureStandaloneServer(repo);
if (!server.up) {
  console.log("✗ the standalone server never came up — environment, not code");
  await server.stop();
  process.exit(1);
}
const browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP home-two-taps (chromium unavailable — environment, not code)");
  await server.stop();
  process.exit(0);
}

try {
  for (const vw of VW_SHARD) {
    const ctx = await browser.newContext({ ...VIEWPORTS[vw], baseURL: server.base });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const lang of LANG_SHARD) {
      for (const id of ALL_CONCEPT_IDS) {
        const seed = CONCEPT_SEEDS[id];
        const course = courseOfConcept(id);
        if (!course || !seed) {
          fail(`✗ ${id}@${lang}:${vw} — no course/seed mapping`);
          continue;
        }
        const r = await walkRow(page, { id, lang, vw, base: server.base });
        const ok = r.path !== "none" && r.taps <= 2;
        rows.push({ id, lang, vw, taps: r.taps, path: r.path, ok });
        console.log(`${ok ? "✓" : "✗"} ${id}@${lang}:${vw} — ${r.taps} tap${r.taps === 1 ? "" : "s"} via ${r.path}`);
        if (!ok) {
          fail(`  row above FAILS the 2-tap limit → ${localeConceptPath(lang, id)}`);
        }
      }
    }
    await ctx.close();
  }
} finally {
  await browser.close();
  await server.stop();
}

const pass = rows.length - failures;
console.log(`\nhome-two-taps: ${rows.length} rows — ${pass} PASS / ${failures} FAIL (limit: 2 taps from the home page, FINISH-LINE §4 line 33)`);
/* the machine-readable row manifest rides next to the law when asked */
if (process.env.HOME_TWO_TAPS_MANIFEST) {
  fs.writeFileSync(process.env.HOME_TWO_TAPS_MANIFEST, JSON.stringify(rows, null, 2) + "\n");
}
process.exit(failures > 0 ? 1 : 0);
