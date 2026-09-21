#!/usr/bin/env node
/* ============================================================
   S116 — the store-migration harness.

   For every fixture in tests/fixtures/stores/v1/:
     1. DEEP-EQUAL   — the rehydrated store state equals the
                       expected snapshot (fixture values survive
                       rehydration, keyed field by field)
     2. PRESERVATION — every value the fixture carried is still
                       reachable after boot (nothing silently
                       dropped by a merge/partialize change)
     3. ZERO ERRORS  — no console errors / page errors during
                       boot (the nastiest failure is the silent
                       one: migration crashes, defaults load,
                       everything forgotten — the app looks fine)

   Mechanics: Playwright addInitScript writes the fixture into
   localStorage BEFORE any app code runs, then the app boots and
   the harness reads back the store envelopes the persist
   middleware re-writes, comparing state bodies deep-equal.

   The job triggers on src/stores/** PRs (CI wiring lands with
   the 1E factory); locally: node tests/store-migration.mjs

   Exit 0 = all fixtures pass · exit 1 = any failure.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { launchOptions, contextOptions } from "../scripts/render-env.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";
/* DW_FIXTURES_OVERRIDE exists for the S117 meta-test only — it runs the real
   harness against a scratch fixture dir to prove the harness can FAIL */
const FIXTURES = process.env.DW_FIXTURES_OVERRIDE
  ? path.resolve(process.env.DW_FIXTURES_OVERRIDE)
  : path.resolve(__dirname, "fixtures/stores/v1");

/* deep-equal that reports the exact path of the first divergence */
function deepEqual(a, b, pathSoFar = "") {
  if (a === b) return null;
  if (typeof a !== typeof b || a === null || b === null || Array.isArray(a) !== Array.isArray(b))
    return `${pathSoFar}: ${JSON.stringify(a)} !== ${JSON.stringify(b)}`;
  if (typeof a === "object") {
    const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
    for (const k of keys) {
      const bad = deepEqual(a[k], b[k], pathSoFar ? `${pathSoFar}.${k}` : k);
      if (bad) return bad;
    }
    return null;
  }
  return `${pathSoFar}: ${JSON.stringify(a)} !== ${JSON.stringify(b)}`;
}

const files = fs.existsSync(FIXTURES)
  ? fs.readdirSync(FIXTURES).filter((f) => f.endsWith(".json")).sort()
  : [];
if (!files.length) {
  console.error("✗ no fixtures in tests/fixtures/stores/v1 — run scripts/export-store-fixtures.mjs first");
  process.exit(1);
}

const browser = await chromium.launch(launchOptions());
const ctx = await browser.newContext({ ...contextOptions(), baseURL: BASE_URL });
let failed = 0;
const rows = [];

for (const file of files) {
  const key = path.basename(file, ".json");
  const fixture = JSON.parse(fs.readFileSync(path.join(FIXTURES, file), "utf8"));
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push("console: " + m.text());
  });

  /* write the fixture BEFORE app code runs — the migration moment */
  await page.addInitScript(
    ([k, raw]) => {
      window.localStorage.setItem(k, raw);
    },
    [key, JSON.stringify(fixture)],
  );

  await page.goto(BASE_URL + "/", { waitUntil: "networkidle", timeout: 120000 });
  await page.waitForTimeout(1500); // rehydration + first persist-back settle

  /* read back the envelope the app persisted after rehydration */
  const after = await page.evaluate((k) => {
    const raw = window.localStorage.getItem(k);
    return raw ? JSON.parse(raw) : null;
  }, key);

  /* ---- assertion 3 (zero errors) is collected throughout ---- */
  const errFailures = errors.filter(
    (e) => !e.includes("favicon") && !e.includes("net::") // noise classes, documented
  );

  let deepFail = null;
  let preserveFail = null;
  if (!after) {
    deepFail = "store envelope absent after boot — rehydration never persisted back";
    preserveFail = "nothing to preserve — same root cause";
  } else {
    /* ---- assertion 1: deep-equal on the STATE body ---- */
    deepFail = deepEqual(fixture.state, after.state, "state");
    /* ---- assertion 2: preservation — every fixture field reachable with the
            same value (subset check; the store may ADD fields, never lose) ---- */
    const lost = [];
    const walk = (fx, ac, p) => {
      for (const k of Object.keys(fx)) {
        const fp = p ? `${p}.${k}` : k;
        if (!(k in (ac ?? {}))) lost.push(`${fp} (dropped)`);
        else if (typeof fx[k] === "object" && fx[k] !== null) walk(fx[k], ac[k], fp);
        else if (JSON.stringify(fx[k]) !== JSON.stringify(ac[k])) lost.push(`${fp} (${JSON.stringify(fx[k])} → ${JSON.stringify(ac[k])})`);
      }
    };
    walk(fixture.state, after.state, "");
    if (lost.length) preserveFail = lost.join("; ");
    /* version must survive untouched — a bump without a migrator is the
       classic "everything forgotten" trap */
    if (after.version !== fixture.version) preserveFail = (preserveFail ? preserveFail + "; " : "") + `version ${fixture.version} → ${after.version}`;
  }

  const ok = !deepFail && !preserveFail && errFailures.length === 0;
  rows.push({ key, ok, deepFail, preserveFail, errors: errFailures });
  if (ok) console.log(`  ✓ ${key} — deep-equal · preserved · 0 errors`);
  else {
    failed++;
    console.log(`  ✗ ${key}`);
    if (deepFail) console.log(`      deep-equal:   ${deepFail}`);
    if (preserveFail) console.log(`      preservation: ${preserveFail}`);
    for (const e of errFailures.slice(0, 5)) console.log(`      error:        ${e}`);
  }
  await page.close();
}

await browser.close();
console.log(`\n${rows.filter((r) => r.ok).length}/${rows.length} fixtures pass the migration harness`);
process.exit(failed ? 1 : 0);
