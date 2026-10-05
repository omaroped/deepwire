/* ============================================================
   Offscreen suspension for ambient SMIL loops (engine-level).

   One module-level IntersectionObserver serves EVERY subscribed
   loop <svg>; loops register by element from the shared Amb mount
   (useAmbientSuspension). While a loop sits fully outside the
   viewport its SMIL clock is paused (svg.pauseAnimations) and the
   root carries data-ambient-suspended="true" — visually identical,
   zero CPU. Back on screen the clock resumes ONLY if the global
   pause is not engaged (settings store — the same source
   PauseProvider reads, no storage keys duplicated) and the tab is
   visible and the OS reduce preference is off.

   The data-ambient-suspended latch is a CONTRACT with the other
   SMIL clock owners: PauseProvider.applySmilPause and Amb's own
   reduced/pause effect both skip unpausing an svg that carries it,
   so a global-pause release can never resurrect a suspended
   offscreen loop (the visibility module is the latch's sole
   writer and clears it on resume).

   No per-loop timers, no scroll listeners: IO callbacks plus one
   document visibilitychange listener per page. prefers-reduced-
   motion loops render static by law — this module never fights
   that (reduce joins the pause holds below).

   Test-env law: when IntersectionObserver is undefined the element
   defaults to VISIBLE (never suspended) — headless/gate harnesses
   and DOM-free unit tests keep their clocks free.
   ============================================================ */

import { useSettingsStore } from "@/stores/platform";

/** Root attribute marking a visibility-suspended loop clock. */
export const SUSPENDED_ATTR = "data-ambient-suspended";

interface AmbientEntry {
  el: SVGSVGElement;
  /** true until the observer reports the element left the viewport */
  visible: boolean;
}

const entries = new Map<SVGSVGElement, AmbientEntry>();
let io: IntersectionObserver | null = null;
let listenersBound = false;
let reducedMedia: MediaQueryList | null = null;

/** Pure suspension decision — the whole state machine, exported
 *  for the DOM-free unit test. `suspend` is the visibility module's
 *  own latch reason (offscreen OR tab hidden); `pause` is what the
 *  clock must do right now (suspend reason or a global hold). */
export function decideAmbientSuspension(state: {
  visible: boolean;
  documentHidden: boolean;
  paused: boolean;
  reduced: boolean;
}): { suspend: boolean; pause: boolean } {
  const suspend = !state.visible || state.documentHidden;
  const pause = suspend || state.paused || state.reduced;
  return { suspend, pause };
}

function isDocumentHidden(): boolean {
  return typeof document !== "undefined" && document.hidden;
}

function isReduced(): boolean {
  return reducedMedia?.matches === true;
}

function applyEntry(entry: AmbientEntry) {
  const { suspend, pause } = decideAmbientSuspension({
    visible: entry.visible,
    documentHidden: isDocumentHidden(),
    paused: useSettingsStore.getState().paused,
    reduced: isReduced(),
  });
  const svg = entry.el;
  /* the latch marks ONLY visibility-module suspension — a loop
     paused merely by the global hold stays unmarked so the normal
     release path (applySmilPause / Amb) keeps owning it */
  if (suspend) svg.setAttribute(SUSPENDED_ATTR, "true");
  else svg.removeAttribute(SUSPENDED_ATTR);
  try {
    if (pause) svg.pauseAnimations();
    else svg.unpauseAnimations();
  } catch {
    /* no SMIL clock on this svg — nothing to freeze */
  }
}

function reapplyAll() {
  for (const entry of entries.values()) applyEntry(entry);
}

function onIo(records: IntersectionObserverEntry[]) {
  for (const record of records) {
    const entry = entries.get(record.target as SVGSVGElement);
    if (!entry) continue;
    entry.visible = record.isIntersecting && record.intersectionRatio > 0;
    applyEntry(entry);
  }
}

/** Bind the shared re-assert triggers exactly once: settings-store
 *  changes (global pause engages/releases), the OS reduce media
 *  query, and tab visibility. Re-asserting on EVERY hold change is
 *  what keeps this module consistent with PauseProvider's
 *  document-wide unpause without any ordering contracts. */
function bindListeners() {
  if (listenersBound) return;
  listenersBound = true;
  useSettingsStore.subscribe(reapplyAll);
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    reducedMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMedia.addEventListener("change", reapplyAll);
  }
  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", reapplyAll);
  }
}

/** Subscribe a loop's <svg> root. Returns a handle to pass back to
 *  releaseAmbientSvg on unmount. Without IntersectionObserver the
 *  entry defaults to visible forever (test-env law above). */
export function registerAmbientSvg(el: SVGSVGElement): AmbientEntry {
  bindListeners();
  const entry: AmbientEntry = { el, visible: true };
  entries.set(el, entry);
  /* availability is re-checked per register so a mock/unmock (tests)
     and environments without IO both land on the visible default */
  if (io === null && typeof IntersectionObserver !== "undefined") {
    io = new IntersectionObserver(onIo, { threshold: 0 });
  }
  io?.observe(el);
  /* start from the holds truth — a loop mounted under the global
     pause, reduce or a hidden tab must not begin running */
  applyEntry(entry);
  return entry;
}

/** Unsubscribe: unobserve, drop the entry, clear the latch. */
export function releaseAmbientSvg(entry: AmbientEntry) {
  io?.unobserve(entry.el);
  entries.delete(entry.el);
  entry.el.removeAttribute(SUSPENDED_ATTR);
}
