"use client";

/* ============================================================
   M28/M29 — Search catalog & glossary index
   M85: the 266-term catalog is PRECOMPUTED at build time
   (scripts/gen-search-data.ts → src/lib/search-data.ts) so the
   palette/glossary chunks no longer drag all 45 content models
   into the bundle. Modules + concepts still derive at runtime
   from the light seeds (a few KB).
   ============================================================ */

import { MODULES, MODULE_IDS, moduleSequence } from "@/content/modules";
import type { ModuleId } from "@/content/types";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { GENERATED_TERMS } from "@/lib/search-data";
import type { Lang } from "@/lib/i18n/dictionaries";

/* ---------- helpers ---------- */

function phaseOf(moduleId: ModuleId, conceptId: string) {
  const phases = MODULES[moduleId].phases;
  const i = phases.findIndex((p) => p.conceptIds.includes(conceptId));
  const ph = phases[i >= 0 ? i : 0];
  return { title: ph.title, titleEn: ph.titleEn };
}

/** Arabic minutes plural (content minutes are 5–10 → always "N دقائق") */
function minutesAr(n: number) {
  if (n === 1) return "دقيقة واحدة";
  if (n === 2) return "دقيقتان";
  if (n <= 10) return `${n} دقائق`;
  return `${n} دقيقة`;
}

/* ---------- catalog: modules ---------- */

export interface ModuleEntry {
  kind: "module";
  id: ModuleId;
  value: string;
  title: { ar: string; en: string };
  sub: { ar: string; en: string };
}

export const PALETTE_MODULES: ModuleEntry[] = MODULE_IDS.map((m) => {
  const def = MODULES[m];
  const nConcepts = moduleSequence(m).length;
  return {
    kind: "module",
    id: m,
    value: `${def.title} ${def.titleEn} ${m}`,
    title: { ar: def.title, en: def.titleEn },
    sub: {
      ar: `${nConcepts} مفهومًا · ${def.phases.length} مراحل`,
      en: `${nConcepts} concepts · ${def.phases.length} phases`,
    },
  };
});

/* ---------- catalog: concepts ---------- */

export interface ConceptEntry {
  kind: "concept";
  id: string;
  moduleId: ModuleId;
  value: string;
  title: { ar: string; en: string };
  sub: { ar: string; en: string };
  difficulty: 1 | 2 | 3;
}

export const PALETTE_CONCEPTS: ConceptEntry[] = MODULE_IDS.flatMap((m) =>
  moduleSequence(m).map((id) => {
    const seed = CONCEPT_SEEDS[id];
    const ph = phaseOf(m, id);
    return {
      kind: "concept" as const,
      id,
      moduleId: m,
      value: `${seed.title} ${seed.titleEn} ${seed.tagline} ${seed.taglineEn} ${id}`,
      title: { ar: seed.title, en: seed.titleEn },
      sub: {
        ar: `${MODULES[m].title} · ${ph.title} · ${minutesAr(seed.minutes)}`,
        en: `${MODULES[m].titleEn} · ${ph.titleEn} · ${seed.minutes} min`,
      },
      difficulty: seed.difficulty,
    };
  })
);

/* ---------- catalog: key terms (+ glossary) ---------- */

export interface TermEntry {
  kind: "term";
  id: string; // `${conceptId}#${term}`
  conceptId: string;
  moduleId: ModuleId;
  value: string;
  /** Latin canonical term — NEVER translated */
  term: string;
  gloss: { ar: string; en: string };
  definition: { ar: string; en: string };
  conceptTitle: { ar: string; en: string };
}

/* M85 — the precomputed catalog is already sorted deterministically
   (module rank → Latin term → concept id) by the generator. */
export const PALETTE_TERMS: TermEntry[] = GENERATED_TERMS as TermEntry[];

/** M29 — the glossary mirrors the term catalog (same order, grouped by module) */
export function glossaryGroupedByModule(lang: Lang): Array<{
  moduleId: ModuleId;
  title: string;
  items: TermEntry[];
}> {
  return MODULE_IDS.map((m) => ({
    moduleId: m,
    title: MODULES[m][lang === "ar" ? "title" : "titleEn"],
    items: PALETTE_TERMS.filter((t) => t.moduleId === m),
  })).filter((g) => g.items.length > 0);
}
