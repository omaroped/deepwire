/* ============================================================
   D18 — FAB-band clearance contract (ORDERS 2026-10-25 10:51)
   PURE module: no react, no imports. The fixed floating-action
   buttons own a band at the bottom of the phone viewport:

     feedback launcher  fixed bottom-5 start-5  h-12 (48 px)
     tutor FAB          fixed bottom-5 end-5    h-13 (52 px)

   bottom-5 = 1.25rem = 20 px above the viewport bottom edge,
   so the band spans [vh − 20 − 52, vh − 20] (772..824 @ 844).
   The phone dock row (in flow at the visualizer card's tail)
   must not intersect that band at first paint: the empty arc of
   the zoom dock peeking out from behind the launcher is exactly
   the "empty white pill behind the β/feedback FAB" the Director
   rejected, and on fine pointers the docked pan hint was cut by
   both FABs. Since a tall card cannot end above the band, the
   row is pushed (margin-top) to start just below it. Y-band
   clearance alone is sufficient: the row spans the card width
   and the FABs sit in the corners of the same y-band, so a row
   outside the band cannot intersect either FAB rect in x either.
   tests/ci/camera-hints.test.mjs pins this contract.
   ============================================================ */

/** bottom-5 → 20 px (the FABs' inset above the viewport bottom). */
export const FAB_INSET_PX = 20;
/** h-13 → 52 px (the tutor FAB — the taller of the two FABs). */
export const FAB_TALL_PX = 52;
/** Breathing room kept between the dock row and the FAB band. */
export const FAB_CLEAR_GAP_PX = 8;

/** Top edge of the fixed FAB band (772 at 844). */
export function fabBandTop(viewportH: number): number {
  return viewportH - FAB_INSET_PX - FAB_TALL_PX;
}

/** Where a cleared dock row starts when pushed below the band (832 at 844). */
export function dockRowSafeTop(viewportH: number): number {
  return viewportH - FAB_INSET_PX + FAB_CLEAR_GAP_PX;
}

/**
 * Margin (px) to add above the dock row so its first-paint position
 * (document coords, scroll 0) clears the fixed FAB band: fully above
 * it, or pushed to start just below it. Returns 0 when already clear.
 * @param rowTop    row top in document coords (scroll-0 viewport top + t)
 * @param rowBottom row bottom in document coords
 * @param viewportH viewport height (window.innerHeight)
 */
export function dockRowPush(rowTop: number, rowBottom: number, viewportH: number): number {
  const clearAbove = fabBandTop(viewportH) - FAB_CLEAR_GAP_PX; /* row must END at/before this */
  if (rowBottom <= clearAbove) return 0; /* already clear above the band */
  return Math.max(0, dockRowSafeTop(viewportH) - rowTop); /* push below the band */
}
