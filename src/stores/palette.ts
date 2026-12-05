"use client";

/* ============================================================
   Command palette open state (not persisted).
   Lives outside the landing page component on purpose: closing a
   concept overlay navigates back to /{locale}, and the landing
   re-mounts behind a Suspense boundary. While it is suspended no
   landing listener exists, so a ⌘K / Ctrl+K pressed in that gap
   was dropped (the "first press lost after an overlay closes"
   bug). The hotkey listener now lives in the locale layout
   (PaletteHotkey) and writes here; the landing reads this store
   when it mounts, so the press opens the palette once it renders.
   ============================================================ */

import { create } from "zustand";

interface PaletteState {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
}

export const usePaletteStore = create<PaletteState>()((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
  toggle: () => set((s) => ({ open: !s.open })),
}));
