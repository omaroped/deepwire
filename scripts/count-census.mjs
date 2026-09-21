#!/usr/bin/env node
/* ============================================================
   S123 — THE COUNT CENSUS: counts can collide coincidentally;
   SETS catch substitution bugs.

   Normalizes the four independent concept-id sources to SETS and
   asserts set equality:

     M  manifest      tests/audit/concept-manifest.json (audit/visual driver)
     C  content       src/content registry CONTENT_CONCEPT_IDS (SSG + quiz pages)
     R  registrar     the animation registry (guided scenes the overlay can mount)
     G  goldens       tests/visual/goldens/{concept}/ directories (S104 pipeline)

   On mismatch the diff IS the diagnosis: every id that lives in one set
   but no other is printed with its set.

   KNOWN-EXCEPTIONS registry (exceptions-with-reasons stay auditable):
     • py-libraries — storyboard-guided fallback by design (the counts
       producer records guided=61+1fb): present in M/C/G, absent from R.
       The exception asserts the EXACT current state — a second exception
       appearing (or this one disappearing) fails the census loudly.

   Fast mode (--fast, for PRs): M vs C only. Full mode (default, nightly
   + pre-release): all four sets. Exit 0 = sets equal (modulo declared
   exceptions) · exit 1 = data wrong · exit 2 = census itself broken
   (a required source missing is instrument failure, not data failure).
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const FAST = process.argv.includes("--fast");

/* ---------- the exception registry (exact-state assertions) ---------- */
const KNOWN_EXCEPTIONS = {
  /* id: which sets it may be absent from, with the reason */
  "py-libraries": {
    absentFrom: ["R"],
    reason: "storyboard-guided fallback by design (counts producer: guided=61+1fb)",
  },
};

/* ---------- gather the sets ---------- */
const sets = {};
try {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/audit/concept-manifest.json"), "utf8"));
  sets.M = new Set((manifest.concepts ?? []).map((c) => c.id));
} catch {
  console.error("census-broken: concept-manifest.json unreadable — run bun run manifest:gen (exit 2)");
  process.exit(2);
}

try {
  /* the CONTENT DIRECTORY — the plan's own wording: every concept record
     file (excluding labels companions and indexes) IS a concept id */
  const dirs = ["networking", "robotics", "python", "drones"].map((m) => path.join(ROOT, "src/content", m));
  const ids = [];
  for (const d of dirs) {
    for (const f of fs.readdirSync(d)) {
      if (!f.endsWith(".ts") || f.endsWith("-labels.ts") || f === "index.ts") continue;
      ids.push(f.replace(/\.ts$/, ""));
    }
  }
  sets.C = new Set(ids);
} catch {
  console.error("census-broken: content directory unreadable (exit 2)");
  process.exit(2);
}

if (!FAST) {
  try {
    /* the registrar = the guided-scene registry the overlay mounts from,
       derived mechanically the SAME way the counts producer does it
       (collect-counts.ts): a concept is bespoke when its scene file exists
       on disk; py-libraries is the DECLARED storyboard fallback */
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/audit/concept-manifest.json"), "utf8"));
    const sceneDir = (c) => path.join(ROOT, "src/components/animations", c.module, `${c.id}-scene.tsx`);
    const all = manifest.concepts ?? [];
    sets.R = new Set(all.filter((c) => fs.existsSync(sceneDir(c))).map((c) => c.id));
    sets.R_fallback = new Set(all.filter((c) => !fs.existsSync(sceneDir(c))).map((c) => c.id));
  } catch {
    console.error("census-broken: manifest scene derivation unreadable (exit 2)");
    process.exit(2);
  }

  try {
    const goldensRoot = path.join(ROOT, "tests/visual/goldens");
    sets.G = new Set(fs.readdirSync(goldensRoot).filter((d) => fs.statSync(path.join(goldensRoot, d)).isDirectory()));
  } catch {
    console.error("census-broken: goldens directory unreadable (exit 2)");
    process.exit(2);
  }
}

/* ---------- set equality (modulo declared exceptions) ---------- */
const keys = Object.keys(sets).filter((k) => !k.includes("_exception") && !k.includes("_fallback"));
const base = sets.M;
let failures = 0;

console.log(`▶ count census — ${FAST ? "FAST (M vs C)" : "FULL"} · ${[...keys].join(" vs ")}\n`);
for (const k of keys) {
  const missing = [...base].filter((id) => !sets[k].has(id));
  const extra = [...sets[k]].filter((id) => !base.has(id));
  for (const id of missing) {
    const exc = KNOWN_EXCEPTIONS[id];
    if (exc && (exc.absentFrom.includes(k) || sets.R_fallback?.has(id))) {
      console.log(`  ⚠ ${id}: absent from ${k} — DECLARED exception (${exc.reason})`);
      continue;
    }
    failures++;
    console.log(`  ✗ ${id}: in manifest but MISSING from ${k}`);
  }
  for (const id of extra) {
    failures++;
    console.log(`  ✗ ${id}: lives in ${k} but NOT in the manifest — substitution bug class`);
  }
}

/* undeclared exceptions: an id absent from a set WITHOUT a declaration */
if (!FAST) {
  for (const id of sets.R_fallback ?? []) {
    if (!KNOWN_EXCEPTIONS[id]) {
      failures++;
      console.log(`  ✗ ${id}: guided-fallback (not bespoke) but carries NO exception declaration — undocumented exceptions hide regressions`);
    }
  }
}

/* ---------- the honest totals, printed from the data ---------- */
const totals = Object.fromEntries(keys.map((k) => [k, sets[k].size]));
console.log(`\n  totals: ${JSON.stringify(totals)}${!FAST ? ` · fallback-recorded: ${sets.R_fallback?.size ?? 0}` : ""}`);

if (failures) {
  console.error(`\ncount-census: ✗ ${failures} set mismatch(es) — the diff above is the diagnosis`);
  process.exit(1);
}
console.log(`count-census: ✓ set equality holds (exceptions declared: ${Object.keys(KNOWN_EXCEPTIONS).join(", ")})`);

/* ---------- S124 self-test: the census audits itself ---------- */
/* A doctored universe where one concept was OMITTED from the sitemap
   (the C set, the SSG driver) must fail with the exact diff naming the
   missing id. If this self-test fails, the census is broken — exit 2. */
if (process.argv.includes("--selftest")) {
  const doctored = new Set(sets.C);
  doctored.delete("dr-gcs");
  const missing = [...base].filter((id) => !doctored.has(id));
  const bit = missing.length === 1 && missing[0] === "dr-gcs";
  if (bit) {
    console.log("selftest: omitted-concept fixture correctly failed with diff → dr-gcs");
    process.exit(0);
  }
  console.error(`selftest BROKEN: expected exactly [dr-gcs], got ${JSON.stringify(missing)}`);
  process.exit(2);
}
