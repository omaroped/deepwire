"use client";

import { useEffect } from "react";
import { usePaletteStore } from "@/stores/palette";
import { LOCALES } from "@/lib/i18n/locale-path";

/* Global ⌘K / Ctrl+K. Mounted once in the locale layout, so it
   survives route changes: a press during the landing's re-mount
   after a concept overlay closes is kept in usePaletteStore instead
   of being dropped (see src/stores/palette.ts). The palette itself
   is rendered by the landing page only, so the hotkey acts on the
   landing path (/{locale}) and leaves every other route alone. */
function onLanding(pathname: string): boolean {
  const seg = pathname.split("/").filter(Boolean);
  return seg.length === 0 || (seg.length === 1 && (LOCALES as readonly string[]).includes(seg[0]));
}

export function PaletteHotkey() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey || e.key.toLowerCase() !== "k") return;
      if (!onLanding(window.location.pathname)) return;
      e.preventDefault();
      usePaletteStore.getState().toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
