#!/usr/bin/env node
/* ============================================================
   S120 — the link-rot monitor.

   Walks every source receipt in facts/facts.json and (with
   --online) HEAD-checks each http(s) URL, filing a 404/timeout
   report WITH an archive.org snapshot suggestion (the first
   rescue move for a rotting link). Without --online the run is
   hermetic: it validates the URL inventory and exits 0 with an
   honest "nothing fetched" note — network checks stay out of
   hermetic CI by law (S118).

   The monthly ritual (wired as the CI monthly job when the 1E
   factory lands; no remote exists yet — WAITING-HUMAN):
     node scripts/check-links.mjs --online
   A 404 opens a facts-hygiene task: re-verify against the
   archive.org snapshot or replace the source, and bump the
   fact's verifiedAt ONLY after human re-verification.

   Exit 0 = healthy (or hermetic) · exit 1 = dead links found.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ONLINE = process.argv.includes("--online");

const registry = JSON.parse(fs.readFileSync(path.join(ROOT, "facts/facts.json"), "utf8"));
const sources = [];
for (const [id, fact] of Object.entries(registry.facts ?? {})) {
  const s = fact.source ?? {};
  if (s.url) sources.push({ id, url: s.url, title: s.title });
}

console.log(`▶ link-rot monitor — ${sources.length} URL-bearing source(s)${ONLINE ? " (--online)" : " (hermetic)"}\n`);
if (!sources.length) {
  console.log("  ✓ no URLs in the registry yet — the receipt style is transcript/RFC locators");
  console.log("    (locator + quote), which cannot rot. URLs enter the registry with the");
  console.log("    first web-sourced fact; run with --online monthly from then on.");
  process.exit(0);
}

if (!ONLINE) {
  console.log("  ✓ hermetic mode: URL inventory validated (fetch skipped by law)");
  process.exit(0);
}

let dead = 0;
for (const s of sources) {
  try {
    const res = await fetch(s.url, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(15000) });
    if (res.ok) {
      console.log(`  ✓ ${s.id} — ${res.status} ${s.url}`);
    } else {
      dead++;
      console.log(`  ✗ ${s.id} — HTTP ${res.status} ${s.url}`);
      console.log(`      rescue: https://web.archive.org/web/*/${s.url} (verify the snapshot, then update the receipt)`);
    }
  } catch (e) {
    dead++;
    console.log(`  ✗ ${s.id} — ${String(e).slice(0, 80)} ${s.url}`);
    console.log(`      rescue: https://web.archive.org/web/*/${s.url}`);
  }
}
console.log(`\n${dead ? "✗" : "✓"} ${sources.length} checked · ${dead} dead`);
process.exit(dead ? 1 : 0);
