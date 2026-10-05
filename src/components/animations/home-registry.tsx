"use client";

/* ============================================================
   Home-route ambient registry — the label-free slim twin.

   The home route needs exactly two things from the lazy content
   architecture: the hero's per-COURSE ambient loop and journey's
   per-CONCEPT ambient preview + hover warm-up. Importing them
   from animations/lazy-registry (the full concept→asset map)
   dragged the per-concept label trees and desc data into the
   landing page's initial JS.

   This module carries only literal import() thunks:
     · course ambient loops share ONE module-ambient chunk
     · journey previews resolve through lazy-registry the first
       time a card enters the viewport (inView-gated, post-paint)
     · hover warm-up proxies into lazy-registry asynchronously
   The fat registry stays untouched for the concept route.

   DRIFT LAW: COURSE_AMBIENT keys must track the storyboard
   courses in courses/** (asserted by tests/lazy-registry.test.mjs
   against the generated fallback map — add a course → regenerate
   → extend the map here in the same commit).
   ============================================================ */

import React from "react";
import type { AmbientSceneProps } from "./entry-helpers";
import { GENERATED_BESPOKE_GUIDED_IDS } from "@/generated/manifest";

type LazyLoop = React.LazyExoticComponent<React.ComponentType<AmbientSceneProps>>;

/* ---------- per-course ambient loops (one shared chunk) ---------- */

const COURSE_AMBIENT: Record<string, LazyLoop> = {
  networking: React.lazy(() =>
    import("./ambient/module-ambient").then((m) => ({ default: m.NetworkingAmbient }))
  ),
  robotics: React.lazy(() =>
    import("./ambient/module-ambient").then((m) => ({ default: m.RoboticsAmbient }))
  ),
  python: React.lazy(() =>
    import("./ambient/module-ambient").then((m) => ({ default: m.PythonAmbient }))
  ),
  drones: React.lazy(() =>
    import("./ambient/module-ambient").then((m) => ({ default: m.DronesAmbient }))
  ),
};

/* eager mirror of the generated default: the first storyboard course.
   A missing key stays fail-soft via this default (same law as
   lazy-registry's DEFAULT_COURSE_LAZY_AMBIENT). */
const DEFAULT_COURSE_AMBIENT = COURSE_AMBIENT["networking"];

/** Drift-check surface for tests/lazy-registry.test.mjs: the keys here
 *  must equal the generated per-course fallback map's keys (courses/**
 *  with a storyboard pointer). */
export const COURSE_AMBIENT_IDS: readonly string[] = Object.keys(COURSE_AMBIENT);

/** Stable per-course lookup for the landing hero — signature-compatible
 *  with lazy-registry's getCourseAmbientLoop. Every wrapper is created
 *  exactly once at module scope, so loop identity (and the SMIL clock)
 *  survives Hero re-renders; the hero's key remount on course switch is
 *  unchanged. */
export function getCourseAmbientLoop(courseId: string): LazyLoop {
  return COURSE_AMBIENT[courseId] ?? DEFAULT_COURSE_AMBIENT;
}

/* ---------- journey card previews (per-concept, deferred) ---------- */

/* The thunk resolves the REAL loop component in one hop: import the fat
   registry chunk, then await its ambient loader. Never nest a lazy inside
   a lazy thunk — React 19 reuses the suspended fiber and the inner lazy's
   fresh mount trips a hooks-count crash (error #306, seen in prod). */
const JOURNEY_LOOPS: Record<string, LazyLoop> = {};

export function getLazyAmbientLoop(conceptId: string): LazyLoop {
  return (JOURNEY_LOOPS[conceptId] ??= React.lazy(async () => {
    const registry = await import("./lazy-registry");
    const entry = await registry.loadAmbientScene(conceptId);
    const Loop = entry?.Loop;
    return {
      default: (Loop ?? EmptyCardLoop) as React.ComponentType<AmbientSceneProps>,
    };
  }));
}

/* fail-soft placeholder mirroring lazy-registry's EmptyLoop */
function EmptyCardLoop(): null {
  return null;
}

export function isBespoke(conceptId: string): boolean {
  return BESPOKE_IDS.has(conceptId);
}

const BESPOKE_IDS: ReadonlySet<string> = new Set(GENERATED_BESPOKE_GUIDED_IDS);

/* ---------- hover warm-up proxy (hover-time, never initial) ---------- */

export function prefetchConceptAssets(conceptId: string): void {
  void import("./lazy-registry").then((m) => m.prefetchConceptAssets(conceptId));
}
