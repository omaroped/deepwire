# ELEMENT INVENTORY — DeepWire (DISCOVER, Task P01-W1)

Protocol v4 · UI law: "Every page and every element sits in the ELEMENT INVENTORY with an
accepted upgrade" (ULTIMATE-VERSION.md). This file enumerates every route, every element
rendered there, the states **actually present in code** (verified by reading the component;
if a state does not exist the cell says `missing`), and upgrade notes. Terse by law.

Rows are numbered → totals are auditable. A row may group repeats (e.g. 4 module tabs = 1 row).

---

## 0. Route map (read from src/app/**)

| route | file | purpose |
|---|---|---|
| `/` | `src/app/page.tsx` | platform shell: hero + journey + module switch via `?m=&c=&mode=&step=&lab=` query router |
| `/concept/[id]` | `src/app/concept/[id]/page.tsx` + `concept-boot.tsx` | static SEO brief (crawler), boots JS visitors into `/` query state |
| `/audit` | `src/app/audit/page.tsx` + `AuditProbeClient.tsx` | TEST-ONLY deterministic capture probe (scene/lab/tutor modes), token-gated |
| `/proto/phone` | `src/app/proto/phone/page.tsx` + `proto-client.tsx` | TEST-ONLY phone-strategy prototype A/B (NEEDS-OMAR), token-gated |
| `/glyph-ruler` | `src/app/glyph-ruler/page.tsx` + `glyph-ruler-client.tsx` | TEST-ONLY font determinism harness, token-gated |
| `/offline` | `src/app/offline/page.tsx` | static offline fallback (SW) |
| boundaries | `src/app/loading.tsx`, `error.tsx`, `global-error.tsx`, `not-found.tsx` | route loading + error surfaces |
| layout | `src/app/layout.tsx` + `globals.css` | fonts, FOUC bootstrap, metadata, global a11y hooks |

The concept overlay, lab surface, palette, glossary, analytics dashboard and feedback widget
are overlays rendered **by `/`** (after `/concept/[id]` boots into it) — inventoried under §2.

---

