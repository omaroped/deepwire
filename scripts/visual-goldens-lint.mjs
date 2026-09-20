#!/usr/bin/env node

/* ============================================================
   S104 — The goldens completeness linter.

   Walks tests/visual/goldens/ and asserts the EXACT expected file
   set derived from the manifest + the pinned matrix constants
   (scripts/visual-matrix.mjs DEFAULT_MATRIX):

       goldens/{concept}/{lang}/{theme}/guided-{0..steps-1}.png
       goldens/{concept}/{lang}/{theme}/loop-{0..3}.png

   Holes are visible by construction and reported with the exact
   missing names. UNEXPECTED extra files are also a failure — an
   untracked stray frame means someone captured outside the matrix.
   Exit 0 only when the tree is exactly complete.

   Static (no browser, no server) — safe for gates:fast.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GOLDENS = path.resolve(__dirname, "../tests/visual/goldens");

/* --module=<m> scopes the expected set to one module (per-batch captures);
   files outside the scope are then ignored, not flagged. Default: full tree. */
const argvL = process.argv.slice(2);
const moduleFlag = argvL.find((a) => a.startsWith("--module="));
const SCOPE = moduleFlag ? moduleFlag.split("=")[1] : null;

const { loadManifest, buildFrames, DEFAULT_MATRIX } = await import("./visual-matrix.mjs");
const MANIFEST = loadManifest();

if (!fs.existsSync(GOLDENS)) {
  console.error(`✗ ${path.relative(process.cwd(), GOLDENS)} does not exist — no goldens captured yet.`);
  process.exit(1);
}

/* expected file set: manifest (optionally scoped) × pinned matrix */
const ALL = (SCOPE ? MANIFEST.concepts.filter((c) => c.module === SCOPE) : MANIFEST.concepts).map((c) => c.id);
if (SCOPE && !ALL.length) {
  console.error(`✗ unknown module '${SCOPE}' — no such scope in the manifest`);
  process.exit(2);
}
const OUT_OF_SCOPE = SCOPE ? MANIFEST.concepts.filter((c) => c.module !== SCOPE).map((c) => c.id) : [];
const { frames } = buildFrames(MANIFEST, ALL);
const expected = new Set(frames.map((f) => f.name + ".png"));
const perConcept = new Map();
for (const f of frames) {
  const list = perConcept.get(f.concept) ?? new Set();
  list.add(f.name + ".png");
  perConcept.set(f.concept, list);
}

/* walk the actual tree */
const actual = new Set();
function walk(dir, rel = "") {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) walk(path.join(dir, entry.name), r);
    else if (entry.name.endsWith(".png")) actual.add(r);
  }
}
walk(GOLDENS);

/* in scoped mode, files under out-of-scope concepts are neither expected nor stray */
const inScope = (f) => !OUT_OF_SCOPE.some((c) => f.startsWith(c + "/"));
const missing = [...expected].filter((f) => !actual.has(f)).sort();
const extra = [...actual].filter((f) => !expected.has(f) && inScope(f)).sort();

/* the completeness matrix */
const langs = DEFAULT_MATRIX.langs;
const themes = DEFAULT_MATRIX.themes;
console.log(`\n▶ goldens completeness${SCOPE ? ` (module=${SCOPE})` : " (full tree)"} — expected ${expected.size} frames across ${ALL.length} concepts`);
let rows = 0, holes = 0;
for (const concept of ALL) {
  const need = perConcept.get(concept);
  const have = [...(need ?? [])].filter((f) => actual.has(f)).length;
  if (have === need?.size) rows++;
  else holes++;
}
console.log(`  complete concepts: ${rows}/${ALL.length}${holes ? ` · INCOMPLETE: ${holes}` : ""}`);

if (missing.length) {
  console.error(`\n✗ MISSING ${missing.length} frame(s):`);
  for (const m of missing.slice(0, 30)) console.error(`    ${m}`);
  if (missing.length > 30) console.error(`    … and ${missing.length - 30} more`);
}
if (extra.length) {
  console.error(`\n✗ UNEXPECTED ${extra.length} file(s) — captured outside the pinned matrix:`);
  for (const e of extra.slice(0, 30)) console.error(`    ${e}`);
  if (extra.length > 30) console.error(`    … and ${extra.length - 30} more`);
}

if (missing.length || extra.length) {
  console.error(`\n✗ goldens tree is NOT exactly complete.`);
  process.exit(1);
}
console.log(`  ✓ exactly complete — no holes, no strays`);
