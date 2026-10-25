"use client";

/* ============================================================
   State & Persistence (Zustand, versioned localStorage)
   SSR-safe: initial state never touches localStorage; the persist
   middleware rehydrates after mount. Hostile-storage environments
   degrade to in-memory state, never a crash.
   ============================================================ */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Lang } from "@/lib/i18n/dictionaries";
import { getCatalog, loadEn } from "@/lib/i18n/catalog";
import { replaceLocaleSegment } from "@/lib/i18n/locale-path";

/* W3-P3.1-A — stale-response guard for the async EN title write: a
   fast ar→en→ar toggle must not let an in-flight loadEn() overwrite
   the AR title set synchronously by the newer setLang call. */
let langTitleSeq = 0;

/* ---------- safe storage wrapper ---------- */
function safeStorage() {
  const mem = new Map<string, string>();
  return {
    getItem: (name: string) => {
      try {
        return window.localStorage.getItem(name);
      } catch {
        return mem.get(name) ?? null;
      }
    },
    setItem: (name: string, value: string) => {
      try {
        window.localStorage.setItem(name, value);
      } catch {
        mem.set(name, value);
      }
    },
    removeItem: (name: string) => {
      try {
        window.localStorage.removeItem(name);
      } catch {
        mem.delete(name);
      }
    },
  };
}

export type ThemeName = "paper" | "terminal";

interface ThemeState {
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
  toggle: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "paper",
      setTheme: (theme) => {
        if (typeof document !== "undefined") {
          document.documentElement.dataset.theme = theme;
        }
        set({ theme });
      },
      toggle: () => get().setTheme(get().theme === "paper" ? "terminal" : "paper"),
    }),
    {
      /* The first REAL version bump (migration rehearsal):
         v2 adds `migratedFrom` so "migrated" is forever distinguishable
         from "empty" (the ceremony: docs/testing/store-versioning.md). */
      name: "deepwire-theme-v1",
      version: 2,
      storage: createJSONStorage(safeStorage),
      migrate: (persisted, fromVersion) => ({
        ...(persisted as ThemeState),
        migratedFrom: fromVersion,
      }),
      onRehydrateStorage: () => (state) => {
        if (state && typeof document !== "undefined") {
          document.documentElement.dataset.theme = state.theme;
        }
      },
    }
  )
);

interface LangState {
  lang: Lang;
  /** Q5.7 — true once the persisted choice has been read (prevents
      URL-wins syncs from overwriting an un-read stored preference). */
  hasHydrated: boolean;
  setLang: (l: Lang) => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: "ar",
      hasHydrated: false,
      setLang: (lang) => {
        if (typeof document !== "undefined") {
          document.documentElement.lang = lang;
          document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
          /* W3-P3.1-A — AR is static (sync write); EN resolves from the
             lazy catalog chunk. Post-hydration store action — no
             hydration risk; render-path strings swap via the provider. */
          const seq = ++langTitleSeq;
          if (lang === "ar") {
            document.title = getCatalog("ar").ui.meta.title;
          } else {
            void loadEn().then((c) => {
              if (seq === langTitleSeq) document.title = c.ui.meta.title;
            });
          }
          /* Q5.5 — persist the choice for the server: middleware reads
             this cookie when the URL carries no explicit locale, and
             the URL's [locale] segment stays in sync. */
          document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
          replaceLocaleSegment(lang);
        }
        set({ lang });
      },
    }),
    {
      name: "deepwire-lang-v1",
      version: 1,
      storage: createJSONStorage(safeStorage),
      /* P0-b root cause (ORDERS 18:30): the OLD callback referenced
         `useLangStore` while create() was still running — a TDZ
         ReferenceError zustand swallows, so the flag NEVER flipped in
         the browser (the director's frozen `hasHydrated:false`
         snapshot) and every post-hydration catalog swap was skipped.
         No flip here at all: the flag is driven BELOW, after create()
         returns — persist.hasHydrated() covers the sync-storage case
         (already rehydrated during create), onFinishHydration covers
         every rehydrate after that. The stores-platform law (Q5.7)
         keeps its contract: false at import in bun, true once the
         persisted choice has been read. */
    }
  )
);

