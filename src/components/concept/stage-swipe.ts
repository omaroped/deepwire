/* ============================================================
   Stage swipe — the guided slide's one-finger gesture rule.
   Split from camera-stage-hooks.ts (file-size ratchet).
   ============================================================ */

/* Omar 2026-12-05 (phone test): "when I move my hand over, I drag the
   slide; it should only move when I pull to the side, and the hand
   should go to the next slide". One finger on an UN-zoomed stage never
   moves the camera any more: a deliberate horizontal flick turns the
   step instead, and vertical drags / small wobbles leave the slide
   still. Pure rule, law-pinned (tests/ci/stage-swipe.test.mjs). */
export const SWIPE_MIN_PX = 48;
export const SWIPE_AXIS_RATIO = 1.5;
export const SWIPE_MAX_MS = 900;
export type SwipeDir = "next" | "prev";

export function swipeIntent(dx: number, dy: number, ms: number, rtl: boolean): SwipeDir | null {
  if (ms > SWIPE_MAX_MS) return null;
  if (Math.abs(dx) < SWIPE_MIN_PX) return null;
  if (Math.abs(dx) < SWIPE_AXIS_RATIO * Math.abs(dy)) return null;
  /* LTR: the next slide waits on the RIGHT, so the finger pulls LEFT.
     RTL (AR): the deck runs right-to-left, the next slide waits on the
     LEFT, so the finger pulls RIGHT — same rule as the FL88 arrow keys. */
  const pulledLeft = dx < 0;
  return pulledLeft !== rtl ? "next" : "prev";
}

/* in-scene controls (IK handle, sliders, buttons) own their own
   gestures — a drag that starts on one is never a slide swipe */
export function startsOnControl(target: EventTarget | null, stage: HTMLElement): boolean {
  let n = target instanceof Element ? target : null;
  while (n && n !== stage) {
    if (n.matches("button, a, input, select, textarea, [role='slider'], [data-dw-no-swipe]")) return true;
    const ta = (n as HTMLElement).style?.touchAction;
    if (ta === "none") return true;
    n = n.parentElement;
  }
  return false;
}
