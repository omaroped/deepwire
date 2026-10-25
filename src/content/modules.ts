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
  /** P1 (PRODUCT.md §2, Omar 17:13): true → the concept's guided scene is
   *  not ready for phones; it leaves the PHONE lists (< 768 px) only —
   *  desktop keeps all 45. Deep links still open it on phones. */
  phoneHidden?: boolean;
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

/** P1 (PRODUCT.md §2, Omar 17:13): a failing concept is PHONE-HIDDEN
 *  until it passes the learner path again — absent from the phone lists,
 *  still listed on desktop, deep link still resolves. Single lookup for
 *  every listing surface (journey grid, hero ticker, neighbors). */
export function isPhoneHidden(conceptId: string): boolean {
  return CONCEPT_SEEDS[conceptId]?.phoneHidden === true;
}

/** canonical per-module concept sequence (phases in order, by registry order) */
export function moduleSequence(moduleId: ModuleId): string[] {
  return MODULES[moduleId].phases.flatMap((p) => p.conceptIds);
}

/** phone-visible per-module sequence: phone-hidden concepts are unlisted
 *  below the md breakpoint (P1, phone-only); every concept stays in
 *  moduleSequence for the ≥768 px render and deep links. */
export function phoneVisibleSequence(moduleId: ModuleId): string[] {
  return moduleSequence(moduleId).filter((id) => !isPhoneHidden(id));
}

/** desktop/≥md neighbours: the FULL module sequence (all 45 stay listed
 *  at md and above — Omar 17:13). */
export function neighbors(moduleId: ModuleId, conceptId: string): { prev?: string; next?: string } {
  const seq = moduleSequence(moduleId);
  const i = seq.indexOf(conceptId);
  if (i === -1) return {};
  return { prev: i > 0 ? seq[i - 1] : undefined, next: i < seq.length - 1 ? seq[i + 1] : undefined };
}

/** phone (<768) neighbours: computed within the phone-visible sequence.
 *  A phone-hidden concept opened by deep link is NOT in that sequence —
 *  it gets a way back onto the phone path instead: the module's first
 *  phone-visible concept as `next` (a module with none hands over to the
 *  next module that has one, so a phone never dead-ends). */
export function phoneNeighbors(moduleId: ModuleId, conceptId: string): { prev?: string; next?: string } {
  const seq = phoneVisibleSequence(moduleId);
  const i = seq.indexOf(conceptId);
  if (i === -1) {
    const reentry = nextPhoneVisibleFrom(moduleId, conceptId);
    return reentry && reentry !== conceptId ? { next: reentry } : {};
  }
  return { prev: i > 0 ? seq[i - 1] : undefined, next: i < seq.length - 1 ? seq[i + 1] : undefined };
}

/** the next phone-visible concept offered to a phone that opened
 *  conceptId by deep link (used by the phone note + phone neighbours). */
export function nextPhoneVisibleFrom(moduleId: ModuleId, conceptId: string): string | undefined {
  const seq = phoneVisibleSequence(moduleId);
  const i = seq.indexOf(conceptId);
  if (i !== -1 && i < seq.length - 1) return seq[i + 1];
  if (seq.length > 0) return seq[0] === conceptId ? undefined : seq[0];
  /* module fully phone-hidden (python today) → first phone-visible
     concept of the next module that has one */
  for (const m of MODULE_IDS) {
    if (m === moduleId) continue;
    const other = phoneVisibleSequence(m);
    if (other.length > 0) return other[0];
  }
  return undefined;
}

/* generated manifest re-exposed for typed consumers (Q7.3 evolves this) */
export { GENERATED_COURSES, GENERATED_CONCEPTS };
