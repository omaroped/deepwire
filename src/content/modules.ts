/* ============================================================
   Module registry & phase structure (revision)
   The DATA is generated from courses/** (src/generated/manifest.ts, ADR-0017 D4) — this module keeps the TYPES and the derived
   helpers the app already imports. Adding a course is adding a
   folder + `bun run gen:registry`, never an edit here.
   ============================================================ */

import type { ModuleId, Difficulty } from "./types";
import { GENERATED_COURSES, GENERATED_CONCEPTS } from "../generated/manifest.ts";

export interface PhaseDef {
  id: string;
  title: string;
  titleEn: string;
  conceptIds: string[];
}

export interface ModuleDef {
  id: ModuleId;
  title: string;
  titleEn: string;
  /** CSS variable name for the module accent — never a raw hex */
  accentVar: string;
  icon: "network" | "bot" | "code" | "plane";
  phases: PhaseDef[];
}

export const MODULES: Record<ModuleId, ModuleDef> = Object.fromEntries(
  GENERATED_COURSES.map((c) => [
    c.id,
    {
      id: c.id,
      title: c.title,
      titleEn: c.titleEn,
      accentVar: `--mod-${c.id}`,
      icon: c.icon,
      phases: c.phases.map((p) => ({
        id: p.id,
        title: p.title,
        titleEn: p.titleEn,
        conceptIds: [...p.conceptIds],
      })),
    },
  ])
) as Record<ModuleId, ModuleDef>;

export const MODULE_IDS: ModuleId[] = GENERATED_COURSES.map((c) => c.id) as ModuleId[];

import { CONCEPT_SEEDS } from "./seeds";

export function moduleOfConcept(conceptId: string): ModuleDef | undefined {
  for (const m of MODULE_IDS) {
    if (MODULES[m].phases.some((p) => p.conceptIds.includes(conceptId))) return MODULES[m];
  }
  return undefined;
}

/** Lightweight concept metadata (authored per concept in the packages) */
export interface ConceptSeed {
  id: string;
  module: ModuleId;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  minutes: number;
  difficulty: Difficulty;
  /** P1 (PRODUCT.md §2): true → the concept is off the home page and the
   *  course list until it passes the learner path again. */
  hidden?: boolean;
}

export function conceptSeed(conceptId: string): ConceptSeed | undefined {
  const s = CONCEPT_SEEDS[conceptId];
  return s ? { ...s, module: s.module as ModuleId, difficulty: s.difficulty as Difficulty } : undefined;
}

/** Q5.6 — concept id → owning course id (the URL [course] segment).
 *  Pure data lookup, safe in middleware/server/client alike. */
export function courseOfConcept(conceptId: string): ModuleId | undefined {
  return moduleOfConcept(conceptId)?.id;
}

/** P1 (PRODUCT.md §2): a failing concept leaves the home page and the
 *  course list until it passes. Single lookup for every listing surface
 *  (journey grid, hero ticker, neighbors, sitemap). */
export function isHiddenConcept(conceptId: string): boolean {
  return CONCEPT_SEEDS[conceptId]?.hidden === true;
}

/** canonical per-module concept sequence (phases in order, by registry order) */
export function moduleSequence(moduleId: ModuleId): string[] {
  return MODULES[moduleId].phases.flatMap((p) => p.conceptIds);
}

/** learner-visible per-module sequence: hidden concepts are unlisted
 *  (P1); direct deep links to a hidden concept still resolve. */
export function visibleSequence(moduleId: ModuleId): string[] {
  return moduleSequence(moduleId).filter((id) => !isHiddenConcept(id));
}

export function neighbors(moduleId: ModuleId, conceptId: string): { prev?: string; next?: string } {
  const seq = visibleSequence(moduleId);
  const i = seq.indexOf(conceptId);
  if (i === -1) return {};
  return { prev: i > 0 ? seq[i - 1] : undefined, next: i < seq.length - 1 ? seq[i + 1] : undefined };
}

/* generated manifest re-exposed for typed consumers (Q7.3 evolves this) */
export { GENERATED_COURSES, GENERATED_CONCEPTS };
