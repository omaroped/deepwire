# DEEPWIRE عربي — LAWS (stable engineering rules)

> The Arabic-first, RTL-native, animation-driven learning platform.
> **NUMBER POLICY:** milestone rows below record counts *as of their completion date*; live catalog/gate figures live only in `docs/STATUS.generated.md` (generated).
> Split from AGENTS.md per master plan S045 · Constitution: `upload/DEEPWIRE-AGENT-PROMPT.md` · Master plan: `upload/DEEPWIRE-ARABIC-PLATFORM-PLAN.md`

## Stack

Next.js 16 (App Router, TypeScript strict) · Tailwind CSS 4 + CSS-variable tokens · Motion (framer-motion) · SMIL ambient loops · Zustand (versioned localStorage) · Lucide icons · Google Fonts Arabic (Tajawal / IBM Plex Sans Arabic / JetBrains Mono / IBM Plex Sans)

## Folder map

```
src/
  app/                    # single-route platform: page.tsx (URL state ?m=&c=&mode=&step=&lab=), layout.tsx (fonts + bootstrap)
                          # api/explain/route.ts (M76 tutor adapter) · api/feedback/route.ts (M95 beta sink) · audit/ (deterministic probe: scenes + labs)
  components/
    animations/           # shared.tsx (guided toolkit), registry.tsx (scene+content registries), storyboards.tsx
    animations/networking|robotics|python/   # bespoke guided scenes (960×540)
    animations/ambient/   # shared.tsx (SMIL kit), module-ambient.tsx, per-module loops (480×270)
    concept/              # concept-overlay, terminal-frame (player UX), camera-stage, deep-dive, quiz/, tutor-panel (M76), sandbox-panel (M77)
    playground/           # lab-shell, registry (lazy), network-lab, python-lab, robotics-lab (+ labels)
    platform/             # header, hero, journey, footer, analytics-dashboard (M82), feedback-widget (M95), analytics-tracker (M82),
                          # command-palette, glossary-dialog, sw-register
  content/                # types.ts (content model + validators), modules.ts (45-concept registry), seeds.ts, index.ts (server-safe),
                          # ledger-snapshot.ts (generated), networking|robotics|python/ (concept records), quizzes/ (banks)
  hooks/                  # usePlayer (rAF clock)
  lib/                    # i18n/dictionaries.ts, quiz/types.ts, sandbox/types.ts (M77), playground/ (lab meta+types, net/ik/python cores), tutor/types.ts
  stores/                 # platform.ts, sandbox.ts (M77), analytics.ts (M82)
public/
  pyodide/                # self-hosted Pyodide 0.28.3 WASM runtime (staged from node_modules — offline law)
  monaco/vs/              # self-hosted Monaco 0.56 editor (staged from node_modules — offline law)
scripts/                 # ik-oracle.py (numpy IK oracle), sync-ledger.mjs (tutor snapshot), vlm-review.mjs
```

## The Three Laws of Precision (non-negotiable)

1. NO FALSE GEOMETRY — joints on true pivots, nothing stabs through floors, IK math before shipping.
2. NO UNREADABLE LABELS — horizontal, ≥12px (titles ≥16px), contrast ≥4.5:1, never clipped.
3. NO MEANINGLESS MOTION — every moving element maps to a named concept.

## Persistence keys (versioned; bumping requires a migrate fn)

`deepwire-theme-v1` · `deepwire-lang-v1` · `deepwire-progress-v1` · `deepwire-settings-v1` · `deepwire-quiz-v1` · `deepwire-analytics-v1` (M82) · `deepwire-sandbox-v1`

## Content authoring laws (M12.5)

- Modern Standard Arabic (فصحى مبسّطة), warm second-person plural.
- Latin term parenthesized on first use: «تحديد الموقع (Localization)». Latin tokens never translate.
- Overview: exactly 3 paragraphs × 3–5 sentences. realWorld: exactly 3 facts. Steps: exactly 5.
- Western digits in technical numbers. Arabic punctuation (؟ ، ؛) in Arabic prose.
- Analogies from daily Arab-world life where natural.

## Ambient loop laws (M71.1–M71.2)

