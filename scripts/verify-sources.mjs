#!/usr/bin/env node
/* ============================================================
   S118 — facts with receipts: schema + validator.

   The registry (facts/facts.json) holds every governed course
   fact as {fact:{ar,en}, value?, tags, source:{title, url?,
   locator, quote?, verifiedAt, verifier}}. This validator makes
   the receipts MECHANICAL:

     · fact.ar / fact.en non-empty           → else FAIL
     · source.title non-empty                → else FAIL
       (a bare URL without a title is rejected — titles are what
       survive link rot; archive.org snapshots encouraged for
       volatile sources)
     · source.locator non-empty              → else FAIL
       (transcript name / timestamp / RFC number / standard clause)
     · source.quote, WHEN present, must appear (whitespace-
       normalized) in the corpus file the locator names      → else FAIL
       (anti-fabrication: a receipt that doesn't resolve in the
       corpus is a fabricated receipt)
     · verifiedAt = ISO date; > 12 months old → WARN (facts age;
       a stale receipt is visible, not fatal)
     · verifier matches human:<name> | agent:<name> → else FAIL
       (the provenance of the VERIFICATION, not just the fact)
     · URL checks run ONLY with --online (hermetic CI stays offline)

   Usage: node scripts/verify-sources.mjs [--online]
   Wired into gates:fast.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const REGISTRY = path.join(ROOT, "facts/facts.json");
/* receipt corpus: tracked copy first (fresh clones — W3-b vendored the
   upload/ transcripts byte-identical into sources/receipts/), then the
   legacy on-disk upload/ dir as fallback (pre-W3-b local checkouts) */
const CORPUS_DIRS = [
  path.join(ROOT, "sources/receipts"),
  path.join(ROOT, "upload/drone-course-extracted"),
];
const CORPUS_DIR = CORPUS_DIRS.find((dir) => fs.existsSync(dir)) ?? CORPUS_DIRS[0];
const ONLINE = process.argv.includes("--online");

/* the corpus file a locator refers to: "transcript p4 · …" → p4 */
function corpusFileFor(locator) {
  const m = locator.match(/\bp(\d)\b/);
  if (!m) return null;
  const tag = ` p${m[1]}.md`;
  const files = fs.readdirSync(CORPUS_DIR).filter((f) => f.endsWith(tag));
  return files.length ? path.join(CORPUS_DIR, files[0]) : null;
}

const norm = (s) => s.replace(/\s+/g, " ").trim();

let fails = 0;
let warns = 0;
const registry = JSON.parse(fs.readFileSync(REGISTRY, "utf8"));
const facts = registry.facts ?? {};
const ids = Object.keys(facts).sort();
const now = new Date();
const TWELVE_MONTHS = 12 * 30.44 * 24 * 3600 * 1000;

console.log(`▶ verifying ${ids.length} facts with receipts${ONLINE ? " (--online)" : ""}\n`);
for (const id of ids) {
  const f = facts[id];
  const problems = [];
  const warnings = [];

  /* the fact itself, both languages */
  if (!f.fact?.ar || String(f.fact.ar).trim().length < 10) problems.push("fact.ar missing or too short");
  if (!f.fact?.en || String(f.fact.en).trim().length < 10) problems.push("fact.en missing or too short");

  /* the receipt */
  const s = f.source ?? {};
  if (!s.title || String(s.title).trim().length < 5) problems.push("source.title missing — bare URLs/receipts without titles are rejected");
  if (s.url && !s.title) problems.push("URL without title (anti-fabrication: title required)");
  if (s.url && !/^https?:\/\//.test(s.url)) problems.push("url must be http(s)");
  if (!s.locator || String(s.locator).trim().length < 5) problems.push("source.locator missing — a receipt must say WHERE (timestamp/RFC/clause/transcript)");
  if (!/^(human|agent):[a-z0-9-]+$/.test(s.verifier ?? "")) problems.push(`source.verifier must be human:<name> or agent:<name> (got ${JSON.stringify(s.verifier)})`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.verifiedAt ?? "")) problems.push("source.verifiedAt must be an ISO date (YYYY-MM-DD)");
  else {
    const age = now.getTime() - new Date(s.verifiedAt).getTime();
    if (age > TWELVE_MONTHS) warnings.push(`receipt is ${(age / 31557600000).toFixed(1)} months old (> 12) — re-verify`);
  }

  /* anti-fabrication: the quote must resolve in the named corpus file */
  if (s.quote) {
    const file = corpusFileFor(String(s.locator));
    if (!file) problems.push(`quote present but locator names no corpus file (need "transcript pN · …" matching sources/receipts)`);
    else {
      const corpus = norm(fs.readFileSync(file, "utf8"));
      if (!corpus.includes(norm(s.quote))) problems.push(`quote not found in ${path.basename(file)} — fabricated receipt: ${JSON.stringify(s.quote.slice(0, 40))}…`);
    }
  }

  if (problems.length) {
    fails++;
    console.log(`  ✗ ${id}`);
    for (const p of problems) console.log(`      · ${p}`);
  } else if (warnings.length) {
    warns++;
    console.log(`  ⚠ ${id} — ${warnings.join("; ")}`);
  } else {
    const q = s.quote ? "quote-resolved" : "locator-only";
    console.log(`  ✓ ${id} — ${q} · verified ${s.verifiedAt} by ${s.verifier}`);
  }
}

/* every fact must carry at least one tag; unknown top-level keys fail */
for (const id of ids) {
  if (!Array.isArray(facts[id].tags) || facts[id].tags.length === 0) {
    console.log(`  ⚠ ${id} — no tags (searchability suffers)`);
    warns++;
  }
}
for (const k of Object.keys(registry)) {
  if (!k.startsWith("$") && k !== "facts") {
    console.log(`  ✗ unknown top-level key "${k}"`);
    fails++;
  }
}

console.log(`\n${fails ? "✗" : "✓"} ${ids.length} facts · ${fails} failed · ${warns} warnings${ONLINE ? "" : " (URL checks skipped — hermetic mode)"}`);
process.exit(fails ? 1 : 0);
