"use client";

import { useEffect } from "react";
import { useSettingsStore } from "@/stores/platform";
import type { usePlayer } from "@/hooks/usePlayer";

/* Overlay keyboard controls (RTL-aware) — extracted from concept-overlay.tsx (file-size ratchet, W6-P6.1 barrel pattern). */
export function useOverlayKeys(
  actions: ReturnType<typeof usePlayer>["actions"],
  stepsLength: number,
  onClose: () => void,
  setTutorOpen: (fn: (v: boolean) => boolean) => void,
): void {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      /* never hijack modifier combos (⌘K/Ctrl+K opens the palette) */
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      /* a Radix dialog layer above (palette / glossary) owns the
         keyboard while it is open — overlay shortcuts must stay silent,
         including Escape, so the top layer closes alone. */
      if (document.querySelector('[data-state="open"][role="dialog"]')) return;
      /* while the tutor panel owns focus/Escape, stay silent */
      if (document.querySelector('[data-tutor-open="true"]')) return;
      /* Omar P0: while the stage is in fullscreen focus mode, Escape
         belongs to the frame (exits focus) — the overlay stays open */
      if (document.documentElement.dataset.focus === "1") return;
      const rtl = document.documentElement.dir === "rtl";
      /* Q6.4 (P10-B1): character/space keys honor the keyboardShortcuts
         setting (palette → quick actions, WCAG 2.1.4). Escape, arrows and
         Home/End stay live — non-character navigation keys, required for
         keyboard reachability of the overlay. */
      const shortcuts = useSettingsStore.getState().keyboardShortcuts;
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "t":
        case "T":
          if (!shortcuts) return;
          e.preventDefault();
          setTutorOpen((v) => !v);
          break;
        case " ":
        case "k":
        case "K":
          if (!shortcuts) return;
          e.preventDefault();
          actions.toggle();
          break;
        case "ArrowRight":
        case "ArrowLeft": {
          /* FINISH-LINE 88 (Director 22:20): the deck RUNS right-to-left
             in AR — the next step sits to the LEFT of the current one, so
             the key that points at it advances. EN runs left-to-right.
             (The old mapping was hardcoded left-to-right in AR, and its
             EN branch was inverted outright.) While the fullscreen focus
             deck is open the TerminalFrame handler owns the arrows —
             both window listeners would otherwise fire and double-step. */
          if (document.documentElement.dataset.focus === "1") break;
          const forward = rtl ? e.key === "ArrowLeft" : e.key === "ArrowRight";
          if (forward) actions.next();
          else actions.prev();
          break;
        }
        case "Home":
          actions.seekStep(0);
          break;
        case "End":
          actions.seekStep(stepsLength - 1);
          break;
        case "r":
        case "R":
          if (!shortcuts) return;
          actions.restart();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [actions, stepsLength, onClose, setTutorOpen]);
}
