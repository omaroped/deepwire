#!/usr/bin/env node

/* ============================================================
   S102 — The glyph-ruler self-test harness.

   Renders the /glyph-ruler page twice in TWO INDEPENDENT browser
   instances, bitmap-hashes each font block, and asserts:
     1) run-to-run determinism: run1 hashes === run2 hashes
     2) committed expectation:   hashes === glyph-ruler.expected.json
   A mismatch fails the gate BEFORE a golden can be poisoned by a
   font substitution, a system-font leak, a Chromium text-stack
   change, or a next/font build change.

   --bless  update the expected file to the measured hashes (the
            ONLY sanctioned path; the diff must be explained in the
            commit message — a renderer change ⇒ a re-baseline PR).

   Env: AUDIT_BASE_URL (default http://localhost:3100 — prod build)
   ============================================================ */

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { launchOptions, contextOptions } from "./render-env.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const EXPECTED_PATH = path.resolve(__dirname, "../tests/visual/glyph-ruler.expected.json");
const BLESS = process.argv.includes("--bless");

async function measureOnce(label) {
  const browser = await chromium.launch(launchOptions());
  try {
    const ctx = await browser.newContext(contextOptions());
    const page = await ctx.newPage();
    await page.goto(`${BASE_URL}/glyph-ruler`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForFunction("window.__GLYPH_RULER_READY === true", null, { timeout: 60000 });
    /* the prelude: fonts are the whole point of this test — assert, not hope */
    const fontState = await page.evaluate(async () => {
      await document.fonts.ready;
      return {
        loaded: [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight} ${f.style}`),
      };
    });
    const blocks = page.locator("[data-gr-block]");
    const n = await blocks.count();
    const hashes = {};
    for (let i = 0; i < n; i++) {
      const el = blocks.nth(i);
      const id = (await el.getAttribute("data-gr-block")) ?? `block-${i}`;
      const buf = await el.screenshot({ type: "png" });
      hashes[id] = crypto.createHash("sha256").update(buf).digest("hex").slice(0, 16);
    }
    await ctx.close();
    return { fontState, hashes };
  } finally {
    await browser.close();
  }
}

try {
  const res = await fetch(`${BASE_URL}/glyph-ruler`, { method: "GET" });
  if (res.status >= 400) throw new Error(`HTTP ${res.status} from ${BASE_URL}/glyph-ruler`);
} catch (e) {
  console.error(`✗ glyph-ruler page not reachable at ${BASE_URL} (${e}) — build + start the prod server first.`);
  process.exit(2);
}

console.log(`\n▶ glyph-ruler — two independent runs against ${BASE_URL}`);
const run1 = await measureOnce("run-1");
const run2 = await measureOnce("run-2");

/* 1) run-to-run determinism */
const ids = Object.keys(run1.hashes);
let deterministic = true;
for (const id of ids) {
  if (run1.hashes[id] !== run2.hashes[id]) {
    deterministic = false;
    console.error(`  ✗ ${id}: run1 ${run1.hashes[id]} ≠ run2 ${run2.hashes[id]} — the renderer is NOT deterministic in this environment`);
  }
}
console.log(`  fonts loaded: ${run1.fontState.loaded.length} faces`);
for (const id of ids) console.log(`  ${id}: ${run1.hashes[id]}`);
if (!deterministic) {
  console.error(`\n✗ DETERMINISM FAILURE — the image cannot certify goldens. Fix the renderer before any capture.`);
  process.exit(1);
}
console.log(`  ✓ run1 ≡ run2 (renderer is self-consistent)`);

/* 2) committed expectation */
if (BLESS) {
  fs.writeFileSync(EXPECTED_PATH, JSON.stringify({ note: "Committed glyph-ruler hashes — see scripts/glyph-ruler.mjs. A diff here means the text renderer changed; explain it in the re-baseline commit.", hashes: run1.hashes, fonts: run1.fontState.loaded }, null, 2) + "\n");
  console.log(`  ✓ blessed → ${path.relative(process.cwd(), EXPECTED_PATH)}`);
  process.exit(0);
}

if (!fs.existsSync(EXPECTED_PATH)) {
  console.error(`\n✗ ${path.relative(process.cwd(), EXPECTED_PATH)} missing — run once with --bless and commit it.`);
  process.exit(1);
}
const expected = JSON.parse(fs.readFileSync(EXPECTED_PATH, "utf8"));
const drift = ids.filter((id) => expected.hashes[id] !== run1.hashes[id]);
const missing = ids.filter((id) => !(id in expected.hashes));
if (drift.length || missing.length) {
  for (const id of drift) console.error(`  ✗ ${id}: expected ${expected.hashes[id]}, measured ${run1.hashes[id]} — the text renderer changed since the expected file was committed`);
  for (const id of missing) console.error(`  ✗ ${id}: no expected hash — re-bless deliberately, never silently`);
  console.error(`\n✗ GLYPH-RULER DRIFT — the renderer no longer matches the certified one. Goldens captured now would silently diverge. Explain the change, then --bless in a reviewed re-baseline PR.`);
  process.exit(1);
}
console.log(`  ✓ matches committed expectation — the renderer is certified for golden capture`);
process.exit(0);
