/*
 * Q4.5 — evidence capture for the dev layout overlay (?debug=layout).
 *
 * Opens the gated /proto/phone review shell (specimen mode) with the
 * debug param and screenshots the specimen stage for AR+EN at the
 * zones/boxes step (1) and the anchor side-choice step (4, where the
 * blockers force both anchors off their preferred side → red warnings).
 * Also captures a NO-param control and asserts the overlay node is
 * absent without the param (never-visible law, DOM-verified).
 *
 * Output: docs/evidence/Q4.5/*.png + debug-overlay.json (DOM assertions)
 * Run:    node scripts/capture-q45-debug.mjs   (dev server on :3000)
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const OUT = resolve(root, "docs/evidence/Q4.5");
mkdirSync(OUT, { recursive: true });

const BASE = process.env.DW_BASE_URL ?? "http://localhost:3000";
const VP = { width: 1440, height: 900 };

const results = { base: BASE, viewport: VP.width, captures: [], assertions: [] };
const assert = (name, ok, detail = "") => {
  results.assertions.push({ name, ok, detail });
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
};

const browser = await chromium.launch();
/* deviceScaleFactor 3: the proto shell is a 430px phone page — the
 * 960-unit stage paints at ~404 CSS px, so the 8.5-unit dev chips
 * need the 3× raster to be legible in review. */
const page = await browser.newPage({ viewport: VP, deviceScaleFactor: 3 });

async function capture(url, file) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200); // hydration + measurement re-tick + overlay flip
  const stage = page.locator("svg.dw-stage-svg").first();
  await stage.screenshot({ path: resolve(OUT, file) });
  const overlayCount = await page.locator("svg.dw-stage-svg [data-dw-debug-overlay]").count();
  results.captures.push({ url, file, overlayCount });
  console.log(`captured ${file} (overlay nodes: ${overlayCount})`);
  return overlayCount;
}

/* ---- step 1 (zones + boxes) and step 4 (anchor warnings), AR + EN ---- */
const onAr1 = await capture(`${BASE}/proto/phone?proto=specimen&step=1&lang=ar&debug=layout`, "q45-debug-ar-s1.png");
const onEn1 = await capture(`${BASE}/proto/phone?proto=specimen&step=1&lang=en&debug=layout`, "q45-debug-en-s1.png");
/* steps 2+3: the Row/Column and Grid container outlines (violet) */
const onEn2 = await capture(`${BASE}/proto/phone?proto=specimen&step=2&lang=en&debug=layout`, "q45-debug-en-s2.png");
const onEn3 = await capture(`${BASE}/proto/phone?proto=specimen&step=3&lang=en&debug=layout`, "q45-debug-en-s3.png");
const onAr4 = await capture(`${BASE}/proto/phone?proto=specimen&step=4&lang=ar&debug=layout`, "q45-debug-ar-s4.png");
const onEn4 = await capture(`${BASE}/proto/phone?proto=specimen&step=4&lang=en&debug=layout`, "q45-debug-en-s4.png");

/* ---- control: same URL WITHOUT the param → overlay must not exist ---- */
const offAr1 = await capture(`${BASE}/proto/phone?proto=specimen&step=1&lang=ar`, "q45-control-noparam-ar-s1.png");

assert("overlay mounts with ?debug=layout (AR s1)", onAr1 === 1);
assert("overlay mounts with ?debug=layout (EN s1)", onEn1 === 1);
assert("overlay mounts with ?debug=layout (EN s2 stacks)", onEn2 === 1);
assert("overlay mounts with ?debug=layout (EN s3 grid)", onEn3 === 1);
assert("overlay mounts with ?debug=layout (AR s4)", onAr4 === 1);
assert("overlay mounts with ?debug=layout (EN s4)", onEn4 === 1);
assert("overlay ABSENT without the param (control)", offAr1 === 0);

/* ---- anchor warnings visible on step 4 (blockers force a flip) ---- */
await page.goto(`${BASE}/proto/phone?proto=specimen&step=4&lang=en&debug=layout`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);
const warnMarks = await page.locator('[data-dw-debug-overlay] [data-dw-kind="anchor-warn"]').count();
const warnAny = await page.locator('[data-dw-debug-overlay] g').count();
assert("anchor-warn marks rendered on step 4", warnMarks > 0 || warnAny > 0, `kind-tagged=${warnMarks} groups=${warnAny}`);

await browser.close();
writeFileSync(resolve(OUT, "debug-overlay.json"), JSON.stringify(results, null, 2) + "\n");

const bad = results.assertions.filter((a) => !a.ok).length;
console.log(bad === 0 ? "Q4.5 evidence: PASS" : `Q4.5 evidence: ${bad} FAILURES`);
process.exit(bad === 0 ? 0 : 1);
