/* ============================================================
   Concept seeds — all concept IDs with Arabic titles & taglines
   (revision: data generated from courses/** per ADR-0017 D4; this module keeps the Seed shape the app already imports).
   ============================================================ */

import type { Difficulty, ModuleId } from "./types";
import { GENERATED_CONCEPTS, GENERATED_CONCEPT_IDS } from "../generated/manifest.ts";

type Seed = {
  id: string;
  /* Q8.1 — the generated manifest's `course` IS the ModuleId literal union
     (as-const derived); typing it keeps MODULES[seed.module] index-safe. */
  module: ModuleId;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  minutes: number;
  difficulty: Difficulty;
  /* P1 (PRODUCT.md §2), Omar 17:13 — a failing concept is hidden ONLY on
     phones (< 768 px); desktop keeps all 45. Authored `phoneHidden: true`
     in courses/<course>/concepts/<id>/meta.yaml. */
  phoneHidden: boolean;
};

export const CONCEPT_SEEDS: Record<string, Seed> = Object.fromEntries(
  GENERATED_CONCEPTS.map((c) => [
    c.id,
    {
      id: c.id,
      module: c.course,
      title: c.title,
      titleEn: c.titleEn,
      tagline: c.tagline,
      taglineEn: c.taglineEn,
      minutes: c.minutes,
      difficulty: c.difficulty as Difficulty,
      phoneHidden: Boolean(c.phoneHidden),
    },
  ])
);

export const ALL_CONCEPT_IDS: string[] = [...GENERATED_CONCEPT_IDS];