- **Loops localize teaching prose.** Every ambient loop takes `{ lang }` (AmbientSceneProps) and renders prose captions via `ambText(lang, ar, en)` — English sentences inside AR loops are a localization defect. Code/protocol tokens (`x = 5`, `class Robot:`, `import math`, `ClientHello`, `True block`, chemical symbols like `Se`) stay LTR Latin by convention.
- **AR text width ≠ EN text width.** Arabic captions/chips must be re-audited after localization — the audit bounds check catches rect overflow (rb-laws chip), but manual check for tight margins.
- **`pulseAnim(start, rise, fall, peak, rest)` rises over `[s, p]`, falls over `[p, e]`, rests `[e, 1]`.** Never reintroduce a value mapping that holds peak through `e` — that recreates the half-cycle afterglow tail (M71.2 bug class).
- **Choreography must derive from shared segment constants.** Independent per-element timelines drift (py-oop M71.3 bug class: ram stamped the empty belt). One constant set → all element keyTimes.
- **Flash/pulse geometry must not cross text at any frozen phase.** Rings centered on text-bearing cards will sweep through title/attribute bands at some radius; use border flashes + contact sparks instead.

## Launch & packaging laws (Phase G, M83–M93)

- **Lazy-everything law (M85):** the initial route carries ONLY the shell — scenes, content models, quizzes, palette, glossary, labs, and framer-motion live in per-concept dynamic chunks. Any new eager import on the landing must justify its bytes against the 200KB gz budget.
- **Eager/lazy parity law:** `tests/lazy-registry.test.mjs` must stay green — the lazy registry and the eager /audit registry must agree on every concept (bespoke set, loaders, content parity) or the audit probe lies about what users see.
- **SWC orphan-tempvar law (M85.1):** never write `x?.y ?? z` inside JSX props/children/ternaries or loop bodies — SWC drops the `var _ref` hoist and the code crashes only in production. Compute a const first. The bundle-wide chunk scanner (0 orphans) is the regression proof.
- **Store-version law:** zustand persist stores are all `version: 1` — test harnesses injecting localStorage state must match the version or rehydration silently rejects it (the terminal-theme QA false-alarm lesson).
- **Crawler-brief law (M84):** /concept/{id} pages server-render a full concept brief for crawlers; the pre-paint bootstrap sets `data-js="1"` and `[data-js] .concept-seo { display: none }` hides it for humans. JS-dependent content must never be the only content.
- **Offline-truth law (M83):** offline claims are proven by tests (pwa-offline.mjs, pyodide-offline.mjs), never asserted — REAL CPython must execute offline after one online warm-up, or the plane promise is broken.
- **noModule polyfill awareness:** the 40KB core-js chunk ships `noModule` — modern browsers never fetch it; bundle measurements must exclude it (and never "fix" LCP by measuring the wrong thing).

## Beta-readiness laws (Phase H, M82/M85/M95)

- **Local-truth law (M82):** learner analytics live ONLY in localStorage (deepwire-analytics-v1, zustand v1) — zero telemetry. Time accrues in 10s ticks while `document.visibilityState === "visible"`; a hidden tab accrues nothing. Attribution order: open concept > open lab > active module tab.
- **No-chart-library law (M82):** dashboard charts are bespoke SVG/div primitives with module accent vars — recharts would break the lazy-everything budget discipline and the platform's visual idiom. Any future chart justifies its bytes the same way.
- **AA-ink law (M95):** data-bearing text in NEW surfaces uses `--ink-2` (6.9:1 paper / 7.4:1 terminal). `--ink-3` measured 2.28:1 paper / 3.25:1 terminal — it is DECORATIVE ONLY in new code. (Systemic ink-3 usage in pre-existing surfaces is a documented known item, not silently ignored.)
- **Portal-the-sheet law (M95):** any `position: fixed` element rendered inside the header MUST portal to document.body — the header's `backdrop-blur` is a containing block, which anchored the mobile drawer's `bottom-0` to the HEADER box and rendered it off-screen on phones since M17. Caught only when Phase H tests opened the drawer at 390px.
- **FAB zoning law (M95):** feedback FAB owns bottom-START at z-[60] (reachable above concept overlays); tutor FAB owns bottom-END. The feedback launcher hides while palette/glossary/dashboard own the screen — floating buttons never occlude modal content.
- **CI-audit law (M85):** the deterministic audit runs IN CI on every push — lint → typecheck → build → bundle budget → smoke → 2340-state audit → 184-state lab audit. A visual regression without a failing test is a myth; this pipeline is the proof.
- **calc-spaces law:** Tailwind arbitrary calc values need underscores as spaces (`max-h-[calc(100dvh_-_2.5rem)]`) — `calc(100dvh-2.5rem)` is silently invalid CSS and the rule never applies.

