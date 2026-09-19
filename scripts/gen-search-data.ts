/**
 * M85 — Search catalog generator (build-time precompute)
 *
 * The command palette + glossary need the key-term catalog (266 terms ×
 * bilingual gloss/definition) which used to be derived at runtime from
 * `getContent()` — dragging ALL 45 content models into the palette chunk.
 * This script precomputes the exact same catalog into a compact committed
 * module so the palette chunk needs zero content models.
 *
 * Determinism: same content models in → same byte-for-byte catalog out
 * (sorted by module rank → Latin term → concept id, mirroring the old
 * runtime `buildTerms()` ordering exactly).
 *
 * Run: `bun run search:gen` — REQUIRED after editing any content model's
 * keyTerms (law recorded in AGENTS.md).
 */

import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { MODULES, MODULE_IDS, moduleSequence } from "../src/content/modules";
import type { ModuleId } from "../src/content/types";
import { getContent } from "../src/components/animations/registry";

interface TermRow {
  kind: "term";
  id: string;
  conceptId: string;
  moduleId: ModuleId;
  term: string;
  gloss: { ar: string; en: string };
  definition: { ar: string; en: string };
  conceptTitle: { ar: string; en: string };
  value: string;
}

function buildTerms(): TermRow[] {
  const out: TermRow[] = [];
  for (const m of MODULE_IDS) {
    for (const id of moduleSequence(m)) {
      const rec = getContent(id);
      if (!rec) continue;
      const arTerms = rec.ar.keyTerms ?? [];
      const enTerms = rec.en.keyTerms ?? [];
      arTerms.forEach((t, i) => {
        const en = enTerms[i];
        const term = t.term ?? en?.term ?? "";
        if (!term) return;
        const conceptTitle = { ar: rec.ar.title, en: rec.en.title };
        out.push({
          kind: "term",
          id: `${id}#${term}`,
          conceptId: id,
          moduleId: m,
          term,
          gloss: { ar: t.ar ?? "", en: en?.ar ?? "" },
          definition: { ar: t.definition ?? "", en: en?.definition ?? "" },
          conceptTitle,
          value: `${term} ${t.ar ?? ""} ${en?.ar ?? ""} ${conceptTitle.ar} ${conceptTitle.en} ${id}`,
        });
      });
    }
  }
  const moduleRank = new Map(MODULE_IDS.map((m, i) => [m, i]));
  out.sort((a, b) => {
    const mr = (moduleRank.get(a.moduleId) ?? 9) - (moduleRank.get(b.moduleId) ?? 9);
    if (mr !== 0) return mr;
    const t = a.term.toLowerCase().localeCompare(b.term.toLowerCase());
    if (t !== 0) return t;
    return a.id.localeCompare(b.id);
  });
  return out;
}

function serialize(terms: TermRow[]): string {
  const lines = terms.map((t) => {
    const esc = (s: string) => JSON.stringify(s);
    return [
      `  {`,
      `    kind: "term",`,
      `    id: ${esc(t.id)},`,
      `    conceptId: ${esc(t.conceptId)},`,
      `    moduleId: ${esc(t.moduleId)},`,
      `    term: ${esc(t.term)},`,
      `    gloss: { ar: ${esc(t.gloss.ar)}, en: ${esc(t.gloss.en)} },`,
      `    definition: { ar: ${esc(t.definition.ar)}, en: ${esc(t.definition.en)} },`,
      `    conceptTitle: { ar: ${esc(t.conceptTitle.ar)}, en: ${esc(t.conceptTitle.en)} },`,
      `    value: ${esc(t.value)},`,
      `  },`,
    ].join("\n");
  });
  return `/* ============================================================
   GENERATED FILE — DO NOT EDIT BY HAND
   Source of truth: the 45 content models under src/content/.
   Regenerate with: bun run search:gen
   (M85 law: editing keyTerms in any content model requires
   regenerating this catalog or the palette/glossary go stale.)
   ============================================================ */

import type { ModuleId } from "@/content/types";

export interface GeneratedTermRow {
  kind: "term";
  id: string;
  conceptId: string;
  moduleId: ModuleId;
  term: string;
  gloss: { ar: string; en: string };
  definition: { ar: string; en: string };
  conceptTitle: { ar: string; en: string };
  value: string;
}

export const GENERATED_TERMS: readonly GeneratedTermRow[] = [
${lines.join("\n")}
];
`;
}

const terms = buildTerms();
const out = serialize(terms);
const dest = join(import.meta.dir, "..", "src", "lib", "search-data.ts");
writeFileSync(dest, out, "utf8");
console.log(`search-data.ts regenerated: ${terms.length} terms, ${Math.round(out.length / 1024)}KB`);
