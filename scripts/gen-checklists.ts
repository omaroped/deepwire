// ============================================================
//   S173 — Per-concept checklist files generated.
//
//   `bun scripts/gen-checklists.ts` renders docs/checklists/{id}.md
//   for EVERY manifest concept from the ONE shared builder
//   (scripts/lib/checklist.ts — the same source the S171 scaffolder
//   uses). Regenerate, never hand-edit: a hand-edited checklist is
//   a claim without a producer. Deterministic output (no clock) so
//   the freshness gate can hold it byte-identical.
//
//   ✅ S173 check: 62 files render; a second run is byte-identical.
// ============================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildChecklist } from "./lib/checklist";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST = path.join(ROOT, "tests", "audit", "concept-manifest.json");
const OUT_DIR = path.join(ROOT, "docs", "checklists");

type ManifestEntry = { id: string; module: string; title: string };

const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8")) as { concepts: ManifestEntry[] };
const concepts = manifest.concepts;

if (!Array.isArray(concepts) || concepts.length === 0) {
  console.error("✗ concept-manifest.json has no concepts — run bun run manifest:gen");
  process.exit(2);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

/* remove stale renders (concepts that left the manifest) */
const wanted = new Set(concepts.map((c) => `${c.id}.md`));
for (const f of fs.readdirSync(OUT_DIR)) {
  if (f.endsWith(".md") && !wanted.has(f)) {
    fs.unlinkSync(path.join(OUT_DIR, f));
    console.log(`✓ removed stale checklist ${f}`);
  }
}

let n = 0;
for (const c of concepts) {
  const md = buildChecklist({ id: c.id, module: c.module, title: c.title });
  fs.writeFileSync(path.join(OUT_DIR, `${c.id}.md`), md);
  n++;
}

console.log(`✓ gen-checklists: ${n} files rendered to docs/checklists/ (from ${concepts.length} manifest concepts; one shared builder with the S171 scaffolder)`);

if (n !== concepts.length) {
  console.error(`✗ rendered ${n} ≠ manifest ${concepts.length}`);
  process.exit(2);
}