/* P0-b: hasHydrated flip, TDZ-safe (see the persist config above). */
if (typeof window !== "undefined" && useLangStore.persist.hasHydrated()) {
  useLangStore.setState({ hasHydrated: true });
}
useLangStore.persist.onFinishHydration(() => useLangStore.setState({ hasHydrated: true }));


/* ---------- progress store ---------- */
/* Q7.3 — derived union re-exported from the content model (single definition) */
export type { ModuleId } from "@/content/types";
import type { ModuleId } from "@/content/types";

interface ProgressState {
  seen: Record<string, true>; // conceptId -> seen
  /* Q8.3 — the single write path for "seen". Idempotent: an
     already-seen id returns the same state reference, so neither a
     subscriber re-render nor a persist localStorage write can occur.
     Sole invoker: the concept overlay (open effect + quiz pass);
     the landing, journey, header and analytics only read. */
  markSeen: (conceptId: string) => void;
  reset: () => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      seen: {},
      markSeen: (conceptId) =>
        set((s) => (s.seen[conceptId] ? s : { seen: { ...s.seen, [conceptId]: true } })),
      reset: () => set({ seen: {} }),
    }),
    {
      name: "deepwire-progress-v1",
      version: 1,
      storage: createJSONStorage(safeStorage),
    }
  )
);

/* memoized derived selectors (stable references) */
export function moduleProgress(
  seen: Record<string, true>,
  ids: readonly string[]
): { seen: number; total: number } {
  let n = 0;
  for (const id of ids) if (seen[id]) n++;
  return { seen: n, total: ids.length };
}

/* ---------- settings store ---------- */
export type PlaybackMode = "guided" | "loop";

interface SettingsState {
  cameraHintDismissed: boolean;
  tiltHintDismissed: boolean;
  defaultSpeed: number; // 0.5–2
  defaultMode: PlaybackMode;
  paused: boolean;
  /* Q6.4 (P10-B1): single-key global shortcuts (p / t / k / space / r) can
     be disabled — WCAG 2.1.4 character-key shortcuts need an off switch.
     Escape and arrow/Home/End navigation stay live (non-character keys,
     required for keyboard reachability). Toggled from the command palette. */
  keyboardShortcuts: boolean;
  dismissCameraHint: () => void;
  dismissTiltHint: () => void;
  setDefaultSpeed: (s: number) => void;
  setDefaultMode: (m: PlaybackMode) => void;
  setPaused: (paused: boolean) => void;
  setKeyboardShortcuts: (on: boolean) => void;
}

function validSpeed(s: unknown): number {
  return typeof s === "number" && s >= 0.5 && s <= 2 ? s : 1;
}
function validMode(m: unknown): PlaybackMode {
  return m === "loop" ? "loop" : "guided";
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      cameraHintDismissed: false,
      tiltHintDismissed: false,
      defaultSpeed: 1,
      defaultMode: "guided" as PlaybackMode,
      paused: false,
      keyboardShortcuts: true,
      dismissCameraHint: () => set({ cameraHintDismissed: true }),
      dismissTiltHint: () => set({ tiltHintDismissed: true }),
      setDefaultSpeed: (defaultSpeed) => set({ defaultSpeed: validSpeed(defaultSpeed) }),
      setDefaultMode: (defaultMode) => set({ defaultMode: validMode(defaultMode) }),
      setPaused: (paused) => set({ paused }),
      setKeyboardShortcuts: (keyboardShortcuts) => set({ keyboardShortcuts }),
    }),
    {
      name: "deepwire-settings-v1",
      version: 1,
      storage: createJSONStorage(safeStorage),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<SettingsState>;
        return {
          ...current,
          ...p,
          defaultSpeed: validSpeed(p.defaultSpeed),
          defaultMode: validMode(p.defaultMode),
          keyboardShortcuts: p.keyboardShortcuts !== false,
        };
      },
    }
  )
);

/* ---------- quiz best scores ---------- */
interface QuizState {
  best: Record<string, number>; // conceptId -> best score (0–1)
  recordBest: (conceptId: string, score: number) => void;
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      best: {},
      recordBest: (conceptId, score) =>
        set((s) => ({
          best: { ...s.best, [conceptId]: Math.max(score, s.best[conceptId] ?? 0) },
        })),
    }),
    {
      name: "deepwire-quiz-v1",
      version: 1,
      storage: createJSONStorage(safeStorage),
    }
  )
);