## 1. Shared chrome (every route)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 1 | FOUC bootstrap (theme+lang+dir pre-paint) | `src/app/layout.tsx:121-141` | none (pre-paint) | keep; source of `data-theme`/`dir` for every page |
| 2 | Global focus ring | `src/app/globals.css:315-319` | `:focus-visible` 2px `var(--accent)` global | inputs/textareas opt out (`outline-none` + border-color swap: tutor-panel:250, glossary-dialog:126, feedback-widget:172, sandbox-panel:166) → weaker focus affordance; standardize |
| 3 | Reduced-motion kill | `globals.css:321-335` | CSS anims + SMIL (`.amb-anim`) covered | JS timer loops NOT covered (see #31) |
| 4 | Global pause freeze | `globals.css:337-343` + `src/components/platform/pause-control.tsx:45-91` | `data-paused`: CSS play-state, SMIL clocks, MotionConfig reducedMotion | same JS-timer gap as #3 |
| 5 | FAB suppression hooks | `globals.css:351-363` | `data-terms`/`data-focus` hide `[data-feedback-fab]`/`[data-tutor-fab]` | attribute-selector coupling; document or componentize |
| 6 | Theme tokens | `globals.css:98,143` (`[data-theme=paper|terminal]`, 78 `var(--)` refs) | 2 themes, first-class | `dark:` variants banned (comment globals.css:8) — violated by #76 |

## 2. `/` — platform page (`src/app/page.tsx` + platform components)

### 2a. Header (`src/components/platform/header.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 7 | Logo button | header.tsx:184-195 | focus global only; **hover: missing** | resets to networking; no hover affordance |
| 8 | Module tab (×4) | header.tsx:200-215 | hover bg/text, active `aria-current`, label nowrap | horizontal scroll nav (`no-scrollbar`) for >4 courses |
| 9 | Progress ring in tab | header.tsx:147-167 | stroke-dashoffset transition 0.6s | logic duplicated with #34/#124 (smell) |
| 10 | Coming-soon locked tab | header.tsx:170-178, 217-226 | `cursor-not-allowed` + title tooltip; **disabled attr: missing** (span) | desktop slices to 1 teaser, drawer keeps 4 — duplicated list |
| 11 | Pause button | pause-control.tsx:99-112 | hover, `aria-pressed` | shared: header + overlay header (#46) |
| 12 | Labs menu trigger | header.tsx:56-72 | hover, `aria-expanded`, chevron rotate | hand-rolled dropdown, not Radix |
| 13 | Labs menu panel + items | header.tsx:73-109 | item hover, Esc, click-outside | `role=menu` but **no arrow-key navigation** |
| 14 | Search trigger (⌘K) | header.tsx:241-252 | hover, `aria-keyshortcuts` | placeholder ≥lg only; icon-only below |
| 15 | Glossary trigger | header.tsx:254-260 | hover | icon-only |
| 16 | Analytics trigger | header.tsx:262-269 | hover, title | icon-only |
| 17 | Lang toggle | header.tsx:270-276 | hover; **aria-pressed: missing** | text badge ع/EN; single button cycles |
| 18 | Theme toggle | header.tsx:277-286 | hover, `aria-pressed`, `dw-pop-in` icon swap (key remount) | |
| 19 | Mobile menu button | header.tsx:287-293 | focus global; hover: missing | `lg:hidden` |
| 20 | Drawer backdrop | header.tsx:304-307 | click-close | `bg-black/40`, `dw-fade` |
| 21 | Drawer sheet + close | header.tsx:308-318 | `dw-sheet-up`, `role=dialog aria-modal` | **no focus trap**; drag handle is decorative |
| 22 | Drawer module rows | header.tsx:320-335 | active bg | duplicates #8 (same Ring + labels) |
| 23 | Drawer lab/search/glossary/analytics rows | header.tsx:337-385 | **hover: missing** (static `bg-panel`) | the only nav rows with no hover state |
| 24 | Drawer coming-soon grid | header.tsx:387-396 | none | duplicated #10 |

### 2b. Hero (`src/components/platform/hero.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 25 | Module badge pill | hero.tsx:112-118 | `dw-rise` re-mount per module/lang | |
| 26 | H1 / sub paragraph | hero.tsx:120-132 | `dw-rise` / `dw-rise-80` | |
| 27 | Verified-clauses pill | hero.tsx:137-145 | conditional (count>0) | number from `docs/counts.json` token |
| 28 | CTA button | hero.tsx:148-154 | hover scale+bg, active scale; **disabled: missing** (n/a) | scrolls to #journey |
| 29 | Time hint | hero.tsx:155-158 | none | static text |
| 30 | LiveTerminal | hero.tsx:21-69 | typing/holding/deleting phases; caret `animate-pulse` | **JS setTimeout loop — not stopped by data-paused (#4) nor prefers-reduced-motion (#3)** |
| 31 | Ambient canvas card | hero.tsx:167-184 | SMIL loop (pause-aware), `dw-scale-in`, live ping badge | SMIL pauses correctly via #4 |
| 32 | Aura blurs | hero.tsx:98-107 | none | `start-/end-` inset → mirror in RTL ✓ |

### 2c. Journey (`src/components/platform/journey.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 33 | Recap ring card | journey.tsx:146-171 | ring transition | duplicate of #9 math |
| 34 | Phase header + number chip | journey.tsx:183-194 | none | |
| 35 | Phase state pill | journey.tsx:196-205 | 3 states: not-started / in-progress / complete (color+text) | color classes duplicated |
| 36 | ConceptCard button | journey.tsx:76-122 | hover lift+border+shadow+title color; focus & pointerenter prefetch (`prefetchConceptAssets`) | whole card is one button ✓ |
| 37 | AmbientPreview (lazy loop) | journey.tsx:21-44 | loading: Suspense grid placeholder; inView once (`useReveal`) | `∞ loop` badge |
| 38 | Seen badge | journey.tsx:85-89 | static | green circle |
| 39 | Interactive chip | journey.tsx:97-102 | static | bespoke-only |
| 40 | Card meta row | journey.tsx:106-119 | none | Play icon mirrored `rtl:-scale-x-100` ✓ |

### 2d. Footer (`src/components/platform/footer.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 41 | Footer block | footer.tsx:14-26 | none | year via `new Date()` (client comp; hydration-safe but re-renders) |

## 3. Concept overlay (shared: `/` + `/concept/[id]`)

### 3a. Shell + frame (`src/components/concept/concept-overlay.tsx`, `terminal-frame.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 42 | Overlay container | concept-overlay.tsx:220-231 | framer fade, `role=dialog aria-modal`, body scroll lock | **focus trap: missing** (header comment claims "focus-trapped"; only Radix dialogs trap) |
| 43 | Concept-not-found state | concept-overlay.tsx:163-172 | close button | |
| 44 | Loading shell | concept-overlay.tsx:175-199 | spinner + "preparing" label; framer fade | honest per-concept chunk loading ✓ |
| 45 | Overlay header (module chip, title, sparkles, pause, close) | concept-overlay.tsx:238-254 | close hover; sparkles = seen | duplicated pattern with lab-shell:84-101 (smell) |
| 46 | Keyboard map | concept-overlay.tsx:97-150 | Esc/space/k/t/r/arrows/Home/End; **RTL-aware arrows**; guards: inputs, Radix layer, tutor open, focus mode | |
| 47 | Meta strip | concept-overlay.tsx:326-338 | none | url chip is `dir=ltr` island ✓ |
| 48 | TerminalFrame + traffic dots + URL bar | terminal-frame.tsx:81-93 | URL bar `dir=ltr` island | |
| 49 | Mode tabs (guided/loop) | terminal-frame.tsx:95-98, 142-171 | `role=tab aria-selected`, live ping dot on loop | |
| 50 | Focus (fullscreen) toggle | terminal-frame.tsx:100-107, 42-68 | `aria-pressed`, hover, Esc exits; sets `html[data-focus]` | hides FABs via #5 |
| 51 | Deck floating arrows (focused) | terminal-frame.tsx:117-136 | disabled `opacity-30`, hover, mirrored chevrons | deck keys Space/arrows guarded for inputs |
| 52 | StepFade wrapper | terminal-frame.tsx:345-359 | framer y/opacity; respects MotionConfig pause ✓ | |

### 3b. Player + narration (`terminal-frame.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 53 | Segmented progress (per-step, click-to-seek) | terminal-frame.tsx:210-233 | `role=progressbar` aria; **RTL-corrected click math** (:219-222); hover: missing | only progress control with RTL seek math |
| 54 | Prev / Next buttons | terminal-frame.tsx:238-250 | disabled at bounds (`opacity-30`), hover; mirrored icons | |
| 55 | Play/Pause primary | terminal-frame.tsx:241-247 | hover scale, active scale, icon swap; Play glyph RTL offset fix | |
| 56 | Restart | terminal-frame.tsx:251-253 | hover; disabled: n/a | |
| 57 | Step counter | terminal-frame.tsx:257-259 | none | `aria-hidden` (duplicated in NarrationPanel) |
| 58 | Speed pill | terminal-frame.tsx:260-267 | hover border/color; cycles speeds | no menu; label includes value ✓ |
| 59 | NarrationPanel | terminal-frame.tsx:299-324 | `aria-live=polite`; **"sticky" claimed in comment, no sticky class** | comment/code drift |
| 60 | LoopPanel | terminal-frame.tsx:328-341 | live ping | |

### 3c. Camera stage (`src/components/concept/camera-stage.tsx`, `focus-camera.tsx`, `sandbox-panel.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 61 | Stage frame | camera-stage.tsx:490-496 | cursor grab/grabbing, `touchAction: pan-y`, dblclick reset | |
| 62 | Orbit layer (tilt) | camera-stage.tsx:498-507 | spring yaw/pitch, clamp ±35°/±25° | |
| 63 | Camera pan/zoom layer | camera-stage.tsx:508-517 | wheel anchor zoom (1–4.5×), pointer pan clamp+slack, pinch+two-finger pan (:276-335) | native non-passive listeners |
| 64 | Hint chips (pan / tilt) | camera-stage.tsx:70-106, 532-537 | delayed show (700/300ms), dismiss persisted in settings, pointer-aware (coarse → touch text), docked variant on phone | RTL centering handled (`rtl:translate-x-1/2`) |
| 65 | Camera dock pill | camera-stage.tsx:380-443 | fold spring on hover/tap (`dockOpen`), zoom% badge button, `aria-expanded` | phone: dock row BELOW stage (chrome never covers svg) |
| 66 | Zoom − / + / tilt / reset buttons | camera-stage.tsx:397-430 | hover; tilt `aria-pressed` + active tint | |
| 67 | Phone dock row + `camera ×k` badge | camera-stage.tsx:544-557 | honest effective-scale badge, `dir=ltr` | Q4.6 law ✓ |
| 68 | Overlays slot | camera-stage.tsx:522-524 | pointer-events-none wrapper | children opt in |
| 69 | FocusCamera (spring framing) | focus-camera.tsx:30-90 | spring k, clamp 1..2.6, ResizeObserver, onScale telemetry | **duplicate implementation at `src/app/proto/phone/focus-camera.tsx`** (smell) |
| 70 | SandboxPanel (collapsible controls) | sandbox-panel.tsx:63-235 | collapse rotate (RTL-aware), reset, range/toggle/text/select params, action buttons (primary/ghost, active scale) | floats over stage above transform layer |
| 71 | Switch primitive | `src/components/ui/switch.tsx:8-31` | checked/unchecked, focus-visible ring, disabled | **shadcn tokens `bg-primary`/`bg-input` + `dark:` variants — violates CSS-var law + `dark:` ban (globals.css:8)**; only file in `src/components/ui/` |

### 3d. Deep dive (`src/components/concept/deep-dive.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 72 | Section headers + icon tiles | deep-dive.tsx:26-40 | whileInView fade once | |
| 73 | Overview paragraphs | deep-dive.tsx:42-49 | none | Arabic leading 1.9 ✓ |
| 74 | Analogy callout | deep-dive.tsx:52-57 | none | start-side accent bar ✓ |
| 75 | Term cards | deep-dive.tsx:60-76 | hover lift | Latin token LTR island ✓ |
| 76 | Real-world numbered list | deep-dive.tsx:79-93 | none | sr-only fact labels ✓ |

### 3e. Quiz (`src/components/concept/quiz/quiz-panel.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 77 | Quiz header | quiz-panel.tsx:76-81 | none | |
| 78 | Submit-all button | quiz-panel.tsx:104-110 | disabled until all answered (opacity+cursor), hover scale, disabled:hover:scale-100 ✓ | |
| 79 | Result card + ScoreRing | quiz-panel.tsx:112-134, 142-168 | animated ring (framer), pass/fail color, best score | 4th hand-rolled ring (smell) |
| 80 | Retry button | quiz-panel.tsx:126-132 | hover border/color | reshuffle per attempt (deterministic) ✓ |
| 81 | QuestionCard + check button | quiz-panel.tsx:206-270 | shake on wrong (0.35s), check disabled w/o answer, `enabled:hover:` gating ✓ | |
| 82 | Feedback + explanation block | quiz-panel.tsx:237-257 | correct/wrong colors, height auto-animate | |
| 83 | MCQ options | quiz-panel.tsx:275-330 | radiogroup; selected / correct / wrong-selected states; disabled after check; hover | |
| 84 | Ordering item + ↑/↓ buttons | quiz-panel.tsx:334-384 | disabled at bounds; **aria-label literals "up"/"down" — EN, unlocalized** (:365,:374) | arrow glyphs `↑`/`↓` not mirrored |
| 85 | Matching term/def buttons | quiz-panel.tsx:388-464 | term selected ring, bound state, def taken line-through + disabled, `enabled:hover` | |

### 3f. AI Tutor (`src/components/concept/tutor-panel.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 86 | Tutor FAB | tutor-panel.tsx:127-145 | hover brightness, active scale, entrance/exit, `data-tutor-fab` | END corner; hidden while terms/focus (#5) |
| 87 | Side sheet + close | tutor-panel.tsx:148-177 | slide from `end-0`, `role=dialog`, `data-tutor-open`, Esc capture (:72-81) | no focus trap (own Esc only) |
| 88 | Context chip | tutor-panel.tsx:180-185 | pulse dot; mirrors concept/step/mode live ✓ | |
| 89 | Quick prompts (empty state) | tutor-panel.tsx:189-200 | hover lift | doubles as empty state ✓ |
| 90 | Message bubbles | tutor-panel.tsx:202-220 | user/assistant variants; offline badge (`WifiOff`, amber) | autoscroll (:67-69) |
| 91 | Busy state | tutor-panel.tsx:221-228 | Loader2 spin + "thinking" | |
| 92 | Question textarea | tutor-panel.tsx:234-251 | focus:border-accent (`outline-none` — see #2), maxLength 600 | Enter=send, Shift+Enter=newline |
| 93 | Send button | tutor-panel.tsx:252-259 | disabled (empty/busy) `opacity-50`, hover brightness, active scale, mirrored icon | |
| 94 | Clear button | tutor-panel.tsx:261-269 | hover color | |

### 3g. Prev/next nav

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 95 | ConceptNav prev/next | concept-overlay.tsx:387-438 | hover lift+border, chevron color, mirrored icons | last-in-module dashed placeholder (empty state ✓) |

## 4. Labs (`src/components/playground/`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 96 | LabShell (header, tagline, Esc, scroll lock) | lab-shell.tsx:71-127 | close hover; Esc guarded for inputs + Radix layers | header duplicated from #45 |
| 97 | Related-concept chips | lab-shell.tsx:110-126 | hover lift + border + icon color; empty: hidden | mirrored ArrowLeft ✓ |
| 98 | LabFrame (dots + URL + badge) | lab-shell.tsx:134-156 | none | same chrome as #48 |
| 99 | Network lab workbench | network-lab.tsx (770 lines) | (P01-W2 scope) | **file >400-line law (×1.9)** |
| 100 | Python lab workbench | python-lab.tsx (679 lines) | (P01-W2 scope) | >400-line law |
| 101 | Robotics lab workbench | robotics-lab.tsx (489 lines) | (P01-W2 scope) | >400-line law |
| 102 | Audit lab mount (chrome-less) | `src/app/audit/AuditProbeClient.tsx:122-131` | `data-audit-html-root` | shell deliberately excluded for audits |

## 5. Dialogs & global widgets

### 5a. Command palette (`src/components/platform/command-palette.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 103 | Overlay + panel | command-palette.tsx:129-139 | fade; slide from inline-**start** (RTL anchor ✓), CSS-var keyframes | Radix: focus trap ✓ |
| 104 | Search input + kbd hint | command-palette.tsx:151-163 | placeholder; ⌘K/Ctrl K per platform | |
| 105 | Arabic-aware filter | command-palette.tsx:49-75 | ranking documented (exact>prefix>word>substring) | diacritics/tatweel/alef/ya normalization ✓ |
| 106 | No-results empty state | command-palette.tsx:170-172 | cmdk `Empty` ✓ | |
| 107 | Rows (modules/concepts/terms/actions) | command-palette.tsx:175-250, Row:300-339 | `data-[selected]` bg/text, `data-[disabled]` opacity, chevron reveal on select, mirrored, Latin title `dir=ltr` | |
| 108 | Footer key hints | command-palette.tsx:255-268 | none | |

### 5b. Glossary (`src/components/platform/glossary-dialog.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 109 | Dialog + overlay | glossary-dialog.tsx:79-91 | zoom/fade, Radix trap ✓ | |
| 110 | Header + close | glossary-dialog.tsx:94-115 | close hover | |
| 111 | Search input + count | glossary-dialog.tsx:117-131 | count label reactive | `outline-none` (see #2) |
| 112 | Filter pills (all + 4 modules) | glossary-dialog.tsx:133-157, FilterPill:249-280 | `role=tab aria-selected`, active solid accent (accent-aware bg) | |
| 113 | Grouped term list + empty state | glossary-dialog.tsx:160-189 | per-group count, empty message ✓ | |
| 114 | TermCard + open-concept chip | glossary-dialog.tsx:197-245 | card hover lift; chip hover; AR-lead / EN-lead swap by lang ✓ | |

### 5c. Analytics dashboard (`src/components/platform/analytics-dashboard.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 115 | Container + close | analytics-dashboard.tsx:272-293 | `dw-fade`, Esc (input-guarded), scroll lock | custom overlay idiom (3rd modal idiom) |
| 116 | StatCards ×4 | analytics-dashboard.tsx:30-60, 298-326 | none (static); accent `color-mix` tile; numerals `dir=ltr` | |
| 117 | ModuleBar ×n | analytics-dashboard.tsx:80-116, 328-344 | `role=progressbar` aria; 3% min-width trick | 5th progress primitive |
| 118 | TimeBar ×n | analytics-dashboard.tsx:120-136, 346-362 | label inside bar (M95 fix), 18% min | |
| 119 | Quiz rows + no-attempts note | analytics-dashboard.tsx:364-390 | attempts=0 empty note ✓; % pill `dir=ltr` | |
| 120 | Tutor stats | analytics-dashboard.tsx:392-408 | none | |
| 121 | 14-day ActivityChart (SVG) | analytics-dashboard.tsx:138-174, 410-415 | zero-day stub rects; grid hairlines; `aria-label` covers today only | LTR geometry, labels outside (comment) |
| 122 | Empty state + start button | analytics-dashboard.tsx:417-431 | dashed card, hover scale | |
| 123 | Privacy note + reset button | analytics-dashboard.tsx:434-452 | transient done state (1.6s), icon swap | **destructive reset with NO confirm dialog** |

### 5d. Feedback widget (`src/components/platform/feedback-widget.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 124 | Launcher FAB | feedback-widget.tsx:224-238 | hover border/color, active scale, `data-feedback-fab`, `aria-expanded`; steps aside when modals open (`hidden` prop) | START corner; beta badge |
| 125 | Slide-out panel + close | feedback-widget.tsx:116-141 | `dw-sheet-up`, Esc + click-outside, `aria-modal=false` (non-blocking ✓) | |
| 126 | Category chips ×6 | feedback-widget.tsx:146-164 | `aria-pressed`, active solid | |
| 127 | Note textarea | feedback-widget.tsx:166-173 | focus border (see #2), 2000-char cap | |
| 128 | Auto-context chips | feedback-widget.tsx:175-193 | none | concept/step/mode/theme auto-attached |
| 129 | Error note | feedback-widget.tsx:195-200 | error state ✓ | **hard-coded `text-[#B3452F]`** — not a theme token |
| 130 | Send button (idle/sending/sent/error) | feedback-widget.tsx:202-217 | sending spinner + label swap, disabled during send, hover, active | |
| 131 | Sent confirmation | feedback-widget.tsx:137-142 | auto-close 2.2s | |
| 132 | contextLabel logic | feedback-widget.tsx:102-106 | — | **dead ternary: both branches return `context.conceptId`** |

### 5e. Terms banner + SW toast

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 133 | Terms banner | terms-banner.tsx:70-109 | fixed bottom, `dir` per lang, sets `data-terms`; accept button: **hover/focus styles: missing** (cursor only) | inline styles; `TERMS_HASH = "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1"` placeholder (:28) — release blocker |
| 134 | Terms storage fallback | terms-banner.tsx:57-66 | storage-blocked → session-only | silent ✓ |
| 135 | SW update toast | sw-register.tsx:26-51 | once/session, 15s TTL, `role=status` | imperative DOM; action button is bare `↻` glyph, **no aria-label**; var fallbacks not tokens |

## 6. `/concept/[id]` — SEO brief (`src/app/concept/[id]/page.tsx`, `concept-boot.tsx`)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 136 | Server brief (module color, h1, tagline, overview, terms, steps) | page.tsx:86-136 | static; hidden for JS via `data-js` (layout bootstrap) | **hard-coded `dir="rtl"` (:77,:87) + AR metadata even for EN visitors** — Q5.5 locale routes will own this |
| 137 | Record-miss state | page.tsx:75-81 | plain text | |
| 138 | ConceptBoot URL normalizer | concept-boot.tsx:14-25 | once on mount | replaceState + manual popstate |

## 7. `/audit` (TEST-ONLY)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 139 | Server gate (404 masking) | audit/page.tsx:22-29 | token mismatch → notFound ✓ | same pattern at proto:6-24, glyph-ruler:6-29 |
| 140 | Scene frame (960/480) | AuditProbeClient.tsx:172-198 | `data-audit-root` | |
| 141 | Registry-miss error | AuditProbeClient.tsx:194-196 | `var(--danger)` text ✓ | |
| 142 | MotionGlobalConfig skip / live=1 | AuditProbeClient.tsx:55-57 | capture determinism + live escape hatch | |
| 143 | `__AUDIT_MOUNTED` arm | AuditProbeClient.tsx:100-112 | re-arms per state | |
| 144 | Tutor probe (canned fixtures) | AuditProbeClient.tsx:134-170 | state 0 prompts / state 1 exchange | copy from catalog ✓ |

## 8. `/proto/phone` (TEST-ONLY, NEEDS-OMAR)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 145 | Proto switcher (?proto/step/lang) | proto-client.tsx:36-49 | query-driven state | |
| 146 | Prototype A (portrait) | proto-client.tsx + portrait-lists.tsx | step-driven | Q4.2 primitives |
| 147 | Prototype B (FocusCamera over py-lists) | proto-client.tsx:25-31, 64+ | authored focus rects ×5 | owns a **second** FocusCamera copy (see #69) |

## 9. `/glyph-ruler` (TEST-ONLY)

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 148 | Fixed glyph blocks | glyph-ruler-client.tsx:27-79 | fonts.ready gate, `__GLYPH_RULER_READY` | hard-coded b/w is intentional (harness law) |

## 10. `/offline`

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 149 | Offline card (DW tile, h1, body, retry link) | offline/page.tsx:5-62 | **hover/focus on Link: missing**; **hard-coded paper hexes `#F7F3EC`/`#17140F`/`#5A5347` + system-ui font** | ignores data-theme entirely; inline styles throughout |

## 11. Boundaries

| # | element | component/file | states present | notes for upgrade |
|---|---|---|---|---|
| 150 | Route loading skeleton | loading.tsx:3-18 | `aria-busy`, CSS `dw-spin` | spinner, not the "calm pulse" the comment claims |
| 151 | Route error | error.tsx:11-32 | retry; digest ref | **EN prose literals always shown (:18-19)** under AR-first law; ⚡ emoji icon |
| 152 | Global error | global-error.tsx:8-23 | retry; minimal shell | EN literals (:14) |
| 153 | 404 | not-found.tsx:7-25 | Link home; **hover: missing** | EN "Page not found." literal (:15); 🧭 emoji |

---

## 12. Summary

**Totals:** 153 element rows enumerated across 7 routes + boundaries; ~80 interactive controls
(buttons/inputs/toggles/tabs/menu items), 73 static/chrome/group rows. 11 surfaces share the
overlay idiom (concept, lab, palette, glossary, analytics, tutor, feedback, drawer, proto,
audit, offline). Headless components not counted: `analytics-tracker.tsx`, `diagnostics-capture.tsx`,
`sw-register` logic, stores.

**Per-theme coverage (paper / terminal):** all token-driven surfaces cover both themes via
`[data-theme]` (globals.css:98,143). Verified violations:
- `src/components/ui/switch.tsx:16-24` — `bg-primary/bg-input` + `dark:` variants (banned).
- `src/app/offline/page.tsx:13-52` — full hard-coded palette + system font, single-theme.
- `src/components/platform/feedback-widget.tsx:196` — `#B3452F` literal.
- fallback hexes in `terms-banner.tsx`, `sw-register.tsx`, `error.tsx`, `not-found.tsx`, `loading.tsx`
  (`var(--x, #hex)`) — acceptable as fallbacks, but offline is the only fully hard-coded surface.
- `glyph-ruler` hard-codes b/w by harness law (exempt).

**RTL considerations the code shows (verified, not assumed):**
- dir set pre-paint from lang (layout.tsx:136-138); terms banner sets its own `dir` (terms-banner.tsx:74).
- Logical properties used consistently: `start/end/ms/me/ps/pe/insetInline` across header, hero, journey, overlay, tutor, palette, sandbox.
- Directional icon mirroring `rtl:-scale-x-100`: journey:116, overlay:408/427, terminal-frame:125/133/239/249, tutor:258, lab-shell:120, glossary:242, palette:334, sandbox:89.
- LTR islands: URL bars (terminal-frame:89-93, lab-shell:143-147), `lat-token` chains, tabular numerals in dashboard (dir=ltr), camera badge (camera-stage:550).
- RTL-aware behavior: overlay arrow keys invert (overlay:112-135); progress seek fraction flips (terminal-frame:219-222); palette anchors inline-start (palette:134).
- Gaps: `/concept/[id]` brief hard-codes `dir="rtl"` + AR metadata (Q5.5 scope); ordering-quiz aria-labels "up"/"down" are EN literals; offline page ignores dir tokens (hard-coded rtl but not theme).

**Worst 10 elements to upgrade first** (ranked; reasons: law violation > missing states > hard-coded values > duplicated logic):

1. **Switch primitive** — `src/components/ui/switch.tsx` — token-law violation (`bg-primary`, `dark:` variants) renders off-palette in terminal theme; only `src/components/ui` file.
2. **Offline page** — `src/app/offline/page.tsx` — fully hard-coded palette/font, no theme, no hover/focus on the retry link; the one surface SW users are guaranteed to hit.
3. **Overlay focus trap** — `concept-overlay.tsx` (+ lab-shell, analytics-dashboard) — comments claim "focus-trapped"; no trap exists outside Radix dialogs; keyboard users can Tab into the dead page beneath.
4. **Ordering quiz ↑/↓ buttons** — `quiz-panel.tsx:363-378` — EN aria-label literals ("up"/"down") bypass the catalog law; arrow glyphs not direction-aware.
5. **LiveTerminal typer** — `hero.tsx:21-69` — JS timer loop ignores `data-paused` (#4) and `prefers-reduced-motion` (#3); motion token law gap.
6. **Error boundaries' copy** — `error.tsx:18-19`, `global-error.tsx:14`, `not-found.tsx:15` — always-EN prose literals + emoji icons; lang-unaware.
7. **Terms banner** — `terms-banner.tsx` — placeholder acceptance hash (:28), inline styles, accept button has no hover/focus affordance beyond the global ring; release blocker.
8. **SW update toast** — `sw-register.tsx:26-51` — imperative DOM, `↻` action button without aria-label, 15s TTL, unthemed shadow/borders; rebuild on the toast primitive the platform lacks.
9. **Progress/ring primitives (×5)** — header Ring (:147-167), journey recap (:146-171), ScoreRing (quiz-panel:142-168), ModuleBar (:80-116), TimeBar (:120-136) — duplicated math, two easing curves, no shared primitive.
10. **Drawer utility rows** — `header.tsx:337-385` — the only nav rows with no hover state, plus LabsMenu `role=menu` without arrow-key nav (:73-109); hand-rolled where Radix is already in the tree.

**Architectural smells (for DEFINE stage):**
- 4 near-identical navigation callbacks in `page.tsx:153-199` (`openConcept`/`navigateConcept`/`labNavigateConcept`/`paletteOpenConcept`) — one navigation model owed by FRONT END law.
- 3 modal systems coexist: Radix (palette/glossary/switch), framer custom overlays (concept/lab/analytics/tutor/feedback), hand-rolled (drawer, LabsMenu, SW toast).
- `MODULE_ICONS` map duplicated: header.tsx:20-21, command-palette.tsx:39, glossary-dialog.tsx:24.
- Overlay/lab sticky headers duplicated (overlay:238-254 ≡ lab-shell:84-101).
- Two FocusCamera implementations (concept/ vs proto/phone/) — proto copy is provenance-only.
- Deprecated `getDict()` shim still primary i18n access in 10+ components while newer code uses `getCatalog`/`t()` (Q5.2b pending).
- 7 files exceed the 400-line law: header (407), analytics-dashboard (457), quiz-panel (464), robotics-lab (489), camera-stage (563), python-lab (679), network-lab (770).
- Quiz has its own disabled/hover idiom (`enabled:hover:`) that the rest of the platform does not use — adopt it, or drop it.
