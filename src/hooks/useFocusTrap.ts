"use client";

/* ============================================================
   P04-B1 — shared focus trap for the hand-rolled dialog surfaces.

   Radix Dialog traps focus for the command palette and glossary
   (palette:12); every other role=dialog overlay on the platform
   is hand-rolled (concept overlay, lab shell, analytics
   dashboard, tutor side sheet, mobile drawer) and previously
   only CLAIMED to be focus-trapped — keyboard users could Tab
   into the dead page beneath. This hook gives those surfaces the
   same behavior Radix provides:

   - on activation: focus moves to the first focusable element
     inside the container (the close affordance in practice),
     and the previously focused element is remembered;
   - Tab / Shift+Tab cycle within the container (focusables are
     re-queried on every keystroke, so lazily mounted content is
     included; display:none elements are skipped);
   - Escape (optional onEscape) hands the key to the owner;
   - on deactivation / unmount: focus returns to the element
     that was focused before activation (Radix restore law).

   RTL-safe by construction: tab order follows DOM order, never
   the visual axis, so nothing here depends on dir.
   ============================================================ */

import { useEffect, useRef } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function focusables(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) =>
      /* display:none subtrees report a null offsetParent (the fixed
         dialog containers themselves are never in the query) */
      el.offsetParent !== null || el === document.activeElement
  );
}

export function useFocusTrap<T extends HTMLElement = HTMLDivElement>(
  active: boolean,
  onEscape?: (e: KeyboardEvent) => void
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!active) return;
    const container = ref.current;
    if (!container) return;

    const prev = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusFirst = () => {
      const items = focusables(container);
      (items[0] ?? container).focus({ preventScroll: true });
    };
    focusFirst();

    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      const inside = el instanceof Node && container.contains(el);
      if (e.key === "Escape") {
        /* only when focus actually lives here — a Radix layer above
           (palette/glossary) owns Escape while it is open */
        if (onEscape && (inside || el === document.body)) onEscape(e);
        return;
      }
      if (e.key !== "Tab") return;
      if (!inside) {
        /* focus fell out (e.g. body after a programmatic blur): pull it
           back in. If focus deliberately sits inside another layer, the
           Radix trap there already keeps it — stay silent. */
        if (el === document.body) {
          e.preventDefault();
          focusFirst();
        }
        return;
      }
      const items = focusables(container);
      if (items.length === 0) {
        e.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (el === first || el === container)) {
        e.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!e.shiftKey && el === last) {
        e.preventDefault();
        first.focus({ preventScroll: true });
      } else if (!items.includes(el as HTMLElement)) {
        e.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    /* document-level so a focus that slipped to <body> is caught too;
       the containment checks above keep foreign layers untouched */
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus({ preventScroll: true });
    };
  }, [active, onEscape]);

  return ref;
}
