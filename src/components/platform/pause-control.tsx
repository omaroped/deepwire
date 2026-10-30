"use client";

/* ============================================================
   Global pause system (WCAG 2.2.2 Level A).

   PauseProvider (mount once, wraps the app):
   - owns the SMIL clock: pause/unpause every SVG present, and via a
     MutationObserver every SVG mounted LATER (a concept opened after the toggle animates no more).
     Shared ownership: loops suspended offscreen by the visibility
     engine carry data-ambient-suspended and are skipped on the
     unpause path — releasing the global hold never resurrects a
     clock the visibility module owns (it resumes it when the loop
     re-enters the viewport, holds permitting).
   -: the SMIL hold is `paused || prefers-reduced-motion` — the
     OS reduce preference freezes every SMIL loop exactly like the
     manual pause does (pauseAnimations on every rendered loop SVG, live unpause + resume when the preference turns off — the media query is listened to), making the globals.css reduce block's
     "SMIL ambient loops pause" comment TRUE.
   - sets <html data-paused> which globals.css reads to freeze CSS
     animations and transitions (user pause only — reduce has its own CSS block there).
   - wraps the tree in framer-motion's MotionConfig so reduced motion
     ("always" while paused, "user" otherwise — framer reads the OS media query per mounted element) applies to every motion element
     without touching scene code.
   - the `p` shortcut is ignored while focus sits in any text entry
     surface (input, textarea, select, contenteditable, .monaco-editor).

   PauseButton (rendered inside the home header toggles row and the concept overlay header row — never position:fixed, so it can never cover the overlay close button): lucide Pause/Play glyphs,
   single-language aria-label, state from the settings store
   (deepwire-settings-v1 — no direct localStorage writes).
   ============================================================ */

import { useEffect } from "react";
import { MotionConfig, MotionGlobalConfig } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useSettingsStore } from "@/stores/platform";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useCatalog } from "@/components/platform/catalog-provider";
import { SUSPENDED_ATTR } from "@/lib/ambient-visibility";

const PAUSE_SELECTOR = "input, textarea, select, [contenteditable], .monaco-editor";

/* w7 (A11Y lane, FINISH-LINE §7): framer's MotionConfig only silences
   transform and layout animations — OPACITY loops (the scenes' pulse and
   glow keyframe loops) kept running under prefers-reduced-motion, so
   "reduce" was not actually still frames. MotionGlobalConfig.skipAnimations
   is framer's global kill switch: every animation — including opacity
   loops — resolves instantly to its end state. The initial value is set at
   MODULE scope (before any component mounts, so the first paint under a
   reduce preference is already a still frame); the provider's effect below
   keeps it in sync with the manual pause and live preference flips. */
if (typeof window !== "undefined") {
  MotionGlobalConfig.skipAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function applySmilPause(on: boolean, root: ParentNode = document) {
  const svgs = root.querySelectorAll("svg");
  for (const svg of svgs) {
    try {
      if (on) (svg as SVGSVGElement).pauseAnimations();
      else if (!(svg as SVGSVGElement).hasAttribute(SUSPENDED_ATTR)) (svg as SVGSVGElement).unpauseAnimations();
    } catch {
      /* SVG without SMIL clock — nothing to pause */
    }
  }
}

export function PauseProvider({ children }: { children?: React.ReactNode }) {
  const paused = useSettingsStore((s) => s.paused);
  /* The OS reduce preference joins the manual pause as a SMIL
     hold; both release through the same unpause path. */
  const reduced = usePrefersReducedMotion();
  const smilHold = paused || reduced;

  /* keep framer's global skip switch in sync (see the module-scope note
     above): manual pause and reduce both demand still frames */
  useEffect(() => {
    MotionGlobalConfig.skipAnimations = smilHold;
  }, [smilHold]);

  /* <html data-paused> + SMIL clocks + future SVGs */
  useEffect(() => {
    document.documentElement.dataset.paused = String(paused);
    applySmilPause(smilHold);

    if (!smilHold) return;

    const observer = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE) continue;
          const el = node as Element;
          if (el.tagName === "svg") {
            try {
              (el as SVGSVGElement).pauseAnimations();
            } catch {
              /* no SMIL */
            }
          } else if (el.querySelector?.("svg")) {
            applySmilPause(true, el);
          }
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [paused, smilHold]);

  /* `p` shortcut — inert inside any text entry surface.
     Gated behind the keyboardShortcuts setting
     (command palette → quick actions) per WCAG 2.1.4. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "p" && e.key !== "P") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (!useSettingsStore.getState().keyboardShortcuts) return;
      const active = document.activeElement;
      if (active && active.closest(PAUSE_SELECTOR)) return;
      const setPaused = useSettingsStore.getState().setPaused;
      setPaused(!useSettingsStore.getState().paused);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return <MotionConfig reducedMotion={paused ? "always" : "user"}>{children}</MotionConfig>;
}

export function PauseButton({ className }: { className?: string }) {
  const paused = useSettingsStore((s) => s.paused);
  const setPaused = useSettingsStore((s) => s.setPaused);
  /* UI strings from the provider context instead of the
     eager dict(lang) shim (keeps en.ts off the layout's initial graph);
     the old useLangStore subscription here fed ONLY dict() — the
     context swap re-renders the labels now. */
  const d = useCatalog().ui;

  return (
    <button
      onClick={() => setPaused(!paused)}
      aria-pressed={paused}
      aria-label={paused ? d.common.resume : d.common.pause}
      className={
        className ??
        "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
      }
    >
      {paused ? <Play className="h-[18px] w-[18px]" aria-hidden="true" /> : <Pause className="h-[18px] w-[18px]" aria-hidden="true" />}
    </button>
  );
}
