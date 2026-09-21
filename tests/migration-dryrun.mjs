#!/usr/bin/env node
/* ============================================================
   S125 — the store v1→v2 migration DRY RUN (the rehearsal).

   The theme store is the first real version bump (v1 → v2, a
   trivial field addition `migratedFrom` per the ceremony). This
   script rehearses the migration end-to-end against the REAL
   production build, including the import path:

     1. write the committed v1 envelope (the historical bytes) BEFORE
        app code runs — exactly what a v1-era learner's browser holds
     2. boot the app (the v2 store code runs its migrate fn)
     3. assert the round trip: version === 2 · migratedFrom === 1 ·
        theme preserved · zero page errors
     4. write-back check: the learner acts (real toggle) → the
        re-persisted envelope is v2 and carries migratedFrom

   Plus the legacy-corruption companion: a v1 envelope that is
   ALSO hostile (wrong type) must migrate to defaults+provenance,
   never crash.

   Run AFTER a rebuild: bun run build; restart :3100; bun tests/migration-dryrun.mjs
   Exit 0 = round trip clean · exit 1 = any failure.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { launchOptions, contextOptions } from "../scripts/render-env.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const V1_FIXTURE = path.resolve(__dirname, "fixtures/stores/legacy/deepwire-theme-v1.json");

if (!fs.existsSync(V1_FIXTURE)) {
  console.error(`✗ legacy fixture missing: ${V1_FIXTURE}`);
  console.error("  copy tests/fixtures/stores/v1/deepwire-theme-v1.json there BEFORE the re-export.");
  process.exit(1);
}
const v1 = JSON.parse(fs.readFileSync(V1_FIXTURE, "utf8"));

const browser = await chromium.launch(launchOptions());
const ctx = await browser.newContext({ ...contextOptions(), baseURL: BASE_URL });
let failures = 0;

/* ---------- 1–3: the clean round trip ---------- */
{
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript(
    ([k, raw]) => window.localStorage.setItem(k, raw),
    ["deepwire-theme-v1", JSON.stringify(v1)],
  );
  await page.goto(BASE_URL + "/", { waitUntil: "networkidle", timeout: 120000 });
  await page.waitForTimeout(1200);

  const after = await page.evaluate(() => {
    const raw = window.localStorage.getItem("deepwire-theme-v1");
    return raw ? JSON.parse(raw) : null;
  });
  const applied = await page.evaluate(() => document.documentElement.dataset.theme);

  const checks = [
    ["version bumped to 2", after?.version === 2],
    ["migratedFrom records the origin (1)", after?.state?.migratedFrom === 1],
    ["theme value preserved across the migration", after?.state?.theme === v1.state.theme],
    ["visual state actually applied", applied === v1.state.theme],
    ["zero page errors", errors.length === 0],
  ];
  const ok = checks.every(([, ok]) => ok);
  if (ok) console.log("  ✓ clean v1→v2 round trip: " + checks.map(([n]) => n).join(" · "));
  else {
    failures++;
    console.log("  ✗ clean round trip:");
    for (const [n, ok2] of checks) if (!ok2) console.log(`      · FAILED: ${n}`);
  }
  await page.close();
}

/* ---------- 4: the write-back path (learner acts) ---------- */
{
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript(
    ([k, raw]) => window.localStorage.setItem(k, raw),
    ["deepwire-theme-v1", JSON.stringify(v1)],
  );
  await page.goto(BASE_URL + "/", { waitUntil: "networkidle", timeout: 120000 });
  await page.waitForTimeout(800);
  /* a real learner action through the UI (the header theme button) */
  const btn = page.locator('button[aria-label="تبديل السمة"], button[aria-label="Toggle theme"]').first();
  if (await btn.count()) await btn.click().catch(() => {});
  await page.waitForTimeout(600);
  const after = await page.evaluate(() => JSON.parse(window.localStorage.getItem("deepwire-theme-v1") ?? "null"));
  const themeFlipped = after?.state?.theme && after.state.theme !== v1.state.theme;
  if (after?.version === 2 && after?.state?.migratedFrom === 1 && themeFlipped && errors.length === 0)
    console.log(`  ✓ write-back path: learner action re-persisted v2 (theme now ${after.state.theme}, migratedFrom 1)`);
  else {
    failures++;
    console.log(`  ✗ write-back: ${JSON.stringify({ v: after?.version, m: after?.state?.migratedFrom, t: after?.state?.theme, errs: errors.length })}`);
  }
  await page.close();
}

/* ---------- companion: hostile v1 envelope migrates to defaults+provenance ---------- */
{
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript(() => {
    window.localStorage.setItem("deepwire-theme-v1", JSON.stringify({ state: { theme: 42 }, version: 1 }));
  });
  await page.goto(BASE_URL + "/", { waitUntil: "networkidle", timeout: 120000 });
  await page.waitForTimeout(800);
  const after = await page.evaluate(() => JSON.parse(window.localStorage.getItem("deepwire-theme-v1") ?? "null"));
  /* migrate fn receives the hostile state — provenance must still record 1 */
  const migrated = after?.version === 2 && after?.state?.migratedFrom === 1 && errors.length === 0;
  if (migrated) console.log(`  ✓ hostile v1 migrates without crash (provenance kept, theme coerced by the store domain: ${JSON.stringify(after?.state?.theme)})`);
  else {
    failures++;
    console.log(`  ✗ hostile migration: ${JSON.stringify({ v: after?.version, m: after?.state?.migratedFrom, errs: errors.length })}`);
  }
  await page.close();
}

await browser.close();
console.log(`\n${failures ? "✗" : "✓"} migration dry run: ${failures ? failures + " failure(s)" : "round trip clean — the first real migration is rehearsed"}`);
process.exit(failures ? 1 : 0);
