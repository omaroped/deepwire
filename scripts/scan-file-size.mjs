#!/usr/bin/env node
/* ============================================================
   OPT-W6 — file-size ratchet (Q8.2 enforcement)
   Per-file budget = max(400, baseline lines). New/unknown files
   get the hard 400 cap. Baseline frozen at the Q8.2 split wave:
   bespoke scenes are content-like (one concept per file) and are
   grandfathered at their measured size; they may SHRINK freely
   but never grow. Data/generated dirs are exempt outright.
   Run: node scripts/scan-file-size.mjs
   Regen baseline: node scripts/scan-file-size.mjs --update
   ============================================================ */
import fs from "node:fs";
import path from "node:path";

const REPO = path.resolve(import.meta.dirname, "..");
const LIMIT = 400;
const BASELINE = path.join(REPO, "scripts", "file-size-baseline.json");

const EXEMPT_DIRS = [
  "src/generated/",       // machine-owned (gen:registry)
  "src/content/",         // data records (quizzes, scene labels, courses)
];
const EXEMPT_FILES = new Set([
  "src/lib/search-data.ts",          // build-time generated search corpus
  "src/lib/i18n/dictionaries.ts",    // deprecated shim; retirement pending lazy-chunk migration
  "src/app/globals.css",             // token/contract stylesheet (single source of theme truth)
]);

const files = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!/\.(ts|tsx)$/.test(e.name)) continue;
    const rel = path.relative(REPO, p).replaceAll("\\", "/");
    if (EXEMPT_DIRS.some((d) => rel.startsWith(d))) continue;
    if (EXEMPT_FILES.has(rel)) return void 0;
    if (EXEMPT_FILES.has(rel)) continue;
    files.push({ rel, lines: fs.readFileSync(p, "utf8").split("\n").length });
  }
}

const update = process.argv.includes("--update");
walk(path.join(REPO, "src"));
const baseline = update ? {} : JSON.parse(fs.readFileSync(BASELINE, "utf8"));

const offenders = [];
for (const { rel, lines } of files) {
  const budget = Math.max(LIMIT, baseline[rel] ?? 0);
  if (lines > budget) offenders.push({ rel, lines, budget });
  if (update && lines > LIMIT) baseline[rel] = lines;
}

if (update) {
  fs.writeFileSync(BASELINE, JSON.stringify(baseline, null, 2) + "\n");
  console.log(`file-size ratchet: baseline updated — ${Object.keys(baseline).length} grandfathered file(s)`);
} else if (offenders.length) {
  console.error(`file-size ratchet: FAIL — ${offenders.length} file(s) over budget:`);
  for (const o of offenders.sort((a, b) => b.lines - a.lines))
    console.error(`  ${o.lines} L (budget ${o.budget})  ${o.rel}`);
  console.error("split the file (barrel pattern, see W6-P6.1) or shrink it");
  process.exit(1);
} else {
  console.log(`file-size ratchet: OK — ${files.length} files scanned, ${Object.keys(baseline).length} grandfathered, hard cap ${LIMIT} for everything else`);
}
