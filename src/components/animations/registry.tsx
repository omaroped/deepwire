"use client";

/* ============================================================
   M08.4 / M12.3 — Scene registries (Q7.2 revision)
   The concept→scene/ambient/content DATA is GENERATED from
   courses/** (src/generated/eager-registry.ts, ADR-0017 D4) —
   adding a course is adding a folder + `bun run gen:registry`,
   never an edit here. This module keeps the RUNTIME half:
   the storyboard/module-ambient fallbacks, the public accessors
   (getGuidedScene/getAmbientScene/getContent/isBespoke), and the
   storyboard labels export. Types + the typed guided() constructor
   live in entry-helpers.ts (leaf, generator-safe).
   ============================================================ */

import React from "react";
import type { BilingualConcept } from "@/content/types";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { moduleOfConcept } from "@/content/modules";
import { SCENE_REGISTRY, AMBIENT_REGISTRY, EAGER_CONTENT, COURSE_FALLBACKS, DEFAULT_COURSE_FALLBACK, GENERATED_STORYBOARD_LABELS } from "@/generated/eager-registry";
import { storyContent } from "./story-content";

import type {
  GuidedSceneEntry,
  AmbientSceneEntry,
} from "./entry-helpers";
import { guided } from "./entry-helpers";

/* compat re-exports: the 62 scene modules type their props against these */
export type {
  GuidedSceneProps,
  AmbientSceneProps,
  GuidedSceneEntry,
  AmbientSceneEntry,
} from "./entry-helpers";
export { guided } from "./entry-helpers";

/* ---------- fallback storyboard + ambient per course (Q7.3: generated
   from course.yaml storyboard pointers — no course ids here) ---------- */

function guidedEntryFor(conceptId: string): GuidedSceneEntry {
  const bespoke = SCENE_REGISTRY[conceptId];
  if (bespoke) return bespoke;
  const mod = moduleOfConcept(conceptId);
  const fb = (mod && COURSE_FALLBACKS[mod.id]) || DEFAULT_COURSE_FALLBACK;
  return fb.story;
}

function ambientEntryFor(conceptId: string): AmbientSceneEntry {
  const bespoke = AMBIENT_REGISTRY[conceptId];
  if (bespoke) return bespoke;
  const mod = moduleOfConcept(conceptId);
  const fb = (mod && COURSE_FALLBACKS[mod.id]) || DEFAULT_COURSE_FALLBACK;
  return fb.ambient;
}

/* ---------- public registries (complete over all concepts) ---------- */

export function getGuidedScene(conceptId: string): GuidedSceneEntry | undefined {
  if (!CONCEPT_SEEDS[conceptId]) return undefined;
  return guidedEntryFor(conceptId);
}

export function getAmbientScene(conceptId: string): AmbientSceneEntry | undefined {
  if (!CONCEPT_SEEDS[conceptId]) return undefined;
  return ambientEntryFor(conceptId);
}

export function isBespoke(conceptId: string): boolean {
  return Boolean(SCENE_REGISTRY[conceptId]?.bespoke);
}

/* ---------- storyboard labels (module-level fallback prose, generated map) ---------- */

export const STORYBOARD_LABELS = GENERATED_STORYBOARD_LABELS;

/** content record if authored, else a well-formed auto record from the seed */
export function getContent(conceptId: string): BilingualConcept | undefined {
  const record = EAGER_CONTENT[conceptId];
  if (record) return record;
  return storyContent(conceptId);
}
