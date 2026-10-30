/* ============================================================
   NAV-w8 — deep-link step grammar (FINISH-LINE §4.3)
   /ar/<course>/<concept>?step=N must open on the right step
   with no flash of the wrong content. This module owns the
   ?step= grammar as pure, node-testable functions
   (tests/ci/search-nav.test.mjs runs it directly):

   - parseStepParam: the concept island reads the URL ONCE on
     mount (SSG pages must not read searchParams server-side)
     and hands the result to the overlay. Absent/empty →
     undefined (clean state, player starts at 1); garbage,
     zero or negative → 1 (deterministic, never a crash).
   - clampStepIndex: a deep link beyond the lesson (or before
     it) lands on the nearest real step, 0-based.

   The flash itself is prevented where the state is born:
   usePlayer's `initialStepIndex` option seeds the step index
   BEFORE the first render that has steps — the overlay never
   paints step 1 and then seeks (no post-paint seek anywhere).
   ============================================================ */

/**
 * ?step= grammar → 1-based step, or undefined when the URL
 * carries no deep link at all.
 */
export function parseStepParam(raw: string | null | undefined): number | undefined {
  if (!raw) return undefined;
  const n = parseInt(raw, 10);
  if (!Number.isFinite(n) || n < 1) return 1;
  return n;
}

/**
 * 1-based deep-link step → 0-based player index, clamped into
 * the lesson (out-of-range lands on the nearest real step).
 */
export function clampStepIndex(i: number, totalSteps: number): number {
  if (!Number.isFinite(i) || totalSteps <= 0) return 0;
  return Math.max(0, Math.min(i, totalSteps - 1));
}
