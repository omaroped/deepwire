/* ============================================================
   Rb-ai shared clocks + fields (pure data — both compositions
   import this; no second table may exist in the lane files).

   ATTEMPT_DELAYS — the s2 failed-attempt schedule on the real
   mount clock (the clock framer's delays also run on). The trails
   and the counter render ONE `drawn` state (useDrawnAttempts in
   rb-ai-kit), so the counter equals the count of attempts drawn
   at every instant (ORDERS 12:24 law) — 0 at the SSR pause, and
   every attempt fully drawn (trail 0.25 s + cross pop) well
   before the evidence-shot settle (~2.3 s after the step mounts).

   simCondAt — the domain-randomisation field for the sim grid:
   light, shadow and friction vary across the cells (the s3
   caption's truth, ORDERS 12:24); every 9th cell (i % 9 == 4 —
   the phone arm's spawn centre) stays calm.
   ============================================================ */

export const ATTEMPT_DELAYS = [0.7, 1.2, 1.7] as const;

/** the count of attempts drawn at `elapsedS` on the mount clock */
export function attemptsDrawn(elapsedS: number): number {
  return ATTEMPT_DELAYS.filter((d) => elapsedS >= d).length;
}

export type SimCond = "light" | "shadow" | "friction" | "calm";

const SIM_CYCLE: SimCond[] = [
  "light", "shadow", "friction",
  "friction", "calm", "light",
  "shadow", "friction", "light",
];

/** the condition of cell `i` (row-major) — deterministic, one field */
export function simCondAt(i: number): SimCond {
  return SIM_CYCLE[((i % SIM_CYCLE.length) + SIM_CYCLE.length) % SIM_CYCLE.length];
}
