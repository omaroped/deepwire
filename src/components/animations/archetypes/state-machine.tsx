"use client";

/* ============================================================
   Q7.5 — STATE-MACHINE archetype (skeleton beat; flow/timeline
   are the fully-rendered exemplars this session).

   Teaching shape: named states (nodes) + labeled transitions
   (event arrows) — TCP handshake, robot mission modes, locks.

   Graph (locale-neutral): states at stage points; transitions
   as id pairs with an optional event tag. The "start" state id
   gets the entry arrow.
   Labels: per-state name/body, "from>to" → event string.

   Render plan (full beat): state pills (Chip or Card), curved
   transition arrows (Wire with rounded orthogonal routes; self-
   loops as small arcs), event chips riding arrow midpoints,
   step walks transitions in order; the ACTIVE state fills with
   the module accent (causal to step, scrub-safe).
   ============================================================ */

import React from "react";
import type { GuidedSceneProps } from "../entry-helpers";
import { ArchetypeSkeleton } from "./skeleton";
import type { ArchetypeTheme } from "./common";

export interface StateSpec {
  id: string;
  x: number;
  y: number;
}
export interface TransitionSpec {
  from: string;
  to: string;
}
export interface StateMachineGraph {
  states: StateSpec[];
  transitions: TransitionSpec[];
  /** id of the state the entry arrow points into */
  start?: string;
}
export interface StateMachineLabels {
  title: string;
  hint?: string;
  /** state id → name (+ body for the active-step narration) */
  states: Record<string, { name: string; text?: string }>;
  /** "from>to" → event label on the arrow */
  events?: Record<string, string>;
  takeaway?: string;
}

export function makeStateMachineScene(
  graph: StateMachineGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<StateMachineLabels>> {
  const ids = [...graph.states.map((s) => s.id), ...graph.transitions.map((t) => `${t.from}>${t.to}`)];
  return function StateMachineScene({ labels }: GuidedSceneProps<StateMachineLabels>) {
    return <ArchetypeSkeleton ids={ids} labels={labels} theme={theme} dwg="DWG ARC-STATE" />;
  };
}
