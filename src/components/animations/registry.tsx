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
import { SCENE_REGISTRY, AMBIENT_REGISTRY, EAGER_CONTENT } from "@/generated/eager-registry";
import { storyContent } from "./story-content";
import { NetworkingStory, NETWORKING_STORY_LABELS } from "./storyboards";
import { RoboticsStory, ROBOTICS_STORY_LABELS } from "./storyboards";
import { PythonStory, PYTHON_STORY_LABELS } from "./storyboards";
import { DronesStory, DRONES_STORY_LABELS } from "./storyboards";
import { NetworkingAmbient, NETWORKING_AMBIENT_LABELS } from "./ambient/module-ambient";
import { RoboticsAmbient, ROBOTICS_AMBIENT_LABELS } from "./ambient/module-ambient";
import { PythonAmbient, PYTHON_AMBIENT_LABELS } from "./ambient/module-ambient";
import { DronesAmbient, DRONES_AMBIENT_LABELS } from "./ambient/module-ambient";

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

/* ---------- fallback storyboard + ambient per module ---------- */

function guidedEntryFor(conceptId: string): GuidedSceneEntry {
  const bespoke = SCENE_REGISTRY[conceptId];
  if (bespoke) return bespoke;
  const mod = moduleOfConcept(conceptId);
  if (mod?.id === "robotics") return guided(RoboticsStory, ROBOTICS_STORY_LABELS, false);
  if (mod?.id === "python") return guided(PythonStory, PYTHON_STORY_LABELS, false);
  if (mod?.id === "drones") return guided(DronesStory, DRONES_STORY_LABELS, false);
  return guided(NetworkingStory, NETWORKING_STORY_LABELS, false);
}

function ambientEntryFor(conceptId: string): AmbientSceneEntry {
  const bespoke = AMBIENT_REGISTRY[conceptId];
  if (bespoke) return bespoke;
  const mod = moduleOfConcept(conceptId);
  if (mod?.id === "robotics")
    return { Loop: RoboticsAmbient, desc: ROBOTICS_AMBIENT_LABELS, bespoke: false };
  if (mod?.id === "python")
    return { Loop: PythonAmbient, desc: PYTHON_AMBIENT_LABELS, bespoke: false };
  if (mod?.id === "drones")
    return { Loop: DronesAmbient, desc: DRONES_AMBIENT_LABELS, bespoke: false };
  return { Loop: NetworkingAmbient, desc: NETWORKING_AMBIENT_LABELS, bespoke: false };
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

/* ---------- storyboard labels (module-level fallback prose) ---------- */

export const STORYBOARD_LABELS = {
  networking: NETWORKING_STORY_LABELS,
  robotics: ROBOTICS_STORY_LABELS,
  python: PYTHON_STORY_LABELS,
  drones: DRONES_STORY_LABELS,
} as const;

/** content record if authored, else a well-formed auto record from the seed */
export function getContent(conceptId: string): BilingualConcept | undefined {
  const record = EAGER_CONTENT[conceptId];
  if (record) return record;
  return storyContent(conceptId);
}
