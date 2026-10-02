/* ============================================================
   Q6.1 — the motion token system (single source of truth)

   Before this file every guided scene re-declared the same three
   consts (`const INTRO`, `const VISIBLE`, `const EASE`) — 45 files,
   135 identical lines, one outlier. This module replaces them with
   imports; scenes bind the legacy local names via
   `import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion"`
   so scene JSX is untouched (P08 law: const definitions swapped for
   imports only).

   AUDIT (P08-B1, rg over src/components/animations/**.tsx):
   - Durations: every local EASE used 0.4s → DUR.base. No scene uses
     a second duration; fast/slow exist for shell UI and future scenes.
   - Easing: exactly ONE cubic-bezier exists locally — [0.16,1,0.3,1]
     (51 sites: 45 EASE consts + 6 inline). Named easings elsewhere:
     "linear" 57× (loops only), easeOut 19×, easeInOut 13×, easeIn 6×.
     So standard/enter/exit all bind the house curve today — enter and
     exit are intent tokens, not new timing characters (law: never
     silently change a scene's timing character).
   - Entrance presets: 44× `{ opacity: 0, y: 14 }` + ONE outlier,
     storyboards.tsx `{ opacity: 0, y: 12 }` (preserved as INTRO_SUBTLE,
     imported back under the INTRO name there).
   - Stagger: `delay: i * 0.25` is the dominant rhythm (~30 sites
     across py-/rb- scenes); rb-origins keeps its authored local
     BEAT = 0.12 rhythm.
   ============================================================ */

import type { Transition, TargetAndTransition } from "framer-motion";

/* ---------- durations (seconds) ---------- */

export const DUR = {
  /** micro feedback (chips, hovers, shell UI) */
  fast: 0.18,
  /** the house scene beat — every local EASE used this */
  base: 0.4,
  /** slow reveals (shell panels, future scenes) */
  slow: 0.8,
} as const;

/* ---------- easings (cubic-bezier arrays) ---------- */

const HOUSE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const EASE = {
  /** the house curve — the single easing the scene library uses */
  standard: HOUSE,
  /** entrances ride the same house curve (audit: no local alternative) */
  enter: HOUSE,
  /** departures ride the same house curve (audit: no local alternative) */
  exit: HOUSE,
} as const;

/* ---------- stagger ---------- */

/** dominant local stagger step — `delay: i * STAGGER` (~30 sites) */
export const STAGGER = 0.25;

/* ---------- entrance presets (the legacy scene consts) ---------- */

/** dominant local INTRO — 44 scenes */
export const INTRO: TargetAndTransition = { opacity: 0, y: 14 };
/** storyboards.tsx outlier — gentler lift, value preserved */
export const INTRO_SUBTLE: TargetAndTransition = { opacity: 0, y: 12 };
/** the rest state every entrance lands on */
export const VISIBLE: TargetAndTransition = { opacity: 1, y: 0 };

/* ---------- composed scene transition ---------- */

/** what every scene's local `const EASE` was: DUR.base + EASE.standard.
 *  Scenes import it as `SCENE_EASE as EASE` — JSX unchanged. */
export const SCENE_EASE: Transition = { duration: DUR.base, ease: EASE.standard };
