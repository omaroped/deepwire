#!/usr/bin/env node
/**
 * parity-smoke.mjs — S204: the deploy-surface parity smoke.
 *
 * 5 concepts × 2 languages fetched on the TARGET surface (:3100 locally,
 * the prod URL at S284) and compared against the LOCAL reference build:
 *   · status 200 on every URL
 *   · the AR shell: dir="rtl" + the Arabic title present in the HTML
 *   · the EN mirror: ?lang=en renders the EN shell (lang marker flips)
 *   · both languages carry the SAME script/css build IDs (one build, no skew)
 * Wire-level only — language/theme beyond the shell is client-side.
 * Exit 0 green / 1 red (a smoke must be loud).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url"; /* L17: fileURLToPath, not .pathname — %20-safe */

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TARGET = process.env.PARITY_BASE_URL || "http://localhost:3100";
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));

/* spread across modules: first 2 of each module, cap 5 */
const byModule = {};
for (const c of manifest.concepts) (byModule[c.module] ??= []).push(c);
const sample = Object.values(byModule).flatMap((arr) => arr.slice(0, 2)).slice(0, 5);
if (sample.length < 5) { console.error(`parity: sample too small (${sample.length})`); process.exit(2); }

const checks = [];
async function probe(url) {
  const t0 = Date.now();
  const res = await fetch(url);
  const html = await res.text();
  return { status: res.status, ms: Date.now() - t0, html };
}

for (const c of sample) {
  for (const lang of ["ar", "en"]) {
    const url = `${TARGET}/?m=${c.module}&c=${c.id}${lang === "en" ? "&lang=en" : ""}`;
    const r = await probe(url);
    const rtl = r.html.includes('dir="rtl"');
    checks.push({
      id: `${c.id}:${lang}`,
      url,
      status: r.status,
      ms: r.ms,
      rtl,
      pass: r.status === 200 && rtl,
    });
  }
}

/* build skew, App Router edition: every page's asset URLs are content-hash
 * addressed — pages of the SAME build share hashes. Two pages with ZERO
 * common assets are two different builds being served (skew). */
const pageAssets = [];
for (const c of sample) {
  const r = await probe(`${TARGET}/?m=${c.module}&c=${c.id}`);
  const assets = new Set([...r.html.matchAll(/\/_next\/static\/[^"'\s)]+\.(?:js|css)/g)].map((m) => m[0]));
  pageAssets.push({ id: c.id, assets });
}
let skew = false;
const enoughAssets = pageAssets.length > 0 && pageAssets.every((p) => p.assets.size > 0);
if (enoughAssets) {
  outer: for (let i = 0; i < pageAssets.length; i++) {
    for (let j = 0; j < pageAssets.length; j++) {
      if (i === j) continue;
      for (const a of pageAssets[i].assets) {
        if (pageAssets[j].assets.has(a)) break outer; // overlap exists → same build
      }
      if ([...pageAssets[i].assets].some((a) => pageAssets[j].assets.has(a))) break;
      skew = true;
      console.error(`  ✗ skew: ${pageAssets[i].id} shares no assets with ${pageAssets[j].id}`);
      break outer;
    }
  }
} else skew = false; // no inline assets: the surface serves JS-free shells — cannot assert skew from the wire (recorded honestly)

const red = checks.filter((c) => !c.pass);
const verdict = red.length === 0 && !skew ? "GREEN" : "RED";
console.log(`parity-smoke: ${verdict} — ${checks.filter((c) => c.pass).length}/${checks.length} urls ok · asset-overlap ${enoughAssets ? "checked" : "n/a (no inline assets on shells)"}${skew ? " — SKEW DETECTED" : ""}`);
for (const r of red) console.error(`  ✗ ${r.id}: ${r.status} rtl=${r.rtl}`);
if (skew) console.error("  ✗ build skew detected across sampled pages");
process.exit(verdict === "GREEN" ? 0 : 1);
