/* ============================================================
   Concept seeds — all concept IDs with Arabic titles & taglines
   (Q7.2 revision: data generated from courses/** per ADR-0017 D4;
   this module keeps the Seed shape the app already imports).
   ============================================================ */

import type { Difficulty } from "./types";
import { GENERATED_CONCEPTS, GENERATED_CONCEPT_IDS } from "../generated/manifest.ts";

type Seed = {
  id: string;
  module: string;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  minutes: number;
  difficulty: Difficulty;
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
    },
  ])
);

export const ALL_CONCEPT_IDS: string[] = [...GENERATED_CONCEPT_IDS];