## Playground laws (Phase F, M76–M81)

- **Label-yield law.** When a moving element (packet pill, verdict badge) enters a fixed label's zone, the LABEL yields (opacity 0) — never the moving element. Pure function of (journey, phase): deterministic at every frozen audit state.
- **Moving-element corridors own their band.** Wire CIDR labels sit below horizontal wires and down-right of diagonals; anything floating above a packet rides the wire corridor on diagonals — integrate live values INTO the moving element (packet pill carries proto + TTL inline; no floating badges).
- **NO FALSE GEOMETRY is proven, not asserted.** The robotics solver is verified bit-identical against a numpy oracle (scripts/ik-oracle.py → oracle.json fixtures → tests/ik-oracle.test.mjs), and the lab shows the live FK round-trip error (Δ = 0.000) so the LEARNER can verify it too.
- **Real execution or nothing.** The python lab runs CPython under WASM (Pyodide, self-hosted from public/pyodide — the npm module cannot be webpack-bundled); memory panels replay REAL sys.settrace snapshots. acorn/@babel parse JavaScript, not Python — CPython's own ast module is the only exact Python parser and ships inside the runtime.
- **Async labs pass an honesty gate.** The audit probe waits for data-lab-ready — a lab that never reaches ready is a violation, never skipped.
- **Offline law for vendored runtimes.** Monaco (public/monaco/vs) and Pyodide (public/pyodide) are self-hosted from node_modules — no CDN calls at runtime.
- **The AI tutor is grounded or honest.** /api/explain passes the full ledger snapshot + concept model + step context; on any provider failure it degrades to the lesson content with an `offline: true` flag the UI shows — never a fabricated answer.
- **Top-row stamps go below.** Devices above y≈160 take outcome stamps BELOW (y+84) — the title/hint caption strip owns y<60.

## Visual-fidelity laws (Step 8 — polish pass)

- **Audit-blind filter law:** scene depth/glow uses CSS `filter: drop-shadow` (bounds + settle probes read layout geometry, never filter output) or bounded SVG radialGradient auras. CSS-KEYFRAME GEOMETRY ANIMATION IS BANNED on scene elements — the settle probe never stabilizes. All scene motion stays SMIL (loops, paused/frozen by the audit) or framer-motion (guided).
- **Filter-ambient law:** CSS filters are a single-guided-scene luxury. Ambient card loops (15 visible at once on the journey grid) use gradient/opacity tricks only (Wire2 halo, GlowNode rings) — never filters.
- **Text-never-glow law:** drop-shadow/glow classes apply to SHAPES (rects, pill bodies, glyph groups) — never to text elements (filters smear typography). Chip/AChip glow via rect-only className.
- **SMIL count law:** `values` and `keyTimes` counts must match EXACTLY, else SMIL silently ignores keyTimes (the Ripple bug: ripples grew across the whole cycle). Derive paired lists from the same source (`p.values.split(";").map(...)`), never hand-count. Enforced repo-wide by `scripts/scan-smil.mjs` (241 animate elements: COUNT/SPAN/MONO/SEAM/SPLINES/DASH rules).
- **Seam law:** loop restarts must be invisible — values[0] == values[last] for repeatCount="indefinite", OR the jump hides inside an opacity-0 window (the py-variables drift pattern). dashoffset spans must be exact multiples of the dash period.
- **Spline law:** ambient FK chains and travelers use calcMode="spline" with keySplines ≈ "0.4 0 0.2 1" at UNCHANGED boundary keyTimes — easing changes velocity only, never arrival times (payload/grip windows stay synced).
- **Mod-text law:** base module accents (3.2–4.6:1 on warm black) are for STROKES; text uses `--mod-*-text` (brightened on terminal, identical on paper). Chip/AChip labels route through `modTextSafe()`. ink-3 is decorative-only repo-wide after the 301-fill sweep.
- **DWG-title law:** the engineering mark uses --ink @ 0.8 opacity (ink-2 @ 0.8 measured 4.45:1 — a hair under AA).
- **Audit-exclusivity law:** the full audit runs with NOTHING else on the CPU. Mid-run typechecks/builds starve Chromium workers → settle timeouts → phantom violations (291-storm incident, all disproven in isolation).
- **VLM-claims-need-geometry law:** every VLM clip/overlap claim is verified against getBoundingClientRect math before acting (5 of 8 claims in the pass were hallucinations — disproven with coordinates, not opinions).
