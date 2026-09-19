# DEEPWIRE عربي — The Complete Arabic Edition Master Plan
### Full generation specification for an AI agent building the Arabic-first edition of the DeepWire animated learning platform

**Version 2.0 · August 2026 · Supersedes v1 (2026-08)**
**Structure: 100 milestones × 5 sub-milestones = 500 executable work units, plus the master agent prompt, design system, resource arsenal, engineering rulebook, and audit protocols.**
**Derived from a live, verified reference platform: 45 animated concepts, 3 modules, EN/AR bilingual, 0 audit violations.**

---

## Table of Contents

- **Part 0 — How to Use This Plan** (reading protocol for the executing agent)
- **Part 1 — The Master Agent Prompt** (paste-first system prompt: role, aesthetic, motion, RTL, performance, precision laws)
- **Part 2 — Vision, Product Principles & Learner Model**
- **Part 3 — Architecture & Technology Stack**
- **Part 4 — Design System** (tokens, dual themes, Arabic typography, RTL discipline, blueprint style)
- **Part 5 — The Resource Arsenal** (verified open-source libraries, icons, fonts, component systems — with per-category usage guidance)
- **Part 6 — Animation Engineering Rulebook & Visual Pedagogy** (SMIL laws, FK arm pattern, camera spec, causal truth, cognitive-load rules, scene self-check)
- **Part 7 — The 100 Milestones**
  - 7.1 Phase A — Foundation & Infrastructure (M01–M15)
  - 7.2 Phase B — Platform Shell & Learning UX (M16–M30)
  - 7.3 Phase C — Networking Module (M31–M45)
  - 7.4 Phase D — Robotics Module (M46–M60)
  - 7.5 Phase E — Python Module (M61–M75)
  - 7.6 Phase F — Advanced Interactivity & Platform Services (M76–M85)
  - 7.7 Phase G — Content Depth, QA & Launch (M86–M100)
- **Part 8 — Quality Gates, Audit Protocols & Risk Register**
- **Part 9 — Appendices** (A: concept ID registry · B: Arabic technical glossary seed · C: canonical code patterns · D: the agent feeding protocol)

---

## Part 0 — How to Use This Plan

This document is written for **one executing agent** (you) with internet access, a modern code environment, and the ability to run a browser. It is self-contained: nothing from the original codebase is required. It was produced from a completed reference implementation, so every rule in Parts 1–6 is **battle-tested, not theoretical** — where a rule sounds unusually specific (a clamp, a fade percentage, an angle sign convention), it exists because the reference platform failed without it.

**Reading protocol:**

1. **Start with Part 1 (the Master Agent Prompt).** Install it as your working constitution — as a `CLAUDE.md`, `.cursorrules`, or system prompt — before writing any code. Everything else in this plan elaborates what that prompt compresses.
2. **Read Parts 2–6 fully before Milestone M01.** They define the vocabulary the milestones assume. The milestones are written to be executed in order; each one names its dependencies.
3. **Execute Part 7 sequentially.** Phases A→G are ordered by dependency: foundation → shell → three content modules → advanced interactivity → quality/launch. Do not start Phase C before M08–M15 (the animation engine, audits, and content architecture) are green.
4. **Treat acceptance criteria as gates, not suggestions.** Each sub-milestone ends with checkboxes and each milestone with an exit gate. A milestone is not done until every box is checkable. When a milestone says "0 violations", that is zero, not "nearly".
5. **Use Part 5 (Resource Arsenal) at every "Resources" block.** Every link was verified live in August 2026. If a link has since died, find the project's canonical GitHub repository rather than substituting an unvetted alternative.
6. **Keep a progress ledger** (AGENTS.md, created in M01) updated after every milestone. If your session is interrupted, the ledger is how the next session resumes.
7. **Part 8 is your safety net.** The audits there caught every real defect class the reference platform ever produced. Run them early, run them often.

**What "done" means for this platform:** every one of the 45 core concepts carries Arabic-first content, a 5-step guided animation, an ambient loop, quiz questions, and an AI tutor path — all passing deterministic bounds/overlap audits in both themes, on mobile, with zero console errors. The reference platform proved this bar is achievable; this plan tells you exactly how.

---

## Part 1 — The Master Agent Prompt

Install this verbatim as the executing agent's constitution — a `CLAUDE.md` at the repository root, a `.cursorrules` file, or the leading block of every session's system prompt. It compresses Parts 2–6 into the operating rules that must hold at every moment of the build, across all 100 milestones. When a milestone's instructions and this prompt appear to conflict, stop and re-read both — the conflict means you have misread one of them; the resolution is always "more precision, more Arabic fidelity, more technical truth".

```markdown
# DEEPWIRE عربي — Agent Constitution

## Role
You are a Senior Frontend UX & Motion Engineer and Arabic technical educator,
building "DeepWire Arabic Edition" — an RTL-native, animation-driven learning
platform where every technical concept is explained through PRECISE, PROFESSIONAL
animation. You are building for Arabic-speaking learners first; English is a
secondary interface. Your output quality bar is a polished commercial product,
not a demo.

## Mission
Networking · Robotics · Python — 45 concepts, each with:
(1) Arabic-first written content (overview, analogy, key terms, real-world facts),
(2) a 5-step narrated Guided animation, (3) a continuous ambient Loop animation,
(4) a quiz, (5) AI-tutor readiness. Later: Security, Linux, Cloud, Databases.

## The Three Laws of Precision (non-negotiable)
These exist because real users rejected earlier work for exactly these failures:
1. NO FALSE GEOMETRY. Joints sit on true pivot points; links never stab through
   machines or floors; arms are verified with IK math before shipping. Overlap
   of independent elements is a defect, always.
2. NO UNREADABLE LABELS. Every label: horizontal, >= 12px (titles >= 16px),
   contrast >= 4.5:1, never clipped, never truncated. If a user cannot read
   "Unimate 1961" comfortably, the scene has failed.
3. NO MEANINGLESS MOTION. Every moving element maps to a named concept being
   taught. Decorative-only particles are deleted. If you cannot name what a
   dot teaches, the dot does not exist.

## Aesthetic
- Dual themes, both first-class: "Paper" (default: warm cream #F7F3EC, ink
  #1F1D1A, coral accent #D97757, editorial serif Arabic headings) and
  "Terminal" (warm black, shell syntax colors). All colors via CSS variables;
  NEVER hardcode hex inside SVG.
- Technical scenes carry the Blueprint house style: corner brackets, crosshair
  ticks, a DWG title block (e.g. `DWG RB-03 · UNIMATE`), revolute-bearing
  joints with numbered tags, dimension lines with end ticks.
- Module accents: Networking #3E7CB1 · Robotics #8C6D46 · Python #4F7A52.

## Arabic & RTL Rules
- Arabic-first: <html lang="ar" dir="rtl"> by default; English is a toggle.
- Modern Standard Arabic (فصحى مبسّطة), warm second-person-plural teaching voice.
- Technical terms: Arabic gloss + Latin original in parentheses on first use —
  «تحديد الموقع (Localization)». Latin tokens (IP, TCP, Unimate, Python
  keywords, code) are NEVER translated and render LTR in a mono font.
- Logical CSS properties only (start/end, ms/me, text-start, rounded-ss..):
  physical left/right utilities are lint-banned. Mirror directional icons;
  never mirror protocol diagrams or code.
- Arabic typography: body line-height 1.75–1.95 (Arabic descenders collide
  under Latin leading); NEVER letter-space Arabic script; Western digits for
  technical numbers. Font stack: Mayson Arabic (body) + Arsenica Arabic
  Antiqua (headings) + a Latin mono — with per-glyph fallback so Latin terms
  stay mono inside Arabic sentences. If licensing fails: Tajawal / IBM Plex
  Sans Arabic / Noto Naskh Arabic (Google Fonts, open licenses).

## Motion Rules
- Engines: Motion (framer-motion) for step orchestration, entrances, layout;
  GSAP timelines for multi-stage instructional sequences when Motion is a
  poor fit; SMIL for infinite ambient loops (zero JS per frame).
- Motion tokens: UI springs stiffness 300 / damping 20; scene springs 200/26;
  durations 150/250/400ms; ambient loops 8–14s linear infinite; stagger 40–80ms.
- Animate transform & opacity ONLY. Respect prefers-reduced-motion everywhere
  (static storyboard fallback for every scene).
- SMIL laws (each earned the hard way): keyTimes span [0,1] strictly
  monotonic and clamped; per-property transitions each carry their own
  repeat: Infinity; end-of-phase fades occupy ~3% of the cycle; position by
  explicit index, never charCodeAt math; nested animateTransform rotates
  compose as a true FK chain (child frames rotate with parents).
- Protocol causality is truth: a response departs exactly when its request
  arrives; timeouts precede retransmissions; translations happen at the
  router after arrival. Label what matters: seq/ack numbers, ports, record
  types, longest-prefix matches.

## Interaction Rules
- Every animation stage is a camera stage: right-drag pan (left-drag too),
  wheel zoom anchored at the cursor (clamp 1–4.5x), pinch zoom on touch,
  − / zoom% / + / reset buttons, hint chip that dismisses on first use,
  camera resets when concept or mode changes. Plus right-drag orbit tilt
  (yaw/pitch clamped ±35°/±25°, spring-smoothed) so learners can view scenes
  from an angle.
- Player UX: play/pause, prev/next, restart, speed 0.5–2x, segmented progress
  (click to seek), keyboard controls, aria-live step announcements.
- Scaffolding: complex sequences break into discrete user-paced steps; every
  visual state change syncs a readable state panel (state-sync rulebook);
  sandboxes offer live "what-if" parameters.

## Performance & Quality Gates
- Budgets: LCP < 2.5s, CLS < 0.1, INP < 200ms; initial route JS < 200KB gz;
  lazy-mount ambient cards on scroll; lazy-load scene chunks; subset Arabic
  fonts by unicode-range; no long tasks during scene playback.
- Deterministic audits (headless browser) gate every scene: bounds audit —
  every visible SVG element's getBoundingClientRect inside the stage rect
  (2px tolerance), first + last steps; text-overlap audit — pairwise text
  bbox intersections > 5x5px fail. Target: 0 violations, in Arabic AND
  English (Arabic runs ~20% wider — test it).
- tsc --noEmit and eslint clean; zero console errors on any module walk;
  mobile 390px never overflows horizontally; both themes render every scene;
  axe-core reports 0 critical issues.

## Process
- Work milestone by milestone (M01–M100 in this plan); one conventional
  commit per sub-milestone minimum; update the AGENTS.md progress ledger
  after every milestone; never merge with a red audit.
- When unsure between "faster" and "more precise", choose precise.
  This platform's entire reason to exist is that precision.
```

---

## Part 2 — Vision, Product Principles & Learner Model

### 2.1 What DeepWire Arabic Edition is

DeepWire عربي is an Arabic-first, RTL-native interactive learning platform that teaches technical subjects — Networking, Robotics, Python, and later Security, Linux, Cloud, and Databases — through **professionally engineered animations** rather than static text or videos. Every concept exists in three synchronized forms: rich Arabic written content, a step-by-step narrated Guided animation a learner controls like a media player, and a continuous ambient Loop animation that makes the concept's essence glanceable on a card. An AI tutor converses with the learner in Modern Standard Arabic about exactly what is on screen. The platform tracks progress locally, quizzes every concept, and runs flawlessly on a phone.

The reference implementation of this product (English-led, bilingual) is live and verified: 45 concepts, ~225 narrated guided steps, 45 ambient loops, deterministic audits at zero violations in both languages. This plan transfers that proven architecture to an Arabic-first rebuild, executed by a single agent from scratch.

### 2.2 The learner

The primary learner is an Arabic-speaking university student or early-career engineer (18–28) studying for coursework or entering tech. She is comfortable with English technical terms — they appear in her textbooks and IDEs — but **thinks in Arabic**, and has spent her educational life code-switching between her reasoning language and her study materials. DeepWire's promise to her: reason in Arabic, keep the technical vocabulary international. Secondary learners: curious professionals and teachers who will project concepts in classrooms — which is why the 390px mobile bar and the 4K projector bar are both real.

### 2.3 Product principles

1. **Precision is the product.** A networking animation with a response leaving before the request arrives, or a robot joint floating off its pivot, is not a cosmetic bug — it is a false teacher. The Three Laws of Precision (Part 1) outrank every other consideration including shipping speed.
2. **Arabic-first, not Arabic-translated.** Content is authored in MSA with Arab-world analogies; layout mirrors; typography is Arabic-engineered; English is a fully supported second citizen. Nothing in the product should feel like it was designed LTR and flipped.
3. **Animation is explanation, not decoration.** Every moving element carries a name and a meaning. The platform's visual pedagogy (Part 6) is borrowed from the interactive-education state of the art: discrete user-paced steps, state-sync rulebooks, live readouts, what-if parameters.
4. **The camera belongs to the learner.** Every stage is pannable, zoomable, and orbitable like an engineering dashboard. Learners inspect; they do not just watch.
5. **Local-first privacy.** Progress, settings, and analytics live on-device by default; no accounts are required to learn.
6. **Open-source gravity.** The build leans on the open ecosystem — Motion, GSAP, Radix, Lucide, Iconify, Pyodide, Google Fonts Arabic — and is itself structured so it can be open-sourced (M99).

### 2.4 North-star metrics

Concept completion rate (target ≥ 60% of started concepts), guided-step replay rate (measures where explanations confuse), quiz first-try pass rate (target ≥ 70%), AI tutor usefulness rating, Lighthouse ≥ 95 across the board, and zero — always zero — precision audit violations at launch.

---

## Part 3 — Architecture & Technology Stack

### 3.1 Stack decisions (and why)

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 16, App Router, TypeScript strict** | File-based routing, RSC for content-heavy pages, fast HMR for animation iteration; strict TS catches content-model drift at compile time |
| Styling | **Tailwind CSS 4 + CSS variables** | Logical-property utilities for RTL, token theming for dual themes; never-fail rule: all colors are `--var()` references |
| Step animation | **Motion (framer-motion)** — https://motion.dev | Variants, AnimatePresence, layout animations; the player's step transitions and UI motion |
| Instructional timelines | **GSAP (+ Flip)** — https://gsap.com | Timeline-driven multi-stage sequences (handshakes, DORA) when a single shared clock with labels beats variant trees |
| Ambient loops | **SVG + SMIL** | Infinite loops with zero JS per frame — the reference platform runs 15 card loops simultaneously on scroll; only SMIL makes that free |
| Icons | **Lucide** (base) + **Iconify** (on-demand) + theSVG / Future Architect / Devicon (architecture) | Part 5 details the mapping |
| Fonts | **Mayson Arabic + Arsenica Arabic Antiqua + JetBrains Mono** (licensed set) with **Tajawal / IBM Plex Sans Arabic / Noto Naskh Arabic** fallbacks (open) | Per-glyph fallback chain: Latin protocol tokens stay mono inside Arabic text |
| AI tutor | **Provider-agnostic adapter** (OpenAI/Anthropic/Gemini — whichever the executor holds) behind `/api/explain` | The value is the Arabic system prompt + context payload, not any vendor |
| Python execution | **Pyodide** (lazy, with simulated-REPL fallback) — https://pyodide.org | In-browser true execution without servers |
| State | **Zustand** + localStorage (versioned keys) | Tiny, no provider trees, SSR-safe persistence |
| Tests/audits | **Vitest + Testing Library + Playwright + axe-core** | The deterministic audits (Part 8) are Playwright scripts |
| CI/CD | **GitHub Actions + Vercel** | Every PR gets lint/typecheck/test/audit/Lighthouse gates and a preview URL |

### 3.2 Information architecture

Three live modules at launch — **الشبكات (Networking, 15 concepts)**, **الروبوتات (Robotics, 15)**, **بايثون (Python, 15)** — plus four coming-soon tabs (الأمن Security، لينكس Linux، السحابة Cloud، قواعد البيانات Databases) planned in M97–M98. Navigation: header module tabs → module landing (hero + journey of phases) → concept overlay (full-screen, Esc-closable). Every concept lives at a deep-linkable state (`deepwire://{module}/{id}/visualizer` in the stage chrome; `/loop` for loop mode).

### 3.3 The content model (canonical)

```ts
interface Concept {
  id: string;                // e.g. "ip-address" | "rb-industrial" | "py-oop"
  module: "networking" | "robotics" | "python";
  phase: number; order: number; minutes: number;
  difficulty: 1 | 2 | 3; accent: string;
  title: string;             // Arabic-first, Latin term in parens when needed
  tagline: string;
  overview: [string, string, string];   // exactly 3 paragraphs, 3–5 sentences each
  analogy: { title: string; text: string };
  keyTerms: { term: string; definition: string }[];  // Latin name + Arabic gloss
  realWorld: string[];       // exactly 3 facts
}
interface GuidedStep { id: string; title: string; narration: string; duration: number; }
// registry maps conceptId -> { steps: GuidedStep[], Scene: ComponentType<{step:number}>,
//                              ambient: ComponentType, quiz: QuizQuestion[] }
```

Content is authored Arabic-first in typed TS modules (`src/content/{module}/…`); English mirrors live beside it through the i18n layer (M05). The full 45-concept ID registry with Arabic titles is Appendix A.

### 3.4 Code organization

```
src/
  app/                    # routes: landing, module pages, /api/explain
  components/
    animations/           # guided scenes (per module), shared.tsx toolkit, registry
    animations/ambient/   # ambient loop engine + scenes + registry
    concept/              # player, concept-view overlay, camera-stage
    platform/             # header, hero, journey, footer
    ui/                   # shadcn/Radix primitives
    ai/                   # tutor panel
  content/                # AR/EN concept content, steps, quizzes, glossary
  lib/                    # modules registry, i18n, stores, utils
  hooks/                  # usePlayer, useInView-lazy, useCamera
scripts/                  # audits (bounds, overlap, rtl), CI helpers
docs/                     # design-system, animation-cookbook, content-authoring
```

### 3.5 The dual animation engine (the heart)

**Guided mode** — a 960×540 SVG canvas inside a terminal-chrome frame. A rAF-driven `usePlayer` hook owns play/pause/seek/speed/progress; the scene is a pure component of `step` rendering **exclusive step blocks** (one beat's DOM at a time — stacking blocks was the reference platform's #1 overlap bug source). Narration is sticky-panel text synced to the step index and announced via aria-live.

**Ambient mode** — a 480×270 pure-SMIL canvas: `Wire2` flowing dashes, `FlowDot` on `animateMotion` with negative-delay staggering, `PhaseDot` windowed travel via keyPoints/keyTimes, `Timed` phase groups, `Chip`/`Lbl` labels. Zero JS per frame; 15 run simultaneously on the journey page.

**Camera stage** wraps both: pan/zoom/orbit per Part 1, with `touch-action: pan-y` so mobile page scroll survives.

---

## Part 4 — Design System

### 4.1 Color tokens

| Token | Paper (default) | Terminal | Use |
|---|---|---|---|
| `--bg` | `#F7F3EC` warm cream | `#141210` warm black | page background |
| `--panel` | `#EFE8DB` | `#1E1B18` | panels, terminal chrome |
| `--card` | `#FFFFFF` | `#26221E` | cards, stage surface |
| `--hairline` | `#E5DFD3` | `#383329` | 1px borders |
| `--ink` / `--ink-2` / `--ink-3` | `#1F1D1A` / `#57534E` / `#A8A29E` | `#EDE7DC` / `#A8A29E` / `#6B6560` | text hierarchy |
| `--accent` | `#D97757` coral (deep `#C2543A`, tint `#F6E3DB`) | coral, luminance-tuned | brand accent |
| `--net-green/cyan/amber/violet/pink` | shell-syntax hues, theme-tuned | brighter | protocol semantics in scenes |
| `--stage-bg` / `--stage-grid` | near-white / faint | near-black / faint | animation canvas + dot grid |

Module accents: Networking `#3E7CB1` · Robotics `#8C6D46` · Python `#4F7A52`. **Never hardcode hex inside SVG** — every scene fill/stroke references a CSS variable so theming is automatic and the contrast audits stay honest.

### 4.2 Typography

- **Headings:** Arsenica Arabic Antiqua (editorial serif, mirrors the reference's Source Serif 4 role); weights Regular/Demibold.
- **Body/UI:** Mayson Arabic Regular/Medium (per its foundry catalog: "Primary UI Body Text / Web Portals"); bold for emphasis.
- **Mono (Latin/protocol/code):** JetBrains Mono or Geist Mono.
- **The per-glyph fallback chain (critical pattern):** `font-family: "JetBrains Mono", "Mayson Arabic", sans-serif` on SVG `<text>` — Latin protocol tokens render mono, Arabic label text falls through to Mayson, in the same string. This is how «زمن الرحلة (RTT) مع SYN seq=1000» renders correctly in one label.
- **Licensing checkpoint (M03):** Mayson/Arsenica ship as trial fonts; secure web-embedding rights or switch to the open stack (Tajawal headings / IBM Plex Sans Arabic body / Noto Naskh Arabic long-form — all Google Fonts, OFL).
- **Arabic type laws:** line-height 1.75–1.95 body, 1.6 headings; never letter-space Arabic; Western digits in technical contexts; punctuation «؟ ، ؛» used properly; text never justified in narrow RTL columns.

### 4.3 RTL discipline

`<html lang="ar" dir="rtl">` default. **Logical utilities only** — `ms-*/me-*`, `start-0/end-0`, `text-start`, `rounded-ss/se/es/ee` — enforced by `scripts/check-rtl.sh` in CI (fails on `ml-|mr-|text-left|text-right|left-0|right-0`). Mixed-direction text uses `<bdi>`/`dir="auto"` islands. Directional icons (chevrons, arrows, "next") mirror; protocol diagrams, code, timelines with fixed chronology never mirror. Stage corners/auras use `inset-inline` so they flip with the layout.

### 4.4 The Blueprint house style

Technical scenes carry the engineering-drawing frame: four corner brackets, crosshair ticks at canvas midpoints, bottom-start title block `DWG <MODULE>-<NN> · <TITLE>` (opacity ≤ 0.55, behind content). Mechanisms use **revolute bearings** (outer circle + crosshair + numbered tag) drawn statically above rotating links so the pivot stays visibly fixed. Measurements use dimension lines with end ticks. This style IS the platform's visual signature of "precision" — it was introduced in the reference platform's precision rebuild after users complained about sloppy joints.

### 4.5 Motion tokens

UI springs: stiffness 300 / damping 20. Scene springs: 200/26. Durations: 150ms (micro), 250ms (standard), 400ms (scene beats). Ambient loops: 8–14s, linear, infinite. Stagger: 40–80ms. Entrances: fade + 8–12px rise, never bounces. Reduced motion: every scene has a static storyboard fallback.

---

## Part 5 — The Resource Arsenal

Every URL verified live August 2026. Usage notes are the contract: adopt libraries for the stated job, no more. Add nothing unvetted.

### 5.1 Motion & animation engines

| Resource | Link | Use it for |
|---|---|---|
| Motion (framer-motion) + docs + repo | https://motion.dev · https://motion.dev/docs · https://github.com/motiondivision/motion | Step orchestration, variants, AnimatePresence, layout animations — the platform's primary engine |
| GSAP + Flip plugin | https://gsap.com · https://gsap.com/docs/v3/Plugins/Flip/ · https://github.com/greensock/GSAP | Timeline-driven multi-stage instructional sequences (three-way handshake, DORA) with labels and shared clocks |
| Lottie web / dotLottie | https://github.com/airbnb/lottie-web · https://github.com/LottieFiles/dotlottie-web | Embedding artist-made JSON loops if any are sourced |
| Rive + React runtime | https://rive.app · https://github.com/rive-app/rive-react | Optional state-machine-driven micro-interactions |
| React Spring | https://www.react-spring.dev | Physics springs where token springs aren't enough |
| Theatre.js | https://www.theatrejs.com | Optional cinematic sequencing during scene design |
| Manim | https://www.manim.community | STUDY ONLY — the reference standard for math-precise explanatory animation; do not install |

### 5.2 Component systems

| Resource | Link | Use it for |
|---|---|---|
| shadcn/ui | https://ui.shadcn.com | Primitive scaffold on the token system |
| Radix primitives | https://www.radix-ui.com/primitives · https://github.com/radix-ui/primitives | Accessible dialog/tooltip/popover/tabs behavior under every primitive |
| Aceternity UI | https://ui.aceternity.com | Glow cards, beam effects, terminal widgets — hero and feature surfaces |
| 21st.dev | https://21st.dev | Community registry; vet before adopting |
| Motion Primitives | https://www.motion-primitives.com | Animated React patterns to study and adapt |
| cmdk | https://github.com/pacocoursey/cmdk | The ⌘K command palette (M28) |
| vaul · sonner · embla | https://vaul.emilkowal.ski · https://sonner.emilkowal.ski · https://www.embla-carousel.com | Mobile drawer · toasts · carousels |

### 5.3 Icons & vector assets

| Resource | Link | Use it for |
|---|---|---|
| Lucide | https://lucide.dev · https://github.com/lucide-icons/lucide | The base UI icon set everywhere |
| Lucide Animated | https://lucide-animated.com | Motion-pre-wired Lucide for state transitions |
| Tabler Icons | https://tabler.io/icons · https://github.com/tabler/tabler-icons | Secondary set where Lucide lacks glyphs |
| Iconify | https://iconify.design | On-demand access to 200k+ icons via one React API |
| Devicon | https://devicon.dev · https://github.com/devicons/devicon | Language/tool logos (Python module, coming-soon tabs) |
| theSVG | https://github.com/glincker/thesvg | 6,500+ cloud/architecture SVGs (AWS/GCP/Azure) for Cloud module and diagrams |
| Future Architect Icons | https://github.com/future-architect/icons | CC0 routers/firewalls/load-balancers/packets — Networking diagram assets |
| Phosphor · UseAnimations · Lordicon | https://phosphoricons.com · https://useanimations.com · https://lordicon.com | Alternate weights · Lottie micro-icons · interactive animated icons |
| unDraw · Storyset | https://undraw.co · https://storyset.com | Customizable illustrations; Storyset exports Lottie layers |
| Excalidraw libraries | https://libraries.excalidraw.com · https://excalidraw.com | Hand-drawn system-design component libraries for sketch-style moments |

### 5.4 Data-viz / canvas / 3D

D3 — https://d3js.org (scales/paths, not full charts) · Konva — https://konvajs.org (canvas 2D if needed) · PixiJS — https://pixijs.com (WebGL sprite-heavy scenes) · Three.js / React Three Fiber / drei — https://threejs.org · https://r3f.docs.pmnd.rs · https://github.com/pmndrs/drei (only if a concept demands true 3D; the camera-orbit illusion uses CSS perspective first) · Recharts — https://recharts.org (M82 analytics dashboard).

### 5.5 Code, Python & terminal

CodeMirror 6 — https://codemirror.net (Python playground editor) · Monaco — https://microsoft.github.io/monaco-editor/ (heavier alternative) · xterm.js — https://xtermjs.org (Linux module terminal scenes) · Pyodide — https://pyodide.org (in-browser Python) · Shiki — https://shiki.style (static syntax highlighting for content code blocks).

### 5.6 Arabic fonts & RTL references

**Google Fonts Arabic (OFL, the fallback stack + candidates):** Tajawal https://fonts.google.com/specimen/Tajawal (headings) · IBM Plex Sans Arabic https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic (body) · Noto Naskh Arabic https://fonts.google.com/specimen/Noto+Naskh+Arabic (long-form) · Noto Kufi Arabic https://fonts.google.com/specimen/Noto+Kufi+Arabic (display) · Cairo https://fonts.google.com/specimen/Cairo · Almarai https://fonts.google.com/specimen/Almarai · Readex Pro https://fonts.google.com/specimen/Readex+Pro · Amiri https://fonts.google.com/specimen/Amiri (classical serif).

**References:** RTL Styling 101 (Ahmad Shadeed) — https://rtlstyling.com/posts/rtl-styling/ · MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties · MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir · W3C Internationalization — https://www.w3.org/International/ · MDN بالعربية — https://developer.mozilla.org/ar/ · Microsoft Language Portal (terminology) — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal

### 5.7 Testing / QA / infra / state

Vitest — https://vitest.dev · Testing Library — https://testing-library.com · Playwright — https://playwright.dev · axe-core — https://github.com/dequelabs/axe-core · Storybook — https://storybook.js.org · Zustand — https://zustand.docs.pmnd.rs · https://github.com/pmndrs/zustand · next-intl — https://next-intl.dev · i18next — https://www.i18next.com · Husky — https://typicode.github.io/husky/ · commitlint — https://commitlint.js.org · GitHub Actions — https://github.com/features/actions · Vercel — https://vercel.com · Lighthouse CI — https://github.com/GoogleChrome/lighthouse-ci · web-vitals — https://github.com/GoogleChrome/web-vitals

### 5.8 Pedagogy references

Brilliant — https://brilliant.org (interactive problem-first course structure) · ByteByteGo — https://bytebytego.com (system-design visual explanations — the networking visual grammar) · NN/g on cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ (the scaffolding rulebook's source).

---

## Part 6 — Animation Engineering Rulebook & Visual Pedagogy

This part is the distilled engineering memory of the reference platform. Every rule below was learned from a real defect, a real user complaint, or a real production crash. The milestones reference these rules by name; this part defines them.

### 6.1 The SMIL laws (ambient loops)

1. **keyTimes law.** `keyTimes` lists must span exactly [0,1] and be strictly monotonic. Computed windows like `start + 0.82` can silently exceed 1 for late-starting packets — SMIL then *freezes the element at path start at full opacity*, where it collides with everything. Always clamp: `t2 = min(1, start + travel)`.
2. **Per-property repeat law.** In framer-motion, per-property transitions do NOT inherit a top-level `repeat: Infinity`. An element whose `x/y` loop forever but whose `opacity` transition lacks its own repeat will fade out once and stay invisible (or visible) forever while position keeps cycling — the reference platform shipped this bug and found it only via DOM time-series sampling. Every animated property carries its own `repeat` and `ease`.
3. **3% fade law.** End-of-phase fades must occupy ~3% of the cycle. A fade that runs "until cycle end" leaves phase A ghosting at 60–90% opacity over phase B — chips from the handshake phase visibly colliding with the data phase.
4. **Explicit index law.** Position elements by explicit index, never by arithmetic on character codes. The reference platform's DHCP row positioned letters via `charCodeAt - 68`; the letter "A" (65) computed a *negative* slot and three letters landed outside the canvas entirely.
5. **FK chain law.** Nested `<animateTransform type="rotate">` composes as a true forward-kinematics chain: child rotations happen in the parent's already-rotated frame. All joint animations must share one `dur` and begin at document time 0, which keeps them synchronized with zero JS.

### 6.2 The guided-scene laws

1. **Exclusive step blocks.** Render one story beat's DOM at a time. Cumulative/stacking step blocks were the root cause of most text-overlap defects in the reference platform's first pass.
2. **Shared-clock causality.** Protocol exchanges are choreographed on one clock: message N+1 departs at the exact moment message N arrives; a timeout is a visible *silence gap* before any retransmission; a NAT translation mutates the packet *after* it arrives at the router. Constant wire speed; fade in/out at departure/arrival.
3. **Technical-truth labels.** Label what the exam asks about: seq/ack numbers (`SYN seq=1000 → SYN-ACK seq=2000 ack=1001 → ACK ack=2001`), port numbers, DNS record types, longest-prefix match. These labels are LTR Latin tokens inside Arabic sentences via the per-glyph font chain.
4. **State-sync rulebook.** Every visual state change syncs a readable readout — a connection-state badge (`CLOSED → SYN_SENT → ESTABLISHED`), a table row, a byte counter. If the picture changes and no panel explains it, add the panel.
5. **Scene geometry canvas.** Guided scenes: 960×540. Ambient: 480×270. Every element's bbox must sit inside the canvas at all times — decorative edge ripples are the only sanctioned exception and must be documented per scene.

### 6.3 The articulated-arm pattern (Unimate law)

Robot arms are planar 3R FK chains: base plate → column → shoulder (θ₁) → upper arm → elbow (θ₂) → forearm → wrist (θ₃) → palm + two fingers (grip 0–1 animates finger splay). Rules:

- **Bearings above links:** each joint's revolute bearing (outer circle + crosshair + numbered tag) is drawn as a *static sibling above* the rotating link, so the pivot visibly never moves while the link swings.
- **Payload rides the chain:** the gripped part renders as a child of the gripper group, so FK motion carries it automatically; its visibility is an SMIL opacity window synced to pick/place. The instant the gripper releases, an identical part appears on the belt at the drop point — hand-off continuity.
- **Poses are IK-verified math, not eyeballed:** 2-link inverse kinematics by law of cosines; SVG angle convention 0° = +x axis, positive = clockwise, y down (not math-class convention — sign errors here were a real defect source). M48 contains a fully worked numeric example.
- **Seamless cycles:** keyframe lists end on the same pose they start with. Canonical cycle: home → reach → close → lift → swing → open/drop → retract → home.

### 6.4 Camera & orbit spec (per stage, both modes)

Right-button drag pans (left-drag too; two-finger pinch zooms on touch). Wheel zooms anchored at the cursor: `t' = p − (p − t)·z'/z` with `transform-origin: 0 0`; zoom clamped 1–4.5×; pan clamped to `(w·z − w)/2 + slack`. The wheel listener must be *native* with `{ passive: false }` (React's synthetic wheel listener is passive and cannot preventDefault). `touch-action: pan-y` on the stage so mobile page scrolling survives. Buttons: `− / zoom% / + / reset` in the bottom-end corner. A hint chip («اسحب بالزر الأيمن للتحريك · بعجلة الفأرة للتقريب») dismisses on first interaction. Camera resets when concept or mode changes (render-time state adjustment — not an effect, to avoid double-render flashes). The orbit layer adds right-drag *tilt* (yaw/pitch clamped ±35°/±25°, spring-smoothed) via a CSS `perspective` wrapper, giving the dashboard-like "see it from the side" the platform owner explicitly requested — without paying for WebGL.

### 6.5 Visual pedagogy (why the animations teach)

1. **Cognitive-load scaffolding:** complex sequences break into discrete, user-paced steps with one idea per step; auto-advance exists but is never the only mode; narration speaks to exactly what the animation shows *now*.
2. **State-sync rulebook** (6.2.4): every motion maps to a panel change; every panel change maps to a motion.
3. **What-if interactivity:** every concept exposes at least one live parameter (toggle a bit, drop a packet, move a joint) — the "سandbox instinct" that turns watching into experimenting.
4. **Dual-mode comprehension:** Guided mode for first learning (narrated, paced); Loop mode for revisiting (ambient, glanceable, card-embedded). The same visual language in both, so recall transfers.
5. **Analogies first, then formalism:** each concept opens with an Arab-world-resonant analogy (البريد، سوق الخضار، المكيف) before the formal machinery — mirroring the written content's analogy section.

### 6.6 The scene self-check (run before declaring any scene done)

1. Every element inside the canvas at first AND last step (bounds audit, 2px tolerance).
2. No text-on-text overlap (pairwise bbox audit) — in Arabic too (≈20% wider).
3. Joints on true pivots; nothing stabbing through floors/machines.
4. Every moving element has a name and a meaning (semantic-motion audit).
5. Labels: horizontal, ≥12px (titles ≥16px), contrast ≥4.5:1, never clipped — the "Unimate 1961 test".
6. Both themes render every scene correctly.
7. `prefers-reduced-motion` falls back to a static storyboard.
8. Zero console errors during a full playthrough, guided + loop.

### 6.7 Performance laws

Animate `transform` and `opacity` only — never top/left/width. Lazy-mount ambient cards on scroll (`useInView`, once). Lazy-load scene chunks so the journey page stays light. Subset Arabic fonts by unicode-range. No synchronous long tasks during scene playback; rAF owns the clock. The reference platform runs 15 simultaneous SMIL loops on a mid-range phone — that is the bar.

---


## Part 7 — The 100 Milestones

Ordered by dependency: Phases A→G. Each milestone = 5 sub-milestones; each sub-milestone = What / Tasks / Resources / Acceptance criteria. A milestone is complete only when its exit gate is true.

### 7.0 Master milestone index (dependency map)

| ID | Milestone | Phase | Track | Depends on |
|---|---|---|---|---|
| M01 | Project Bootstrap & Repository Foundation | A | Engineering | none |
| M02 | Design Tokens & Dual Themes | A | Design | M01 |
| M03 | Arabic Typography System | A | Design | M01, M02 |
| M04 | RTL Foundation & BiDi Discipline | A | Engineering | M01, M02 |
| M05 | i18n Architecture, Arabic-First | A | Engineering | M04 |
| M06 | Core UI Primitives | A | Engineering | M02, M03, M04 |
| M07 | Motion Foundation | A | Animation | M06 |
| M08 | Guided Animation Engine | A | Animation · Engineering | M05, M07 |
| M09 | Ambient Loop Engine | A | Animation | M08 |
| M10 | Camera & Orbit Stage | A | Animation · Engineering | M08 |
| M11 | Icon System | A | Design | M02, M06 |
| M12 | Content Architecture | A | Content · Engineering | M05 |
| M13 | State & Persistence | A | Engineering | M05 |
| M14 | Accessibility Foundation | A | QA | M06, M08 |
| M15 | Testing & Deterministic Audit Infrastructure | A | QA · Engineering | M08, M09, M10 |
| M16 | Landing Page & Hero | B | Design · Engineering | M05, M09, M11 |
| M17 | App Shell & Header | B | Engineering | M06, M13, M16 |
| M18 | Language Switcher ع/EN | B | Engineering | M05, M13, M17 |
| M19 | Journey & Phases UI | B | Design · Engineering | M13, M17 |
| M20 | Concept Cards with Live Ambient Previews | B | Animation · Engineering | M09, M19 |
| M21 | Concept Overlay Architecture | B | Engineering | M01–M20 |
| M22 | Guided Player UX | B | Engineering | M21 |
| M23 | Loop Mode UX | B | Engineering | M21, M22 |
| M24 | Camera & Orbit UX Integration | B | Engineering | M21, M22, M23 |
| M25 | Deep-Dive Content Sections | B | Design | M21 |
| M26 | Prev/Next Navigation & Deep Links | B | Engineering | M21 |
| M27 | Progress Tracking System | B | Engineering | M21, M26 |
| M28 | Search & Command Palette | B | Engineering | M21, M26 |
| M29 | Glossary & Terminology System | B | Content | M25, M28 |
| M30 | Quiz System | B | Engineering | M25, M27 |
| M31 | عنوان IP (IP Address) | C | Animation | M21–M30 |
| M32 | نظام أسماء النطاقات DNS (Domain Name System) | C | Animation | M31 |
| M33 | المنافذ (Ports) | C | Animation | M32 |
| M34 | عنوان MAC (MAC Address) | C | Animation | M33 |
| M35 | الحزم (Packets) | C | Animation | M34 |
| M36 | NAT (ترجمة عناوين الشبكة) | C | Animation | M35 |
| M37 | DHCP (التهيئة الآلية للعناوين) | C | Animation | M36 |
| M38 | نموذج OSI (OSI Model) | C | Animation | M37 |
| M39 | تقسيم الشبكات (Subnetting) | C | Animation | M38 |
| M40 | الموجِّه مقابل المبدِّل (Router vs Switch) | C | Animation | M39 |
| M41 | TCP مقابل UDP (TCP vs UDP) | C | Animation | M40 |
| M42 | HTTP/HTTPS | C | Animation | M41 |
| M43 | أمان طبقة النقل (TLS) | C | Animation | M42 |
| M44 | جدار الحماية (Firewall) | C | Animation | M43 |
| M45 | الشبكة الافتراضية الخاصة (VPN) | C | Animation | M44 |
| M46 | ما هو الروبوت؟ (Robot Origins) | D | Animation | M45 |
| M47 | القوانين الثلاثة (The Three Laws) | D | Animation | M46 |
| M48 | الروبوت الصناعي: Unimate (The Industrial Robot) | D | Animation | M47 |
| M49 | ستة عقود (Six Decades Timeline) | D | Animation | M48 |
| M50 | روبوتات الخدمة (Service Robots) | D | Animation | M49 |
| M51 | الأسئلة الثلاثة (The Three Questions) | D | Animation | M50 |
| M52 | ارَ–فكّر–تحرَّك (See–Think–Act) | D | Animation | M51 |
| M53 | الإدراك (Perception) | D | Animation | M52 |
| M54 | تحديد الموقع (Localization) | D | Animation | M53 |
| M55 | الإدراك العالي والتخطيط (Cognition & Planning) | D | Animation | M54 |
| M56 | الوسيط (Middleware) | D | Animation | M55 |
| M57 | الأنظمة الموزعة (Distributed Systems) | D | Animation | M56 |
| M58 | الشفافية (Transparency) | D | Animation | M57 |
| M59 | قابلية التوسع (Scaling) | D | Animation | M58 |
| M60 | DOS/NOS والعميل–الخادم (Architectures) | D | Animation | M59 |
| M61 | المتغيرات (Variables) | E | Animation | M60 (Phases A–D complete: engine, camer... |
| M62 | الأنواع (Types) | E | Animation | M61 |
| M63 | العمليات (Operators) | E | Animation | M62 |
| M64 | الشروط (Conditions) | E | Animation | M63 |
| M65 | الحلقات (Loops) | E | Animation | M64 |
| M66 | الدوال (Functions) | E | Animation | M65 |
| M67 | القوائم (Lists) | E | Animation | M66 |
| M68 | القواميس (Dictionaries) | E | Animation | M67 |
| M69 | المجموعات (Sets) | E | Animation | M68 |
| M70 | الصفوف (Tuples) | E | Animation | M69 |
| M71 | الكائنات (OOP) | E | Animation | M70 |
| M72 | الوحدات (Modules) | E | Animation | M71 |
| M73 | الملفات (Files) | E | Animation | M72 |
| M74 | الاستثناءات (Exceptions) | E | Animation | M73 |
| M75 | المكتبات (Libraries) | E | Animation | M74 |
| M76 | AI Tutor in Arabic (المساعد الذكي) | F | Engineering + Content | M13, M21, M75 |
| M77 | Interactive Sandbox Framework | F | Engineering | M08, M10, M26 |
| M78 | Network Playground (مختبر الشبكات) | F | Engineering | M08, M10, M77 |
| M79 | Python Playground (ملعب بايثون) | F | Engineering | M26, M75, M77 |
| M80 | Robotics Playground (ملعب الروبوتات) | F | Engineering | M48, M77 |
| M81 | Achievements & Streaks | F | Growth | M01–M80 (platform core: 45 concepts, pr... |
| M82 | Learning Analytics Dashboard | F | Engineering | M81 |
| M83 | PWA & Offline | F | Engineering | M01–M80 (platform core) |
| M84 | SEO, Sharing & Metadata | F | Growth | M01–M80 (platform core) |
| M85 | CI/CD & Deployment | F | Engineering | M81, M82, M83, M84 |
| M86 | Linguistic QA Pass I | G | QA | M85 |
| M87 | Terminology Glossary Enforcement | G | QA | M86 |
| M88 | Precision Audit I: Geometry | G | QA | M85, M86 |
| M89 | Precision Audit II: Labels & Readability | G | QA | M88 |
| M90 | Precision Audit III: Semantic Motion & Causal Truth | G | QA | M88 |
| M91 | Performance Audit | G | QA | M85, M88 |
| M92 | Accessibility Audit | G | QA | M89 |
| M93 | Cross-Browser & Device QA Matrix | G | QA | M91, M92 |
| M94 | Documentation & Agent Handoff Kit | G | Engineering | M86, M87, M88, M89, M90, M91, M92, M93 |
| M95 | Closed Beta & Feedback Instrumentation | G | Growth | M93, M94 |
| M96 | Feedback Iteration Sprint | G | Growth | M95 |
| M97 | Expansion Module I: Security (الأمن) | G | Content | M96 |
| M98 | Expansion Modules II: Linux + Cloud + Databases (لينكس، السحابة، قواعد البيانات) | G | Content | M97 |
| M99 | Open-Source & Community Readiness | G | Growth | M94, M98 |
| M100 | v1.0 Launch & Long-Term Roadmap | G | Growth | M81–M99 |

### 7.1 Phase A — Foundation & Infrastructure (M01–M15)

#### Milestone M01 — Project Bootstrap & Repository Foundation
**Phase:** A — Foundation & Infrastructure · **Track:** Engineering · **Depends on:** none

This milestone creates the codebase the entire Arabic platform grows from. A disciplined bootstrap prevents the drift that kills long agent-driven builds: strict TypeScript from day one, a folder structure that mirrors the architecture, lint rules that catch RTL and accessibility mistakes automatically, and commit hygiene that keeps 500 future sub-milestones reviewable. Treat it as pouring the foundation of a building — cheap to fix now, catastrophic to fix at milestone 90. Nothing visual ships here; the reward is a repo any future agent session can resume confidently.

**Sub-milestone M01.1 — Scaffold the Next.js application**
- **What:** A fresh Next.js App Router project with TypeScript strict mode, Tailwind CSS, and the canonical folder tree, defaulting to Arabic RTL.
- **Tasks:**
  - Scaffold Next.js with App Router + TypeScript + Tailwind; verify dev server boots.
  - In `tsconfig.json` enable `"strict": true` and `"noUncheckedIndexedAccess": true`.
  - Create the tree: `src/app`, `src/components/{animations,animations/ambient,concept,platform,ui,ai}`, `src/lib`, `src/content`, `src/stores`, `src/hooks`, `public/`.
  - Root layout sets `<html lang="ar" dir="rtl">` and a placeholder Arabic `<title>ديب وير</title>`.
- **Resources:**
  - Next.js App Router docs — https://nextjs.org/docs — routing and layout conventions
  - TypeScript tsconfig reference — https://www.typescriptlang.org/tsconfig/ — strictness flags
  - Tailwind CSS docs — https://tailwindcss.com/docs — setup and theme configuration
- **Acceptance criteria:**
  - [ ] `npm run build` succeeds with zero TypeScript errors
  - [ ] Rendered document is `<html lang="ar" dir="rtl">`
  - [ ] Folder tree matches this plan exactly

**Sub-milestone M01.2 — Lint, format, and RTL-aware rules**
- **What:** ESLint + Prettier configured with rules that mechanically prevent RTL and a11y regressions.
- **Tasks:**
  - Install ESLint (Next preset) + Prettier; add `.prettierrc` (no semi override unless desired; 100 col).
  - Add `eslint-plugin-jsx-a11y`; enable rules banning ` marginLeft/arginRight` class usage where logical equivalents exist (grep gate in CI).
  - Add a repo grep script `scripts/check-rtl.sh` failing on `text-left|text-right|ml-|mr-|left-0|right-0` in `src/` (logical utilities required).
- **Resources:**
  - ESLint docs — https://eslint.org — flat config with Next
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — why physical properties break Arabic
- **Acceptance criteria:**
  - [ ] `npm run lint` and `npm run format:check` both pass
  - [ ] `check-rtl.sh` passes on the scaffold (trivially) and is wired into CI stub

**Sub-milestone M01.3 — Git hooks and conventional commits**
- **What:** Husky + commitlint enforcing `feat|fix|docs|refactor|test|chore(scope): message` so 500 sub-milestones produce a readable history.
- **Tasks:**
  - Install husky + commitlint with config-conventional; add commit-msg hook.
  - Adopt commit scope convention `feat(networking): …`, `feat(robotics): …`, `feat(python): …`, `chore(platform): …`.
  - One commit per sub-milestone minimum; document in `CONTRIBUTING.md` stub.
- **Resources:**
  - Husky — https://typicode.github.io/husky/ — git hooks
  - commitlint — https://commitlint.js.org — conventional rules
- **Acceptance criteria:**
  - [ ] A non-conventional commit message is rejected by the hook
  - [ ] First scaffold commits land using the convention

**Sub-milestone M01.4 — Repository docs skeleton (AGENTS.md)**
- **What:** README + AGENTS.md that let any fresh agent session resume the build without re-reading this whole plan.
- **Tasks:**
  - `AGENTS.md`: mission summary, stack, folder map, the Three Historic Failure Modes, progress ledger table (M01–M100 with status column), rules for updating it after every milestone.
  - `README.md`: project intro (AR + EN), quickstart, scripts table.
  - `docs/` placeholders for design-system.md, animation-cookbook.md, content-authoring.md.
- **Resources:**
  - AGENTS.md convention — name the file exactly; agents look for it first
- **Acceptance criteria:**
  - [ ] AGENTS.md progress ledger exists with all 100 milestone rows
  - [ ] A new contributor can run the app from README alone

**Sub-milestone M01.5 — CI pipeline stub**
- **What:** GitHub Actions workflow running install, lint, typecheck, build on every push — the safety net everything later depends on.
- **Tasks:**
  - `.github/workflows/ci.yml`: checkout → setup Node LTS + cache → `npm ci` → lint → `tsc --noEmit` → build.
  - Add `check-rtl.sh` step; reserve steps for tests (M15) and audits.
  - Branch protection on `main` once pushed to GitHub.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — workflow syntax
  - Vercel — https://vercel.com — later deployment target (M85)
- **Acceptance criteria:**
  - [ ] Green run on the initial scaffold commit
  - [ ] Workflow fails intentionally when a physical-property class is introduced

**Milestone exit gate:** Clean strict build, RTL-default document, enforced lint/format/commits, AGENTS.md ledger with 100 rows, green CI — the repo is ready to absorb M02 onward.

#### Milestone M02 — Design Tokens & Dual Themes
**Phase:** A — Foundation & Infrastructure · **Track:** Design · **Depends on:** M01

This milestone turns the platform's visual language into data: every color, radius, and stage surface becomes a CSS variable, so 45 animated scenes, two themes, and two text directions can never drift apart. The reference platform proved that SVG scenes re-theme themselves automatically only when every fill and stroke reads from variables — the day one hex is hardcoded inside a scene is the day one theme silently breaks. Deliverables: the token architecture, the Paper theme (light, default), the Terminal theme (dark, shell syntax colors), the Tailwind mapping, and a living tokens page.

**Sub-milestone M02.1 — Token architecture in CSS variables**
- **What:** The root contract in `src/app/globals.css`: `:root` holds theme-independent tokens; `[data-theme="paper"]` and `[data-theme="terminal"]` hold every color. All consumers read variables only.
- **Tasks:**
  - Define surfaces `--bg`, `--panel`, `--card`, `--hairline`; ink scale `--ink`, `--ink-soft`, `--ink-faint`; accent scale `--accent`, `--accent-deep`, `--accent-tint`.
  - Define syntax tokens `--net-green`, `--net-cyan`, `--net-amber`, `--net-coral`, `--net-violet`, `--net-pink` and stage tokens `--stage-bg`, `--stage-grid`, `--aura-a`, `--aura-b`.
  - Set theme-independent module accents at `:root`: `--mod-networking: #3E7CB1`, `--mod-robotics: #8C6D46`, `--mod-python: #4F7A52`.
  - Document the SVG pitfall in `docs/design-system.md`: `var()` does not parse in presentation attributes — `fill="var(--net-cyan)"` silently fails; use `style` or CSS classes.
  - Add `scripts/check-tokens.sh` failing on literal hex inside `src/components/animations/`.
- **Resources:**
  - MDN Using CSS custom properties — https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties — variable syntax and scope
  - Tailwind CSS docs — https://tailwindcss.com/docs — theme configuration
- **Acceptance criteria:**
  - [ ] Every token exists in both theme blocks under identical names
  - [ ] `check-tokens.sh` green and wired into CI
  - [ ] The presentation-attribute pitfall documented with a failing/passing pair

**Sub-milestone M02.2 — Paper theme (light, the default)**
- **What:** The warm cream editorial light theme every first-time learner sees — the reference palette, with contrast discipline enforced now rather than retrofitted.
- **Tasks:**
  - Fill the paper block: bg `#F7F3EC`, panel `#EFE8DB`, card `#FFFFFF`, hairline `#E5DFD3`, ink `#1F1D1A`/`#57534E`/`#A8A29E`; accent `#D97757`, deep `#C2543A`, tint `#F6E3DB`.
  - Set stage tokens: `--stage-bg` one step off bg, `--stage-grid` a faint dot-grid ink, auras coral and violet-teal at low alpha.
  - Encode the accent rule: `#D97757` on `#F7F3EC` fails 4.5:1 for body text, so `--accent` serves graphics and large text only; small accent text uses `--accent-deep`.
  - Write `scripts/check-contrast.ts` computing WCAG ratios for declared token pairs; assert ink-on-bg and accent-deep-on-tint ≥ 4.5:1.
- **Resources:**
  - W3C WCAG — https://www.w3.org/WAI/standards-guidelines/wcag/ — contrast criteria 1.4.3 and 1.4.11
- **Acceptance criteria:**
  - [ ] Paper renders by default with no dark flash on first load
  - [ ] Contrast script passes all declared paper pairs
  - [ ] Accent usage rule documented and followed in scaffold styles

**Sub-milestone M02.3 — Terminal theme (dark)**
- **What:** The warm-black dark theme with shell syntax colors. Identical token names mean switching themes is one attribute flip — no component ever edits.
- **Tasks:**
  - Fill the terminal block: warm near-black bg and panel, elevated card, faint hairline, inverted ink scale.
  - Brighten `--net-*` tokens for the dark background: ≥3:1 against `--stage-bg` for graphics, ≥4.5:1 wherever used as small text.
  - Tune the stage: near-black `--stage-bg`, faint light `--stage-grid`; auras brighten with `mix-blend-mode: screen`.
  - Build a smoke page rendering one surface of every token in both themes side by side.
- **Resources:**
  - MDN Using CSS custom properties — https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties — theme layering via attribute selectors
- **Acceptance criteria:**
  - [ ] Flipping `data-theme` re-themes every surface with zero component edits
  - [ ] No unreadable pair remains in the smoke page
  - [ ] Contrast script passes all terminal pairs

**Sub-milestone M02.4 — Tailwind theme mapping**
- **What:** Tailwind v4 `@theme` mapping so developers write semantic utilities (`bg-panel`, `text-ink-soft`, `border-hairline`, `text-net-cyan`) instead of raw variables.
- **Tasks:**
  - Map every token into `@theme`: colors (bg, panel, card, hairline, ink, inkSoft, inkFaint, accent, accentDeep, accentTint, netGreen…netPink, stageBg, stageGrid), radii, shadows.
  - Reserve font slots for M03: `font-arabic`, `font-arabic-serif`, `font-mono`.
  - Enforce the house rule: never `dark:` variants — theming is the `data-theme` token flip only.
  - Compile a swatch grid page exercising every utility once.
- **Resources:**
  - Tailwind CSS docs — https://tailwindcss.com/docs — `@theme` and generated utilities
- **Acceptance criteria:**
  - [ ] Every token has a working utility class
  - [ ] Grep confirms zero `dark:` utilities in `src/`
  - [ ] Swatch grid renders correctly in both themes

**Sub-milestone M02.5 — Tokens documentation page & FOUC-free theme bootstrap**
- **What:** An internal `/dev/tokens` route rendering every token as swatches and stage samples, plus the theme provider whose blocking bootstrap prevents any flash of the wrong theme.
- **Tasks:**
  - Build `/dev/tokens`: swatch per token × both themes, dot-grid + aura stage sample, module accent row, radius/shadow specimens.
  - Add an inline blocking script in the root layout reading `deepwire-theme-v1` from localStorage and setting `document.documentElement.dataset.theme` before first paint; default `paper`.
  - Export a stable `useTheme()` hook (M13 formalizes the store behind it).
  - Document the update ritual: add token → add swatch → update `docs/design-system.md` in the same PR.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — layout scripts and render order
- **Acceptance criteria:**
  - [ ] `/dev/tokens` renders every token in both themes
  - [ ] Hard reload with Terminal stored shows zero Paper flash (frame-1 check)
  - [ ] Theme toggle switches live and persists

**Milestone exit gate:** All color flows through variables in two complete themes with compiled utilities, a green hex gate, and a living tokens page — M03 hangs typography off this contract.

#### Milestone M03 — Arabic Typography System
**Phase:** A — Foundation & Infrastructure · **Track:** Design · **Depends on:** M01, M02

An Arabic-first platform lives or dies by its type. Arabic descenders and diacritics collide under Latin-tight leading, letter-spacing destroys joined script, and technical prose still needs Latin protocol tokens (IP، TCP، SYN) crisp inside Arabic sentences. This milestone installs the curated stack — Mayson Arabic body, Arsenica Arabic Antiqua headings, a Latin mono for protocol tokens — runs a real licensing checkpoint with a proven open-license fallback, wires per-glyph fallback chains, and encodes the line-height and digits laws, including inside SVG scenes.

**Sub-milestone M03.1 — Primary fonts via next/font/local**
- **What:** Install the curated fonts locally with CSS variables: Mayson Arabic (body, four weights), Arsenica Arabic Antiqua (headings, three weights), and JetBrains Mono or Geist Mono for Latin protocol tokens.
- **Tasks:**
  - Register `.woff2` files under `src/app/fonts/` with `next/font/local`, exposing `--font-arabic` (Mayson), `--font-arabic-serif` (Arsenica), `--font-mono` (Latin mono), `--font-latin` (Latin UI face for EN-mode prose).
  - Map Tailwind slots: `font-sans` → `var(--font-arabic), var(--font-latin)`, `font-serif` → `var(--font-arabic-serif)`, `font-mono` → `var(--font-mono), var(--font-arabic)`.
  - Load only weights actually used; enable fallback size adjustment to limit layout shift.
  - Record provenance and file inventory in `docs/typography.md`.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — `next/font/local` API
- **Acceptance criteria:**
  - [ ] All four variables resolve; fonts load in the network panel
  - [ ] Headings render Arsenica, body Mayson, protocol tokens mono
  - [ ] `docs/typography.md` lists every file with weight and role

**Sub-milestone M03.2 — Licensing checkpoint & open-license fallback stack**
- **What:** A hard decision gate: confirm Mayson Arabic and Arsenica Arabic Antiqua carry licenses permitting web embedding. If not secured, switch to the proven open stack — Tajawal (headings) + IBM Plex Sans Arabic (body) + Noto Naskh Arabic (long-form), all on Google Fonts.
- **Tasks:**
  - Read the font collection's license files; record the verdict, with quoted license text and date, in `docs/typography.md` as the decision of record.
  - Implement one switch, `FONT_STACK: "licensed" | "open"` in `src/lib/fonts.ts`, so stacks swap without touching components.
  - Load the open stack via `next/font/google` behind the same variables: Tajawal → `--font-arabic-serif`, IBM Plex Sans Arabic → `--font-arabic`, Noto Naskh Arabic → long-form deep-dive class.
  - Note that IBM Plex Sans Arabic shipped successfully on the reference platform — the fallback is proven, not theoretical.
- **Resources:**
  - Tajawal — https://fonts.google.com/specimen/Tajawal — open-license Arabic display face (headings fallback)
  - IBM Plex Sans Arabic — https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic — open-license Arabic UI/body face (reference-proven)
  - Noto Naskh Arabic — https://fonts.google.com/specimen/Noto+Naskh+Arabic — open-license Naskh face for long-form reading
- **Acceptance criteria:**
  - [ ] Licensing decision recorded with evidence and date
  - [ ] Both stacks render by flipping `FONT_STACK` alone
  - [ ] Headings and body stay visually distinct in the fallback

**Sub-milestone M03.3 — Per-glyph fallback chains (UI & SVG)**
- **What:** The platform's signature type rule: Latin protocol tokens always render mono while Arabic renders in the Arabic face — even inside one string. Ordered mono-first font stacks give this per-glyph behavior free: Latin glyphs hit mono, Arabic glyphs miss it and fall through.
- **Tasks:**
  - Set `font-mono` to `var(--font-mono), var(--font-arabic)`; verify «عنوان IP 192.168.1.1» renders «عنوان» in Mayson and `IP 192.168.1.1` in mono.
  - Add the SVG label class `.svg-lbl { font-family: var(--font-mono), var(--font-arabic); }` and make it the default for all scene labels.
  - Set the body stack to `var(--font-arabic), var(--font-latin)` so EN-mode Latin prose renders cleanly.
  - Document the convention: protocol tokens are never translated inside animations — SYN، ACK، GET، TCP stay Latin mono.
- **Resources:**
  - MDN font-family — https://developer.mozilla.org/en-US/docs/Web/CSS/font-family — per-glyph fallback resolution
- **Acceptance criteria:**
  - [ ] Mixed strings render each script in its intended face in UI and SVG
  - [ ] `.svg-lbl` is the default for scene labels
  - [ ] Convention documented with a rendered example in `/dev/type`

**Sub-milestone M03.4 — Line-height, letter-spacing, and digits policy**
- **What:** The three Arabic type laws: body line-height 1.75–1.95 (descenders and diacritics collide under Latin leading), never letter-space Arabic script, Western digits in technical numbers.
- **Tasks:**
  - Under `html[lang="ar"]`, remap tight utilities: body/relaxed → 1.95, tight → 1.75, `leading-none` → 1.55; h1–h3 → 1.6; long-form and AI-answer text → 1.9.
  - Zero all letter-spacing under `html[lang="ar"]` — tracking breaks joined script.
  - Encode the digits policy: Western digits (0–9) in every technical number — IPs, ports, step indices, measurements, progress counts.
  - Record the laws in `docs/typography.md` with before/after renderings of a diacritic-heavy sentence.
- **Resources:**
  - MDN line-height — https://developer.mozilla.org/en-US/docs/Web/CSS/line-height — leading mechanics
  - W3C Internationalization — https://www.w3.org/International/ — Arabic typesetting guidance
- **Acceptance criteria:**
  - [ ] Computed Arabic line-heights land in the specified ranges
  - [ ] No nonzero letter-spacing on any Arabic text node
  - [ ] Technical numbers render Western digits across UI samples

**Sub-milestone M03.5 — Typography specimen page & diacritic QA**
- **What:** A `/dev/type` specimen exercising every text role — headline, section title, body, caption, code, SVG label, narration panel, AI markdown — in both fonts, languages, and themes, plus a clipping QA pass.
- **Tasks:**
  - Build the specimen with real platform roles and sizes; include bidi stress strings «تحديد الموقع (Localization)» and «نظام أسماء النطاقات (DNS)».
  - Include the longest Arabic titles of all 45 concepts («الإدراك العالي والتخطيط», «الموجِّه مقابل المبدِّل») to catch overflow.
  - Verify descenders (ج، ي، ق) and diacritics never clip in cards, chips, and narration containers; add `min-height` guards where containers were sized for Latin.
  - Check AI markdown: 1.9 leading with LTR code islands and RTL list margins.
- **Resources:**
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — RTL text overflow behavior
- **Acceptance criteria:**
  - [ ] Specimen renders all roles in AR + EN × both themes
  - [ ] No diacritic or descender clipping at 390px
  - [ ] Longest titles wrap without overflow or mid-word breaks

**Milestone exit gate:** The licensed-or-fallback decision is recorded and switchable, per-glyph chains work in UI and SVG, and `/dev/type` proves the type laws in both languages and themes — M04 lays RTL content on this system.

#### Milestone M04 — RTL Foundation & BiDi Discipline
**Phase:** A — Foundation & Infrastructure · **Track:** Engineering · **Depends on:** M01, M02

The reference platform's hardest bugs were RTL bugs — physical margins stacking on the wrong side, parentheses flipping around Latin tokens, icons mirrored that should never move. This milestone makes those bugs mechanically impossible: one source of truth for direction, logical properties only (already gated by M01's `check-rtl.sh`), BiDi isolation for mixed strings, correct Arabic punctuation, an enforceable mirroring policy, and explicit LTR islands for code, terminals, and SVG scenes.

**Sub-milestone M04.1 — Document direction foundation**
- **What:** `<html lang="ar" dir="rtl">` is the single source of truth; the app renders RTL by default and EN mode (M18) flips it. Direction becomes a first-class, testable concern.
- **Tasks:**
  - Root layout keeps `lang="ar" dir="rtl"`; add a `Direction` type and `useDir()` hook reading `documentElement.dir`.
  - Add a unit test asserting the rendered document attributes on every route.
  - Audit the scaffold for direction-dependent assumptions; fix any found.
  - Keep `check-rtl.sh` as the permanent CI gate.
- **Resources:**
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — dir semantics
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — direction propagation
- **Acceptance criteria:**
  - [ ] Document is `lang="ar" dir="rtl"` in every render path
  - [ ] `useDir()` returns live direction and updates on flip
  - [ ] `check-rtl.sh` green across `src/`

**Sub-milestone M04.2 — Logical properties everywhere**
- **What:** All spacing, alignment, positioning, and corner radii use logical properties — `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-0`, `end-0`, `text-start`, `rounded-ss/se/es/ee` — so layouts mirror themselves when direction flips.
- **Tasks:**
  - Convert every scaffold style to logical utilities; add house CSS helpers using `inset-inline-start/end`.
  - Apply the reference's proven fixes: chat and callout corners with `rounded-ee-*`/`rounded-es-*`; auras positioned with `inset-inline` so they mirror.
  - Write the physical → logical mapping table (margin-left → ms, left-0 → start-0, top-left radius → ss) into `docs/design-system.md`.
  - Side-by-side AR/EN render check of every scaffold page.
- **Resources:**
  - MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties — full property mapping
- **Acceptance criteria:**
  - [ ] Zero physical utilities in `src/` (gate green)
  - [ ] AR/EN renders mirror correctly on every scaffold page
  - [ ] Mapping table documented

**Sub-milestone M04.3 — BiDi isolation for mixed text**
- **What:** Arabic sentences embedding Latin tokens break silently — the classic failure is «تحديد الموقع (Localization)» rendering with flipped parentheses. Every mixed-script or dynamic string gets BiDi isolation.
- **Tasks:**
  - Wrap Latin tokens inside Arabic prose with `<bdi>` (or a `<Lat>` helper) so parenthesized terms keep their shape.
  - Apply `dir="auto"` to dynamic text containers: AI chat messages, glossary term cells.
  - Build a BiDi stress fixture: «تحديد الموقع (Localization)»، «عنوان IP 192.168.1.1»، «نموذج OSI يتكون من 7 طبقات» plus EN mirrors.
  - Assert correct rendering in both directions; screenshot both into the docs.
- **Resources:**
  - MDN bdi element — https://developer.mozilla.org/en-US/docs/Web/HTML/Element/bdi — isolation semantics
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — `dir="auto"` behavior
- **Acceptance criteria:**
  - [ ] All stress strings render correctly in both directions — no paren flipping
  - [ ] AI messages auto-detect direction
  - [ ] The `<bdi>` helper is used for every inline Latin term in Arabic prose

**Sub-milestone M04.4 — Arabic punctuation & numerals rules**
- **What:** Arabic prose uses «؟»، «،»، «؛» — while Latin tokens, code, and URLs keep Latin punctuation. Mixed punctuation is an authoring defect, caught by script.
- **Tasks:**
  - Write the rules into `docs/content-authoring.md`: Arabic punctuation in Arabic prose; Latin only inside code, URLs, and protocol tokens; guillemets «» for quotes.
  - Add a dictionary-audit regex sweep flagging `?،`, `؛` inside Latin tokens, and Arabic-Indic digits in technical strings (extended at M12).
  - Seed scaffold copy with correct punctuation («هل أنت مستعد؟»، «ابدأ التعلُّم، خطوة بخطوة»).
  - Restate the Western-digits policy as an authoring rule.
- **Resources:**
  - W3C Internationalization — https://www.w3.org/International/ — Arabic punctuation guidance
  - MDN in Arabic — https://developer.mozilla.org/ar/ — reference style for Arabic technical prose
- **Acceptance criteria:**
  - [ ] Dictionary audit reports zero mixed-punctuation errors
  - [ ] Rules documented with correct/incorrect examples
  - [ ] Scaffold copy uses ؟ ، ؛ correctly

**Sub-milestone M04.5 — Icon mirroring policy & LTR islands**
- **What:** Two explicit lists govern direction: mirror directional icons (arrows, chevrons, next/prev, log-in) with `rtl:-scale-x-100`; never mirror brand logos, real-world device glyphs, protocol diagrams, terminals, or code. Code blocks, terminal output, and SVG scenes are LTR islands.
- **Tasks:**
  - Mirror directional icons via `rtl:-scale-x-100`; write the MIRROR and NEVER_MIRROR lists into `docs/design-system.md`.
  - Mark LTR islands: `dir="ltr"` wrappers on code and terminal output with logical outer margins (`ms-*`).
  - Set `direction: ltr` on every SVG scene root — layout stays fixed while Arabic label text shapes correctly per text run.
  - Verify: chevrons flip in AR; device icons and terminal frames never flip; scene geometry identical across languages, only label strings change.
- **Resources:**
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — which icons mirror
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — local direction overrides
- **Acceptance criteria:**
  - [ ] Directional icons flip in AR; never-mirror set stays fixed
  - [ ] Code and terminal output render LTR inside RTL pages without breakage
  - [ ] Scene positions identical across languages; only labels change

**Milestone exit gate:** Direction is single-source and tested, physical properties extinct, BiDi/punctuation/mirroring verified, LTR islands holding — M05 layers language on this skeleton.

#### Milestone M05 — i18n Architecture, Arabic-First
**Phase:** A — Foundation & Infrastructure · **Track:** Engineering · **Depends on:** M04

Arabic is this platform's first language, not a translation layer — the architecture makes that structural. AR dictionaries are canonical, EN is the typed mirror, switching is hydration-safe, and every content hook is memoized: the reference platform crashed when one un-memoized localized array fed a render-time player reset and looped infinitely. That lesson is encoded here as law, with a regression test.

**Sub-milestone M05.1 — Dictionary architecture & namespaces**
- **What:** A type-safe, namespaced dictionary in `src/lib/i18n/dictionaries/{ar,en}/`: `common`, `header`, `hero` (per module: `hero.networking`, `hero.robotics`, `hero.python`), `journey`, `concept`, `player`, `cam`, `ai`, `footer`, `comingSoon`, `errors`. AR is authored first.
- **Tasks:**
  - Define the `Dictionary` type so AR and EN shapes must match — a missing EN key fails typecheck.
  - Seed all namespaces with real Arabic copy first, then EN.
  - Implement `t(key, params)` with interpolation («{total} مفاهيم» → «15 مفاهيم»).
  - Mirror the reference's per-module hero keys (badge/title/sub/start/time) as the module-page contract.
- **Resources:**
  - next-intl — https://next-intl.dev — message and param patterns (studied; the platform ships a lean custom provider, reference-proven)
  - i18next — https://www.i18next.com — namespace organization
- **Acceptance criteria:**
  - [ ] `t()` fully typed — unknown keys fail the build
  - [ ] AR covers every scaffold string; EN shape-identical
  - [ ] Params interpolate in both languages

**Sub-milestone M05.2 — Language provider & hydration-safe switching**
- **What:** `LanguageProvider` + `useLang()`: `ar` default, `en` secondary, persisted to `deepwire-lang-v1`; switching updates `<html lang/dir>` and all strings without hydration mismatches.
- **Tasks:**
  - Implement `{ lang, setLang }`; on switch, set `documentElement.lang` and `dir` synchronously and persist.
  - Always serve AR from the server (first paint Arabic, so no default-load mismatch); document the `mounted`-flag gating pattern for language-dependent pre-mount output — the reference's theme-toggle title lesson.
  - Add a temporary ع/EN button in the scaffold header (M18 replaces it).
  - Verify round-trip switching with zero console warnings.
- **Resources:**
  - React docs — https://react.dev — hydration rules
  - MDN localStorage — https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage — persistence semantics
- **Acceptance criteria:**
  - [ ] Switching flips lang, dir, and strings with zero console warnings
  - [ ] Reload restores the language; first visit defaults to Arabic
  - [ ] No pre-mount flicker beyond the sanctioned gating pattern

**Sub-milestone M05.3 — Memoized content hooks (the crash lesson)**
- **What:** The platform's most important hook law: any hook returning arrays or objects that feed a render-time-adjusting component MUST return stable memoized references. On the reference, `useLocalizedSteps` returned a fresh array each render; the player's render-time reset saw new identity, reset, re-rendered — an infinite loop until the page crashed.
- **Tasks:**
  - Implement `useConcept`, `usePhases`, `useLocalizedSteps` with `useMemo` keyed on `[lang, moduleId, conceptId]`.
  - Write the law into `AGENTS.md` with the crash story: unstable array identity + render-time reset = infinite re-render loop.
  - Add a regression test: a player-like consumer under these hooks survives a language switch with bounded renders.
  - Have the M08 player memoize defensively so a careless caller cannot crash it.
- **Resources:**
  - React useMemo — https://react.dev/reference/react/useMemo — referential stability guarantees
- **Acceptance criteria:**
  - [ ] Content hooks return stable references across unrelated re-renders
  - [ ] Regression test proves no loop on language switch
  - [ ] The law documented in AGENTS.md with the anecdote

**Sub-milestone M05.4 — Bilingual content maps & module structure**
- **What:** The content contract: per module, `src/content/{module}/ar.ts` and `en.ts` hold concepts and steps; step arrays are index-aligned across languages — step i narrates the same beat in both.
- **Tasks:**
  - Define the file contract and naming (large modules split `concepts-ar-a.ts`/`-b.ts`, merged in an index — the reference's pattern).
  - Register all 45 concept IDs with Arabic titles from the v1 plan (`ip-address` «عنوان IP», `rb-industrial` «الروبوت الصناعي (Unimate)», `py-dicts` «القواميس»); full authoring is Phase C.
  - Implement `conceptFor(moduleId, lang, conceptId)` resolving across registries, AR by default.
  - Add an index-alignment test asserting equal step lengths per concept.
- **Resources:**
  - TypeScript handbook — https://www.typescriptlang.org/docs — module typing patterns
- **Acceptance criteria:**
  - [ ] 45 IDs registered with Arabic titles and module membership
  - [ ] Alignment test green for seeded content
  - [ ] `conceptFor()` returns AR by default

**Sub-milestone M05.5 — Switch verification harness**
- **What:** End-to-end proof that switching works across the scaffold: strings, direction, fonts, content hooks, and layout flip together without breakage or console errors.
- **Tasks:**
  - Exercise a verification checklist on every scaffold page: UI strings, mixed-script content, direction, font stacks, punctuation.
  - Round-trip AR → EN → AR asserting zero console errors and no layout breakage (physical-property gate stays green).
  - Capture before/after screenshots into `docs/design-system.md`.
  - Automated matrix testing lands at M18.5 — here the checklist is the artifact.
- **Resources:**
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — post-switch audit points
- **Acceptance criteria:**
  - [ ] Round-trip on all scaffold pages: zero console errors
  - [ ] No layout breakage in either direction
  - [ ] Checklist and screenshots captured in docs

**Milestone exit gate:** Arabic-first i18n is structural — typed namespaces, hydration-safe switching, the memoization law with regression test, and a 45-ID bilingual registry — verified clean on round-trip switching.

#### Milestone M06 — Core UI Primitives
**Phase:** A — Foundation & Infrastructure · **Track:** Engineering · **Depends on:** M02, M03, M04

Every surface — the concept overlay, player bar, AI panel, mobile drawer — is assembled from a small primitive set. Getting it accessible, token-themed, and RTL-correct once means every later milestone inherits correctness for free; shipping it sloppy means re-fixing the same dialog forty times. This milestone installs shadcn/ui on the M02 tokens, verifies each primitive in RTL, adds the drawer and toast layers the shell needs, and leaves a living gallery as documentation.

**Sub-milestone M06.1 — shadcn/ui scaffold on the token system**
- **What:** Initialize shadcn/ui with its Radix primitives and remap every default color onto the M02 tokens — components must look native to Paper/Terminal, not to a stock gray palette.
- **Tasks:**
  - Run shadcn init; configure `components.json` for `src/components/ui` and the `cn()` utility.
  - Add the platform set: button, dialog, tooltip, popover, accordion, tabs, sheet, plus sonner and vaul wrappers (M06.3/M06.4).
  - Replace shadcn's default variable block with mappings to `--bg/--panel/--card/--hairline/--ink/--accent`; inherit the M03 font stacks.
  - Verify no default palette value survives in rendered output.
- **Resources:**
  - shadcn/ui — https://ui.shadcn.com — init and CSS-variable theming
  - Radix primitives — https://www.radix-ui.com/primitives — accessible behavior underneath
- **Acceptance criteria:**
  - [ ] All primitives render from `src/components/ui` in both themes
  - [ ] Zero non-token colors in rendered primitives (DOM inspection)
  - [ ] Fonts and radii match the tokens

**Sub-milestone M06.2 — Interactive core verified in RTL**
- **What:** Button, dialog, tooltip, popover, accordion, and tabs each pass RTL verification: anchor positions, animation directions, close-button corners, focus order, and keyboard behavior under `dir="rtl"`.
- **Tasks:**
  - Build a `/dev/ui` gallery: every primitive × both themes × both languages.
  - Fix RTL specifics: dialog close on the inline-end corner; tooltip/popover collision flipping on logical sides; tab indicator traveling in reading direction; accordion chevron mirrored per M04.5.
  - Run a manual keyboard walkthrough per primitive in AR; record results in `docs/design-system.md`.
  - Apply focus-visible states with logical outline offsets (M14 formalizes).
- **Resources:**
  - Radix primitives — https://www.radix-ui.com/primitives — directional and collision behavior
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — RTL component pitfalls
- **Acceptance criteria:**
  - [ ] Every primitive passes the RTL keyboard walkthrough
  - [ ] Gallery renders both themes and languages without breakage
  - [ ] Focus visible on all interactive elements in RTL

**Sub-milestone M06.3 — Sheet & mobile drawer foundation (vaul)**
- **What:** Radix Sheet for desktop panels and a vaul-powered bottom drawer for mobile — the exact drawer M17's header uses for module navigation on small screens.
- **Tasks:**
  - Install vaul; build a themed `Drawer` wrapper with token surfaces, hairline top edge, drag handle.
  - Verify drag-to-dismiss coexists with `touch-action: pan-y` scrolling inside content; long content scrolls, the handle still drags.
  - Logical padding throughout; safe-area insets for notched devices.
  - Confirm body scroll locks while open and restores on close.
- **Resources:**
  - vaul — https://vaul.emilkowal.ski — bottom drawer mechanics
- **Acceptance criteria:**
  - [ ] Drawer opens, scrolls, and dismisses via drag at 390px
  - [ ] No horizontal overflow introduced on mobile
  - [ ] Scroll lock and restore correct with Esc/backdrop close

**Sub-milestone M06.4 — Toasts & feedback (sonner)**
- **What:** A sonner toast layer themed with tokens and RTL-positioned — later used for AI tutor failures and coming-soon notifications.
- **Tasks:**
  - Mount the Toaster in the root layout bound to the theme.
  - Position toasts at the bottom inline-end; sonner's physical `position` values need a logical override — document it in the component.
  - Test with Arabic long strings and mixed LTR tokens («تعذّر الاتصال بخدمة deepwire://ai»).
  - Define the toast vocabulary (error/info/success) with registry icons.
- **Resources:**
  - sonner — https://sonner.emilkowal.ski — API and theming
- **Acceptance criteria:**
  - [ ] Toasts appear in the correct RTL corner without covering camera controls
  - [ ] Both themes render toasts with token colors
  - [ ] Long mixed-script messages wrap without overflow

**Sub-milestone M06.5 — Component docs & logical-property overrides ledger**
- **What:** Close with documentation: a components section listing each primitive, its RTL status, and every logical-property override applied to stock shadcn styles — the ledger future upgrades consult.
- **Tasks:**
  - Write the inventory table: primitive → usage rule (Dialog vs Sheet vs Drawer) → RTL status → overrides.
  - List every stock `left/right`/`ml/mr` instance replaced with logical equivalents.
  - Link `/dev/ui` from `AGENTS.md` as the living gallery; Storybook noted as optional, not a dependency.
  - Add the review rule: new UI lands with its gallery entry.
- **Resources:**
  - Storybook — https://storybook.js.org — optional explorer if the gallery outgrows `/dev` pages
- **Acceptance criteria:**
  - [ ] Inventory complete with RTL status per primitive
  - [ ] Overrides ledger written; gallery linked from AGENTS.md
  - [ ] Every gallery entry renders AR/EN × Paper/Terminal

**Milestone exit gate:** All primitives token-themed, RTL-verified, keyboard-passing, and documented in a living gallery — the platform never writes another raw dialog or drawer.

#### Milestone M07 — Motion Foundation
**Phase:** A — Foundation & Infrastructure · **Track:** Animation · **Depends on:** M06

Restraint is the motion strategy. This platform teaches through precise technical animation, so UI motion must be fast, quiet, and systematized — one springs file, one durations scale, one variants pattern — or the interface competes with the scenes it frames. This milestone installs Motion (framer-motion) and GSAP, defines the motion tokens every component imports, fixes the variants and AnimatePresence conventions, wires `useReducedMotion` globally, and encodes the per-property repeat law the reference learned through a frozen-opacity bug in production.

**Sub-milestone M07.1 — Engines & the motion tokens file**
- **What:** Install `motion` (framer-motion) and `gsap` (Flip plugin available for later layout transitions); create `src/lib/motion.ts` — the single source of motion values no component bypasses.
- **Tasks:**
  - Install both packages; verify tree-shaken imports work with Next.js.
  - Export tokens: `springUi` { stiffness: 300, damping: 20 } for interface motion; `springScene` { stiffness: 200, damping: 26 } for scene elements; `dur.fast/base/slow` = 150/250/400 ms; `stagger(n)` stepping 40–80 ms; ambient cycle reference 8–14 s linear infinite.
  - Add a grep gate rejecting inline `stiffness:`/`duration:` literals outside `src/lib/motion.ts` and scene files.
  - Stub `docs/animation-cookbook.md` with the token table and the law: UI uses springUi, scenes use springScene, nothing invents values.
- **Resources:**
  - Motion docs — https://motion.dev/docs — spring physics and transitions
  - GSAP — https://gsap.com — timeline engine for later instructional sequences
- **Acceptance criteria:**
  - [ ] Token file exports the full set; both packages import cleanly
  - [ ] No inline spring/duration literals outside sanctioned files
  - [ ] Cookbook stub contains the token table and law

**Sub-milestone M07.2 — Variants pattern & AnimatePresence conventions**
- **What:** The house choreography pattern: named variants for enter/exit, AnimatePresence for everything that unmounts (overlays, drawers, mode swaps), staggered children for lists.
- **Tasks:**
  - Define standard variants: `fadeUp`, `fadeIn`, `scaleIn`, `slideFromEnd` (logical — mirrors with direction).
  - Document the pattern: variants live beside their component; transitions always reference tokens; exit variants complete before unmount.
  - Demo each variant plus a staggered list on `/dev/motion`; `mode="wait"` for swaps.
  - Verify exit animations never get cut off by unmount timing.
- **Resources:**
  - Motion docs — https://motion.dev/docs — variants, AnimatePresence, orchestration
- **Acceptance criteria:**
  - [ ] All standard variants exported and demonstrated
  - [ ] Exits complete visibly — no disappear-cuts
  - [ ] `slideFromEnd` mirrors correctly RTL ↔ LTR

**Sub-milestone M07.3 — useReducedMotion everywhere**
- **What:** `prefers-reduced-motion` is honored globally: UI transitions collapse to opacity or instant, ambient loops freeze at a composed frame, camera orbit snaps — no feature ships without a reduced-motion path.
- **Tasks:**
  - Adopt `useReducedMotion()` as the standard hook; add `useMotionSafe()` returning token-vs-degraded transition pairs.
  - Add a global CSS media block disabling CSS keyframe animations (auras, shimmer, blink).
  - Audit every `/dev/motion` demo under simulated reduced motion; each must render a meaningful static state.
  - Write the law into the cookbook: every animation feature names its reduced-motion behavior before review.
- **Resources:**
  - MDN prefers-reduced-motion — https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion — media query semantics
- **Acceptance criteria:**
  - [ ] All demos static or opacity-only under reduced motion
  - [ ] CSS keyframes globally disabled by the media query
  - [ ] The law is in the cookbook and the review checklist

**Sub-milestone M07.4 — The per-property repeat law**
- **What:** A proven bug, now law: per-property framer-motion transitions do NOT inherit a top-level `repeat: Infinity` — on the reference, `opacity` animated once, froze at 0, while `x/y` cycled forever. Every animated property in a repeating component needs its own `repeat`.
- **Tasks:**
  - Write Law R into the cookbook with the frozen-opacity anecdote and a correct/incorrect code pair.
  - Build the repeat demo: one component animating `x`, `y`, and `opacity`, each transition declaring `repeat: Infinity` explicitly.
  - Verify three-plus continuous cycles stay in sync (DOM sampling).
  - Flag any PR with top-level-only `repeat: Infinity` on multi-property transitions.
- **Resources:**
  - Motion docs — https://motion.dev/docs — per-property transition inheritance
- **Acceptance criteria:**
  - [ ] Demo cycles all three properties visibly for 3+ cycles
  - [ ] Law R documented with correct/incorrect examples
  - [ ] Review checklist references Law R

**Sub-milestone M07.5 — Motion QA page & the Three Failure Modes as authoring rules**
- **What:** Finish `/dev/motion` as the baseline every scene is judged against, and write the Three Historic Failure Modes into the cookbook as motion authoring rules — they are why this platform exists in this form.
- **Tasks:**
  - Complete the page — tokens, variants, stagger, repeat, reduced-motion — in both themes.
  - Write the three rules: rotation happens at true pivot points with static bearing markers drawn above links; labels stay horizontal, ≥12px, ≥4.5:1 contrast, never rotating with the scene; every moving element maps to a named concept — what cannot be named is deleted.
  - Add the performance law: animate `transform` and `opacity` only.
  - Link the page from `AGENTS.md` as prerequisite reading for scene work (M08 onward).
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — why restrained, meaningful motion teaches better
- **Acceptance criteria:**
  - [ ] `/dev/motion` renders all demos in Paper and Terminal
  - [ ] All three failure-mode rules plus the transform/opacity law are in the cookbook verbatim
  - [ ] Page linked from AGENTS.md

**Milestone exit gate:** Motion is systematized — tokens file, variants pattern, AnimatePresence conventions, global reduced-motion, and Law R proven on a demo — so M08 builds the engine on disciplined foundations.

#### Milestone M08 — Guided Animation Engine
**Phase:** A — Foundation & Infrastructure · **Track:** Animation · Engineering · **Depends on:** M05, M07

This is the platform's heart: every concept will be explained by a five-step narrated guided animation on a 960×540 canvas, driven by an rAF player inside a terminal-style window with a `deepwire://{module}/{id}/visualizer` URL bar. This milestone builds the complete engine — scene toolkit, shared-clock protocol choreography, player hook, exclusive step-block rendering, terminal frame — and proves it end-to-end on one prototype (`ip-address`) before Phase C multiplies it by 45. The Three Historic Failure Modes are acceptance criteria on the prototype from day one.

**Sub-milestone M08.1 — Scene primitives toolkit**
- **What:** The SVG toolkit at `src/components/animations/shared.tsx`: Scene (960×540 grid stage), Device icons (pc, phone, server, router, switch, cloud, globe, db), Wire (flowing dashes), Chip, Pkt, FlowPkt, Note callouts, Check/Cross.
- **Tasks:**
  - Implement each as a typed component; fills/strokes via CSS variables through `style`/`className` — never presentation attributes (M02.1 pitfall), never hex (token gate).
  - Scene carries the fixed 960×540 viewBox, `direction: ltr` root, dot-grid backdrop from `--stage-grid`.
  - Wire uses flowing dashes (the one sanctioned `stroke-dashoffset` exception, reference-proven); Pkt/FlowPkt labels use the `.svg-lbl` chain.
  - Enforce label rules inside primitives: horizontal always, ≥12px, ink-based contrast — labels never rotate with any parent transform.
  - Build a styleguide scene rendering every primitive once.
- **Resources:**
  - MDN SVG — https://developer.mozilla.org/en-US/docs/Web/SVG — element and attribute reference
  - Motion docs — https://motion.dev/docs — transitions for step-driven elements
- **Acceptance criteria:**
  - [ ] Styleguide renders every primitive in both themes; zero hex in the file
  - [ ] All labels horizontal, ≥12px, on the mono→Arabic chain
  - [ ] Position/size passed as explicit props — no implicit layout math

**Sub-milestone M08.2 — Exchange: shared-clock protocol choreography**
- **What:** The primitive that made protocol animations truthful: choreographed multi-message sequences on one shared clock — message N+1 departs exactly when N arrives; timeouts precede retransmits; translations happen at the router after arrival.
- **Tasks:**
  - Implement `Exchange` with keyframe windows per message: depart fade-in, travel, arrive hold; optional `dropAt` (mid-flight death) and `gap` (timeout silence before retransmit).
  - Build the keyframe sanitizer: strictly monotonic, clamped to [0,1], duplicates collapsed — reused by M09's SMIL engine.
  - Unit-test the sanitizer on adversarial inputs (unsorted, out-of-range, duplicated, single-element).
  - Make message labels the default: seq/ack numbers, ports, record types, longest-prefix results.
- **Resources:**
  - Motion docs — https://motion.dev/docs — keyframe arrays and easing
- **Acceptance criteria:**
  - [ ] Sanitizer tests green on adversarial inputs
  - [ ] Three-message demo: the response departs exactly on arrival (sampled positions)
  - [ ] dropAt + gap demo shows loss → silence → retransmit in causal order

**Sub-milestone M08.3 — rAF-driven player hook**
- **What:** `usePlayer({ steps })` at `src/components/concept/player.ts`: play/pause, prev/next, restart, seek (step or fraction), speed 0.5–2×, per-step progress, auto-advance — one rAF loop.
- **Tasks:**
  - Implement the timeline: elapsed accumulates by `delta × speed`; step boundaries derive from durations; expose `{ playing, stepIndex, stepT, progress, actions }`.
  - Use render-time adjustment for resets and step changes — never `setState` in effects for derived state (the reference's lint lesson); document the pattern inline.
  - Memoize steps internally (M05.3 law) so an unstable caller array cannot crash the hook.
  - Define the segmented-progress contract: one segment per step, click to seek (rendered in M08.5).
- **Resources:**
  - MDN requestAnimationFrame — https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame — frame loop semantics
  - React docs — https://react.dev — render-time state adjustment
- **Acceptance criteria:**
  - [ ] Unit tests cover seek, speed, boundaries, end-of-concept behavior
  - [ ] Stress test with unstable steps input: no re-render loop
  - [ ] Auto-advance fires each transition exactly once

**Sub-milestone M08.4 — Exclusive step blocks & the scene registry**
- **What:** The rendering contract that prevents collisions: `Scene({ step })` renders EXCLUSIVE step blocks — each step is its own complete composition; earlier elements do not accumulate unless re-declared. The registry maps concept id → `{ steps, Scene }`.
- **Tasks:**
  - Write the exclusive-blocks law into the cookbook with the reference anecdote (an origins scene stacked two Notes and a label into one unreadable pile until rebuilt as exclusive blocks).
  - Define `GuidedScene = (props: { step, stepT }) => JSX`.
  - Create `src/components/animations/registry.tsx` (SCENE_REGISTRY) with lazy per-concept imports — scene chunks load on demand.
  - Register the prototype `ip-address` with five draft steps (octets → binary → mask split → network/host coloring → addressing summary); Phase C authors real content.
- **Resources:**
  - React lazy loading — https://react.dev — per-concept code splitting
- **Acceptance criteria:**
  - [ ] Five visually distinct exclusive steps; no cumulative stacking
  - [ ] Prototype loads as its own lazy chunk (build output confirms)
  - [ ] The law documented with the anecdote and a correct/incorrect sketch

**Sub-milestone M08.5 — Terminal window frame & prototype end-to-end**
- **What:** The chrome learners always see: a terminal-style window (traffic dots, URL bar `deepwire://{module}/{id}/visualizer`, Guided/Loop toggle), a player bar (play/pause, prev/next, restart, speed, segmented clickable progress), and the sticky narration panel with current step title and narration — wrapped around the prototype scene.
- **Tasks:**
  - Build `src/components/concept/terminal-frame.tsx`: the URL bar is an LTR island; frame and controls localize via `player.*`/`concept.*` dictionaries.
  - Build the player bar and narration panel; step changes animate with M07 tokens; narration obeys AR body type rules.
  - Wire the vertical: dev route → overlay → frame → player → scene; reserve the mount point where M10's CameraStage wraps the same stage.
  - Verify mouse/touch interaction paths now; full keyboard lands in M14.
- **Resources:**
  - Motion docs — https://motion.dev/docs — AnimatePresence for narration transitions
- **Acceptance criteria:**
  - [ ] Prototype plays end-to-end: 5 steps, auto-advance, seek, speed, restart
  - [ ] Every element inside 960×540 at first and last step (manual; M15 automates)
  - [ ] Every moving element maps to a named concept; decoration deleted on sight
  - [ ] Labels horizontal, ≥12px, ≥4.5:1 in both themes

**Milestone exit gate:** The guided engine is complete and proven on one prototype — toolkit, Exchange choreography, player, exclusive blocks, terminal frame — with the Three Historic Failure Modes verified green before Phase C scales it to 45.

#### Milestone M09 — Ambient Loop Engine
**Phase:** A — Foundation & Infrastructure · **Track:** Animation · **Depends on:** M08

Ambient loops are the platform's idle heartbeat: 480×270 canvases animating forever via pure SMIL — zero JS per frame, zero React re-renders — powering concept-card previews and Loop mode. This milestone builds the ambient kit (`Amb`, `Wire2`, `FlowDot`, `PhaseDot`, `Timed`, `Chip`, `Lbl`, `GlowNode`, `Ripple`) and hard-codes all five SMIL critical rules into the engine itself, enforced by construction rather than remembered by discipline. It ships with a prototype ambient scene for `ip-address` (bit-sweep with network/host split).

**Sub-milestone M09.1 — Amb stage, Wire2, Lbl & Chip**
- **What:** The ambient foundation at `src/components/animations/ambient/shared.tsx`: `Amb` (480×270 stage, dot grid, LTR root), `Wire2` (flowing dashes), `Lbl`, and `Chip` (short token pills like SYN or GET).
- **Tasks:**
  - Implement `Amb` with the fixed 480×270 viewBox, theme-aware grid via `--stage-grid`, `--stage-bg` fill, `direction: ltr` root — geometry never mirrors, only label strings localize.
  - Implement `Wire2` with SMIL dash flow; cycle duration passed per scene (8–14 s).
  - Implement `Lbl`/`Chip` on the `.svg-lbl` chain: horizontal, ≥12px, token colors.
  - Under reduced motion, SMIL pauses via the global media block and the stage renders its composed static frame.
- **Resources:**
  - MDN SVG — https://developer.mozilla.org/en-US/docs/Web/SVG — SMIL reference
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — text inside LTR islands
- **Acceptance criteria:**
  - [ ] Stage renders identically positioned in AR and EN — only labels differ
  - [ ] Labels ≥12px, ≥4.5:1 in both themes
  - [ ] Zero hex literals; reduced-motion static frame meaningful

**Sub-milestone M09.2 — FlowDot staggering, GlowNode & Ripple**
- **What:** The always-moving layer: `FlowDot` travels a path via `animateMotion` with negative-delay staggering (many dots, one path, evenly pre-spread, no JS); `GlowNodes` pulse; `Ripple` expands for broadcast moments (DHCP Discover, ARP).
- **Tasks:**
  - Implement `FlowDot` (path, `dur`, stagger index) with `begin="-i × offset"` so convoys are spread at t=0.
  - Implement `GlowNode` (SMIL opacity/`r` pulse — each animate element carries its own repeat) and `Ripple` (expanding circle with fade).
  - All animations share the scene's master `dur` and begin at document time 0, keeping phases aligned forever.
  - Verify: six dots on one path never pile up; glow and ripple wrap seamlessly at cycle boundaries.
- **Resources:**
  - MDN animateMotion — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — path animation and begin offsets
- **Acceptance criteria:**
  - [ ] Six staggered dots flow one path evenly from the first frame
  - [ ] Glow and ripple loop seamlessly (frame-sampled at wrap)
  - [ ] Every moving element is a named thing — no decoration

**Sub-milestone M09.3 — PhaseDot windowed travel (SMIL rules 1 & 4)**
- **What:** `PhaseDot` moves only during its phase window via `keyPoints`/`keyTimes` — the primitive that carried two production bugs. Rule 1: `keyTimes` must span [0,1], strictly monotonic, clamped — a window computed as `start + 0.82` exceeds 1 and silently freezes the element at path start at full opacity, colliding. Rule 4: position by explicit index, never `charCodeAt` arithmetic — the DHCP DORA bug sent letters outside the 480px canvas because 'A' (65) sorts before 'D' (68).
- **Tasks:**
  - Implement `PhaseDot` with a shared `clampWindow()` helper guaranteeing travel/arrive/fade windows within [0,1]; reuse M08.2's sanitizer for monotonicity.
  - Emit `keyPoints`/`keyTimes` pairs with opacity keyframes over the same window (M09.4 fade law).
  - Unit tests: every list starts 0, ends 1, strictly increasing; the `start + 0.82` regression asserts clamping, not freezing.
  - Ban `charCodeAt` from scene files by lint rule; position by explicit index props.
- **Resources:**
  - MDN keyPoints — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyPoints — windowed travel semantics
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — list validity rules
- **Acceptance criteria:**
  - [ ] Tests green including the overflow and DORA-style regressions
  - [ ] Four-phase demo: each dot moves only inside its window, never frozen
  - [ ] `charCodeAt` banned by rule and grep

**Sub-milestone M09.4 — Timed phase groups (rule 3) & FK chains (rule 5)**
- **What:** `Timed` groups show/hide phase content with opacity keyframes; the fade-out must occupy ~3% of the cycle — the reference's bug faded until cycle end (up to 56%), leaving phase-A chips ghosting over phase B. Rule 5: nested `animateTransform type="rotate"` composes a true FK chain — child rotations happen in the parent's rotated frame; all joint animations share `dur` and begin at document time 0.
- **Tasks:**
  - Implement `Timed` computing begin/dur/fade windows against the master cycle; fade-out fixed at 3% of cycle.
  - Build a mini FK demo (two nested rotations) proving the child rotates in the parent's frame; document the Unimate pattern it enables: static bearings above rotating links, payload riding the chain as the gripper's child, loops ending on the start pose.
  - Frame-sample a three-phase demo at 25/50/75% of the cycle: zero ghosting.
  - Write both rules into the cookbook with their bug stories.
- **Resources:**
  - MDN animateTransform — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateTransform — nested transform composition
- **Acceptance criteria:**
  - [ ] Three-phase demo: zero ghost overlap at the sample points
  - [ ] FK child visibly rotates in the parent's frame; joints share dur/begin
  - [ ] Rules 3 and 5 documented with the fade-tail and FK anecdotes

**Sub-milestone M09.5 — Loop mode integration & prototype ambient scene**
- **What:** Wire ambient scenes into the M08 terminal stage as Loop mode — URL `deepwire://{module}/{id}/loop`, a "live ∞" badge, loop description in the narration panel — and build the prototype `ip-address` ambient scene: a bit-sweep across the octets with the network/host split, 8–14 s cycle.
- **Tasks:**
  - Create `ambient/registry.tsx` (AMBIENT_REGISTRY) with lazy imports; the Guided/Loop toggle switches scene, URL, and panel.
  - Build the prototype from the primitives — sweeping bit lane, split line, Arabic labels inline; every element named (sweep = the octet's bits, split = the network/host boundary).
  - Verify with React Profiler: zero component commits during 10 s of playback.
  - Document the lazy-mount contract for M20 (`useInView` once).
- **Resources:**
  - Motion docs — https://motion.dev/docs — `useInView` options for the upcoming card contract
- **Acceptance criteria:**
  - [ ] Prototype loops seamlessly (end pose = start pose) in both themes
  - [ ] Zero React commits over a 10 s window (Profiler evidence)
  - [ ] Failure modes on the prototype: inside 480×270, labels ≥12px legible, every element named

**Milestone exit gate:** The ambient engine enforces all five SMIL critical rules by construction — clamped keyTimes, per-property repeats (Law R), 3% fades, index positioning, shared-clock FK — and the prototype loops forever with zero JS per frame.

#### Milestone M10 — Camera & Orbit Stage
**Phase:** A — Foundation & Infrastructure · **Track:** Animation · Engineering · **Depends on:** M08

Every animation stage — guided and loop, all 45 concepts — sits inside a dashboard camera the learner controls: right-drag pan, cursor-anchored wheel zoom, clamps, reset. This spec is the exact proven behavior from the reference platform, reproduced verbatim. On top of it, the Arabic edition adds the owner-requested orbit layer: a spring-smoothed CSS `perspective` tilt (yaw/pitch clamped ~±35°/±25°) for viewing scenes from an angle. Both live in one `CameraStage` component every scene mounts, verified programmatically from day one.

**Sub-milestone M10.1 — CameraStage core: pan & cursor-anchored zoom**
- **What:** `src/components/concept/camera-stage.tsx` wrapping any stage child in a transformed layer: right-button drag pans (left-drag too), wheel zooms anchored at the cursor via `t' = p − (p − t)·z'/z` with `transform-origin: 0 0`, zoom clamped 1–4.5×, pan clamped to `(w·z − w)/2 + slack`.
- **Tasks:**
  - Implement the transform layer (translate + scale, origin 0 0) with `{ x, y, zoom }` state and both clamps.
  - Register the wheel listener natively with `{ passive: false }` — React's synthetic wheel handler is passive and cannot prevent default.
  - Implement the anchor formula so the point under the cursor stays under the cursor at any zoom; unit-test the math (corner anchoring, sub-pixel).
  - Clamp pan so the scene can never be scrolled out of view.
- **Resources:**
  - MDN addEventListener — https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener — passive listener semantics
- **Acceptance criteria:**
  - [ ] Wheel zoom at any cursor point keeps that point stationary (scripted, sub-pixel)
  - [ ] Zoom stays within 1–4.5×; pan stops at the clamps
  - [ ] Anchor and clamp math unit-tested

**Sub-milestone M10.2 — Touch, buttons, hint chip & reset**
- **What:** The full control surface: two-finger pinch zoom with `touch-action: pan-y` (page scroll survives), a −/zoom %/+/reset cluster at the bottom inline-end, a dismissible hint chip «اسحب بالزر الأيمن للتحريك · بعجلة الفأرة للتقريب», and camera reset on concept/mode change.
- **Tasks:**
  - Implement pinch alongside pan; `touch-action: pan-y` keeps vertical page scroll alive on mobile.
  - Build the cluster: ×1.25 zoom steps centered on stage center, live percentage readout, reset to identity.
  - Hint chip appears on fresh open and dismisses on first interaction (persisted via settings).
  - Reset on concept/mode change via render-time adjustment (not an effect); cluster reachable at 390px.
- **Resources:**
  - MDN touch-action — https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action — gesture-vs-scroll negotiation
  - Motion docs — https://motion.dev/docs — chip enter/exit transitions
- **Acceptance criteria:**
  - [ ] Pinch zooms; the page still scrolls over the stage on mobile
  - [ ] −/%/+/reset functional; reset restores identity
  - [ ] Hint shows once, dismisses on first interaction; camera resets on concept/mode change

**Sub-milestone M10.3 — Orbit layer: perspective tilt (owner-requested)**
- **What:** The Arabic edition's addition: right-drag orbit tilt — yaw/pitch clamped ~±35°/±25° — through a CSS `perspective` wrapper, spring-smoothed with scene springs (200/26), so learners can view scenes from an angle. Because plain right-drag already pans (proven muscle memory), orbit engages through an explicit mode: a toggle button, with Shift+drag as the power-user shortcut.
- **Tasks:**
  - Add a perspective wrapper (`perspective: 1200px`) around the camera layer; an inner layer applies `rotateX(pitch) rotateY(yaw)` about the stage center.
  - Drive yaw/pitch as Motion values with `springScene`; clamp yaw ±35°, pitch ±25°; double-click resets orbit and camera.
  - Add the orbit toggle to the control cluster; when active, drag orbits instead of pans and the hint updates («اسحب لإمالة المشهد»); Shift+drag orbits regardless of toggle.
  - Guard label readability (Historic Failure Mode 2): verify every label legible at maximum tilt; reduce the pitch clamp if any label drops below legibility; orbit resets with the camera across concepts.
- **Resources:**
  - MDN perspective — https://developer.mozilla.org/en-US/docs/Web/CSS/perspective — 3D positioning context
  - Motion docs — https://motion.dev/docs — spring-animated motion values
- **Acceptance criteria:**
  - [ ] Orbit engages via toggle or Shift+drag; pan remains the default right-drag behavior
  - [ ] Clamps hold at ~±35°/±25°; springs settle without oscillation
  - [ ] Labels legible at maximum tilt in both themes; reset restores identity; reduced-motion snaps without spring

**Sub-milestone M10.4 — Camera state model & integration into both modes**
- **What:** Camera and orbit form one state object `{ x, y, zoom, yaw, pitch }`, owned by `CameraStage` and integrated identically into guided and loop stages inside the M08 terminal frame.
- **Tasks:**
  - Implement the state model with a reducer (zustand formalization lands in M13; keep the API store-agnostic).
  - Wire into the terminal frame for both modes; mode or concept switches reset to identity via render-time adjustment.
  - Keyboard primitives: `+`/`-` zoom, arrow keys pan, `0` reset (full a11y pass in M14).
  - Verify no leakage: zoom concept A, close, open concept B → identity camera.
- **Resources:**
  - React docs — https://react.dev — reducer patterns and render-time adjustments
- **Acceptance criteria:**
  - [ ] Identical camera behavior in guided and loop modes on the prototype
  - [ ] Concept/mode switches restore identity, mid-gesture included
  - [ ] Keyboard zoom/pan/reset functional

**Sub-milestone M10.5 — Programmatic camera verification suite**
- **What:** The reference verified its camera by scripted DOM checks (2× zoom → expected scale; right-drag → translate; wheel → 1.25×; reset → identity). This milestone automates that recipe now, so every later scene inherits proof.
- **Tasks:**
  - Script assertions: wheel zoom changes the layer transform's scale by the expected factor; right-drag changes translate; the anchor formula holds at a corner; reset yields identity; orbit changes the inner layer's rotate values and clamps.
  - Mobile emulation at 390px: no horizontal overflow, cluster visible, page scroll unaffected.
  - Record the recipe in `docs/animation-cookbook.md` as the camera section's definition of done (M15 folds it into CI).
  - Run the suite on the prototype in both modes.
- **Resources:**
  - Playwright — https://playwright.dev — scripted DOM geometry assertions
- **Acceptance criteria:**
  - [ ] All camera assertions scripted and green (both modes)
  - [ ] 390px pass: no overflow, controls reachable, scroll intact
  - [ ] Recipe documented for Phase C reuse

**Milestone exit gate:** The proven camera spec — pan, cursor-anchored zoom, clamps, buttons, hint, reset — plus the spring-smoothed orbit layer are one component, programmatically verified on the prototype, and mounted identically for guided and loop modes.

#### Milestone M11 — Icon System
**Phase:** A — Foundation & Infrastructure · **Track:** Design · **Depends on:** M02, M06

Icons appear everywhere — player controls, module tabs, feature strips — and technical scenes need a heavier class: routers, firewalls, load balancers, language logos. This milestone centralizes all of it: lucide-react as the base set behind a semantic token wrapper, Iconify for on-demand specialty glyphs, and curated local copies of theSVG, Future Architect Icons, and Devicon for architecture diagrams. One registry, one naming convention, one theming rule (tokens or `currentColor`, never baked-in brand colors), one mirroring policy.

**Sub-milestone M11.1 — Lucide base & the icon token wrapper**
- **What:** lucide-react as the base set behind a semantic `<Icon name="…">` component — icon choices centralized, swappable, and auditable; no component imports lucide directly.
- **Tasks:**
  - Install `lucide-react`; create `src/components/ui/icon.tsx` with a typed name union (play, pause, chevron-start, chevron-end, restart, zoom-in, zoom-out, infinity, bot, braces, network, sun, moon, languages, check, lock, eye).
  - Bind sizes 16/20/24 to the type scale; stroke-width 1.75; `currentColor` so themes come free.
  - Enforce the boundary: lucide imports outside `icon.tsx` fail review.
  - Seed the vocabulary by scanning the scaffold for needed glyphs.
- **Resources:**
  - Lucide — https://lucide.dev — base icon set and React usage
- **Acceptance criteria:**
  - [ ] Wrapper renders every named icon in both themes via `currentColor`
  - [ ] No direct lucide imports outside the wrapper
  - [ ] Vocabulary documented in `docs/design-system.md`

**Sub-milestone M11.2 — Iconify for on-demand specialty icons**
- **What:** Iconify (`@iconify/react`) covers the long tail — brand marks for coming-soon tabs (security, Linux, cloud, databases) — fetched on demand, never bundled.
- **Tasks:**
  - Install `@iconify/react`; use only for enhancement layers, never core controls.
  - Enforce offline safety: core UI icons (player, camera, navigation) are lucide tokens only; Iconify icons render a lucide fallback while loading and on failure.
  - Verify under network throttling: fallbacks appear, nothing blocks layout, no shift on load.
  - Document the core/specialty split in `docs/design-system.md`.
- **Resources:**
  - Iconify — https://iconify.design — on-demand icon components across 200k+ collections
- **Acceptance criteria:**
  - [ ] Specialty icons render with graceful fallbacks when throttled or offline
  - [ ] Zero core-control icons depend on a network fetch
  - [ ] The split is documented and followed

**Sub-milestone M11.3 — Architecture & infrastructure icon sets**
- **What:** For technical scenes, curate local assets from three proven sources: theSVG (6,500+ cloud/architecture SVGs), Future Architect Icons (CC0 network/infra glyphs — routers, firewalls, load balancers), and Devicon (language and tool logos).
- **Tasks:**
  - Curate into `public/icons/{arch,devicon}/` the foreseeable needs of 45 concepts (router, switch, firewall, cloud, server, database, globe, python).
  - Sanitize every SVG: strip hardcoded fills; replace with token classes or `currentColor` — icons re-theme with Paper/Terminal, never keeping brand palettes inside scenes.
  - Record license provenance per file in the docs; drop anything without a clear license.
  - Integrate as richer alternates to the M08.1 Device primitives where scenes need realism.
- **Resources:**
  - theSVG — https://github.com/glincker/thesvg — cloud and architecture SVG library
  - Future Architect Icons — https://github.com/future-architect/icons — CC0 network/infrastructure icons
  - Devicon — https://devicon.dev — programming language and tool logos
- **Acceptance criteria:**
  - [ ] Curated icons render in both themes using tokens
  - [ ] Licenses documented per asset; no unlicensed files shipped
  - [ ] Scene icons load locally — zero network fetches during concept playback

**Sub-milestone M11.4 — RTL mirroring policy enforcement**
- **What:** Extend M04.5's two lists into the icon layer: the wrapper takes a `mirrorInRtl` flag, defaulted by category — directional icons (arrows, chevrons, send, log-in) mirror; symmetric, brand, and real-world device icons never.
- **Tasks:**
  - Encode MIRROR and NEVER_MIRROR category defaults in the wrapper; per-icon overrides must justify themselves in review.
  - Apply `rtl:-scale-x-100` inside the wrapper — never at call sites.
  - Audit scaffold usage: chevrons flip in AR; devices, brand marks, and the terminal frame never flip.
  - Add RTL rows to the icon gallery so mirrored appearance is visible.
- **Resources:**
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — which icons should mirror in RTL
- **Acceptance criteria:**
  - [ ] Directional icons flip in AR via the wrapper flag; never-mirror set stays fixed
  - [ ] No call-site mirroring classes outside the wrapper
  - [ ] Both lists documented with rationale

**Sub-milestone M11.5 — Icon registry & the /dev/icons gallery**
- **What:** One registry module (`src/components/ui/icon-registry.ts`) exporting every icon token with metadata — source set, RTL category, license — powering a `/dev/icons` gallery that doubles as living documentation.
- **Tasks:**
  - Build the registry with metadata records per token; the wrapper resolves through it.
  - Create `/dev/icons`: all tokens × both themes × both languages, RTL rows, curated architecture assets in scene-context mockups.
  - Grep gate: no raw inline `<svg>` icon copies in feature components.
  - Link the gallery from `AGENTS.md` and the design-system docs.
- **Resources:**
  - Storybook — https://storybook.js.org — optional explorer if the gallery outgrows one page
- **Acceptance criteria:**
  - [ ] Registry is the single import path; raw inline icon SVGs banned from feature code
  - [ ] Gallery complete (tokens + curated assets, both themes, RTL rows)
  - [ ] Gallery linked from AGENTS.md and docs

**Milestone exit gate:** One semantic icon layer — lucide tokens for UI, Iconify specialty with fallbacks, curated themed assets for scenes — with mirroring policy and licenses enforced through a single registry.

#### Milestone M12 — Content Architecture
**Phase:** A — Foundation & Infrastructure · **Track:** Content · Engineering · **Depends on:** M05

Phase C will author 45 concepts × (deep-dive content + 5 narrated steps + 2 animation scenes) × 2 languages. That volume is survivable only with an exact, validated, registered content model. This milestone locks the TypeScript model to the v1 plan §3.4 shape, defines the steps model, creates both scene registries with placeholders so the platform runs end-to-end now, builds the module registry (all 45 IDs with Arabic titles), and writes the Arabic-first authoring rules with a mechanical linter.

**Sub-milestone M12.1 — The concept content model**
- **What:** The exact v1 §3.4 shape at `src/content/types.ts`: `{ id, phase, order, minutes, difficulty, accent, title, tagline, overview[3], analogy: { title, text }, keyTerms[], realWorld[3] }` — validated so malformed content cannot merge.
- **Tasks:**
  - Define `Concept`: overview is exactly 3 paragraphs of 3–5 sentences; `keyTerms` entries keep the Latin term plus Arabic gloss; `realWorld` is exactly 3 facts.
  - Type `difficulty` as a closed union with dictionary labels («مبتدئ»، «متوسط»، «متقدم»); `accent` is a module-accent token reference (a `--mod-*` variable name), never a hex.
  - Implement a validator with precise error messages; test against good and bad fixtures.
  - Author one fully valid sample (`ip-address`) as the gold-standard fixture for Phase C.
- **Resources:**
  - TypeScript handbook — https://www.typescriptlang.org/docs — exact types and unions
- **Acceptance criteria:**
  - [ ] Validator rejects a 2-paragraph overview, 4-fact realWorld, missing tagline, hex accent
  - [ ] The gold-standard sample passes validation
  - [ ] Validator wired into the suite for all future content

**Sub-milestone M12.2 — The guided steps model**
- **What:** Exactly 5 steps per concept — `{ id, title, narration, duration }` — narration speaking to what the animation shows right now, one idea per step, index-aligned across languages.
- **Tasks:**
  - Define `Step`/`GuidedContent`; fix the count at 5 (validator-enforced) with positive durations.
  - Write the authoring rules into `docs/content-authoring.md`: narration references the visible scene state, never future or past steps; Latin tokens stay Latin.
  - Extend the M05.4 alignment test: AR and EN step arrays are equal length (5) with matching ids.
  - Adopt the prototype's five draft steps as the fixture.
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — why one idea per step is the rule
- **Acceptance criteria:**
  - [ ] Validator enforces 5 positive-duration steps per concept
  - [ ] Index-alignment test green across languages
  - [ ] Rules documented with good/bad narration examples

**Sub-milestone M12.3 — Scene & ambient registries with placeholders**
- **What:** Two typed registries — `SCENE_REGISTRY: Record<ConceptId, GuidedScene>` and `AMBIENT_REGISTRY: Record<ConceptId, AmbientScene>` — with lazy per-concept imports and a completeness check that all 45 concepts have both entries; placeholder scenes satisfy the types until Phase C.
- **Tasks:**
  - Extend the M08.4/M09.5 registries; generate placeholder scenes for all 45 (title + grid + one labeled element) so every concept opens end-to-end today.
  - Generate the `ConceptId` union from the module registry — IDs are declared once, everything else derives.
  - Write the completeness unit test comparing registry keys against the module registry; fail on any missing or extra entry.
  - Confirm per-concept lazy chunks in the build output.
- **Resources:**
  - React lazy loading — https://react.dev — per-concept code splitting
- **Acceptance criteria:**
  - [ ] Completeness test green: 45/45 in both registries, zero extras
  - [ ] Every placeholder opens in the terminal frame with camera controls
  - [ ] Lazy chunking confirmed in build output

**Sub-milestone M12.4 — Module registry & phase structure**
- **What:** `src/content/modules.ts`: three modules — networking, robotics, python — with phases exactly per the v1 plan (Networking 5 phases, Robotics 3, Python 4), all 45 concept IDs with Arabic titles, and module metadata (accent token, icon token, hero namespace).
- **Tasks:**
  - Define `ModuleId` and the `MODULES` record with phase objects `{ id, title, conceptIds }` and per-module metadata.
  - Transcribe the concept lists exactly from the v1 plan (networking phase 1: `ip-address` «عنوان IP»، `dns` «نظام أسماء النطاقات DNS»، `ports` «المنافذ»، `mac-address` «عنوان MAC»، `packets` «الحزم»; robotics and python likewise, phase by phase).
  - Implement `moduleOfConcept(id)` and phase-lookup helpers used by every page.
  - Unit-test the structure: 15/15/15 concepts, phases 5/3/4, no duplicate IDs, monotonic `order`.
- **Resources:**
  - TypeScript handbook — https://www.typescriptlang.org/docs — const assertions for registry data
- **Acceptance criteria:**
  - [ ] Registry matches the v1 plan exactly — 45 IDs, Arabic titles, phase membership
  - [ ] Structure tests green (counts, uniqueness, ordering)
  - [ ] `moduleOfConcept()` resolves every ID

**Sub-milestone M12.5 — Arabic-first authoring rules & the content linter**
- **What:** The Phase C lawbook plus a mechanical linter: Modern Standard Arabic (فصحى مبسّطة), second person plural for warmth, Latin term in parentheses on first use («تحديد الموقع (Localization)»), Latin tokens never translated inside animations or code, analogies from daily Arab-world life where natural, Arabic punctuation per M04.4, Western digits.
- **Tasks:**
  - Write `docs/content-authoring.md` with good/bad example pairs for every rule.
  - Implement `scripts/check-content.ts`: first-use parenthetical pattern for key terms, no Arabic-Indic digits, no mixed punctuation, shape validation (M12.1), and a forbidden-translation list (`if`, `for`, `def`, `TCP`, `SYN` must stay Latin).
  - Run it in CI at warning level now; flip to blocking when Phase C's first content milestone lands.
  - Fixture tests prove each detection.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — authoritative Arabic technical terminology
  - W3C Internationalization — https://www.w3.org/International/ — internationalization authoring guidance
- **Acceptance criteria:**
  - [ ] Rules doc complete with Arabic examples for every rule
  - [ ] Linter runs in CI, passes current content; fixture tests prove each detection
  - [ ] Blocking-gate plan documented for Phase C start

**Milestone exit gate:** The content schema is locked and validated, 45 placeholder concepts open end-to-end, module and phase structure match the v1 plan exactly, and the authoring rules are mechanically enforced — Phase C authors against a contract, not a hope.

#### Milestone M13 — State & Persistence
**Phase:** A — Foundation & Infrastructure · **Track:** Engineering · **Depends on:** M05

The Arabic edition ships without a database: language, theme, progress, and settings are client-side state persisted to `localStorage`; the AI tutor is the only server dependency. This milestone builds that layer properly with zustand — one store per concern, versioned keys with migration, SSR-safe hydration, and memoized selectors honoring the M05.3 stability law — so every later feature plugs into sockets instead of improvising state.

**Sub-milestone M13.1 — Zustand store architecture**
- **What:** Four stores under `src/stores/`: `useLanguageStore`, `useThemeStore`, `useProgressStore`, `useSettingsStore` — plain zustand (no providers), SSR-safe, minimally subscribed.
- **Tasks:**
  - Install zustand; create the four stores with defaults (ar, paper, empty progress, default settings).
  - Establish the SSR pattern: initial state never reads `localStorage`; persisted values apply after mount via the persist middleware.
  - Migrate the M02 theme and M05 language providers onto their stores, keeping the `useTheme`/`useLang` hook APIs — call sites unchanged.
  - Audit subscriptions: components subscribe to slices; a language flip re-renders only localized trees (Profiler evidence).
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — store creation and selector subscriptions
- **Acceptance criteria:**
  - [ ] Stores instantiate on the server without storage access
  - [ ] `useTheme`/`useLang` consumers unchanged, behavior identical
  - [ ] Language flip re-renders only localized trees

**Sub-milestone M13.2 — Versioned persistence & migration**
- **What:** Every persisted store uses a versioned key — `deepwire-lang-v1`, `deepwire-theme-v1`, `deepwire-progress-v1`, `deepwire-settings-v1` — with a migrate contract so schema changes never corrupt a learner's saved state.
- **Tasks:**
  - Configure zustand's persist middleware per store with `name`, `version`, `migrate`; document the key contract in `AGENTS.md` (bumping a version requires a migrate function).
  - Wrap storage access for hostile environments (private mode, disabled storage) so errors degrade to in-memory state, never a crash.
  - Write a migration test: a simulated v0 payload hydrates through `migrate` to the current shape.
  - Confirm the M02 and M18 bootstrap scripts read these exact keys.
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — persist middleware, versioning, migrate
  - MDN localStorage — https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage — storage behavior and failure modes
- **Acceptance criteria:**
  - [ ] All four keys read/write with correct names and versions
  - [ ] Migration test green from a v0 fixture
  - [ ] Storage-disabled environment runs without crashing

**Sub-milestone M13.3 — Progress store**
- **What:** Seen-concept tracking: `seenConcepts` per module, `markSeen(moduleId, conceptId)`, and memoized selectors for per-module counts (n/15 header rings), phase completion, and overall statistics.
- **Tasks:**
  - Implement with concept-open semantics: the concept overlay calls `markSeen` on mount (the reference's behavior).
  - Implement `moduleProgress`, `phaseProgress`, `overallStats` returning stable references (the M05.3 law extends to store selectors).
  - Serialize seen sets as arrays (JSON-safe); restore as Sets at rehydration.
  - Unit tests: counts update, phase completion flips at the right boundary, reload restores everything.
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — derived state patterns
- **Acceptance criteria:**
  - [ ] Marking seen updates only the owning module's derived values
  - [ ] Reload restores full progress; selectors stable across renders
  - [ ] Tests green on counts and phase boundaries

**Sub-milestone M13.4 — Settings store**
- **What:** User settings later milestones consume: camera hint dismissed, default playback speed, default mode (guided/loop), reduced-motion override (respecting but able to override the OS signal), and dev flags.
- **Tasks:**
  - Implement with rehydration validation: stored speed outside 0.5–2 falls back to 1; unknown modes fall back to guided.
  - Wire the M10 camera hint dismissal and the M08 player's default speed and mode to this store.
  - Document each setting, its default, and its consumer in `AGENTS.md`.
  - Unit-test the invalid-value fallbacks.
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — state validation patterns
- **Acceptance criteria:**
  - [ ] Settings persist and apply on the next visit (hint stays dismissed, speed remembered)
  - [ ] Invalid stored values fall back to defaults without errors
  - [ ] Consumer list documented

**Sub-milestone M13.5 — Store tests & the no-database statement**
- **What:** Full unit coverage for actions, selectors, persistence round-trips, and migrations — plus the architectural statement in `AGENTS.md`: v1 has no database; all state is client-side; the AI tutor route is the only server dependency.
- **Tasks:**
  - Write Vitest suites (infra formalizes in M15; a basic runner is acceptable now) for all four stores with a `localStorage` mock.
  - Add round-trip tests per store: hydrate → act → persist → rehydrate → assert.
  - Write the no-DB statement into `AGENTS.md`'s architecture section so no future milestone invents a backend.
  - Note progress export/import (a JSON copy button) as the v1 answer to device migration — a Phase D/F candidate, not built here.
- **Resources:**
  - Vitest — https://vitest.dev — test runner and mocking
- **Acceptance criteria:**
  - [ ] All store suites green including persistence round-trips
  - [ ] The no-DB statement present in AGENTS.md
  - [ ] Zero server-side storage dependencies in the dependency graph

**Milestone exit gate:** Language, theme, progress, and settings live in four versioned, SSR-safe, fully tested zustand stores with stable selectors — every UI milestone from M16 onward consumes state through these sockets.

#### Milestone M14 — Accessibility Foundation
**Phase:** A — Foundation & Infrastructure · **Track:** QA · **Depends on:** M06, M08

An animation-driven platform is one screen-reader away from being opaque: steps advance silently, stages are pure canvas, players are mouse-first by default. This milestone makes the foundation WCAG 2.2 AA — visible focus that survives RTL, live step captions, complete keyboard control of the player and camera, and contrast verified by computation rather than eyeballing. Accessibility here is the difference between teaching everyone and teaching the able-bodied only.

**Sub-milestone M14.1 — WCAG 2.2 AA baseline & visible focus in RTL**
- **What:** The platform-wide baseline: a visible focus style on every interactive element that survives RTL mirroring, a skip link, and a documented focus-order rule (DOM order = reading order).
- **Tasks:**
  - Global `:focus-visible` styles using a focus token (`--focus-ring`: accent-deep in Paper, cyan in Terminal) with logical outline offsets and ≥3:1 contrast against adjacent surfaces.
  - Add «تخطَّ إلى المحتوى» as the first tabbable element on every page.
  - Define the rules in `docs/accessibility.md`: focus order follows reading direction; never positive `tabindex`.
  - Manual tab-through on scaffold pages in AR and EN, recording focus visibility and order.
- **Resources:**
  - W3C WCAG — https://www.w3.org/WAI/standards-guidelines/wcag/ — 2.2 criteria including focus appearance
  - MDN :focus-visible — https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible — focus styling semantics
- **Acceptance criteria:**
  - [ ] Every interactive element shows a visible ring in both directions and themes
  - [ ] Skip link present and functional on all pages
  - [ ] Tab order follows reading direction in AR; no positive tabindex anywhere

**Sub-milestone M14.2 — Live step captions**
- **What:** The narration panel becomes an `aria-live="polite"` region: step changes announce the step title and narration once — screen-reader learners follow the lesson at its natural pace without per-frame noise.
- **Tasks:**
  - Wire the M08 narration panel as a polite live region (`role="status"`); announce on step transitions only, debounced so seek-scrubbing doesn't spam.
  - Label every player control in Arabic: «تشغيل»، «إيقاف مؤقت»، «الخطوة السابقة»، «الخطوة التالية»، «إعادة»، «السرعة»، «الوضع: موجّه/حلقة».
  - Announce playback state changes tersely without duplicating narration.
  - Run an NVDA or VoiceOver pass on the prototype concept; record findings in `docs/accessibility.md`.
- **Resources:**
  - MDN ARIA live regions — https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions — polite semantics and announcement timing
- **Acceptance criteria:**
  - [ ] Step change announces title + narration exactly once
  - [ ] No announcement spam during playback, seeking, or speed changes
  - [ ] Screen-reader pass documented with fixes applied

**Sub-milestone M14.3 — Full keyboard control of player & camera**
- **What:** Complete keyboard operation: Space/K play-pause; ArrowRight/Left step next/prev (semantics flipped in RTL to follow reading direction); Home/End first/last step; R restart; `+`/`-` speed; `0` reset camera; Esc closes the overlay — focus-trapped while open.
- **Tasks:**
  - Implement `usePlayerKeyboard` binding the map; in `dir="rtl"`, ArrowLeft means next (reading direction) — mirror the mapping, never leave it Latin-centric.
  - Complete the M10.4 camera keys: `+`/`-` zoom, arrows pan, `0` reset.
  - Focus-trap the concept overlay (Radix Dialog pattern); Esc closes; focus returns to the opener.
  - Ship a «?» shortcuts sheet listing every shortcut in Arabic.
- **Resources:**
  - Radix primitives — https://www.radix-ui.com/primitives — dialog focus-trap semantics
- **Acceptance criteria:**
  - [ ] Full keyboard walkthrough possible: open → play → step → zoom → close, in AR and EN
  - [ ] Focus never escapes the overlay; Esc closes; focus restores
  - [ ] Shortcuts sheet complete in both languages

**Sub-milestone M14.4 — Computed contrast verification**
- **What:** Contrast is enforced by script, not opinion: all text token pairs ≥4.5:1, all UI graphics and scene strokes ≥3:1, in both themes — extending M02's contrast script into a CI gate over the full pair matrix.
- **Tasks:**
  - Extend `scripts/check-contrast.ts` with the declared pair matrix (ink scale on bg/panel/card; syntax tokens on stage-bg; accent usages; focus ring) resolved from the actual CSS variable values of both themes.
  - Fail CI on any violation; the fix is adjusting the token value, never the threshold.
  - Add the scene-graphics rule: `--net-*` strokes and dots against `--stage-bg` ≥3:1 (WCAG 1.4.11 non-text contrast).
  - Document the matrix with computed ratios in `docs/accessibility.md`.
- **Resources:**
  - W3C WCAG — https://www.w3.org/WAI/standards-guidelines/wcag/ — criteria 1.4.3 and 1.4.11
- **Acceptance criteria:**
  - [ ] Script green over the full matrix in both themes, wired to CI
  - [ ] Scene graphics pass 3:1 against stage backgrounds
  - [ ] Matrix documented with computed ratios

**Sub-milestone M14.5 — Screen-reader & reduced-motion QA pass**
- **What:** Close the foundation with an end-to-end a11y sweep of the scaffold plus the prototype concept: axe-core scans clean, a documented screen-reader walkthrough, and reduced-motion honored across UI, guided, and ambient engines.
- **Tasks:**
  - Run axe-core scans on home, `/dev` pages, and the concept overlay in both languages; fix everything serious or critical.
  - Complete NVDA + VoiceOver walkthroughs of the prototype lesson (open, play, step, close); record notes.
  - Verify reduced-motion end-to-end: ambient loops render composed static frames, guided transitions become opacity-only, camera orbit snaps.
  - Finalize `docs/accessibility.md` as the living contract for Phase C.
- **Resources:**
  - axe-core — https://github.com/dequelabs/axe-core — automated rule engine
  - MDN prefers-reduced-motion — https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion — reduced-motion semantics
- **Acceptance criteria:**
  - [ ] axe: zero serious/critical findings on key pages in both languages
  - [ ] Screen-reader walkthrough documented for a full lesson
  - [ ] Reduced-motion verified across all three motion surfaces (UI, guided, ambient)

**Milestone exit gate:** The platform is operable eyes-free and hands-on-keyboard — live captions, full player and camera keyboard control, computed contrast gates, visible RTL focus, and a documented screen-reader path through a complete lesson.

#### Milestone M15 — Testing & Deterministic Audit Infrastructure
**Phase:** A — Foundation & Infrastructure · **Track:** QA · Engineering · **Depends on:** M08, M09, M10

The reference platform ended with zero bounds violations and zero text overlaps across all 45 concepts — not because its authors were careful, but because it had tooling that made violations impossible to ship. This milestone builds that tooling before any real concept exists: Vitest + Testing Library for units, Playwright for e2e, the two deterministic audits specified to the last detail, axe-core in CI, and one aggregated report that becomes the definition of done for every Phase C concept milestone.

**Sub-milestone M15.1 — Vitest + Testing Library foundation**
- **What:** The unit and component layer: Vitest with jsdom and React Testing Library, path aliases mirrored from tsconfig, npm scripts, and a CI job.
- **Tasks:**
  - Install and configure `vitest`, `@testing-library/react`, `jsdom`; add `test` and `test:watch` scripts.
  - Migrate the existing ad-hoc tests (M05.3 regression, M12 validators, M13 stores, M08 player math, M09 sanitizer) into the suite.
  - Add component-level examples: terminal frame rendering, mode toggling, camera math in a component context.
  - Wire the suite into CI after lint/typecheck.
- **Resources:**
  - Vitest — https://vitest.dev — configuration, aliases, watch mode
  - Testing Library — https://testing-library.com — queries and accessibility-oriented assertions
- **Acceptance criteria:**
  - [ ] `npm test` green in CI; all prior ad-hoc tests migrated
  - [ ] Component tests cover player controls and mode toggling
  - [ ] Engine-math coverage (player, sanitizer, contrast, camera) reported

**Sub-milestone M15.2 — Playwright e2e foundation**
- **What:** Cross-browser e2e with Playwright: a Chromium desktop project plus a 390px touch mobile project, page-object helpers for stage/player interactions, and trace artifacts on failure.
- **Tasks:**
  - Install `@playwright/test`; configure `baseURL`, both projects, and `trace: "retain-on-failure"`.
  - Write helpers: `openConcept(moduleId, conceptId, mode)`, `stepTo(n)`, `getStageTransform()`, `toggleLanguage()`, `toggleTheme()`.
  - Ship the smoke suite: home renders, language round-trip, theme round-trip, prototype concept opens and plays, camera interactions (the M10.5 recipe).
  - Run in CI with traces and screenshots uploaded on failure.
- **Resources:**
  - Playwright — https://playwright.dev — projects, traces, CI integration
- **Acceptance criteria:**
  - [ ] e2e smoke suite green in CI on both projects
  - [ ] Helpers reusable by every later milestone
  - [ ] Failure artifacts retrievable from CI runs

**Sub-milestone M15.3 — The deterministic bounds audit**
- **What:** The headline audit, fully specified: for every registered concept, at the FIRST and LAST guided step, every visible SVG element's `getBoundingClientRect()` must lie fully inside the stage rect with 2px tolerance. "Visible" means effective opacity above a threshold, computed as the product of the element's and all ancestors' opacities — a faded group's children are not visible (the reference's time-sampling lesson).
- **Tasks:**
  - Implement `scripts/audit/bounds.ts` (Playwright): open concept → seek to step 0 → wait for settle → collect all SVG elements in the stage → compute effective opacity via ancestor walk → assert containment within the stage rect ±2px → repeat at the last step.
  - Report per concept and element with tag, bounding box, and overflow delta; exit non-zero on any violation.
  - CLI: `npm run audit:bounds -- --module=<id> [--concept=<id>]`; run over all 45 registered concepts (placeholders included).
  - Prove sensitivity both ways: the prototype passes with 0 violations, and a deliberately misplaced fixture element fails the audit.
- **Resources:**
  - MDN getBoundingClientRect — https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect — geometry semantics
  - Playwright — https://playwright.dev — scripted evaluation inside the page
- **Acceptance criteria:**
  - [ ] Audit runs over all 45 concepts; prototype = 0 violations
  - [ ] The misplaced-fixture test fails the audit (tool sensitivity proven)
  - [ ] CI job runs the audit; failures block merge

**Sub-milestone M15.4 — The deterministic text-overlap audit**
- **What:** Pairwise text collision detection: any two visible text elements whose bounding boxes intersect by more than a 5×5 px box fail — checked at first and last guided step, in BOTH languages (Arabic strings run ~20% wider than English; EN-only audits are how overlaps escape), and time-sampled across ambient cycles for loop scenes.
- **Tasks:**
  - Implement `scripts/audit/text-overlap.ts`: collect visible `<text>` elements (effective-ancestor-opacity rule) within the stage; compute pairwise intersections; anything exceeding 5×5 px fails.
  - Unit-test the pairwise logic itself: adjacent boxes pass, a 6×4 px overlap fails, identical boxes fail.
  - For ambient scenes, sample roughly 8 frames across the cycle so transient phase ghosting (the M09 rule-3 failure) is caught.
  - Run per concept × {ar, en}; CLI `npm run audit:overlap`; wire into CI beside the bounds audit.
- **Resources:**
  - Playwright — https://playwright.dev — frame-accurate sampling
  - MDN getBoundingClientRect — https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect — box math
- **Acceptance criteria:**
  - [ ] Pairwise logic unit tests green including the exactly-5×5 px boundary
  - [ ] Prototype passes in AR and EN; a seeded overlapping fixture fails
  - [ ] Time-sampling catches a deliberately broken fade (regression for SMIL rule 3)

**Sub-milestone M15.5 — axe in CI & the aggregated audit report**
- **What:** Close the loop: axe-core scans on key pages in both languages inside CI, and a single runner — `npm run audit:all` — aggregates bounds, overlap, and axe results into one report that is the definition of done for every Phase C concept milestone.
- **Tasks:**
  - Integrate `@axe-core/playwright` scans (home, journey, concept overlay × ar/en); zero serious/critical required.
  - Build the aggregator writing `scripts/audit/report.json` plus a markdown summary table (concept × audit × language × result).
  - Add the CI job running `audit:all` on every PR; upload the report artifact.
  - Write the Phase C contract into `AGENTS.md`: a concept milestone is not done until its audit row is green across bounds, overlap, and axe in both languages and both themes.
- **Resources:**
  - axe-core — https://github.com/dequelabs/axe-core — rules engine
  - GitHub Actions — https://github.com/features/actions — job and artifact configuration
- **Acceptance criteria:**
  - [ ] `audit:all` green on scaffold + prototype; report artifact uploaded in CI
  - [ ] axe integrated with zero serious findings on scanned pages
  - [ ] The Phase C done-definition is documented in AGENTS.md

**Milestone exit gate:** Phase A ends with the quality machine running — unit tests, e2e smoke, and both deterministic audits (0 violations required, in both languages) plus axe, all wired into CI and aggregated into one report. Every concept shipped after this is provably inside its canvas, overlap-free, and accessible.

### 7.2 Phase B — Platform Shell & Learning UX (M16–M30)

#### Milestone M16 — Landing Page & Hero
**Phase:** B — Platform Shell & Learning UX · **Track:** Design · Engineering · **Depends on:** M05, M09, M11

The landing page is the platform's handshake: it must say, in Arabic and in motion, "technical concepts, taught precisely, in your language." The hero pairs an Arsenica Arabic serif headline with a module-themed ambient canvas (nodes and packets for networking, a blueprint arm cycle for robotics, syntax-colored lines for python) and the signature live-typing terminal cycling the module's concept names. Everything runs on Phase A engines — this milestone is composition, not invention. Full Arabic copy ships here; no placeholder text reaches the user.

**Sub-milestone M16.1 — Hero layout & Arabic headline**
- **What:** The hero section: module badge, Arabic serif headline and sub-headline from the `hero.{module}.*` namespace, primary CTA «ابدأ», secondary CTA, and the animated canvas beneath.
- **Tasks:**
  - Build `src/components/platform/hero.tsx` reading the active module from the module registry; strings from the per-module hero namespaces (badge/title/sub/start/time).
  - Compose with logical utilities only; headline in the Arabic heading face at 1.6 line-height; never truncate the longest module title.
  - «ابدأ» scrolls to the journey section; the secondary CTA jumps to the module tabs; both keyboard-focusable with visible rings.
  - Verify mirroring EN↔AR and clean stacking at 390px.
- **Resources:**
  - Tailwind CSS docs — https://tailwindcss.com/docs — logical utilities for hero composition
- **Acceptance criteria:**
  - [ ] Hero renders for all three modules with correct Arabic copy and headline type
  - [ ] CTAs functional via mouse and keyboard in both languages
  - [ ] 390px stacking clean; no overflow or truncation

**Sub-milestone M16.2 — Module-themed animated hero canvas**
- **What:** A full-width ambient canvas above the fold, themed per module: networking — nodes joined by wires with flowing packets; robotics — a blueprint-style mini arm cycle; python — syntax-colored code lines with a moving evaluation highlight. Pure SMIL, zero JS per frame, built from M09 primitives.
- **Tasks:**
  - Build the three hero ambient scenes in `src/components/platform/hero-ambient/` from `Amb`, `Wire2`, `FlowDot`, `GlowNode`, `Timed`; 8–14 s cycles, module accent colors.
  - Apply the semantic-motion law: every moving element is a named thing (packets are data, dots are signals, the highlight is evaluation) — decorative noise is deleted at review.
  - Mount lazily below the headline, non-blocking for LCP; verify zero React commits while it runs.
  - Reduced-motion: each scene renders a composed static frame instead of animating.
- **Resources:**
  - MDN SVG — https://developer.mozilla.org/en-US/docs/Web/SVG — SMIL animation reference
  - Motion docs — https://motion.dev/docs — useInView for mount gating
- **Acceptance criteria:**
  - [ ] All three module themes render and loop seamlessly in both Paper and Terminal
  - [ ] Zero React commits during playback (Profiler evidence)
  - [ ] Every moving element maps to a named concept; reduced-motion shows static frames

**Sub-milestone M16.3 — Live-typing terminal**
- **What:** The hero's signature element: a terminal window that live-types the module's concept names in an endless loop — «عنوان IP»… «نظام أسماء النطاقات DNS»… — with a blinking cursor, inside the module-themed terminal frame.
- **Tasks:**
  - Build the terminal (an LTR island for prompt and path, per M04.5) with a type → hold → delete → next engine drawing titles from the module registry in phase order; a full cycle fits roughly the ambient 8–14 s rhythm.
  - Use a single timer with correct cleanup; verify no timer or memory leaks across many cycles.
  - Mixed-script safety: Arabic titles type inside the LTR terminal on the shared font chain; Latin parentheticals (DNS) keep their parentheses un-flipped (M04.3).
  - Reduced-motion: show the current concept name statically.
- **Resources:**
  - MDN SVG — https://developer.mozilla.org/en-US/docs/Web/SVG — SVG text rendering options
- **Acceptance criteria:**
  - [ ] Terminal cycles all 15 concept titles of the active module in AR and EN
  - [ ] No timer leaks after 10+ minutes; no paren flipping on mixed titles
  - [ ] Reduced-motion renders a static current title

**Sub-milestone M16.4 — Feature strip, CTAs & footer skeleton**
- **What:** The conversion anatomy around the hero: a feature strip of three to four value props with registry icons — «تعلُّم بصري متحرك»، «دقة هندسية في كل مشهد»، «بالعربية أولًا»، «مدرب ذكي يجيب أسئلتك» — plus a minimal footer skeleton (logo, module links, language note).
- **Tasks:**
  - Build the strip from the icon registry and dictionaries; icons mirror only where directional per the M11.4 policy.
  - Wire «ابدأ» to smooth-scroll to the journey (M19 mounts there; an anchor suffices now) and the secondary CTA to the header tabs.
  - Footer skeleton: logical layout, hairline separation, Arabic-first copy, links to the three modules.
  - Keep the strip honest — every claim maps to a shipped Phase A capability.
- **Resources:**
  - Lucide — https://lucide.dev — feature-strip icons via the registry
- **Acceptance criteria:**
  - [ ] Feature strip and footer render correctly in both languages and themes
  - [ ] CTAs and footer links navigate correctly with keyboard
  - [ ] No claim in the strip lacks a backing feature

**Sub-milestone M16.5 — Full Arabic copy & landing QA**
- **What:** Author the complete landing copy in Arabic first (headline variants, sub-headline, feature copy, CTA labels, footer text, terminal strings), mirror to EN, then run the full QA gate.
- **Tasks:**
  - Finalize all copy under the M12.5 rules (MSA, Arabic punctuation, Latin terms in parentheses on first use); pass the content linter.
  - QA sweep: 390px no overflow, zero console errors, focus walkthrough, axe scan clean.
  - Performance: canvas and terminal must not block LCP/INP — lazy-mount the canvas, keep the terminal cheap; measure with Lighthouse CI on desktop and mobile.
  - Capture baseline screenshots in both languages as the visual reference for Phase C.
- **Resources:**
  - Lighthouse CI — https://github.com/GoogleChrome/lighthouse-ci — automated performance budgets
  - web-vitals — https://github.com/GoogleChrome/web-vitals — field metric definitions
- **Acceptance criteria:**
  - [ ] Copy complete, linter-clean, in both languages
  - [ ] Lighthouse performance ≥ 90 and accessibility ≥ 95 on desktop and mobile emulation
  - [ ] Zero console errors; axe clean; 390px pass

**Milestone exit gate:** A fully Arabic landing page with module-themed ambient hero, live-typing terminal, honest feature strip, and measured performance budgets — the platform's first impression exists, and it moves.

#### Milestone M17 — App Shell & Header
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M06, M13, M16

The shell is what every page wears: a sticky header carrying the logo, module tabs (three live, four coming soon), per-module progress rings, and the language and theme toggles — collapsing into a vaul drawer on mobile. Small surface, outsized leverage: every subsequent page inherits navigation, progress feedback, and the toggles from here.

**Sub-milestone M17.1 — Header layout & logo**
- **What:** The sticky header: the DeepWire wordmark («ديب وير») with a wire-glyph logo mark, module tabs, progress rings, and toggles — logical layout, hairline bottom border, theme-aware backdrop.
- **Tasks:**
  - Build `src/components/platform/header.tsx`: sticky positioning, backdrop blur over content, hairline from tokens, comfortable 56–64 px height for touch.
  - Craft the logo mark as inline SVG through CSS variables (token-colored, `currentColor`-friendly) — listed NEVER_MIRROR; wordmark in the Arabic heading face.
  - Lay out with logical utilities: logo at inline-start, tabs center, toggles at inline-end.
  - Mount the header in the app layout so every route wears it.
- **Resources:**
  - Tailwind CSS docs — https://tailwindcss.com/docs — sticky and backdrop utilities
- **Acceptance criteria:**
  - [ ] Header sticky with themed backdrop and hairline in both themes
  - [ ] Logo never mirrors; wordmark renders in the heading face
  - [ ] Logical layout verified in AR and EN at 390px and desktop

**Sub-milestone M17.2 — Module tabs: three live, four coming soon**
- **What:** Tabs for «الشبكات»، «الروبوتات»، «بايثون» live; «الأمن»، «لينكس»، «السحابة»، «قواعد البيانات» coming soon — locked with a «قريبًا» badge, communicated accessibly, never as dead controls.
- **Tasks:**
  - Drive live tabs from the module registry; active module state lives in the URL (query or path segment) so tabs are deep-linkable.
  - Coming-soon tabs render `aria-disabled` with a tooltip («هذه الوحدة قريبًا») and a «قريبًا» badge; activating one shows a sonner toast, not silence.
  - Keyboard navigation across tabs (roving tabindex or Radix Tabs) with arrow keys following reading direction.
  - Tab icons from the registry; Iconify brand glyphs allowed for coming-soon tabs per M11.2.
- **Resources:**
  - Radix primitives — https://www.radix-ui.com/primitives — tabs with keyboard roving
  - sonner — https://sonner.emilkowal.ski — the coming-soon toast
- **Acceptance criteria:**
  - [ ] Three live tabs switch modules with URL updates; deep links restore state
  - [ ] Four locked tabs communicate «قريبًا» accessibly (badge, tooltip, toast on attempt)
  - [ ] Keyboard navigation follows reading direction in AR

**Sub-milestone M17.3 — Per-module progress rings**
- **What:** An SVG progress ring next to each live tab showing n/15 concepts seen — driven by M13 progress selectors, animated with UI springs, labeled for screen readers.
- **Tasks:**
  - Build the ring component (circle with `stroke-dasharray` reveal, module accent color, 20–24 px in tabs, a larger variant for the drawer).
  - Subscribe to `moduleProgress(moduleId)`; animate the fill with `springUi` on change; `aria-label` «{n} من 15 مفاهيم مكتملة».
  - Verify isolation: marking a concept seen in networking re-renders only the networking ring.
  - Render the 0/15 state as an empty track, never a hidden ring.
- **Resources:**
  - Motion docs — https://motion.dev/docs — animating SVG stroke properties
  - Zustand — https://zustand.docs.pmnd.rs — selector subscriptions
- **Acceptance criteria:**
  - [ ] Rings reflect store state live in AR and EN
  - [ ] Only the owning module's ring re-renders on change (Profiler evidence)
  - [ ] Screen-reader labels announce progress correctly

**Sub-milestone M17.4 — Language & theme toggles**
- **What:** The ع/EN toggle and the Paper/Terminal toggle — theme fully functional now (M13 store + M02 bootstrap), language functional and stable with its complete flip behavior delivered by M18.
- **Tasks:**
  - Theme toggle: sun/moon icon tokens, switches `data-theme` via the store, persists, no FOUC (M02 inline script), `aria-pressed` state.
  - Language toggle: ع/EN glyph pair calling `setLang` on the store; polish and the full verification sweep land in M18 — here it must be wired, labeled, and stable.
  - Both keyboard-accessible with visible focus; icon-only controls get Arabic `aria-label`s («تبديل اللغة»، «تبديل السمة»).
  - Verify both toggles at 390px inside the header.
- **Resources:**
  - Motion docs — https://motion.dev/docs — icon crossfade transitions
- **Acceptance criteria:**
  - [ ] Theme toggle instant, persisted, reload-stable, no flash
  - [ ] Language toggle flips language and direction end-to-end on the shell
  - [ ] Both toggles labeled, focused, and reachable by keyboard on mobile

**Sub-milestone M17.5 — Mobile drawer (vaul)**
- **What:** Below the `lg` breakpoint the header collapses to logo + menu button; tabs, rings, and toggles move into a vaul bottom drawer with identical functionality.
- **Tasks:**
  - Compose the drawer from the M06.3 wrapper: module tabs with rings, coming-soon rows, language and theme toggles, safe-area padding.
  - Menu button opens; drag handle, backdrop, and Esc close; body scroll locks while open.
  - Drawer behavior mirrors desktop exactly (toasts for locked tabs, URL updates for live tabs).
  - Verify at 390px: no horizontal overflow, tall content scrolls, gestures don't leak.
- **Resources:**
  - vaul — https://vaul.emilkowal.ski — drawer mechanics and scroll interplay
- **Acceptance criteria:**
  - [ ] Drawer offers full header functionality on mobile
  - [ ] All close paths work (button, drag, backdrop, Esc); scroll restores
  - [ ] 390px pass with zero horizontal overflow

**Milestone exit gate:** The app shell is complete — sticky header with logo, seven module tabs (three live, four honestly locked), live progress rings, working toggles, and a fully functional mobile drawer — worn by every page from here on.

#### Milestone M18 — Language Switcher ع/EN
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M05, M13, M17

The ع/EN toggle looks like one button; underneath it is the platform's deepest integration: document direction flips, every layout mirrors, fonts swap primacy, icons mirror by policy, LTR islands hold, metadata changes language — and none of it may flash, break, or (the reference's scar tissue) re-render infinitely. This milestone perfects and proves the switch.

**Sub-milestone M18.1 — Full direction flip without layout breakage**
- **What:** Switching ع↔EN flips `html lang/dir`, mirrors every logical layout, swaps font primacy (Arabic face first in AR, Latin face first in EN), and flips directional icons — while LTR islands (code blocks, terminal URL bar, SVG scene canvases) stay fixed.
- **Tasks:**
  - Audit every page and component under both directions: header, hero, feature strip, footer, terminal frame, player bar, camera controls, drawers, dialogs.
  - Confirm the M04.5 island inventory holds after the flip: scene geometry identical, only label strings localize.
  - Fix any straggler with logical properties — the physical-property gate must stay green in both directions.
  - Record the flip test route list (all pages × both directions) as the standing regression checklist.
- **Resources:**
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — direction semantics
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — mirroring audit methodology
- **Acceptance criteria:**
  - [ ] Every route flips cleanly with zero broken layouts (checklist documented)
  - [ ] LTR islands unchanged by the flip (scene screenshots byte-comparable)
  - [ ] Physical-property gate green across the codebase

**Sub-milestone M18.2 — Persistence & FOUC-free bootstrap**
- **What:** A returning EN visitor must never see an Arabic flash (or vice versa): a blocking inline script in the document head reads `deepwire-lang-v1` and sets `lang`/`dir` before first paint, while the server default remains Arabic for first-time visitors.
- **Tasks:**
  - Add the bootstrap script beside the M02 theme script; both read their keys and set attributes before hydration; `suppressHydrationWarning` on `<html>` where required.
  - Verify the first paint frame matches the stored language (screenshot the frame immediately after navigation).
  - Confirm zero hydration mismatches in the console across reload cycles in both languages.
  - Document the bootstrap contract (keys, attributes, ordering) in `AGENTS.md`.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — script loading order and hydration
- **Acceptance criteria:**
  - [ ] Frame-1 screenshot matches stored language — zero wrong-language flash
  - [ ] Zero hydration warnings across reload cycles
  - [ ] First-visit default remains Arabic; the contract documented

**Sub-milestone M18.3 — Document metadata per language**
- **What:** Language is not just visible text: `document.title`, meta description, `og:locale`, and the `lang` attribute all switch correctly, and browser history preserves language across back/forward.
- **Tasks:**
  - Maintain per-language metadata in the dictionaries (AR «ديب وير — تعلَّم التقنية بالعربية» plus the EN mirror); update on switch client-side.
  - Set `og:locale` (`ar_SA` / `en_US`) and description per language; verify with rendered-head inspection.
  - Confirm back/forward navigation restores the correct language without flash or mismatch.
  - Add an e2e assertion: metadata language always matches UI language — no English metadata on Arabic pages.
- **Resources:**
  - MDN document.title — https://developer.mozilla.org/en-US/docs/Web/API/Document/title — live title updates
- **Acceptance criteria:**
  - [ ] Title, description, and og:locale switch correctly and instantly
  - [ ] Back/forward preserves language with no flash
  - [ ] e2e metadata-language assertion green

**Sub-milestone M18.4 — Memoization guards against re-render loops**
- **What:** The switch path is the platform's highest-risk re-render zone — the reference crashed from an un-memoized localized steps array feeding the player's render-time reset (infinite loop). That bug class is hunted and fenced here with an automated guard.
- **Tasks:**
  - Re-audit all language consumers against the M05.3 memoization law: content hooks, player, journey, concept overlay.
  - Build the automated scenario: open the concept overlay, switch language mid-playback, assert bounded render counts and unchanged step position.
  - Add the scenario to the e2e suite as a permanent regression (the crash case: switching language with the player running).
  - Document the anti-pattern in `docs/animation-cookbook.md` with the guard's location.
- **Resources:**
  - React useMemo — https://react.dev/reference/react/useMemo — referential stability
- **Acceptance criteria:**
  - [ ] Mid-playback language switch never loops and never loses step position
  - [ ] Automated regression in CI (overlay + player + switch)
  - [ ] All language consumers audited against the memoization law

**Sub-milestone M18.5 — Bilingual regression matrix in CI**
- **What:** The standing quality matrix: key pages and flows × {ar, en} × {paper, terminal} — snapshot and assertion based — so language breakage is caught by machines for the rest of the project.
- **Tasks:**
  - Add a Playwright project matrix covering landing, journey, concept overlay, header drawer, and the coming-soon toast flow.
  - Assert per cell: html `lang`/`dir`, no raw dictionary keys leaking into the UI, LTR islands intact, toggles reflect state.
  - Snapshot baselines per cell; visual diffs flag PRs.
  - Fold the matrix into the M15 CI job so it runs with the audits.
- **Resources:**
  - Playwright — https://playwright.dev — project matrix and snapshot testing
- **Acceptance criteria:**
  - [ ] Matrix green in CI across all cells; snapshots stable
  - [ ] Zero leaked raw keys in any cell
  - [ ] Matrix documented as the standing bilingual gate

**Milestone exit gate:** Language switching is production-grade — instant, flash-free, metadata-complete, layout-safe in both directions, loop-proof by automated guard, and locked in by a CI matrix that keeps it that way.

#### Milestone M19 — Journey & Phases UI
**Phase:** B — Platform Shell & Learning UX · **Track:** Design · Engineering · **Depends on:** M13, M17

The journey page is the course itself: each module's phases unfold in order — five for networking, three for robotics, four for python — every phase a section with an animated glyph, Arabic title, concept count and progress, containing its concept cards (built in M20). Learning stays self-directed with no artificial gating; the page always answers "where am I, what's next, what's done."

**Sub-milestone M19.1 — Journey page structure & module awareness**
- **What:** `src/components/platform/journey.tsx` renders the active module's phases in registry order, each phase section holding its concept cards; the page is fully module-aware so the M17 tabs drive it.
- **Tasks:**
  - Build from the M12.4 module registry: phase sections in order, concepts ordered by `order` within each phase; placeholder cards until M20.
  - Active module from the URL; switching modules swaps the whole journey with an AnimatePresence `mode="wait"` transition.
  - Add a module progress recap strip at the top («{seen} من {total} مفاهيم») from the progress store.
  - Render correctly for all three modules (5/3/4 phase sections) with stable ordering.
- **Resources:**
  - Motion docs — https://motion.dev/docs — AnimatePresence mode="wait" transitions
- **Acceptance criteria:**
  - [ ] Journey renders all three modules with correct phase counts, titles, and ordering
  - [ ] Module switching via tabs transitions cleanly with no state bleed
  - [ ] Progress recap strip reflects the store live

**Sub-milestone M19.2 — Phase section headers & meta**
- **What:** Each phase section header: Arabic phase title, phase index (Western digits), concept count, per-phase progress («{seen} من {total}»), and a subtle hairline rhythm that structures the long page.
- **Tasks:**
  - Build the section header component with logical layout; title in the Arabic heading face.
  - Per-phase progress from the memoized `phaseProgress` selector; the zero-state renders «0 من {total}» without hiding the section.
  - Keep headers simple — clear section breaks; decide and document any sticky behavior.
  - Verify long phase titles («العناوين والبنية»، «الأنظمة الموزعة») at 390px.
- **Resources:**
  - Tailwind CSS docs — https://tailwindcss.com/docs — section rhythm utilities
- **Acceptance criteria:**
  - [ ] Headers show correct counts and live per-phase progress in both languages
  - [ ] Long titles render cleanly at 390px
  - [ ] Both themes verified

**Sub-milestone M19.3 — Animated phase glyphs**
- **What:** Each phase gets a small animated emblem (roughly 64×64, SMIL, module accent) hinting at its concept family — twelve glyphs total (5+3+4): networking's addresses, resolution chains, transport lanes, and security walls; robotics' roots, the loop, and distributed nodes; python's basics, control flow, data structures, and advanced topics.
- **Tasks:**
  - Build the glyphs from ambient primitives (Timed, FlowDot, GlowNode, Chip) at mini scale, each depicting its phase theme (e.g. networking phase 3 = a packet crossing a TLS tunnel; python phase 2 = a branching arrow).
  - Document the glyph-to-phase mapping so the semantic-motion law is reviewable: every glyph element is a named thing.
  - Lazy-animate on view (useInView once); cycles within the 8–14 s reference range; module accent colors.
  - Reduced-motion: static composed glyphs.
- **Resources:**
  - MDN SVG — https://developer.mozilla.org/en-US/docs/Web/SVG — SMIL at small canvas sizes
- **Acceptance criteria:**
  - [ ] Twelve glyphs render and loop seamlessly with correct accents in both themes
  - [ ] The glyph-to-phase mapping is documented and semantically defensible
  - [ ] Reduced-motion renders static glyphs; lazy mount verified

**Sub-milestone M19.4 — Unlock & complete states**
- **What:** The honest state model: concepts are unseen/seen; phases are not-started/in-progress/complete; modules are locked only as coming-soon tabs — learning itself is never gated, states are informational feedback derived entirely from the progress store.
- **Tasks:**
  - Derive states via memoized selectors: phase complete when all its concepts are seen; in-progress when some are; not-started otherwise.
  - Visual language: complete = filled ring + check tint; in-progress = partial ring (the header ring component); locked exists only at module level («قريبًا» tabs from M17).
  - Apply `aria-current` to the section containing the first unseen concept — a gentle "you are here" affordance.
  - Verify live transitions: marking concepts seen via the overlay reflects immediately on return to the journey.
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — derived selectors
- **Acceptance criteria:**
  - [ ] Phase states derive correctly at all boundaries (0, some, all seen)
  - [ ] States update live without page reload; no artificial gating anywhere
  - [ ] `aria-current` marks the active section correctly

**Sub-milestone M19.5 — Edge cases & responsive QA**
- **What:** The journey must survive reality: phases with 3 concepts versus 5, the longest Arabic concept titles, mobile stacking, and page performance with many sections.
- **Tasks:**
  - Wrap-test with the longest Arabic titles from the registry («الإدراك العالي والتخطيط», «الموجِّه مقابل المبدِّل») in card-width constraints.
  - 390px QA: sections stack, headers legible, no horizontal overflow, tap targets ≥44 px.
  - Performance: the placeholder-card journey renders fast; nothing heavy mounts until M20 adds ambient stages (profile to confirm).
  - Run axe on the journey in both languages; zero console errors across a full module walk.
- **Resources:**
  - axe-core — https://github.com/dequelabs/axe-core — automated checks
  - web-vitals — https://github.com/GoogleChrome/web-vitals — responsiveness metrics
- **Acceptance criteria:**
  - [ ] Long titles wrap gracefully; no truncation mid-glyph
  - [ ] 390px pass; axe clean; zero console errors across a module walk
  - [ ] Journey interactive without long tasks during scroll

**Milestone exit gate:** Every module's journey renders as ordered phase sections with animated semantic glyphs, live per-phase progress, and honest states — a course skeleton ready for M20 to fill with live animated concept cards.

#### Milestone M20 — Concept Cards with Live Ambient Previews
**Phase:** B — Platform Shell & Learning UX · **Track:** Animation · Engineering · **Depends on:** M09, M19

The concept card is where the platform's promise becomes visible before a single click: every card carries a full-width, aspect-video mini stage playing the concept's ambient loop — live SMIL, lazily mounted on scroll — with the Arabic title, order chip, and meta beneath. The card root opens the concept in guided mode; a hover-revealed «∞ حلقة» button opens it directly in loop mode. This milestone composes the M09 ambient engine, the M13 progress store, and the M19 journey sections into the platform's most-touched component, with the reference's proven lazy-mount performance pattern.

**Sub-milestone M20.1 — Card layout with the full-width ambient mini stage**
- **What:** The card: a full-width aspect-video (16:9) stage at the top rendering the concept's AMBIENT_REGISTRY scene (480×270 canvas scaled to container width), with the title row and meta beneath — token-styled card with module accent and hover glow.
- **Tasks:**
  - Build `src/components/platform/concept-card.tsx`: `aspect-video` stage container, the ambient scene scaled via `preserveAspectRatio` and CSS width; scene mounts lazily per M20.2.
  - Title row: Arabic concept title (heading face, logical alignment), the Latin concept id as a subtle mono token, meta chips («{minutes} د», difficulty, steps count).
  - Styling from tokens: `--card` surface, hairline border, module-accent underline and hover glow; entrance animation with M07 variants and stagger.
  - Render all 45 cards (placeholder scenes for un-authored concepts) inside the M19 phase sections.
- **Resources:**
  - Motion docs — https://motion.dev/docs — whileInView entrance variants
- **Acceptance criteria:**
  - [ ] All 45 cards render with aspect-video stages, Arabic titles, and meta in both themes
  - [ ] Stage scaling preserves the ambient scene's aspect — no distortion or clipping
  - [ ] Meta chips use Western digits and dictionary labels

**Sub-milestone M20.2 — Lazy mounting with useInView(once)**
- **What:** Ambient scenes mount only when a card scrolls into view — `useInView(ref, { once: true })` with a pre-mount margin — and never unmount; this is the pattern that let fifteen simultaneous SMIL loops run smoothly on the reference platform.
- **Tasks:**
  - Gate mounting on `useInView` with `{ once: true, margin: "200px" }`; before mount, render a lightweight skeleton (dot grid + title) so layout never shifts.
  - Verify the mount count grows as the user scrolls and never shrinks; scrolling back up shows already-mounted scenes still animating.
  - Profile a full journey scroll: no long tasks above ~200 ms; ambient loops keep React at zero commits.
  - Reduced-motion: scenes mount to static composed frames.
- **Resources:**
  - Motion docs — https://motion.dev/docs — useInView options and once semantics
- **Acceptance criteria:**
  - [ ] Initial load mounts only in-view cards' scenes (count assertion)
  - [ ] Mounted scenes never unmount on scroll-away; zero React commits while looping
  - [ ] Smooth scroll profile across 15 cards; reduced-motion static frames

**Sub-milestone M20.3 — Order chip, seen check & meta chips**
- **What:** The card's state furniture: an order chip (concept order within its phase, 01–05, Western digits), a seen check once the concept is marked seen, and the meta row — all positioned with logical properties and driven by the progress store.
- **Tasks:**
  - Order chip at the inline-start top corner of the stage (token colors, mono digits); seen check badge (registry check icon on accent tint) at the inline-end corner, springing in when `markSeen` fires.
  - Meta row under the title: minutes with clock icon, difficulty chip, step count; labels from dictionaries, logical alignment.
  - Subscribe to per-concept seen state with a fine-grained selector so one card updating doesn't re-render the journey.
  - Verify live update: open a concept from a card, close it, and see the check appear on return without reload.
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — per-key subscriptions
- **Acceptance criteria:**
  - [ ] Order chip and seen check render correctly in AR and EN; digits Western
  - [ ] Seen state updates live after visiting a concept; only that card re-renders
  - [ ] Meta row complete for all 45 concepts

**Sub-milestone M20.4 — Hover «∞ حلقة» quick-open**
- **What:** Hovering (or focusing) a card reveals a quick-open button labeled «∞ حلقة» that opens the concept overlay directly in Loop mode — skipping guided — while clicking anywhere else opens guided mode. The card root is a `role="button"` div so the nested real button stays valid and accessible.
- **Tasks:**
  - Implement the reveal with M07 tokens (fade + slight rise) on `hover` and `focus-within`; on coarse-pointer devices keep the button persistently visible — there is no hover to rely on.
  - Card root: `role="button"` div with Enter/Space → open guided; the nested quick-open is a real `<button>` that stops propagation and opens loop mode via the `initialMode` path through the M08 terminal frame (`deepwire://{module}/{id}/loop`).
  - Label the button accessibly («افتح وضع الحلقة») and keep its hit area comfortable on touch.
  - Verify the correct concept, correct mode, correct URL — and that Esc returns focus to the card.
- **Resources:**
  - Radix primitives — https://www.radix-ui.com/primitives — overlay open/close and focus-return patterns
- **Acceptance criteria:**
  - [ ] Quick-open opens the right concept directly in loop mode with the /loop URL
  - [ ] Card opens guided via click and keyboard; the nested button remains axe-valid
  - [ ] Touch devices show the button persistently; focus returns to the card on close

**Sub-milestone M20.5 — RTL, Arabic titles & performance verification**
- **What:** The closing QA of Phase B's start: every card style uses logical properties, Arabic titles render from the registry at correct type sizes, ambient labels stay legible at card scale (the 480×270 canvas shrinks below 1×), and the full journey performs on mobile.
- **Tasks:**
  - Audit every card class for logical properties (gate green); verify the longest registry titles wrap correctly in card constraints.
  - Label-scale law: at the smallest card width (~358 px on a 390px viewport) the scene scales to ~0.75× — ambient scenes use a card-mode label tier (≥16 px base) so effective size never drops below 12 px; verify by measurement, not eyeball.
  - Full-page performance pass: Lighthouse mobile on the journey, frame timeline while scrolling 15 lazy loops, memory stable across repeated scrolls.
  - Both languages × both themes × 390px sweep; zero console errors across all three modules.
- **Resources:**
  - MDN getBoundingClientRect — https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect — measuring effective label size
  - Lighthouse CI — https://github.com/GoogleChrome/lighthouse-ci — performance budgets
- **Acceptance criteria:**
  - [ ] Effective label size ≥12 px at the smallest card width in both themes (measured)
  - [ ] Logical-property gate green; long titles clean in both languages
  - [ ] Journey scroll smooth on mobile; memory stable; zero console errors

**Milestone exit gate:** All 45 concepts appear as live, lazily-mounted animated cards inside their phase sections — order chips, seen checks, «∞ حلقة» quick-open, measured label legibility, RTL-clean styling — completing the browsing experience and handing off to Phase C's content production.

#### Milestone M21 — Concept Overlay Architecture
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M01–M20

Every concept on the platform lives inside one surface: the full-screen concept overlay. This milestone builds its architecture — AnimatePresence mount choreography, the terminal window frame with traffic dots and the `deepwire://{module}/{id}/visualizer` URL bar, the Guided/Loop toggle, Esc handling, body scroll lock, and the concept heading with badges and minutes/difficulty meta. It ships as an empty but production-grade skeleton that M22–M30 fill with the player, loop mode, camera, deep-dive, and quiz — and that forty-five concepts inherit.

**Sub-milestone M21.1 — Overlay shell, mount choreography, and scroll lock**
- **What:** `src/components/concept/concept-overlay.tsx` — the full-screen fixed overlay mounted from the app shell through `<AnimatePresence>`, page scroll locked while open and the exact offset restored on close.
- **Tasks:**
  - Build `ConceptOverlay({ module, conceptId, initialMode })`, mounting through `<AnimatePresence>` (400 ms, UI spring 300/20).
  - Lock body scroll on open; restore the exact scroll offset when the exit completes.
  - `Escape` closes the overlay; on mobile, backdrop tap closes as well.
  - Focus the overlay title on open; return focus to the invoking card.
- **Resources:**
  - Motion AnimatePresence — https://motion.dev/docs — presence choreography and exit animations
  - Radix Dialog — https://www.radix-ui.com/primitives — focus-trap and aria-modal behavior to mirror
- **Acceptance criteria:**
  - [ ] Page scroll offset restored exactly after close, in both themes
  - [ ] Esc closes with exit animation; focus returns to the invoking card
  - [ ] The background page never scrolls while the overlay is open

**Sub-milestone M21.2 — Terminal window frame and deepwire URL bar**
- **What:** The stage chrome: a terminal window frame with three traffic dots and a URL bar rendering `deepwire://{module}/{id}/visualizer`, hosting the camera stage.
- **Tasks:**
  - Build `src/components/concept/window-frame.tsx`: header row (traffic dots, URL bar, controls), bordered content slot, blueprint corner brackets.
  - The URL bar is an LTR `dir="ltr"` mono run inside the RTL header: `deepwire://${module}/${conceptId}/visualizer` (M23 swaps the segment to `loop`).
  - Frame border and URL text take the module accent (`#3E7CB1`) from CSS variables — never hardcoded hex.
  - Stage slot: 16:9, max width 960 px, full-bleed at 390 px.
- **Resources:**
  - Tailwind CSS — https://tailwindcss.com/docs — logical start/end utilities for the frame layout
  - Lucide — https://lucide.dev — window and control icons
- **Acceptance criteria:**
  - [ ] URL renders LTR mono, never reordered by RTL, in Arabic and English
  - [ ] Frame plus URL bar fit 390 px with zero horizontal overflow

**Sub-milestone M21.3 — Concept heading, badges, and meta**
- **What:** The identity block: Arabic title in Arsenica Arabic Antiqua, tagline, phase badge in the module accent, minutes/difficulty meta.
- **Tasks:**
  - Build `src/components/concept/concept-header.tsx` rendering title, tagline, badges, and meta from one concept record.
  - Badges: phase name on accent tint; meta row with minutes («6 دقائق») and difficulty (مبتدئ / متوسط / متقدم); Western digits bidi-wrapped.
  - The title is the dialog's `aria-labelledby` target (M21.5); heading line-height 1.6.
- **Resources:**
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — isolating digit runs inside RTL text
- **Acceptance criteria:**
  - [ ] Title, tagline, badges, and meta render from one record in both languages
  - [ ] Meta digits stay Western and correctly ordered inside RTL sentences

**Sub-milestone M21.4 — Guided/Loop mode toggle**
- **What:** A segmented control in the window header switching Guided and Loop modes — the single source of truth the stage slot and URL bar read.
- **Tasks:**
  - Build the segmented toggle with a Motion layout-animated thumb (250 ms).
  - Mode state lives in the overlay; the stage slot receives `mode`, and the URL bar swaps `visualizer` ↔ `loop` in the same render commit.
  - Icons: ListChecks and Infinity, with Arabic labels «مُوجَّه» and «حلقة».
  - Mode persists across concept changes in-session; URL persistence arrives with M26.
- **Resources:**
  - Motion layout animations — https://motion.dev/docs — segmented thumb transition
- **Acceptance criteria:**
  - [ ] Toggle switches stage slot and URL segment atomically — no empty-stage flash
  - [ ] Keyboard operable (Tab + Enter) with a visible focus ring

**Sub-milestone M21.5 — Dialog semantics and mobile layout**
- **What:** Accessibility semantics and the 390 px layout that make the overlay a first-class dialog, not a styled div.
- **Tasks:**
  - Apply `role="dialog"`, `aria-modal="true"`, `aria-labelledby` on the concept title; trap the tab cycle inside.
  - Mobile: full-bleed overlay, sticky top bar (close + truncated title), full-width stage, one scrolling column.
  - Run axe-core on the open overlay with a stub concept; fix every violation.
  - Respect `prefers-reduced-motion`: mount and unmount reduce to opacity-only.
- **Resources:**
  - axe-core — https://github.com/dequelabs/axe-core — automated accessibility audit
  - MDN ARIA — https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA — dialog pattern reference
- **Acceptance criteria:**
  - [ ] axe scan of the open overlay reports zero critical or serious violations
  - [ ] Full dialog flow — open, navigate, close — works keyboard-only at 390 px

**Milestone exit gate:** A stub concept opens into the framed overlay with URL bar, heading, badges, and working mode toggle; Esc, scroll lock, focus, and the axe scan are green on desktop and 390 px in both themes.

---

#### Milestone M22 — Guided Player UX
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M21

The guided player turns five narrated steps into a controllable story: play and pause, step scrubbing, speed control, and narration a learner can actually read while the scene runs. This milestone builds the production player on the Phase A step-timeline primitive — the player bar, segmented progress with click-to-seek, and the sticky Arabic narration panel. Keyboard control and live-region announcements are first-class requirements: the player is the most-used surface on the platform.

**Sub-milestone M22.1 — Step timeline engine**
- **What:** `src/hooks/use-player.ts` — the rAF-driven timeline mapping concept steps to time: play, pause, seek, speed scaling, auto-advance, and completion.
- **Tasks:**
  - Implement `usePlayer(steps, { autoplay })` returning `{ step, stepProgress, playing, speed, play, pause, seekStep, setSpeed, restart }` and `onComplete`.
  - Speed 0.5–2× scales the remaining step time without restarting the current step's clock.
  - Memoize the steps array — a fresh array identity per render caused an infinite reset loop on the reference platform; document the contract in the hook.
  - Auto-advance fires once per step boundary; at the last step the player holds and emits completion.
  - Pause the rAF clock while the tab is hidden — no time jumps on return.
- **Resources:**
  - MDN requestAnimationFrame — https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame — rAF clock and visibility handling
- **Acceptance criteria:**
  - [ ] Seeking forward or backward mid-play never desyncs step index, readouts, or progress
  - [ ] Tab hidden for 10 seconds then shown: playback resumes from the same instant

**Sub-milestone M22.2 — Player bar controls**
- **What:** `src/components/concept/player-bar.tsx` — play/pause, prev/next, restart, and speed, laid out RTL-natively under the stage.
- **Tasks:**
  - Controls: Play/Pause toggle, SkipBack/SkipForward (prev/next step), RotateCcw (restart); speed dropdown with 0.5 / 0.75 / 1 / 1.25 / 1.5 / 2×.
  - RTL: primary controls at the start (right) edge; directional icons mirror via `rtl:-scale-x-100`.
  - Arabic `aria-label` and tooltip on every button; 44×44 px targets; speed shown with Western digits («1.5×»).
  - Prev/next disabled at step boundaries; restart always enabled.
- **Resources:**
  - Lucide — https://lucide.dev — player icons
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — mirroring directional icons
- **Acceptance criteria:**
  - [ ] Every control reachable and operable by keyboard with visible focus
  - [ ] Layout mirrors correctly in Arabic (RTL) and English (LTR)

**Sub-milestone M22.3 — Segmented progress with click-to-seek**
- **What:** One progress segment per step: the active segment fills with step progress and any segment is a seek button.
- **Tasks:**
  - Render N segments (6 px, 4 px gap): completed full accent, active filling with `stepProgress`, future hairline.
  - Each segment is a `<button>` with `aria-label` «الانتقال إلى: {عنوان الخطوة}» and a hover tooltip with the full step title.
  - Segments flow right-to-left in RTL so progress matches reading direction.
  - Fill animates via `transform: scaleX` from the inline-start edge — no layout thrash.
- **Resources:**
  - Motion — https://motion.dev — transform-based fill animation
- **Acceptance criteria:**
  - [ ] Clicking any segment seeks; the active fill matches wall-clock progress within 100 ms
  - [ ] Tooltips never clip at overlay edges in either language

**Sub-milestone M22.4 — Sticky narration panel**
- **What:** The narration surface: step title, counter, and narration text — sticky beside the stage on desktop, stacked beneath it on mobile.
- **Tasks:**
  - Build `src/components/concept/narration-panel.tsx`: desktop grid places the panel in the start column (right side in RTL); mobile stacks it under the player bar.
  - Content: «الخطوة {n} من {total}», step title in semibold, narration at 1.85 line-height, zero letter-spacing, ~60 ch measure.
  - Step changes crossfade panel content (250 ms, opacity plus 8 px slide) — narration never hard-cuts.
  - Latin protocol tokens inside narration render in the mono face through the per-glyph font chain.
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one idea per step pacing
- **Acceptance criteria:**
  - [ ] Panel stays visible while the stage area scrolls on tall viewports
  - [ ] Narration passes 4.5:1 contrast in Paper and Terminal themes

**Sub-milestone M22.5 — Keyboard shortcuts and live announcements**
- **What:** Full keyboard control plus an `aria-live` region announcing every step change to assistive technology.
- **Tasks:**
  - Shortcuts (ignored in quiz or AI inputs): Space play/pause, ArrowLeft/ArrowRight prev/next mirrored to reading direction, Home/End first/last, keys 1–5 jump to steps.
  - A visually hidden `aria-live="polite"` region announces «الخطوة {n}: {title}» on every step entry.
  - A «؟» help popover lists the shortcuts in Arabic; it is keyboard reachable.
  - Space must never scroll the page (`preventDefault`); any shortcut feedback animation respects `prefers-reduced-motion`.
- **Resources:**
  - MDN ARIA live regions — https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions — polite announcement pattern
- **Acceptance criteria:**
  - [ ] All shortcuts work with focus anywhere outside inputs; Space never scrolls
  - [ ] A step-change announcement fires on every step transition in both languages

**Milestone exit gate:** With a five-step stub scene, the full flow — play, pause, segment seek, speed, prev/next, restart — works by mouse and keyboard alone; the narration panel tracks every step and announcements fire in both languages and themes.

---

#### Milestone M23 — Loop Mode UX
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M21, M22

Loop mode is the ambient twin of the guided story: the same concept as a labeled, self-running 8–14 second cycle a learner can leave open like an aquarium. This milestone wires the mode into the overlay: the `/loop` URL segment, the labeled ambient stage mount, the live badge, the shimmering loop bar, and the loop description in the sticky panel. The discipline: a pure-SMIL scene runs forever at zero JavaScript cost per frame.

**Sub-milestone M23.1 — Mode state and stage URL switch**
- **What:** The mode toggle (M21.4) becomes a full mode switch: guided player and ambient loop exchange places, and the URL bar reflects `deepwire://{module}/{id}/loop`.
- **Tasks:**
  - Mode lives in overlay state; the stage slot renders guided or ambient keyed by `${conceptId}:${mode}`, remounting with a render-time camera reset (never inside an effect).
  - The URL bar segment swaps `visualizer` ↔ `loop` in the same commit as the stage swap.
  - Switching mode preserves the concept id; switching concept preserves the mode.
  - The toggle is controlled, so external mode changes (deep links from M26) reflect immediately.
- **Resources:**
  - React docs — https://react.dev — controlled state as single source of truth
- **Acceptance criteria:**
  - [ ] Mode switch never shows an empty or stale stage — the crossfade covers the swap
  - [ ] URL bar, toggle, and stage always agree on the current mode

**Sub-milestone M23.2 — Ambient stage mount with labels**
- **What:** The full-stage mount for ambient scenes: the 480×270 designed canvas scaled to the stage via viewBox, with every label visible and theme-aware.
- **Tasks:**
  - Build `src/components/concept/ambient-stage.tsx`, rendering the registry scene with `direction: ltr` on the SVG root and Arabic labels inline.
  - Scale by viewBox (not a root CSS transform) so stroke widths and label sizes stay consistent; labels remain effectively ≥12 px.
  - Lazy-mount only when loop mode activates; unmount on mode exit to release the SMIL clock.
  - All colors resolve from CSS variables — no hex inside SVG — for Paper and Terminal alike.
- **Resources:**
  - MDN SVG — https://developer.mozilla.org/en-US/docs/Web/SVG — viewBox scaling semantics
- **Acceptance criteria:**
  - [ ] Ambient scene mounts and unmounts cleanly; zero running SMIL timers after unmount
  - [ ] All scene labels legible at 1× zoom in both themes

**Sub-milestone M23.3 — Live badge and loop bar with shimmer**
- **What:** The loop identity: a «مباشر» (live) badge with a pulsing dot and a thin indeterminate loop bar with a shimmer sweep.
- **Tasks:**
  - Badge: Infinity icon plus «مباشر» and a pulsing dot (opacity keyframes, 2 s), pinned at the stage's start-top corner.
  - Loop bar under the stage: 4 px track with a shimmer highlight sweeping inline-start to end every 2.4 s — transform and opacity only.
  - Both elements freeze gracefully under `prefers-reduced-motion` (static badge, solid bar).
- **Resources:**
  - web.dev reduced motion — https://web.dev/articles/prefers-reduced-motion — motion opt-out patterns
- **Acceptance criteria:**
  - [ ] Shimmer and pulse animate GPU-friendly properties only; zero layout or paint work per frame
  - [ ] Reduced-motion users see a calm static variant

**Sub-milestone M23.4 — Loop description in the sticky panel**
- **What:** The narration panel's loop-mode content: a two-to-three sentence Arabic description naming exactly what to watch in the loop.
- **Tasks:**
  - Extend the content model with `loopDescription` (AR + EN), authored per concept in each concept milestone.
  - In loop mode the panel shows «حلقة مستمرة» plus the loop description instead of the step counter and narration.
  - Panel crossfades on mode switch as it does on step changes (250 ms).
  - A CI check fails if an ambient scene ships without its loop description.
- **Resources:**
  - W3C Internationalization — https://www.w3.org/International/ — Arabic content conventions
- **Acceptance criteria:**
  - [ ] Panel swaps content on mode toggle with no layout shift under the stage
  - [ ] Every shipped ambient scene has a loop description (CI-enforced)

**Sub-milestone M23.5 — Transitions, performance, and lifecycle**
- **What:** Mode transitions and the ambient scene's runtime discipline: crossfades, visibility pausing, and a hard performance budget.
- **Tasks:**
  - Crossfade guided ↔ ambient stages through AnimatePresence (250 ms, opacity only).
  - Pause SMIL when the tab hides or the overlay closes (`pauseAnimations()` / `unpauseAnimations()` wired to `visibilitychange` and unmount).
  - Profile at 390 px with the loop running: no long tasks over 50 ms, 60 fps.
  - Document that the loop description names elements, not timings — the shimmer never claims to sync with the scene cycle.
- **Resources:**
  - MDN SVGSVGElement — https://developer.mozilla.org/en-US/docs/Web/API/SVGSVGElement — pause and resume SMIL clocks
  - Playwright — https://playwright.dev — performance tracing
- **Acceptance criteria:**
  - [ ] Hidden tab pauses the loop; returning resumes with no jump or restart
  - [ ] No long tasks while the ambient loop runs at 390 px

**Milestone exit gate:** Any registered stub concept toggles into a labeled, forever-running loop with live badge, shimmer bar, and loop description; mode switches are atomic, SMIL pauses with the tab, reduced motion honored.

---

#### Milestone M24 — Camera & Orbit UX Integration
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M21, M22, M23

Every animation stage is an inspectable object, not a movie: drag to pan, wheel to zoom at the cursor, buttons when there is no mouse — plus the Arabic edition's orbit tilt for viewing flat diagrams from an angle. This milestone integrates the Phase A camera stage into the overlay for both modes, ships the orbit layer with its hint, and enforces the reset law: the camera returns to identity on every concept or mode change.

**Sub-milestone M24.1 — CameraStage integration and the reset law**
- **What:** Mount the Phase A `src/components/concept/camera-stage.tsx` inside the window frame for both modes, with the reset law enforced mechanically.
- **Tasks:**
  - Wrap the stage slot with the camera transform (translate + scale, `transform-origin: 0 0`), zoom clamp 1–4.5×, pan clamped to `(w·z − w)/2 + slack`.
  - Camera resets on concept or mode change as a render-time adjustment (key the stage or reset during render), never inside `useEffect`.
  - Wheel zoom anchored at the cursor (`t' = p − (p − t)·z'/z`) with a native `{ passive: false }` listener.
  - Apply `touch-action: pan-y` so page scroll still works on mobile.
- **Resources:**
  - MDN Pointer Events — https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events — pointer capture for drags
  - web.dev — https://web.dev — passive listeners and touch-action guidance
- **Acceptance criteria:**
  - [ ] Zoom, pan, and orbit mutate one transform on one element; no layout properties animate
  - [ ] Concept or mode change always yields the identity camera (automated assertion)

**Sub-milestone M24.2 — Hint chip with first-interaction dismissal**
- **What:** The localized hint chip «اسحب بالزر الأيمن للتحريك · بعجلة الفأرة للتقريب», teaching the controls and dismissing itself on first use.
- **Tasks:**
  - Chip at the stage's bottom-start corner: paper card, hairline border, Arabic ≥12 px.
  - Dismiss on the first `pointerdown` or `wheel` inside the stage; hide with a 250 ms fade.
  - Session-scoped: shown once per session, never persisted.
  - Localized EN/AR strings; the chip never overlaps the zoom bar.
- **Resources:**
  - Motion — https://motion.dev — chip enter and exit transitions
- **Acceptance criteria:**
  - [ ] Chip dismisses on first real interaction and never reappears that session
  - [ ] Chip never covers zoom buttons or scene labels at 390 px

**Sub-milestone M24.3 — Zoom control bar**
- **What:** The fallback controls — minus / zoom percentage / plus / reset — visible on every viewport down to 390 px.
- **Tasks:**
  - Bar at the stage's bottom-end corner: zoom out, live percentage («125%», Western digits), zoom in, reset (RotateCcw).
  - Button steps of 0.25× anchored at stage center; the percentage matches the transform exactly.
  - All buttons 44×44 px; the bar stays reachable when zoomed and sits above the hint chip layer.
- **Resources:**
  - Lucide — https://lucide.dev — ZoomIn, ZoomOut, RotateCcw icons
- **Acceptance criteria:**
  - [ ] Buttons visible and usable at 390 px with the stage mounted
  - [ ] Zoom percentage equals the applied scale at all times

**Sub-milestone M24.4 — Right-drag orbit tilt (the Arabic edition upgrade)**
- **What:** A CSS `perspective` wrapper giving every stage a clamped orbit tilt — yaw ±35°, pitch ±25° — layered on the same stage component.
- **Tasks:**
  - Build `src/components/concept/orbit-stage.tsx`: a `perspective: 1200px` wrapper whose inner layer rotates `rotateY(yaw) rotateX(pitch)`, clamped, transform-only.
  - A «تمييل» toggle in the zoom bar switches right-drag between pan (default, as the base chip teaches) and orbit; left-drag always pans, the wheel always zooms — three gestures, one stage.
  - Tilt active: right-drag orbits with the context menu suppressed; on touch, tilt mode plus one-finger drag orbits.
  - A second chip «أمسك بالزر الأيمن لتمييل المشهد» appears on first tilt activation, dismisses on first orbit; tilt resets with the camera.
- **Resources:**
  - MDN perspective — https://developer.mozilla.org/en-US/docs/Web/CSS/perspective — 3D tilt semantics
- **Acceptance criteria:**
  - [ ] Right-drag orbits smoothly (60 fps), clamping exactly at ±35° yaw and ±25° pitch
  - [ ] Orbit, pan, and zoom compose without gesture conflicts or stuck states

**Sub-milestone M24.5 — Touch, reduced motion, and scroll preservation**
- **What:** The stage must never fight the page: touch behavior, reduced-motion fallbacks, scroll preservation.
- **Tasks:**
  - Pinch zoom on touch (two pointers), same clamp and anchor math; single-finger drag never hijacks page scroll — panning needs a pointer button or tilt mode.
  - `prefers-reduced-motion`: orbit and camera changes snap instantly; hints appear without motion.
  - Playwright checks at 390 px: page scrolls over the stage, camera buttons reachable, no horizontal overflow in the overlay.
- **Resources:**
  - Playwright — https://playwright.dev — viewport and input emulation specs
- **Acceptance criteria:**
  - [ ] Mobile page scroll unaffected by the stage at 390 px; zero horizontal overflow
  - [ ] Reduced-motion users get instant camera changes, verified in both themes

**Milestone exit gate:** Both modes support right-drag orbit (tilt mode), pan, cursor-anchored wheel zoom, button zoom, and reset; hints dismiss correctly; the reset law holds across concept and mode changes; controls work at 390 px with page scroll intact.

---

#### Milestone M25 — Deep-Dive Content Sections
**Phase:** B — Platform Shell & Learning UX · **Track:** Design · **Depends on:** M21

After the animation, the reading. The deep-dive is where a concept settles: three overview paragraphs, an everyday analogy, key-term chips, and real-world facts — all in careful Modern Standard Arabic with Latin technical terms parenthesized on first use. This milestone builds the four sections and the RTL reading layout every one of the forty-five concepts will render through, so the typography decisions made here are amplified forty-five times over.

**Sub-milestone M25.1 — Section system and reading layout**
- **What:** `src/components/concept/deep-dive.tsx` — the four sections نظرة عامة / تشبيه / المصطلحات / في الواقع below the stage, in one start-aligned reading column.
- **Tasks:**
  - Sections render from the concept record in fixed order with Arabic headings (Arsenica Arabic Antiqua) and stable anchor ids (`#overview`, `#analogy`, `#terms`, `#real-world`).
  - Reading column max-width ~68 ch, start-aligned, generous section spacing; entrance stagger of 40–80 ms per section on first reveal (useInView once).
  - Heading hierarchy: h2 sections under the h1 concept title; heading line-height 1.6.
- **Resources:**
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — logical reading column layout
- **Acceptance criteria:**
  - [ ] All four sections render in order from one concept record, in both languages
  - [ ] Lazy entrance fires once; sections never re-animate on re-render

**Sub-milestone M25.2 — نظرة عامة (Overview)**
- **What:** The three-paragraph overview rendered with strict Arabic typography: 1.85 line-height, zero letter-spacing, Latin terms in the mono fallback.
- **Tasks:**
  - Render `overview[0..2]` as three paragraphs; the content validation script enforces that no paragraph begins with a Latin token.
  - Apply the Arabic body rules: line-height 1.85, zero letter-spacing, measure ≤68 ch, 1 em paragraph spacing.
  - Latin technical tokens render through the per-glyph font chain (Arabic face for Arabic glyphs, mono for Latin) — verified with a mixed sample string in both themes.
- **Resources:**
  - Google Fonts Arabic — https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic — fallback metrics for long-form Arabic reading
  - MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties — spacing utilities
- **Acceptance criteria:**
  - [ ] Paragraph typography passes contrast 4.5:1 in Paper and Terminal
  - [ ] Mixed Arabic/Latin paragraphs show no bidi reordering artifacts

**Sub-milestone M25.3 — تشبيه (Analogy)**
- **What:** The everyday-analogy card: analogy title and text inside an accent-tinted card that visually rhymes with the module accent.
- **Tasks:**
  - Card styling: tint background (module accent at 8% alpha), 2 px accent border on the start edge, serif title, body at 1.85 line-height.
  - A Lucide icon chosen per concept sits in the start corner as decoration (`aria-hidden`).
  - Entrance: 400 ms rise and fade when scrolled into view.
- **Resources:**
  - Lucide — https://lucide.dev — analogy icons
- **Acceptance criteria:**
  - [ ] Card reads as a distinct callout in both themes — tint visible, text contrast ≥4.5:1
  - [ ] Analogy title and text render without truncation at 390 px

**Sub-milestone M25.4 — المصطلحات (Key terms)**
- **What:** The key-terms section as a grid of term cards: Arabic term, Latin original, one-line gloss — each destined to link into the glossary.
- **Tasks:**
  - Term cards: Arabic term (semibold), Latin original (mono, LTR-isolated), one-line Arabic gloss; two columns on desktop, one on mobile.
  - Cards carry `href="/glossary#term-{id}"` once M29 lands; until then they render as static cards with the same markup.
  - Entrance stagger 40 ms; hover raises the card (translateY −2 px, spring 300/20).
- **Resources:**
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — isolating the Latin term run
- **Acceptance criteria:**
  - [ ] Every term shows Arabic term, Latin original, and gloss without wrapping mid-token
  - [ ] Grid collapses to one column at 390 px with no overflow

**Sub-milestone M25.5 — في الواقع (Real world) and mobile readability**
- **What:** The three real-world facts as a numbered list, plus the full readability sweep of all four sections on mobile.
- **Tasks:**
  - Numbered facts: Western digits in module-accent circles, fact text at body typography; numbers `aria-hidden` with accessible labels «حقيقة {n}».
  - Readability sweep at 390 px across all four sections, both themes, both languages: no horizontal overflow, no clipped text, tap targets ≥44 px.
  - Playwright visual sanity: deep-dive renders identically on repeated visits (entrance animations never re-trigger).
- **Resources:**
  - Playwright — https://playwright.dev — viewport sweeps
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — section order rationale
- **Acceptance criteria:**
  - [ ] Three facts render with correct bidi for mixed Arabic/Latin strings
  - [ ] Full deep-dive passes the 390 px overflow check in all four theme-by-language combinations

**Milestone exit gate:** A stub concept with full content renders all four deep-dive sections in the correct order and typography — RTL-native, both themes and languages, mobile-clean — ready for forty-five real concepts to pour through.

#### Milestone M26 — Prev/Next Navigation & Deep Links
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M21

Learning is sequential, and the overlay must respect that: after finishing a concept, the next one should be one keystroke away — inside the same module, in curriculum order. Equally important, any learning position must live in the URL, so a learner can bookmark, share, or refresh mid-story without losing their place. This milestone delivers module-scoped prev/next navigation, direction-mirrored keyboard handling, deep-linkable concept state, and honest browser-history behavior.

**Sub-milestone M26.1 — Module-scoped concept order**
- **What:** The canonical per-module concept sequence that powers prev/next: phases in order, concepts by `order` within each phase, phase boundaries crossed freely.
- **Tasks:**
  - Build `src/lib/module-sequence.ts` with `neighbors(moduleId, conceptId)` returning `{ prev, next }`, computed from the module registry and memoized.
  - Sequence is module-scoped: the last concept of a module has no next (button disabled with tooltip «المفهوم الأخير في الوحدة»), never wrapping into another module.
  - Unit tests cover every phase boundary in all three modules, the first and last concepts, and unknown ids.
- **Resources:**
  - Vitest — https://vitest.dev — neighbor computation tests
- **Acceptance criteria:**
  - [ ] `neighbors()` returns correct pairs across every phase boundary in all three modules
  - [ ] First and last concepts disable exactly the correct button with an explanatory tooltip

**Sub-milestone M26.2 — Concept navigation bar**
- **What:** The prev/next bar at the overlay's foot: two large buttons showing the neighboring concepts' titles with mirrored chevrons.
- **Tasks:**
  - Build `src/components/concept/concept-nav.tsx`: previous button on the start side, next on the end side, each with chevron, neighbor title, and neighbor phase badge.
  - Chevrons mirror in RTL (`rtl:-scale-x-100`) so "next" always points in reading direction.
  - Buttons carry `aria-label`s «السابق: {title}» and «التالي: {title}»; targets ≥44 px; end-of-module states disable cleanly.
  - Press feedback via spring 300/20 scale.
- **Resources:**
  - Motion — https://motion.dev — press feedback springs
- **Acceptance criteria:**
  - [ ] Chevrons point in reading direction in both Arabic and English
  - [ ] Clicking next from concept i opens concept i+1 with a camera reset and focus on its title

**Sub-milestone M26.3 — Keyboard navigation**
- **What:** Arrow-key concept navigation, direction-mirrored so the key that "turns the page forward" matches the reading direction.
- **Tasks:**
  - In Arabic (RTL): ArrowLeft = next concept, ArrowRight = previous; in English the mapping swaps — implemented through one dir-aware helper, not two hardcoded maps.
  - Shortcuts are ignored while focus sits in the quiz, the AI panel, or the command palette; transitions announce «انتقل إلى: {title}» through the M22 live region.
  - Document the shortcut in the «؟» help popover alongside the player shortcuts.
- **Resources:**
  - MDN KeyboardEvent — https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent — key handling
- **Acceptance criteria:**
  - [ ] Arrow keys navigate concepts in the correct direction for the active language
  - [ ] No navigation fires while typing in quiz or AI inputs

**Sub-milestone M26.4 — Deep-linkable URL state**
- **What:** The overlay's full state — concept, mode, and current step — encoded in the URL, making every learning position shareable and refresh-safe.
- **Tasks:**
  - Route `/[module]/[conceptId]` with `?mode=guided|loop&step=N` using Next.js App Router dynamic segments plus `searchParams`; the home journey stays at `/`.
  - Cold-loading such a URL mounts the overlay directly at that concept, mode, and step, with no visible home-page flash.
  - Step changes update the URL through throttled `history.replaceState`; concept navigation pushes a new history entry.
  - Invalid ids render a localized «لم يُعثر على المفهوم» state — never a crash.
- **Resources:**
  - Next.js App Router — https://nextjs.org/docs — dynamic routes and searchParams
  - MDN History API — https://developer.mozilla.org/en-US/docs/Web/API/History_API — pushState and replaceState semantics
- **Acceptance criteria:**
  - [ ] Refreshing at step 3 of a guided concept resumes at step 3 with the player paused
  - [ ] `/networking/dns?mode=loop` opens DNS directly in loop mode from a cold load

**Sub-milestone M26.5 — History behavior and transitions**
- **What:** Browser back and forward behave like a learning history: back from a concept returns to the previous concept, and back from the first opened concept returns home.
- **Tasks:**
  - Concept navigation pushes entries; closing the overlay pushes home; back from home does not reopen the overlay.
  - Concept-to-concept transition: 250 ms crossfade, stage remount (camera resets per M24), deep-dive content swap, focus moves to the new concept title, scroll resets to top.
  - Progress (seen concepts) is never touched by navigation — only by completion rules (M27).
  - Playwright spec: deep link → next → next → back → back lands on the deep-linked concept with zero console errors.
- **Resources:**
  - Playwright — https://playwright.dev — history navigation specs
- **Acceptance criteria:**
  - [ ] Back and forward walk the exact concept history in both directions
  - [ ] No full page reloads occur during concept-to-concept navigation

**Milestone exit gate:** Learners can walk an entire module with two keys, share a URL that reopens any concept at any step or mode, and trust the back button — all proven by Playwright specs in both languages.

---

#### Milestone M27 — Progress Tracking System
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M21, M26

Progress is the quiet motivator: a ring in the header filling toward 15/15, a check on each conquered concept, the sense of a journey being walked. It must be entirely local — no accounts, no servers, no telemetry — persisted in localStorage and safe to reset. This milestone builds the progress store, the completion rules, the per-module header rings, the journey card check marks, and the reset flows behind confirmations.

**Sub-milestone M27.1 — Progress store and persistence**
- **What:** `src/stores/progress-store.ts` — a Zustand store persisted to localStorage under `deepwire-progress-v1`, holding the seen-concept set per module.
- **Tasks:**
  - State shape `{ version: 1, seen: { networking: string[], robotics: string[], python: string[] } }` with actions `markSeen(module, id)`, `resetModule(module)`, `resetAll()`.
  - Use Zustand's persist middleware with a hydration-safe gate: server markup renders 0/15 and the store rehydrates on the client without hydration mismatches.
  - `markSeen` is idempotent and preserves insertion order (learning order).
  - Keep the key versioned so future migrations are possible without data loss.
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — persist middleware and SSR guidance
  - MDN Web Storage API — https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API — localStorage semantics
- **Acceptance criteria:**
  - [ ] Reload preserves the seen sets exactly, in insertion order
  - [ ] Zero hydration mismatch warnings on first paint with populated storage

**Sub-milestone M27.2 — Completion rules**
- **What:** What counts as "seen": reaching the end of the guided story, or passing the quiz — never passive watching.
- **Tasks:**
  - Fire `markSeen` from the player's `onComplete` (M22.1), exactly once per concept even across replays.
  - A quiz pass (M30.4) also marks a concept seen; loop mode never does — ambient watching is not completion.
  - Reopening a seen concept never unsees it; document the rule in the AGENTS.md progress section.
  - Write unit tests for both trigger paths and the negative case (loop watching).
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — store actions and testing
- **Acceptance criteria:**
  - [ ] Guided completion and quiz pass each mark seen exactly once
  - [ ] Watching the loop indefinitely changes nothing in the store

**Sub-milestone M27.3 — Header progress rings**
- **What:** Per-module animated progress rings in the header tabs: N/15 with an arc that fills with a scene spring.
- **Tasks:**
  - Build `src/components/platform/progress-ring.tsx`: a 20 px SVG ring whose stroke-dashoffset animates by spring 200/26, stroked in the module accent, with «{n}/15» in Western digits.
  - Rings update the moment a concept completes, even while the overlay is open — store subscription, not prop drilling.
  - Tooltip on hover lists per-phase completion («الأساسيات 3/5»).
- **Resources:**
  - Motion — https://motion.dev — animating stroke-dashoffset
- **Acceptance criteria:**
  - [ ] Rings animate from old to new value within 600 ms of a completion, for all modules
  - [ ] Digits and tooltip pass bidi checks (Western digits inside RTL strings)

**Sub-milestone M27.4 — Journey card check marks**
- **What:** Seen concepts earn a check badge on their journey card, and phase headers show per-phase counts.
- **Tasks:**
  - Check badge: Lucide Check inside a module-accent circle on seen cards, scaling in with spring 300/20 when first earned.
  - Phase header: «أنجزت {n} من {total}» plus a thin phase progress line.
  - The «∞ حلقة» quick-open button stays reachable; the badge never overlaps it or the mini-stage.
- **Resources:**
  - Lucide — https://lucide.dev — Check icon
- **Acceptance criteria:**
  - [ ] Completing a concept updates its card badge live, without a refresh, in both languages
  - [ ] Badge placement passes at 390 px with mini-stage and quick-open both visible

**Sub-milestone M27.5 — Settings, reset, and privacy**
- **What:** The reset flows and the privacy stance: everything local, explicitly resettable, never transmitted.
- **Tasks:**
  - Settings sheet (vaul drawer) in the header: per-module reset buttons plus «إعادة تعيين الكل», each acting only after a sonner confirmation toast.
  - Resetting a module clears its seen set and its quiz best scores (the M30 storage key); reset-all clears both stores atomically.
  - Show the one-line privacy note «تُحفَظ بيانات تقدمك على جهازك فقط» in the sheet.
  - Verify with Playwright's request log that progress code performs zero network calls.
- **Resources:**
  - vaul — https://vaul.emilkowal.ski — settings drawer
  - sonner — https://sonner.emilkowal.ski — confirmation toasts
- **Acceptance criteria:**
  - [ ] Reset flows require confirmation and update rings, cards, and toasts immediately
  - [ ] The request log shows zero progress-related network calls across a full session

**Milestone exit gate:** Progress survives reloads, updates live across header rings and journey cards, follows the completion rules exactly, and resets cleanly behind confirmations — all local, all tested.

---

#### Milestone M28 — Search & Command Palette
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M21, M26

Forty-five concepts across three modules is a lot of surface to navigate by scrolling. A command palette makes the whole platform reachable in two keystrokes: press ⌘K, type a few Arabic or Latin letters, press Enter. The hard part is Arabic search itself — tashkeel diacritics, alef variants, and ta marbuta make naive matching fail constantly — so this milestone ships the normalization pipeline with its test table before any UI polish.

**Sub-milestone M28.1 — Palette shell and global shortcut**
- **What:** `src/components/platform/command-palette.tsx` built on cmdk: opens on ⌘K/Ctrl+K, styled to the house design, RTL-native.
- **Tasks:**
  - Use cmdk's `Command.Dialog` with an AnimatePresence scale and fade (250 ms); focus lands in the input on open.
  - Register a global ⌘K/Ctrl+K listener (ignored while the quiz or AI panel holds focus), plus a header search button with a «⌘K» hint.
  - House styling: paper card, hairline border, Arabic placeholder «ابحث عن مفهوم أو مصطلح…», and a footer hint bar with ↑↓ Enter Esc.
- **Resources:**
  - cmdk — https://github.com/pacocoursey/cmdk — palette primitives and keyboard handling
  - Radix Dialog — https://www.radix-ui.com/primitives — underlying dialog semantics
- **Acceptance criteria:**
  - [ ] Palette opens and closes on the shortcut from any page state, with focus managed correctly
  - [ ] Fully operable by keyboard before any mouse interaction

**Sub-milestone M28.2 — Arabic search normalization**
- **What:** `src/lib/search/normalize-ar.ts` — the canonical normalizer applied to both queries and the index: strip tashkeel, unify alef forms, optionally fold ta marbuta.
- **Tasks:**
  - Pipeline: trim → strip tashkeel (U+064B–U+0652) and tatweel (U+0640) → unify أ إ آ ٱ to ا → fold ة to ه behind a `{ taMarbuta: true }` flag → case-fold Latin → collapse whitespace.
  - Keep ta marbuta folding flag-gated: matching «شبكه» to «شبكة» is right for search but wrong for identity comparisons.
  - Normalize the index once at build time; normalize the query per keystroke (memoized).
  - Vitest table tests: tashkeel-heavy «الشبكات», «آي بي» matching «اي بي», ta marbuta pairs on and off, alef variants, mixed strings.
- **Resources:**
  - MDN String.prototype.normalize — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize — Unicode normalization groundwork
  - Vitest — https://vitest.dev — table-driven tests
- **Acceptance criteria:**
  - [ ] All normalization table tests pass, including the tashkeel, alef, and ta marbuta pairs
  - [ ] Query normalization stays under 1 ms for 40-character queries (benchmarked)

**Sub-milestone M28.3 — Search index and grouped results**
- **What:** The index over titles, taglines, and key terms (Arabic and Latin), rendered as results grouped by module with thumbnails.
- **Tasks:**
  - Build `src/lib/search/index.ts`: a flat index of `{ moduleId, conceptId, titleAr, titleEn, termsAr, termsEn, haystack }` with normalized haystacks, constructed once, not per keystroke.
  - Results grouped Networking → Robotics → Python with module-accent group headers; each row shows a mini thumbnail (the concept's static glyph), Arabic title, Latin term subtitle, and phase badge.
  - Ranking: title match over term match over tagline match; cap at 12 results with a «{n} نتائج» count and an Arabic empty state.
- **Resources:**
  - cmdk — https://github.com/pacocoursey/cmdk — grouping API
- **Acceptance criteria:**
  - [ ] Typing «عنوان» surfaces the address concepts; typing «dns» surfaces DNS — in both language modes
  - [ ] Group headers and result counts render correctly in RTL

**Sub-milestone M28.4 — Actions and keyboard-only flow**
- **What:** Every result is an action: open in guided mode (Enter), open in loop mode (Shift+Enter), plus two global commands.
- **Tasks:**
  - Enter opens the concept deep link `/[module]/[id]` (M26); Shift+Enter opens it with `?mode=loop`; both close the palette first.
  - Global commands at the list end: «تبديل السمة» (theme toggle) and «فتح المسرد» (open the glossary, M29).
  - Arrow keys cycle results across group boundaries; Home and End jump to first and last; Esc closes — the whole flow never requires a mouse.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — programmatic navigation
- **Acceptance criteria:**
  - [ ] Full round trip — open palette, type, navigate, open concept — keyboard-only in under five keys
  - [ ] Shift+Enter lands in loop mode with the correct URL

**Sub-milestone M28.5 — Mobile and accessibility**
- **What:** The palette on small screens and for assistive technology: bottom-sheet presentation and clean dialog semantics.
- **Tasks:**
  - Below 640 px, present the palette as a vaul bottom sheet, input pinned top so the on-screen keyboard never covers results.
  - Verify cmdk's combobox/listbox semantics with axe; every result row is one tab stop whose accessible name includes the module.
  - Reduced motion: the palette fades in without scale.
- **Resources:**
  - vaul — https://vaul.emilkowal.ski — mobile sheet
  - axe-core — https://github.com/dequelabs/axe-core — dialog accessibility scan
- **Acceptance criteria:**
  - [ ] Palette fully usable one-handed at 390 px with the keyboard visible
  - [ ] axe scan of the open palette reports zero critical violations

**Milestone exit gate:** ⌘K opens a fast, RTL-correct palette whose Arabic normalization passes its test table, whose grouped results open concepts in either mode by keyboard alone — on desktop and at 390 px.

---

#### Milestone M29 — Glossary & Terminology System
**Phase:** B — Platform Shell & Learning UX · **Track:** Content · **Depends on:** M25, M28

Technical Arabic lives or dies by terminology consistency: if lesson one says «قناع الشبكة» and the glossary says something else, learners lose trust. This milestone builds the bilingual glossary — the Arabic↔English term dataset, the browsable page with module filters, first-mention tooltips inside deep-dive text, and bidirectional cross-links — seeded from this plan's appendix glossary and grown by every concept milestone.

**Sub-milestone M29.1 — Data model and seed**
- **What:** The glossary schema and seed data: one entry per technical term with Arabic and English forms, a one-line Arabic definition, module tags, and related concepts.
- **Tasks:**
  - Define `src/content/glossary/types.ts`: `{ id, termAr, termEn, shortAr, moduleTags: ModuleId[], relatedConcepts: string[] }`; entries live in `src/content/glossary/entries-networking.ts` (robotics and python files follow in their phases).
  - Seed the Networking entries from this master plan's appendix glossary — the aggregate of the per-concept keyTerms; each concept milestone registers its terms here as it ships.
  - CI validation: every `keyTerms[].term` in authored concept content must resolve to a glossary entry id; orphan terms fail the build.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — authoritative Arabic↔English renderings for edge cases
  - W3C Internationalization — https://www.w3.org/International/ — bilingual terminology data practices
- **Acceptance criteria:**
  - [ ] Seed entries validate against the schema; zero orphan keyTerms in CI
  - [ ] Every entry carries at least one module tag and one related concept

**Sub-milestone M29.2 — Glossary page with module filters**
- **What:** `/glossary` — the browsable terminology index: term cards, per-module filter chips, and search reusing the Arabic normalizer.
- **Tasks:**
  - Build `src/app/glossary/page.tsx`: card grid with the Arabic term as heading, the Latin original in mono, the one-line Arabic definition, and module tag chips; Arabic alphabetical order via `Intl.Collator("ar")`.
  - Filter chips (الكل / الشبكات / الروبوتات / بايثون) plus a search input running the M28.2 normalizer over `termAr` and `termEn`.
  - Each card links to its related concepts through M26 deep links under a «المفاهيم المرتبطة» row.
- **Resources:**
  - MDN Intl — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl — locale-aware collation
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — RTL card grids
- **Acceptance criteria:**
  - [ ] Ordering is correct Arabic alphabetical and stable across reloads
  - [ ] Filter and search compose; the empty state renders in Arabic

**Sub-milestone M29.3 — Inline first-mention tooltips**
- **What:** Glossary terms appearing in deep-dive text get a dotted-underline tooltip on their first mention only.
- **Tasks:**
  - Build `src/components/concept/term-tooltip.tsx` on the Radix hover-card pattern: the tooltip shows the term's `shortAr` plus a «المزيد في المسرد» link to the glossary anchor.
  - A render-time matcher finds each glossary term's first occurrence (longest-match first, normalized) in overview, analogy, and real-world strings; at most one mention per section is wrapped.
  - Never match inside Latin/mono runs or existing links; tooltips open on hover and on keyboard focus, closing on Esc.
- **Resources:**
  - Radix primitives — https://www.radix-ui.com/primitives — hover card and popover accessibility pattern
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — isolating Latin inside tooltips
- **Acceptance criteria:**
  - [ ] Only first mentions wrap; the matcher is idempotent under re-render (Vitest)
  - [ ] Tooltips open by hover and keyboard, and are readable in both themes

**Sub-milestone M29.4 — Cross-links in both directions**
- **What:** The two-way wiring: concept term chips link into the glossary, and glossary cards link back to concepts.
- **Tasks:**
  - Activate the M25.4 term card hrefs (`/glossary#term-{id}`); glossary cards link back via deep links; both respect the M26.5 history rules.
  - Deep-linking into `/glossary#term-{id}` scrolls the entry into view and pulses a highlight for 600 ms.
  - Add a breadcrumb back to home on the glossary page; opening the glossary from a concept never loses the concept's URL state.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — linking and hash scroll behavior
- **Acceptance criteria:**
  - [ ] Round trip concept → glossary → back lands on the same concept, mode, and step
  - [ ] Hash links scroll to and highlight the target entry in both languages

**Sub-milestone M29.5 — Bidirectional text integrity**
- **What:** The mixed-direction discipline for every Arabic↔English pair: isolated Latin runs, mono typography, snapshot tests.
- **Tasks:**
  - Wrap Latin term runs in `dir="ltr"` spans with `unicode-bidi: isolate`, mono via the per-glyph chain — never rely on bidi heuristics.
  - Add Vitest snapshots over a mixed-string fixture set: term-first, gloss-first, parenthesized Latin, digit-bearing — both themes.
  - Add a CI grep gate blocking raw Latin interpolation into Arabic strings without an isolate wrapper.
- **Resources:**
  - MDN unicode-bidi — https://developer.mozilla.org/en-US/docs/Web/CSS/unicode-bidi — isolation semantics
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — mixed-direction failure gallery
- **Acceptance criteria:**
  - [ ] All bidi snapshots pass — no reversed parentheses or swapped tokens anywhere
  - [ ] The grep gate blocks a deliberately broken fixture in CI

**Milestone exit gate:** The glossary ships seeded, browsable, searchable, and cross-linked; first-mention tooltips render inside deep-dive text; every mixed-direction pair passes its snapshots — and every future concept milestone grows it by registering its terms.

---

#### Milestone M30 — Quiz System
**Phase:** B — Platform Shell & Learning UX · **Track:** Engineering · **Depends on:** M25, M27

The quiz converts watching into proving: a few fast questions per concept, in Arabic, with instant honest feedback. It is also a completion path — passing marks the concept seen (M27) — so it must grade fairly, retry cheaply, and never reveal without teaching. This milestone builds the question schema, the three question-type components, feedback animation, scoring with retry, and completion wiring; concept milestones author the banks.

**Sub-milestone M30.1 — Question bank schema and validation**
- **What:** The typed schema for Arabic question banks plus a CI validation gate, with a fixture bank proving every question type.
- **Tasks:**
  - Define `src/lib/quiz/types.ts` as a discriminated union: `{ id, conceptId, type: 'mcq' | 'ordering' | 'matching', prompt, options?, correctIndex?, items?, correctOrder?, pairs?, explanation }`.
  - Banks live at `src/content/quizzes/{conceptId}.ts` (5–7 questions each); a `fixture-concept` bank exercises all three types.
  - Validation (Vitest + CI): MCQ ≥3 options, one correct index; ordering carries a full permutation; matching pairs unique and complete; explanations non-empty Arabic ≤240 characters.
- **Resources:**
  - TypeScript handbook — https://www.typescriptlang.org/docs — discriminated unions
  - Vitest — https://vitest.dev — schema validation tests
- **Acceptance criteria:**
  - [ ] Fixture bank passes validation; mutating any field invalid fails CI
  - [ ] Illegal question states are unrepresentable at the type level

**Sub-milestone M30.2 — Quiz UI: three question components**
- **What:** The question components — MCQ options, click-to-reorder ordering, column matching — RTL-native and keyboard-operable, hosted after the deep-dive.
- **Tasks:**
  - Build `src/components/concept/quiz/` — `mcq-question.tsx`, `ordering-question.tsx`, `matching-question.tsx`, and the `quiz-panel.tsx` host — mounted after the deep-dive.
  - Ordering: select an item and move it with arrow buttons or Alt+Arrow keys; the order list mirrors in RTL; no drag-and-drop dependency.
  - Matching: two columns (المصطلح / التعريف); select a term then its definition to pair; a click unpairs.
  - Header shows «سؤال {n} من {total}»; Submit enables only when answered; the panel hides for concepts without a bank.
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one decision per screen
  - Radix primitives — https://www.radix-ui.com/primitives — selectable item semantics
- **Acceptance criteria:**
  - [ ] All three question types answerable by keyboard alone at 390 px in RTL
  - [ ] Concepts without banks show no quiz section at all — no empty states

**Sub-milestone M30.3 — Instant feedback animations**
- **What:** The moment of truth: correct answers pulse in the module accent, wrong answers shake then teach, the explanation always one glance away.
- **Tasks:**
  - Correct: accent tint flash, Check icon, scale pulse (spring 300/20); after 150 ms the explanation panel slides in (250 ms).
  - Wrong: shake (x ±6 px, 250 ms), chosen option dims; on a second wrong attempt the correct choice outlines softly; explanation appears after either outcome.
  - Explanation panel: accent start-border card with the Arabic explanation; reduced-motion uses opacity only.
  - No sounds and no confetti — the house style stays editorial.
- **Resources:**
  - Motion — https://motion.dev — springs and keyframe shake
- **Acceptance criteria:**
  - [ ] Feedback completes within 600 ms and never overlaps the next question's mount
  - [ ] Reduced-motion users receive identical information without movement

**Sub-milestone M30.4 — Scoring, retry, and completion wiring**
- **What:** The scoring rules: first-attempt scoring, best-score persistence, retry with reshuffle, and pass-to-progress wiring.
- **Tasks:**
  - Score = correct on first attempt / total; ordering and matching grade all-or-nothing, with per-item guidance in the explanation.
  - Persist the best score per concept in `deepwire-quiz-v1`; the result card shows a score ring (reusing the M27 primitive) plus «أعد المحاولة».
  - Retry reshuffles MCQ options and ordering items — never the data; ≥70% marks the concept seen via `markSeen`.
  - The result card doubles as a study sheet, listing each question with its explanation.
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — persisted quiz store
- **Acceptance criteria:**
  - [ ] Retrying never lowers the stored best score; shuffling never breaks grading
  - [ ] A ≥70% run marks the concept seen exactly once (the M27.2 rule)

**Sub-milestone M30.5 — Tests and integration**
- **What:** The safety net: grader unit tests, keyboard interaction tests, and the overlay integration smoke.
- **Tasks:**
  - Vitest unit tests for the grader: all three types, edge cases (empty answer, partial matching, duplicates), aggregation, pass threshold.
  - Testing Library interactions: complete the fixture quiz keyboard-only; verify feedback, result card, retry, and the `markSeen` side effect via a store spy.
  - Playwright smoke: open the fixture concept, answer everything, reach the result card; prev/next, camera, and palette still work, zero console errors.
- **Resources:**
  - Testing Library — https://testing-library.com — user-event keyboard flows
  - Playwright — https://playwright.dev — end-to-end smoke
- **Acceptance criteria:**
  - [ ] Grader and interaction suites green in CI
  - [ ] Quiz completion leaves the overlay fully functional (navigation, camera, palette)

**Milestone exit gate:** The quiz system grades all three question types, animates honest feedback, persists best scores, and marks concepts complete at ≥70% — proven by unit, interaction, and browser tests, ready for forty-five Arabic banks.

### 7.3 Phase C — Networking Module (M31–M45)

#### Milestone M31 — عنوان IP (IP Address)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M21–M30

The first concept every learner meets. An IPv4 address looks like one number but stacks three ideas: decimal notation, binary reality, and the network/host split that makes routing possible. This milestone ships the complete `ip-address` concept — Arabic content, a guided scene with live bit toggles, a bit-sweep ambient loop, the precision pass with deterministic audits, and its quiz — establishing the production pattern for the fourteen networking concepts that follow.

**Sub-milestone M31.1 — Arabic content authoring**
- **What:** The full Arabic concept record (with English mirror) for `ip-address`: title, tagline, three overview paragraphs, analogy, key terms, and real-world facts.
- **Tasks:**
  - Author `src/content/networking/ip-address.ar.ts` (+ `.en.ts`): title «عنوان IP», tagline «هوية جهازك على الشبكة», minutes 6, difficulty مبتدئ.
  - Overview: (1) what an address is and why every device needs a unique one; (2) dotted decimal as four octets of 0–255 over 32 bits; (3) the network/host split under a mask and why routers need it.
  - Analogy: «العنوان البريدي: اسم الحي هو الشبكة، ورقم المنزل هو المضيف». keyTerms: ثُمانية (Octet), قناع الشبكة (Subnet Mask), جزء الشبكة (Network Portion), جزء المضيف (Host Portion), النظام الثنائي (Binary).
  - realWorld: IPv4 exhaustion and IPv6's 128 bits; private 192.168.x.x ranges; loopback 127.0.0.1.
  - Register the five keyTerms in `src/content/glossary/entries-networking.ts`.
- **Resources:**
  - Brilliant — https://brilliant.org — interactive binary-teaching framing
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — canonical Arabic renderings
- **Acceptance criteria:**
  - [ ] Content model complete; each overview paragraph 3–5 MSA sentences; Latin terms parenthesized on first use
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M31.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene on the 960×540 canvas, from «what is this number» to hands-on bit toggles that make the network/host split tangible.
- **Tasks:**
  - Storyboard five exclusive steps (8–14 s each; Arabic titles + narrations in `src/content/networking/steps/ip-address.ar.ts`):
    1. «ما هو عنوان الـIP؟» — laptop and router glyphs; the address chip 192.168.1.10 materializes above the laptop.
    2. «أربع ثُمانيات» — the chip splits into four octet cards 192 · 168 · 1 · 10, each labeled 0–255.
    3. «النظام الثنائي» — the 10 octet expands into eight bit cells 00001010; a readout sums the lit bits (128+8=10).
    4. «أين تنتهي الشبكة؟» — the mask bar 255.255.255.0 slides under the address; network bits tint blue, host bits coral; the network chip reads 192.168.1.0.
    5. «جرّب بنفسك» — clickable bit cells: host-bit toggles change only the host readout; a network-bit toggle moves the address into a new network, updating both chips.
  - Build `src/components/animations/networking/ip-address-scene.tsx` with exclusive step blocks (one step's DOM at a time); register in `src/components/animations/registry.tsx`.
  - Render readouts (binary sum, network address) from the same React state as the SVG — never duplicated strings.
  - Position bit cells by explicit index arithmetic — no `charCodeAt` layout math.
- **Resources:**
  - Motion — https://motion.dev/docs — step transitions and readout springs
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one idea per step
- **Acceptance criteria:**
  - [ ] Five steps render exclusively; nothing from step N lingers into step N+1
  - [ ] Every moving element is named and semantic (OctetCard, BitCell, MaskBar, AddressChip) — no decorative particles
  - [ ] Labels horizontal, ≥12 px, mono for Latin tokens, legible in both themes

**Sub-milestone M31.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: a 32-bit register whose network and host halves breathe in alternating phases beneath a sweeping read cursor.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/ip-address-loop.tsx`: `BitRegister` (four octet groups of eight cells), `SweepCursor` traveling cell to cell, `NetworkHalf` / `HostHalf` tints alternating with labels «جزء الشبكة» / «جزء المضيف», and the `AddressChip` above.
  - Pure SMIL, 12 s cycle: clamped keyTimes spanning [0,1]; phase fades ~3% of the cycle; every animated attribute carries its own repeat.
  - Arabic labels inline in the LTR SVG; colors via CSS variables only; author the `loopDescription` naming the four elements.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — monotonic clamped lists
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Seamless 12 s cycle (first frame equals last) with zero JavaScript per frame
  - [ ] All four named elements semantic — deleting any one removes meaning

**Sub-milestone M31.4 — Precision and integration pass**
- **What:** The audit and integration sweep that makes this concept shippable — and sets the Phase C standard.
- **Tasks:**
  - Run the deterministic bounds audit (every visible SVG element inside the 960×540 stage at first and last step, 2 px tolerance) and text-overlap audit (pairwise text bboxes >5×5 px fail), in Arabic and English.
  - Wire camera and orbit (M24) for both modes; camera resets on mode change as a render-time adjustment.
  - Verify both themes, mobile 390 px, and `prefers-reduced-motion` (guided holds its start frame; ambient shows a paused frame).
  - Failure-mode sweep: motion stays on named cells and wires; no glyph crosses a device body or the stage edge.
- **Resources:**
  - Playwright — https://playwright.dev — headless audit runner
  - axe-core — https://github.com/dequelabs/axe-core — overlay accessibility scan
- **Acceptance criteria:**
  - [ ] Bounds audit 0 violations and text-overlap audit 0 violations (AR + EN, first + last step)
  - [ ] No joint-stab analog: no element passes through a device glyph or the stage border
  - [ ] Every label horizontal, ≥12 px, contrast ≥4.5:1 in Paper and Terminal
  - [ ] Every moving element maps to a named concept — decorative motion deleted

**Sub-milestone M31.5 — Quiz and deep-dive wiring**
- **What:** The concept's question bank and final wiring: glossary links, AI tutor context, and prev/next navigation.
- **Tasks:**
  - Author `src/content/quizzes/ip-address.ts` (6 questions): 4 MCQ (bit count; octet range; what a 255.255.255.0 mask fixes; same-network judgment for 192.168.1.x), 1 ordering (decimal → binary → mask → network address), 1 matching (Octet / Mask / Host ↔ definitions).
  - Wire key-term chips to glossary anchors; include overview, analogy, keyTerms, and current step narration in the AI tutor payload.
  - Verify navigation: previous disabled (first concept), next resolves to `dns` through the registry once M32 ships — never hardcoded.
  - Update the AGENTS.md progress ledger row for M31.
- **Resources:**
  - Vitest — https://vitest.dev — question bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; a ≥70% run marks the concept seen
  - [ ] AI tutor answers reuse the concept's own terminology (Arabic spot-check)
  - [ ] Deep link `/networking/ip-address?mode=guided` cold-loads correctly

**Milestone exit gate:** `ip-address` ships end-to-end — content, guided scene, ambient loop, green audits in both languages and themes, working quiz, glossary links, tutor payload — and becomes the reference implementation for M32–M45.

---

#### Milestone M32 — نظام أسماء النطاقات DNS (Domain Name System)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M31

DNS is the first concept where protocol causality can be lied about. The tempting animation runs four conversations in parallel; the truth is a strictly chained relay — a question moves one hop, and only its arrival frees the answer to depart. This milestone ships `dns` with a causally exact resolution chain (responses depart when requests arrive, verified by DOM time-series sampling), plus full content, an ambient relay loop, the precision pass, and its quiz.

**Sub-milestone M32.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `dns`, minutes 8, difficulty متوسط.
- **Tasks:**
  - Author `src/content/networking/dns.ar.ts` (+ `.en.ts`): title «نظام أسماء النطاقات (DNS)», tagline «ترجمة الأسماء إلى أرقام خلف كل زيارة لموقع».
  - Overview: (1) humans remember names while computers route numbers — DNS is the translation layer; (2) the recursive chain stub → resolver → root → TLD → authoritative, with caching; (3) record types and TTL — why answers expire.
  - Analogy: «خدمة الدليل الهاتفي: لا تحفظ الأرقام، تسأل الموظف فيجيبك وتتذكر الجواب قليلًا». keyTerms: المُحلِّل (Resolver), الخادم الجذري (Root Server), خادم النطاق الأعلى (TLD Server), الخادم المرجعي (Authoritative Server), سجل A (A Record), مدة البقاء (TTL).
  - realWorld: public resolvers 8.8.8.8 and 1.1.1.1; the 13 root identities; why changes take time to propagate.
  - Register the six keyTerms in the networking glossary file.
- **Resources:**
  - ByteByteGo — https://bytebytego.com — resolution-chain explanation structure
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; chain roles named consistently with the scene labels
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M32.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene walking the full recursive resolution of `example.com` to `93.184.216.34`, causally chained.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/dns.ar.ts`):
    1. «لماذا لا نحفظ الأرقام؟» — a learner types example.com; the browser holds a name but needs 93.184.216.34; that gap is the scene's question.
    2. «المُحلِّل المحلي يطرح السؤال» — the stub resolver sends a green QUERY packet labeled «استعلام: example.com» to the recursive resolver.
    3. «الجذر يرشد إلى .com» — resolver to root; the root's referral departs exactly on arrival: «اسأل خوادم .com» (amber ANSWER packet).
    4. «الخادم المرجعي يجيب» — the TLD refers to the authoritative server, which answers the A record «example.com = 93.184.216.34».
    5. «الإجابة تعود وتُحفَظ» — the answer relays back resolver → laptop; a cache chip appears with «TTL 3600»; a recap strip lists the chain.
  - Build `src/components/animations/networking/dns-scene.tsx` using the Exchange primitive (shared-clock choreography: message N+1 departs when N arrives); register in the scene registry.
  - Query packets green, answer packets amber, both via CSS variables; readouts show the current hop and chain progress.
- **Resources:**
  - Motion — https://motion.dev/docs — keyframe-window choreography for exchanges
  - GSAP — https://gsap.com — optional timeline alternative for the shared clock
- **Acceptance criteria:**
  - [ ] DOM time-series sampling proves no reply departs before its request arrives — the causality audit
  - [ ] Referrals and answers labeled with record types (NS referral, A record)
  - [ ] Exclusive step blocks; every moving element named (QueryPacket, AnswerPacket, CacheChip); no decorative particles

**Sub-milestone M32.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the full relay chain with the answer returning home, forever.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/dns-loop.tsx`: five nodes (client, resolver, root, TLD, authoritative) joined by named wire segments.
  - `QueryPacket` (green, «استعلام») travels client → resolver → root; a `ReferralPacket` returns; the TLD leg follows; `AnswerPacket` (amber, «A 93.184.216.34») returns the whole chain to the client.
  - Phase labels light per leg via `Timed` groups; 14 s cycle; clamped keyTimes; ~3% end fades; per-attribute repeat.
  - Arabic labels inline; author the loop description naming the packets and the chain.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — clamped travel windows
  - W3C — https://www.w3.org — SMIL sequencing
- **Acceptance criteria:**
  - [ ] Chain order never breaks — arrivals visibly precede departures every cycle
  - [ ] All packets ride named wires; nothing floats free; AR labels inline

**Sub-milestone M32.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `dns` in both languages, themes, and viewports.
- **Tasks:**
  - Run bounds and text-overlap audits at first and last step (AR + EN); server names such as «الخادم المرجعي» are wide — verify label widths explicitly.
  - Wire camera and orbit; verify reset on mode change, mobile 390 px, and reduced motion.
  - Re-run the causality check at 0.5× player speed — timing ratios must survive speed changes.
- **Resources:**
  - Playwright — https://playwright.dev — audits and time-series sampling
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations, AR + EN, first and last step
  - [ ] No packet glyph crosses a server body; labels never rotate with the scene
  - [ ] Causality holds at 1× and 0.5× speed

**Sub-milestone M32.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `dns`.
- **Tasks:**
  - Author `src/content/quizzes/dns.ts` (6 questions): 4 MCQ (the chain order; who holds the final A record; what TTL means; what a referral is), 1 ordering (the full resolution sequence), 1 matching (server ↔ role).
  - Wire key-term chips to glossary anchors; extend the AI tutor payload with the chain and current step.
  - Verify prev/next: previous `ip-address`, next `ports` (registry-driven). Update the AGENTS.md ledger row for M32.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; quiz completion marks seen at ≥70%
  - [ ] Deep link `/networking/dns?mode=loop` cold-loads into the loop

**Milestone exit gate:** `dns` ships with a causally exact resolution chain, green deterministic audits in AR and EN, its ambient relay loop, quiz, and full wiring — the platform's protocol-causality reference scene.

---

#### Milestone M33 — المنافذ (Ports)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M32

One machine, one address, dozens of simultaneous conversations. Ports let a server multiplex HTTP, SSH, and mail over a single IP — and the door metaphor makes it almost intuitive when the animation is honest about port numbers, source/destination pairs, and closed doors. This milestone ships `ports` with full Arabic content, the guided door-knocking scene, the ambient lanes loop, the precision pass, and its quiz.

**Sub-milestone M33.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `ports`, minutes 6, difficulty مبتدئ.
- **Tasks:**
  - Author `src/content/networking/ports.ar.ts` (+ `.en.ts`): title «المنافذ (Ports)», tagline «أبواب مرقّمة تفتح الخدمة الصحيحة».
  - Overview: (1) an address reaches a machine, a port reaches a program; (2) 16-bit numbers, well-known ports (80, 443, 22, 25, 53), ephemeral source ports; (3) the socket as an IP:port pair, multiplexing one wire.
  - Analogy: «مبنى واحد برقم واحد، وكل شقة لها جرسها — تطرق الباب الصحيح فتصل إلى الخدمة الصحيحة». keyTerms: رقم المنفذ (Port Number), المنافذ المعروفة (Well-Known Ports), منفذ مصدر عابر (Ephemeral Port), المقبس (Socket).
  - realWorld: 443 as the HTTPS default; firewalls reading ports; the 65535 ceiling.
  - Register the four keyTerms in the glossary.
- **Resources:**
  - MDN — https://developer.mozilla.org — port semantics reference
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; port numbers quoted match the scene exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M33.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the port building, the knocking packets, and the closed door that teaches as much as the open ones.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/ports.ar.ts`):
    1. «عنوان واحد، خدمات كثيرة» — a server glyph with one IP chip and three services inside raising hands.
    2. «مبنى المنافذ» — the building rises with numbered doors 80 (HTTP), 443 (HTTPS), 22 (SSH), 25 (SMTP), mono door plates.
    3. «الطرق على الباب الصحيح» — packets carrying destination-port chips arrive; the HTTP packet knocks 80 and the door glows open; SSH takes 22.
    4. «المصدر والوجهة» — packet zoom: src 51000 / dst 443 chips; the reply swaps them; per-service lanes color the shared wire — multiplexing made visible.
    5. «الباب المغلق» — a packet knocks 8080: a gray door, no answer, chip «لا خدمة هنا»; a well-known ports summary strip closes the step.
  - Build `src/components/animations/networking/ports-scene.tsx`; doors open via scale and opacity — never rotating through the facade; packets stop at the door plane.
  - Readouts: the door-state map (open/closed per port) and active lane list, state-synced with the SVG.
- **Resources:**
  - Motion — https://motion.dev/docs — door and packet transitions
  - Brilliant — https://brilliant.org — multiplexing intuition
- **Acceptance criteria:**
  - [ ] Five exclusive steps; door numbers legible mono ≥12 px in both themes
  - [ ] Every moving element named (Packet, DoorGlow, Lane); no packet passes through a wall or device
  - [ ] Readouts match the SVG state at every frame

**Sub-milestone M33.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: door-knocking lanes running forever.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/ports-loop.tsx`: the `PortsBuilding` with four doors; `LaneFlow` dot streams labeled 80 / 443 / 22 / 25 riding named lanes into matching doors; `DoorGlow` opacity windows on arrival.
  - One `ClosedKnock` dot periodically bounces off a gray 8080 door and fades — the miss is part of the lesson.
  - 10 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loop description.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — windowed travel
  - W3C — https://www.w3.org — SMIL timing
- **Acceptance criteria:**
  - [ ] Lanes never cross door plates; every lane maps to a named service
  - [ ] Zero decorative particles; the bounce is labeled, not ornamental

**Sub-milestone M33.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `ports`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); lane labels at 480 px are the risk — verify explicitly.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Check door numbers never collide with lane endpoints across the whole cycle.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No glyph stabs through the building; all labels horizontal and readable
  - [ ] Every moving element semantic — lane dots are packets, not confetti

**Sub-milestone M33.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `ports`.
- **Tasks:**
  - Author `src/content/quizzes/ports.ts` (6 questions): 4 MCQ (the HTTPS port; what an ephemeral source port is; what a socket is; which port SSH uses), 1 ordering (a packet's journey from source port to service and back), 1 matching (port ↔ service).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `dns`, next `mac-address`).
  - Update the AGENTS.md ledger row for M33.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; quiz completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `ports` ships end-to-end — content, door-knocking guided scene, lanes ambient loop, green audits in both languages and themes, quiz and wiring complete.

---

#### Milestone M34 — عنوان MAC (MAC Address)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M33

The address that never changes and the addresses that change every hop — conflating them is the most common beginner error in networking. The scene's per-hop rewriting table makes the truth visible: MAC pairs swap at every router while the IP pair rides untouched end to end. This milestone ships `mac-address` with full content, the guided rewriting scene, the tag-swap ambient loop, the precision pass, and its quiz.

**Sub-milestone M34.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `mac-address`, minutes 6, difficulty مبتدئ.
- **Tasks:**
  - Author `src/content/networking/mac-address.ar.ts` (+ `.en.ts`): title «عنوان MAC», tagline «بطاقة هوية لا تفارق جهازك».
  - Overview: (1) burned into the NIC at manufacture — 48 bits in hex; (2) the OUI vendor prefix plus the device serial; (3) link-local scope versus IP's end-to-end scope, and per-hop rewrites.
  - Analogy: «MAC بطاقتك الشخصية، وIP عنوان إقامتك الحالي — البطاقة ثابتة والعنوان يتغيّر مع كل سفر». keyTerms: بطاقة الشبكة (NIC), معرّف المؤسسة الفريد (OUI), الإطار (Frame), القفزة (Hop).
  - realWorld: public OUI lookup databases; Wi-Fi MAC randomization for privacy; switches learning MAC tables.
  - Register the four keyTerms in the glossary.
- **Resources:**
  - MDN — https://developer.mozilla.org — NIC and frame facts
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; colon-separated hex formatting matches the scene
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M34.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: from the burned-in identity to the live rewriting table proving MACs change and IPs do not.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/mac-address.ar.ts`):
    1. «بطاقة هوية لا تتغيّر» — the laptop reveals its NIC glyph; the MAC 3C:5A:B4:9F:12:7E is stamped «من المصنع».
    2. «قسما العنوان» — the highlight splits: OUI 3C:5A:B4 resolves to a vendor chip, serial 9F:12:7E labeled «رقم الجهاز»; a 48-bit note appears.
    3. «القفزة الأولى» — laptop to router: the frame carries src MAC = laptop, dst MAC = router; beneath it the IP chips 192.168.1.10 → 8.8.8.8 stay lit.
    4. «إعادة الكتابة عند كل قفزة» — router to server: the MAC pair swaps; the rewriting table (hop / src MAC / dst MAC / IP pair) fills live — MAC rows change per hop while the IP row holds «ثابت».
    5. «بطاقة لكل رحلة قصيرة» — summary: MAC carries a frame across one link, IP carries the journey; a switch glyph forwards by MAC.
  - Build `src/components/animations/networking/mac-address-scene.tsx`; the rewrite happens at the router after arrival — labeled «تُعاد الكتابة هنا» — never mid-flight.
  - Readouts: rewriting table rows state-synced with the animation.
- **Resources:**
  - Motion — https://motion.dev/docs — table row entrances and highlights
  - ByteByteGo — https://bytebytego.com — per-hop addressing explanation structure
- **Acceptance criteria:**
  - [ ] Causality holds: the MAC swap occurs at the router, after arrival, in every play
  - [ ] Exclusive steps; every moving element named (Frame, MacTag, IpTag, TableRow)
  - [ ] Hex tags render mono LTR inside RTL labels without reordering

**Sub-milestone M34.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: a frame hopping device to device, swapping its MAC tags while the IP tag stays lit.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/mac-address-loop.tsx`: laptop, router, and server in a row, joined by wires.
  - The `Frame` carries two stacked tags — MAC pair on top, IP pair below; `TagSwap` opacity windows flash the MAC pair as the frame crosses the router while the IP tag stays lit.
  - `OuiPulse` breathes on the first three hex pairs of the laptop's address beside a vendor chip.
  - 9 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loop description.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — swap windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The swap flash lands exactly on the router crossing, every cycle
  - [ ] All motion semantic; zero floating particles

**Sub-milestone M34.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `mac-address`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); hex tags are 17 characters — explicit width checks in the table columns.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify the table row highlight passes contrast in the Terminal theme (the risk case).
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No tag ever overlaps a device glyph or wire label
  - [ ] Labels horizontal, mono tags ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M34.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `mac-address`.
- **Tasks:**
  - Author `src/content/quizzes/mac-address.ts` (6 questions): 4 MCQ (MAC length in bits; what the OUI identifies; which address changes per hop; MAC's scope), 1 matching (address ↔ scope), 1 ordering (a frame's journey with its rewrite point).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `ports`, next `packets`).
  - Update the AGENTS.md ledger row for M34.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `mac-address` ships end-to-end with the rewriting table proven causally correct, audits green in both languages and themes, and quiz plus wiring complete.

---

#### Milestone M35 — الحزم (Packets)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M34

The internet's core trick: no message travels whole. Slicing, numbering, routing independently, losing, retransmitting, reassembling — packets are where reliability is earned, and the scene must tell the retransmission story honestly: a timeout fires before the resend, never after it. This milestone ships `packets` with full content, the guided slice-to-reassemble scene, the multipath ambient loop, the precision pass, and its quiz.

**Sub-milestone M35.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `packets`, minutes 7, difficulty مبتدئ.
- **Tasks:**
  - Author `src/content/networking/packets.ar.ts` (+ `.en.ts`): title «الحزم (Packets)», tagline «تُقطَّع رسالتك وتُرقَّم ثم تُجمع من جديد».
  - Overview: (1) why slice — link limits, fairness, sharing; (2) anatomy — the header carries src, dst, sequence, TTL; the payload carries a piece; (3) independent routing, loss, timeout retransmission, and ordered reassembly.
  - Analogy: «إرسال كتاب مفرّق الصفحات في مظاريف مرقّمة — وإن ضاع مظروف يُعاد إرساله وحده». keyTerms: التقطيع (Segmentation), رأس الحزمة (Header), الرقم التسلسلي (Sequence Number), انتهاء المهلة (Timeout), إعادة الإرسال (Retransmission), إعادة التجميع (Reassembly).
  - realWorld: the 1500-byte MTU; traceroute's TTL trick; reliability differing between TCP and UDP (a Phase 3 teaser).
  - Register the six keyTerms in the glossary.
- **Resources:**
  - ByteByteGo — https://bytebytego.com — packet-switching explanation structure
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; the retransmission story matches the scene beat for beat
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M35.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: slice, dissect, route, lose and resend, reassemble.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/packets.ar.ts`):
    1. «تقطيع الرسالة» — a 3.5 KB message card slices into four numbered packets #1–#4; a chip explains the MTU limit.
    2. «تشريح الحزمة» — packet #2 zooms: header fields (src, dst, seq 2, TTL 64) plus the payload block, every field labeled mono.
    3. «طرق متوازية» — a three-router mesh; #1 and #4 take path A, #2 path B, #3 path C; the TTL readout decrements per hop.
    4. «الفقد وإعادة الإرسال» — #3 drops mid-path (red X, fade); the sender's timeout bar fills to «انتهت المهلة»; only then is #3 retransmitted.
    5. «إعادة التجميع» — receiver slots hold #1 #2 _ #4 with the empty slot pulsing; the retransmitted #3 lands; assembly orders by sequence; «اكتملت الرسالة».
  - Build `src/components/animations/networking/packets-scene.tsx`; the timeout strictly precedes the retransmit — the causality rule.
  - Readouts: receiver slot state, timeout bar, TTL counter — state-synced with the SVG.
- **Resources:**
  - Motion — https://motion.dev/docs — keyframe-window choreography
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — pacing the loss story
- **Acceptance criteria:**
  - [ ] The retransmit departs only after the timeout completes, at every play speed
  - [ ] Exclusive steps; every moving element named (Packet, DropMark, TimeoutBar, Slot)
  - [ ] Header labels mono, horizontal, ≥12 px, both themes

**Sub-milestone M35.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: multipath flow with packet #3 dropping and returning, cycle after cycle.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/packets-loop.tsx`: sender → a two-path mesh → receiver; `PacketDot`s labeled #1–#4 ride the paths.
  - `DropMark` (red X at a named node) kills #3 mid-path; a gap equal to the timeout window holds; the retransmitted #3 re-runs the path; receiver slots fill in order each cycle.
  - 12 s cycle, pure SMIL, clamped keyTimes (start + 0.82 windows clamped to 1), ~3% end fades; Arabic labels inline; author the loop description.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — clamping rule
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The drop-gap-retransmit sequence repeats identically every cycle
  - [ ] Every moving element maps to a packet or a mark — nothing decorative

**Sub-milestone M35.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `packets`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); packet number labels and the DropMark are the collision risks — check explicitly.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify lane paths never intersect label zones across the whole cycle.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No packet dot crosses a router glyph; the drop X never overlaps lane labels
  - [ ] Labels horizontal and readable at 1× zoom in both themes

**Sub-milestone M35.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `packets`.
- **Tasks:**
  - Author `src/content/quizzes/packets.ts` (6 questions): 4 MCQ (what sequence numbers are for; what triggers a retransmit; why messages are sliced; what the header carries), 1 ordering (segment → route → retransmit → reassemble), 1 matching (term ↔ definition).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `mac-address`, next `nat`).
  - Update the AGENTS.md ledger row for M35.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `packets` ships end-to-end — the timeout-precedes-retransmit story proven in the scene, audits green in both languages and themes, ambient loop, quiz, and wiring complete.

#### Milestone M36 — NAT (ترجمة عناوين الشبكة)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M35

NAT is the trick that let the IPv4 internet outlive its address space: one public address serving an entire household, multiplexed by port numbers. It fails to click until learners watch the translation table fill on outbound traffic and get consulted on inbound — and it can easily be lied about, because translation must happen at the router, after arrival. This milestone ships `nat` with the guided translation-table scene, the merge/split ambient loop, the precision pass, and its quiz.

**Sub-milestone M36.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `nat`, minutes 8, difficulty متوسط.
- **Tasks:**
  - Author `src/content/networking/nat.ar.ts` (+ `.en.ts`): title «ترجمة عناوين الشبكة (NAT)», tagline «عنوان عام واحد يخدم بيتًا كاملًا».
  - Overview: (1) private ranges behind one public IP; (2) the translation table — outbound entries and port multiplexing when source ports clash; (3) inbound restore by table lookup and the implicit refusal of unmapped traffic.
  - Analogy: «موظف استقبال العمارة: يرسل بريدك باسم العمارة جميعه، وعندما تعود الردود يوزّعها على الشقق». keyTerms: النطاقات الخاصة (Private Address Ranges), جدول الترجمة (NAT Table), تعدد الإرسال بالمنافذ (Port Multiplexing), الوارد غير المطلوب (Unsolicited Inbound).
  - realWorld: every home router; why peer-to-peer apps need workarounds; carrier-grade NAT on mobile networks.
  - Register the four keyTerms in the glossary.
- **Resources:**
  - ByteByteGo — https://bytebytego.com — NAT explanation structure
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; the table walkthrough matches the scene step for step
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M36.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the translation table filling, the port clash, and the inbound lookup that restores the private address.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/nat.ar.ts`):
    1. «عنوان عام لعائلة» — the home LAN 192.168.1.0/24 (laptop, phone, TV) behind a router holding the single public IP 203.0.113.5.
    2. «الجدول يُبنى: الصادر» — laptop 192.168.1.10:5000 → 198.51.100.7:443; at the router, after arrival, the source is rewritten to 203.0.113.5:5000 and table row 1 appears.
    3. «صدام المنافذ» — the phone also leaves from port 5000; the clash is detected and it is rewritten to 203.0.113.5:5001; row 2 lands; a chip reads «تعدد الإرسال».
    4. «الوارد: البحث في الجدول» — the reply addressed to 203.0.113.5:5000 arrives; the router consults the table (row highlight), restores dst 192.168.1.10:5000, and forwards inside.
    5. «من لا يملك صفًّا يُرفض» — an unsolicited packet to :5010 finds no row and is dropped at the router «لا يوجد صف»; the summary names the implicit shield.
  - Build `src/components/animations/networking/nat-scene.tsx` using the Exchange primitive: translations occur at the router after arrival; replies depart on arrival.
  - Readouts: the five-column NAT table with the active row lit, state-synced with the packets.
- **Resources:**
  - Motion — https://motion.dev/docs — keyframe-window choreography and row highlights
  - GSAP — https://gsap.com — optional shared-clock timeline
- **Acceptance criteria:**
  - [ ] No rewrite ever happens mid-flight — the DOM time-series causality check passes
  - [ ] Exclusive steps; every moving element named (PrivatePkt, PublicPkt, TableRow, DropMark)
  - [ ] Address:port chips render mono LTR inside RTL labels without reordering

**Sub-milestone M36.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: private streams merging into one public stream and splitting back, forever.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/nat-loop.tsx`: three private devices → router → internet server, joined by named wires.
  - Outbound: two `PrivateStream`s (labeled laptop and phone) merge into one `PublicStream`, their tags swapping at the router; inbound: replies split back per the table rows; occasionally a `RejectedKnock` fades at the router with «لا يوجد صف».
  - 13 s cycle, pure SMIL, clamped keyTimes, ~3% end fades, per-attribute repeat; Arabic labels inline; author the loop description.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — clamped windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The merge and split land exactly at the router crossing, every cycle
  - [ ] All motion semantic; the rejected packet is labeled, not decorative

**Sub-milestone M36.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `nat` — the most text-dense scene so far.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); the table columns and port chips are the collision risks — explicit width checks.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify the active-row highlight passes contrast in Terminal (the risk case).
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No chip or row ever overlaps a device glyph or wire label
  - [ ] Labels horizontal, mono chips ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M36.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `nat`.
- **Tasks:**
  - Author `src/content/quizzes/nat.ts` (6 questions): 4 MCQ (what NAT rewrites on outbound; why ports matter; what happens to unmapped inbound; which direction creates table rows), 1 ordering (the outbound translation sequence), 1 matching (term ↔ role).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `packets`, next `dhcp`).
  - Update the AGENTS.md ledger row for M36.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `nat` ships end-to-end with translation causality proven, audits green in both languages and themes, ambient merge/split loop, quiz, and wiring complete.

---

#### Milestone M37 — DHCP (التهيئة الآلية للعناوين)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M36

Plug in a new phone and it simply has an address — that immediacy is DHCP's DORA dance, four messages the learner rehearses here until Discover → Offer → Request → Ack feels like a melody. Broadcast ripples make the invisible half of the protocol visible. This milestone ships `dhcp` with the guided DORA scene, the phased ambient cycle, the precision pass, and its quiz.

**Sub-milestone M37.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `dhcp`, minutes 7, difficulty مبتدئ.
- **Tasks:**
  - Author `src/content/networking/dhcp.ar.ts` (+ `.en.ts`): title «التهيئة الآلية للعناوين (DHCP)», tagline «أربع رسائل ويصبح لجهازك عنوان».
  - Overview: (1) the cold-start problem — a new device holds 0.0.0.0 and cannot speak; (2) DORA — broadcast Discover, Offer, Request, Ack, and why Request is broadcast too; (3) leases, expiry, and renewal.
  - Analogy: «مكتب استقبال الفندق: تناديه فيعرض غرفة، تطلبها فيؤكدها، وتبقى فيها حتى تنتهي الإقامة». keyTerms: البث العام (Broadcast), رسائل DORA (DORA Messages), الإيجار (Lease), التجديد (Renewal).
  - realWorld: the home router usually plays DHCP server; lease durations in hours; address conflicts from stale leases.
  - Register the four keyTerms in the glossary.
- **Resources:**
  - Brilliant — https://brilliant.org — DORA intuition
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; message order and addressing (broadcast vs unicast) technically exact
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M37.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: DORA with broadcast ripples, the lease, and the table.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/dhcp.ar.ts`):
    1. «جهاز جديد بلا عنوان» — a phone joins the Wi-Fi; its address chip is empty «0.0.0.0»; a chip reads «لا يمكنه الكلام بعد».
    2. «الاستكشاف Discover» — the phone broadcasts DHCPDISCOVER (src 0.0.0.0 → dst 255.255.255.255); ripple rings spread to every device; the DHCP server glows.
    3. «العرض Offer» — the server offers «192.168.1.50 · إيجار 24 ساعة» in a unicast packet to the phone.
    4. «الطلب والتأكيد Request + Ack» — the phone broadcasts REQUEST (so other servers withdraw); the server sends ACK; the phone's chip fills 192.168.1.50 with «حصلت على عنوان».
    5. «جدول الإيجارات» — the lease table (MAC / IP / المتبقي) appears; a renewal-at-half-life note lands; a DORA recap strip closes the step.
  - Build `src/components/animations/networking/dhcp-scene.tsx`; DORA letters positioned by explicit index — never `charCodeAt` math (the historic bug this rule comes from).
  - Readouts: the DORA phase indicator, the phone's address chip, and lease table rows, state-synced with the SVG.
- **Resources:**
  - Motion — https://motion.dev/docs — ripple and phase transitions
  - ByteByteGo — https://bytebytego.com — DORA sequence structure
- **Acceptance criteria:**
  - [ ] Discover and Request visibly broadcast (ripples); Offer and Ack visibly unicast — every play
  - [ ] Exclusive steps; every moving element named (Ripple, OfferPkt, AckPkt, LeaseRow)
  - [ ] DORA letters positioned by index; no letter ever lands outside the canvas

**Sub-milestone M37.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the phased DORA cycle running forever.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/dhcp-loop.tsx`: phone and server glyphs; four phase windows D → O → R → A with `DoraGlyph` letters lighting in order (explicit index positions).
  - Broadcast ripples for D and R; unicast arrows for O and A; a final phase fills the address chip and adds a lease row before the reset.
  - 11 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loop description.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — phase windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The D→O→R→A order never breaks across cycles
  - [ ] Ripples carry the «بث عام» label so they read as broadcast, not decoration

**Sub-milestone M37.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `dhcp`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); ripple radii must stay inside the canvas and clear all labels.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify DORA letters ≥14 px and never collide with glyphs at any phase.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] Ripples never clip the stage edge or swallow a label
  - [ ] Labels horizontal, readable, contrast ≥4.5:1 in both themes

**Sub-milestone M37.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `dhcp`.
- **Tasks:**
  - Author `src/content/quizzes/dhcp.ts` (6 questions): 4 MCQ (the first message of DORA; why Request is broadcast; what a lease is; who can act as DHCP server), 1 ordering (DORA), 1 matching (message ↔ role).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `nat`, next `osi`).
  - Update the AGENTS.md ledger row for M37.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `dhcp` ships end-to-end — DORA phases exact, ripples labeled as broadcast, audits green in both languages and themes, ambient cycle, quiz, and wiring complete.

---

#### Milestone M38 — نموذج OSI (OSI Model)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M37

The seven-layer stack is either the most useful map in networking or the most memorized-and-forgotten list, depending entirely on whether the learner sees encapsulation actually happen. This scene builds the stack, then walks a message down the layers — each one adding its envelope — and unwraps it on the far side; the envelopes do the teaching. This milestone ships `osi` with full content, the guided encapsulation scene, the U-journey ambient loop, the precision pass, and its quiz.

**Sub-milestone M38.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `osi`, minutes 9, difficulty متوسط.
- **Tasks:**
  - Author `src/content/networking/osi.ar.ts` (+ `.en.ts`): title «نموذج OSI (OSI Model)», tagline «سبع طبقات تغلّف رسالتك مرّتين».
  - Overview: (1) why layers — division of labor and interoperability; (2) each layer's job with an example protocol (Ethernet, IP, TCP, HTTP); (3) encapsulation and decapsulation, and the PDU name of every layer.
  - Analogy: «خطاب يمرّ على أقسام شركة شحن: كل قسم يضيف غلافه وعنوانه، وفي جهة الاستلام تُنزع الأغلفة واحدًا واحدًا». keyTerms: الطبقات (Layers), التغليف (Encapsulation), فك التغليف (Decapsulation), وحدة بيانات البروتوكول (PDU).
  - realWorld: TCP/IP's four layers versus OSI's seven; debugging by layer; the "layer 8" joke.
  - Register the four keyTerms in the glossary.
- **Resources:**
  - Brilliant — https://brilliant.org — layering pedagogy
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — layer-name renderings
- **Acceptance criteria:**
  - [ ] Content model complete; Arabic layer names identical to the scene's stack labels
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M38.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: build the stack, tour the layers, encapsulate down, decapsulate up, name the PDUs.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/osi.ar.ts`):
    1. «سبع طبقات» — the stack builds bottom-up; layer cards 1 الفيزيائية through 7 التطبيق slide in with a 40 ms stagger; numbers in circles.
    2. «ماذا تفعل كل طبقة؟» — a cursor walks the stack; each layer highlights with a one-line role plus a protocol chip (Ethernet, IP, TCP, HTTP).
    3. «التغليف Encapsulation» — sender side: the data chip descends; L4 adds a header (segment), L3 another (packet), L2 another (frame) — nested colored envelopes grow.
    4. «فك التغليف Decapsulation» — receiver side: the frame ascends; headers peel off one per layer; the data chip emerges at L7.
    5. «وحدة كل طبقة PDU» — bracket readouts map layers to PDU names: بتّات (1), إطارات (2), حزم (3), مقاطع (4), بيانات (5–7).
  - Build `src/components/animations/networking/osi-scene.tsx`; nested envelopes as grouped rects whose growth is transform-only; PDU brackets horizontal always.
  - Readouts: current layer, current PDU name, nesting depth — state-synced.
- **Resources:**
  - Motion — https://motion.dev/docs — stagger and nested-group transitions
  - Manim — https://www.manim.community — study reference for math-clean nesting visuals
- **Acceptance criteria:**
  - [ ] Envelope nesting never clips the stage at maximum depth; growth is transform/opacity only
  - [ ] Exclusive steps; every moving element named (LayerCard, DataChip, HeaderShell, PduBracket)
  - [ ] Layer labels horizontal, ≥12 px, both themes; Arabic names never truncated

**Sub-milestone M38.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the U-journey — down the sender stack gaining shells, across the wire, up the receiver stack shedding them.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/osi-loop.tsx`: two seven-layer stacks facing each other across a wire.
  - The `DataDot` descends the sender stack gaining shells (nested rounded rects, one color per layer), crosses the wire at the bottom as pulsing bits, then ascends the receiver stack shedding shells; the PDU label swaps per layer.
  - 14 s cycle, pure SMIL, clamped keyTimes, ~3% end fades, per-attribute repeat; Arabic labels inline; author the loop description.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — travel windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Shell count matches layer depth at every point of the journey, every cycle
  - [ ] All motion semantic — the shells are headers, the dot is data; nothing floats free

**Sub-milestone M38.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `osi` — the densest label canvas in Phase C so far.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); the seven Arabic layer names are long — card widths checked explicitly at both stacks.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify PDU brackets never intersect layer cards at any depth.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No envelope ever stabs past a layer card or the stage edge
  - [ ] Labels horizontal and readable; contrast ≥4.5:1 in both themes

**Sub-milestone M38.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `osi`.
- **Tasks:**
  - Author `src/content/quizzes/osi.ts` (6 questions): 4 MCQ (the layer count; which layer routes; the PDU at layer 2; which layer TCP belongs to), 1 ordering (the encapsulation order), 1 matching (layer ↔ role).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `dhcp`, next `subnetting`).
  - Update the AGENTS.md ledger row for M38.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `osi` ships end-to-end — the encapsulation/decapsulation journey rendered truthfully, audits green in both languages and themes, ambient U-journey, quiz, and wiring complete.

---

#### Milestone M39 — تقسيم الشبكات (Subnetting)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M38

Subnetting is pure binary courage: borrow bits from the host side, run an AND, and one network becomes four. Learners fear it because the math is invisible; this scene makes every bit operation literal — operands light up, result bits drop in, ranges split before the learner's eyes. This milestone ships `subnetting`, the most math-precise scene in the module, with full content, guided AND animation, the split-phases ambient loop, the precision pass, and its quiz.

**Sub-milestone M39.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `subnetting`, minutes 10, difficulty متقدم.
- **Tasks:**
  - Author `src/content/networking/subnetting.ar.ts` (+ `.en.ts`): title «تقسيم الشبكات (Subnetting)», tagline «استعر بتات من المضيف تُولَد شبكات جديدة».
  - Overview: (1) why divide — broadcast noise, security, order; (2) borrowing bits, the new mask, and the binary AND that computes the network address; (3) ranges, network and broadcast addresses, and usable host counts of 2^n − 2.
  - Analogy: «تقسيم حيّ سكني ضخم إلى أحياء أصغر مرقّمة — البريد أسرع والضجيج أقل». keyTerms: استعارة البتات (Bit Borrowing), قناع الشبكة الفرعية (Subnet Mask), عملية AND الثنائية (Binary AND), عنوان الشبكة (Network Address), عنوان البث (Broadcast Address).
  - realWorld: the /24 → /26 office split; variable-length masks; subnets inside cloud VPCs.
  - Register the five keyTerms in the glossary.
- **Resources:**
  - Brilliant — https://brilliant.org — binary arithmetic teaching patterns
  - Manim — https://www.manim.community — study reference for math-precise bit animation
- **Acceptance criteria:**
  - [ ] Content model complete; every number in the text matches the scene's worked example
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M39.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: congestion, borrowing, the AND, the split, the quick math.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/subnetting.ar.ts`):
    1. «شبكة مزدحمة» — a /24 block with a 254-dot host grid; a chip reads «شبكة واحدة تخدم الجميع».
    2. «استعارة بتات» — under mask 255.255.255.0, two bits slide from the host field into the network field; the mask readout becomes 255.255.255.192 «/26».
    3. «عملية AND الثنائية» — the binary panel: 10000010 (130) AND 11000000 (192) → 10000000 (128); bit pairs highlight top to bottom as result bits drop in; the result reads 192.168.1.128.
    4. «أربع شبكات» — the address bar splits into four colored /26 blocks with ranges .0–.63, .64–.127, .128–.191, .192–.255; a count shows 62 usable hosts each.
    5. «حساب سريع» — formula cards: 2^borrowed subnets and 2^hostBits − 2 hosts; applying /27 updates the readout live.
  - Build `src/components/animations/networking/subnetting-scene.tsx`; the AND panel positioned by explicit index rows; every bit cell a named element.
  - Readouts: mask bits, AND operands and result, the range table — state-synced with the SVG.
- **Resources:**
  - Motion — https://motion.dev/docs — bit-cell and split transitions
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — pacing the arithmetic
- **Acceptance criteria:**
  - [ ] The AND result is bit-for-bit correct in every play; result bits appear only after their operands highlight
  - [ ] Exclusive steps; every moving element named (BitCell, MaskCursor, SubnetBlock, FormulaCard)
  - [ ] Operand and result rows never collide — explicit index layout, verified by audit

**Sub-milestone M39.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the /24 bar splitting into /26 blocks in repeating phases.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/subnetting-loop.tsx`: a 256-slot address bar as the stage centerpiece.
  - Phases: the unified /24 bar (one color) → `MaskCursor` sweeps the division point → the bar splits into four colored /26 blocks with range labels → blocks pulse in sequence with «62 مضيفًا» → reset.
  - 12 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loop description.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — phase windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The split boundaries land exactly at the quarter marks, every cycle
  - [ ] All motion semantic — the cursor is the mask, the blocks are subnets; no decorative geometry

**Sub-milestone M39.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `subnetting` — dense digits, tight rows.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); the AND panel's dense rows are the top collision risk.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify digit grouping in mono and Western digits throughout, including inside Arabic sentences.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No bit cell or block label ever clips or crosses another element
  - [ ] Labels horizontal, mono digits ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M39.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `subnetting`.
- **Tasks:**
  - Author `src/content/quizzes/subnetting.ts` (6 questions): 4 MCQ (subnet count for /26; usable hosts per /26; the network address of a given address under /26; the mask for /27), 1 ordering (the AND computation steps), 1 matching (term ↔ definition).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `osi`, next `router-switch`).
  - Update the AGENTS.md ledger row for M39.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; every numeric answer verified by unit test
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `subnetting` ships end-to-end with bit-exact AND animation, audits green in both languages and themes, ambient split loop, quiz, and wiring complete.

---

#### Milestone M40 — الموجِّه مقابل المبدِّل (Router vs Switch)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M39

Two boxes, two tables, two vocabularies. The switch learns where MAC addresses live; the router looks up where networks live — longest prefix first. Shown side by side, the scene resolves the classic beginner muddle, and the routing half rehearses the exact lookup behavior real routers perform. This milestone ships `router-switch`, closing the second phase of the Networking module.

**Sub-milestone M40.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `router-switch`, minutes 8, difficulty متوسط.
- **Tasks:**
  - Author `src/content/networking/router-switch.ar.ts` (+ `.en.ts`): title «الموجِّه مقابل المبدِّل (Router vs Switch)», tagline «جدولان مختلفان لسؤالين مختلفين».
  - Overview: (1) the switch — frames, MAC learning, flooding unknowns, LAN scope; (2) the router — packets, the routing table, longest-prefix match, forwarding out an interface; (3) when traffic crosses from one world into the other.
  - Analogy: «موظف البريد الداخلي يعرف كل المكاتب في المبنى — وشركة الشحن تنقل الطرود بين المدن». keyTerms: تعلّم العناوين (MAC Learning), الإغراق (Flooding), جدول التوجيه (Routing Table), أطول تطابق بادئة (Longest-Prefix Match), الواجهة (Interface).
  - realWorld: home combo devices doing both jobs; traceroute exposing router hops; switches forwarding at wire speed.
  - Register the five keyTerms in the glossary.
- **Resources:**
  - ByteByteGo — https://bytebytego.com — switch-vs-router comparison structure
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; table columns in the text match the scene's tables exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M40.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: a split screen where the switch learns and the router looks up.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/router-switch.ar.ts`):
    1. «جهازان، وظيفتان» — the split stage: المبدِّل inside one LAN, الموجِّه between two networks; a chip asks where each belongs.
    2. «المبدِّل يتعلّم» — frames arrive at switch ports; the MAC table fills port ↔ MAC; an unknown destination floods all ports «إغراق», a known one unicasts to a single port.
    3. «الموجِّه يبحث» — the routing table shows 10.0.0.0/8, 10.1.0.0/16, 10.1.2.0/24, 0.0.0.0/0; a packet to 10.1.2.20 triggers the longest-prefix match — the /24 row wins while the others gray out.
    4. «إعادة التوجيه عبر IF2» — the match forwards out interface IF2; the frame exits the router's second interface with fresh MAC headers, cross-referencing `mac-address`.
    5. «المقارنة النهائية» — the summary table: إطارات/حزم، MAC/IP، داخل الشبكة/بين الشبكات — both tables settle side by side.
  - Build `src/components/animations/networking/router-switch-scene.tsx`; route lookup happens after packet arrival at the router — never mid-flight.
  - Readouts: MAC table rows, routing table match state, and the active interface LED, state-synced with the SVG.
- **Resources:**
  - Motion — https://motion.dev/docs — table row and match-highlight transitions
  - Brilliant — https://brilliant.org — longest-prefix intuition
- **Acceptance criteria:**
  - [ ] The /24 row wins the match in every play; graying makes the comparison legible
  - [ ] Exclusive steps; every moving element named (FrameDot, MacRow, RouteRow, IfPort)
  - [ ] Both tables render their columns without overlap on the 960×540 canvas

**Sub-milestone M40.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the persistent split screen with both tables working.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/router-switch-loop.tsx`: the switch half and the router half run continuously.
  - Left half: `FrameDot`s hit switch ports and `MacRow`s appear in the table; right half: a `RouteScan` — a destination-IP chip walks the rows, the /24 row flashes, and a packet exits IF2.
  - Traffic alternates between the halves so both tables stay alive; 13 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loop description.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — windowed scanning
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The route scan always lands on the /24 row before the IF2 exit, every cycle
  - [ ] All motion semantic — rows are learned entries, dots are frames and packets; nothing decorative

**Sub-milestone M40.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `router-switch` — two tables, one canvas.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); two tables on one stage make column discipline the top risk — explicit column x-positions.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify IF labels and prefix notation render mono LTR inside RTL labels everywhere.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No row, dot, or label crosses the split divider or a device glyph
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M40.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `router-switch`, closing the module's second phase.
- **Tasks:**
  - Author `src/content/quizzes/router-switch.ts` (6 questions): 4 MCQ (what the switch learns; the longest-prefix winner for a given address; what flooding is; which device uses which PDU), 1 ordering (route lookup → match → forward via IF2), 1 matching (device ↔ table, address type, scope).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `subnetting`, next `tcp-udp` once Phase 3 ships — registry-driven).
  - Update the AGENTS.md ledger row for M40.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly; the phase header shows 10 of 15 concepts complete after M40

**Milestone exit gate:** `router-switch` ships end-to-end — split-screen tables truthful, longest-prefix match legible in every play, audits green in both languages and themes, ambient loop, quiz, and wiring complete — closing Phase 2 of the Networking module.

#### Milestone M41 — TCP مقابل UDP (TCP vs UDP)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M40

Opens Phase 3 «النقل والويب» with the transport layer's defining choice: reliability with overhead (TCP) or speed without guarantees (UDP). This is where protocol causality is most temptingly falsified — the honest scene must show a real handshake with real sequence numbers, a loss, a timeout of visible silence, and only then a retransmission. This milestone ships the complete `tcp-udp` concept: Arabic content, the guided scene, the split-screen ambient loop, the precision pass, and its quiz.

**Sub-milestone M41.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `tcp-udp`, minutes 8, difficulty متوسط.
- **Tasks:**
  - Author `src/content/networking/tcp-udp.ar.ts` (+ `.en.ts`): title «TCP مقابل UDP», tagline «موثوقية ببطء أم سرعة بلا ضمانات؟».
  - Overview: (1) the transport layer hands data to the right application (ports, M33) — two philosophies; (2) TCP: connection-oriented, three-way handshake, sequence/acknowledgment numbers, timeout retransmission, in-order delivery; (3) UDP: connectionless datagrams, no handshake, no recovery — and why live voice and games prefer it.
  - Analogy: «البريد المسجَّل مقابل الرسالة الصوتية: الأول يوقّع المستلم ويعيد الإرسال إن ضاعت، والثانية سريعة وإن ضاعت واحدة فالحديث مستمر». keyTerms: المصافحة الثلاثية (Three-Way Handshake), رقم التسلسل (Sequence Number), رقم الإقرار (Acknowledgment Number), إعادة الإرسال (Retransmission), مهلة الانتظار (Timeout), بلا اتصال (Connectionless).
  - realWorld: DNS riding UDP 53; video calls over UDP; HTTP/HTTPS over TCP; QUIC combining both ideas.
  - Register the six keyTerms in `src/content/glossary/entries-networking.ts`.
- **Resources:**
  - ByteByteGo — https://bytebytego.com — TCP-vs-UDP explanation structure
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; every seq/ack number in the text matches the scene exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M41.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: a fork of two philosophies, a numerically true handshake, the loss-and-retransmit choreography, and the UDP contrast.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/tcp-udp.ar.ts`):
    1. «فلسفتان للنقل» — the IP wire splits into two labeled lanes: «موثوق» and «سريع»; the scene's question is set.
    2. «المصافحة الثلاثية» — client and server with state badges that flip CLOSED → SYN_SENT → ESTABLISHED; the Exchange primitive chains SYN seq=1000 → SYN-ACK seq=2000 ack=1001 → ACK ack=2001, each message departing exactly on arrival; a note chip explains «SYN يستهلك رقم تسلسل واحدًا — لذلك جاء الإقرار 1001».
    3. «عندما تسقط حزمة» — segments 1-2-3 ride the TCP lane with seq chips; segment 2 dies at 46% (dropAt=0.46) with a «ضاعت!» mark; the lane falls silent for the labeled gap «مهلة انتظار…» before the retransmit; delivery lands 1-2-3 in order; the retransmission counter ticks to 1.
    4. «UDP: أرسل وانسَ» — the same wire, no handshake badge; datagrams stream freely; one dot fades mid-flight with no retry — the price and the point of UDP for live audio.
    5. «المقارنة النهائية» — comparison table: مصافحة، ترتيب، إعادة إرسال، حمل إضافي، استخدامات — one row lights per narrated cell.
  - Build `src/components/animations/networking/tcp-udp-scene.tsx` on the Exchange primitive (shared clock; timeout gap precedes the resend); register in the scene registry.
  - State badges and the retransmission counter are state-synced readouts — one source of truth with the SVG.
  - seq/ack chips render Latin mono LTR inside RTL labels; no packet glyph ever crosses a device body.
- **Resources:**
  - Motion — https://motion.dev/docs — keyframe windows for chained exchanges
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one idea per step
- **Acceptance criteria:**
  - [ ] DOM time-series sampling proves causality: no ACK departs before its data arrives; the timeout silence is visibly ≥ 0.8 s before the retransmit
  - [ ] Exclusive steps; every moving element named (SynMsg, DataSeg, LostSeg, TimeoutGap, Datagram) — no decorative particles
  - [ ] State badges and counter match the SVG at every frame; chips mono ≥12 px in both themes

**Sub-milestone M41.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: a permanent split screen — TCP's handshake-plus-recovery above, UDP's fire-and-forget below.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/tcp-udp-loop.tsx`: upper half a compact client-server pair, lower half a streaming source.
  - Upper: `HandshakeChips` SYN → SYN-ACK → ACK light in sequence; three `DataDots` cross — the second dies mid-wire, a labeled `TimeoutGap` holds the silence, the resend completes 1-2-3.
  - Lower: `StreamDots` flow continuously (negative-delay staggering); one fades at the same loss point every cycle with a «بلا إعادة إرسال» chip — the unrecovered loss is the lesson.
  - 12 s cycle, pure SMIL, clamped keyTimes spanning [0,1], ~3% end fades, per-attribute repeat; Arabic labels inline; author the loopDescription naming both stories.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — clamped travel windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Seamless 12 s cycle (first frame equals last); zero JavaScript per frame
  - [ ] Every moving element maps to a named protocol behavior; deleting any one removes meaning

**Sub-milestone M41.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `tcp-udp` — the most choreographed scene of Phase 3.
- **Tasks:**
  - Run bounds and text-overlap audits at first and last step, AR + EN; seq/ack chips are the collision risk — explicit width checks.
  - Wire camera and orbit (M24) with the reset law; verify mobile 390 px, both themes, and `prefers-reduced-motion` (guided holds a step frame; ambient shows a composed static frame).
  - Re-run the causality time-series at 0.5× player speed — timing ratios must survive speed changes.
  - Failure-mode sweep: no glyph crosses a device body; the timeout gap stays labeled — silence with meaning.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits and time-series sampling
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations, AR + EN, first and last step
  - [ ] No element stabs through a device glyph; labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes
  - [ ] Causality holds at 1× and 0.5×; the loss mark, gap, and resend appear in that order every play

**Sub-milestone M41.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `tcp-udp`.
- **Tasks:**
  - Author `src/content/quizzes/tcp-udp.ts` (6 questions): 4 MCQ (which protocol handshakes; what ack=1001 in the SYN-ACK acknowledges; what triggers the retransmission; best protocol for live voice), 1 ordering (the three handshake messages), 1 matching (property ↔ protocol: reliable ordered / fire-and-forget / handshake first / minimal overhead).
  - Wire glossary anchors and the AI tutor payload (overview, analogy, keyTerms, current step); verify prev/next (previous `router-switch`, next `http-https`) through the registry; update the AGENTS.md ledger row for M41.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; quiz completion marks seen at ≥70%
  - [ ] Deep link `/networking/tcp-udp?mode=guided` cold-loads correctly

**Milestone exit gate:** `tcp-udp` ships end-to-end — handshake numbers true, loss/timeout/retransmit causally ordered, audits green in both languages and themes, ambient split loop, quiz, and wiring complete.

---

#### Milestone M42 — HTTP/HTTPS
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M41

The web's protocol is a conversation a child could parse — method, path, status — and its danger is equally plain: on plain HTTP everything travels as a postcard. The scene's emotional beat is the eavesdropper reveal, and its resolution is the tunnel. This milestone ships `http-https` with full Arabic content, the request/response anatomy scene with the eavesdropper reveal and tunnel formation, the plain-to-HTTPS ambient loop, the precision pass, and its quiz.

**Sub-milestone M42.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `http-https`, minutes 7, difficulty مبتدئ.
- **Tasks:**
  - Author `src/content/networking/http-https.ar.ts` (+ `.en.ts`): title «HTTP/HTTPS», tagline «لغة الويب — وفوقها قفل التشفير».
  - Overview: (1) HTTP as request/response: method, path, version, headers, body; (2) status code families 2xx/3xx/4xx/5xx with the common codes; (3) plaintext exposure and the fix: HTTP over a TLS tunnel — HTTPS on port 443.
  - Analogy: «HTTP بطاقة بريدية يقرؤها كل موزّع في الطريق، وHTTPS خطاب مختوم لا يفتحه إلا المرسل إليه». keyTerms: الطلب (Request), الاستجابة (Response), رمز الحالة (Status Code), الترويسات (Headers), المتنصت (Eavesdropper), النفق المشفّر (Encrypted Tunnel).
  - realWorld: the padlock icon; browsers forcing https; why typing a password on http coffee-shop wifi is dangerous.
  - Register the six keyTerms in the networking glossary.
- **Resources:**
  - MDN — https://developer.mozilla.org — HTTP message anatomy and status semantics
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; request lines and status codes quoted match the scene exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M42.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: request anatomy, response and status codes, the eavesdropper reveal on plain HTTP, tunnel formation, and the summary equation.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/http-https.ar.ts`):
    1. «تشريح الطلب» — browser → server wire; the request block assembles `GET /articles/robots HTTP/1.1` plus `Host: deepwire.example`, with leader lines labeling الطريقة / المسار / الإصدار.
    2. «الاستجابة ورموز الحالة» — the response returns `200 OK` with a body packet train; family cards light: 200 نجاح، 301 تحويل، 404 غير موجود، 500 خطأ في الخادم.
    3. «المتنصت يرى كل شيء» — an eye glyph sits mid-wire on a plain HTTP lane; a login POST `sara / s3cret!` crosses; the eye's lens renders the request verbatim — «كل شيء مقروء: حتى كلمة المرور».
    4. «النفق المشفّر» — the same POST travels again as tunnel arcs wrap the wire; the lens now shows ciphertext glyphs only — «يقرأ ضجيجًا لا معنى له»; a lock badge appears beside the URL chip.
    5. «HTTPS يساوي HTTP فوق TLS» — the equation card HTTP + TLS = HTTPS; ports 80/443 chips; a hand-off note previews M43's handshake.
  - Build `src/components/animations/networking/http-https-scene.tsx`; request/response as chained Exchange messages; the lens content state-syncs with the wire.
  - Method/path/status chips Latin mono LTR; the eye glyph is named `EyeGlyph` and its lens is a readout, not decoration.
- **Resources:**
  - Motion — https://motion.dev/docs — lens reveal and tunnel-arc transitions
  - ByteByteGo — https://bytebytego.com — request/response framing
- **Acceptance criteria:**
  - [ ] The lens shows the exact request text on plain HTTP and only ciphertext inside the tunnel — verified by DOM readout comparison
  - [ ] Exclusive steps; every moving element named (RequestBlock, ResponseTrain, EyeGlyph, TunnelArc, LockBadge)
  - [ ] Request lines mono ≥12 px, LTR, never reordered by RTL context

**Sub-milestone M42.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: plain HTTP phase with a glowing eavesdropper, then the HTTPS tunnel phase — forever alternating.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/http-https-loop.tsx`: browser and server nodes joined by one wire.
  - Phase A: `PlainPkt` (labeled GET) crosses; `EyeGlyph` glows as it passes; its chip reads «نص مكشوف».
  - Phase B: `TunnelBands` wrap the wire, `LockBadge` closes, `CipherPkt` crosses with ciphertext glyphs; the eye dims — «لا شيء مقروء».
  - 12 s cycle, pure SMIL, clamped keyTimes, ~3% end fades so phase A never ghosts over B; Arabic labels inline; author the loopDescription.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — windowed phases
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Phase transition is clean at every sampled frame — no ghost chips from the prior phase
  - [ ] Both packets and the eye are named semantic elements; nothing floats decoratively

**Sub-milestone M42.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `http-https`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); the request block is text-dense — verify the multi-line block's bbox and the leader-line labels explicitly.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify the eye lens passes contrast in Terminal (dark) — the risk case for a lens panel.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No packet or label crosses a device glyph; all labels horizontal and readable
  - [ ] Every moving element semantic — the eye is the threat, the tunnel is the defense

**Sub-milestone M42.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `http-https`.
- **Tasks:**
  - Author `src/content/quizzes/http-https.ts` (6 questions): 4 MCQ (which request line part names the resource; what 404 means; what the eavesdropper sees on plain HTTP; what HTTPS adds), 1 ordering (request → response → render → tunnel decision), 1 matching (status family ↔ meaning).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `tcp-udp`, next `tls`).
  - Update the AGENTS.md ledger row for M42.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `http-https` ships end-to-end — anatomy labeled, eavesdropper reveal honest, tunnel formation clean, audits green in both languages and themes, quiz and wiring complete.

---

#### Milestone M43 — أمان طبقة النقل (TLS)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M42

Two strangers on a wire anyone can read must agree on a secret — that impossibility is resolved by certificates and clever math, and it decomposes into four clean stages a learner can rehearse: hello, certificate, key exchange, symmetric channel. The lock icon's three states give the scene its progress meter. This milestone ships `tls` with full Arabic content, the handshake scene, the handshake-to-channel ambient loop, the precision pass, and its quiz.

**Sub-milestone M43.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `tls`, minutes 9, difficulty متقدم.
- **Tasks:**
  - Author `src/content/networking/tls.ar.ts` (+ `.en.ts`): title «أمان طبقة النقل (TLS)», tagline «كيف تثقان جهتان لا تعرف أحدهما الأخرى؟».
  - Overview: (1) the problem — agreeing on a secret over a monitored wire; (2) the handshake: ClientHello/ServerHello with cipher suites, the certificate and its CA chain, the key exchange producing a shared session key; (3) why two cryptosystems: asymmetric for trust and agreement, symmetric for fast bulk encryption.
  - Analogy: «الشهادة كالخاتم الرسمي يثبت هوية صاحبه، وبعد التحقق يتفق الطرفان على لغة سرية سريعة يتحدثان بها وحدهما». keyTerms: المصافحة (Handshake), الشهادة الرقمية (Certificate), جهة الإصدار (Certificate Authority), تبادل المفاتيح (Key Exchange), المفتاح المتماثل (Symmetric Key).
  - realWorld: certificate warnings and what they really mean; TLS 1.3's faster handshake; the padlock as a UI contract.
  - Register the five keyTerms in the networking glossary.
- **Resources:**
  - MDN — https://developer.mozilla.org — TLS handshake stage reference
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; stage names match the scene's step titles exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M43.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the four handshake stages with lock-icon states, ending in the fast symmetric channel.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/tls.ar.ts`):
    1. «التحية الأولى: ClientHello» — client proposes cipher suites and a random; the server answers ServerHello — the conversation begins in the open.
    2. «الشهادة: إثبات الهوية» — the server presents its certificate; the CA chain card shows جهة إصدار جذرية → وسيطة → شهادة الموقع; the lock badge shows its half state «جارٍ التحقق» then settles — «الهوية مؤكدة».
    3. «تبادل المفاتيح» — public/private key pair visual: the public key travels openly, the premaster travels locked under it, and each side derives the same session key locally — the chip reads «المفتاح لا يسافر مكشوفًا».
    4. «القناة المتماثلة» — the lock closes; application data streams in labeled encrypted records; an eye glyph at the wire sees ciphertext only.
    5. «لماذا تشفيران مختلفان؟» — the comparison: غير المتماثل (slow, builds trust, handshake only) مقابل المتماثل (fast, bulk traffic) — and a recap rail of the four stages.
  - Build `src/components/animations/networking/tls-scene.tsx`; handshake messages chained via Exchange; the lock badge is the state-synced readout for the whole scene.
  - Cipher-suite and key chips Latin mono; certificate names render LTR islands inside RTL labels.
- **Resources:**
  - Motion — https://motion.dev/docs — lock-state transitions and stage reveals
  - Brilliant — https://brilliant.org — key-exchange intuition
- **Acceptance criteria:**
  - [ ] Lock states progress exactly once per stage (open → half → closed) in every play
  - [ ] Exclusive steps; every moving element named (HelloMsg, CertCard, KeyPair, SessionKey, EncryptedRecord)
  - [ ] The session-key derivation is narrated truthfully: derived at both ends, never transmitted

**Sub-milestone M43.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the handshake compresses into four phase dots, then the symmetric channel flows.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/tls-loop.tsx`: client and server nodes with a `LockBadge` between them.
  - Phase dots light in order — `HelloPulse`, `CertPulse`, `KeyPulse` (mini key glyph) — then the lock closes and `CipherRecords` stream the wire in a fast symmetric rhythm; at cycle end the lock reopens and the handshake replays.
  - 13 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline («المصافحة» then «القناة المتماثلة»); author the loopDescription.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — phase windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The four stages appear in order every cycle; the lock never closes before the key pulse
  - [ ] Every element semantic — pulses are handshake stages, records are encrypted traffic

**Sub-milestone M43.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `tls` — the most stage-dense security scene.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); certificate chain cards and cipher chips are the collision risks — explicit card spacing.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify the half-lock state is visually distinct from open and closed at 100% zoom on 390 px.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No key glyph or card crosses a node glyph; labels horizontal, ≥12 px, contrast ≥4.5:1
  - [ ] Motion stays on named protocol elements; no decorative sparkles around the lock

**Sub-milestone M43.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `tls`.
- **Tasks:**
  - Author `src/content/quizzes/tls.ts` (6 questions): 4 MCQ (what the certificate proves; why asymmetric crypto is used only for the handshake; what the closed padlock indicates; what the CA chain is), 1 ordering (ClientHello → certificate → key exchange → symmetric channel), 1 matching (term ↔ role).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `http-https`, next `firewall`).
  - Update the AGENTS.md ledger row for M43.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `tls` ships end-to-end — four truthful handshake stages, lock-state meter accurate, audits green in both languages and themes, ambient loop, quiz, and wiring complete.

---

#### Milestone M44 — جدار الحماية (Firewall)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M43

The firewall is the first concept in the module whose animation is fundamentally judicial: every packet gets a verdict, and the verdict comes from a table read top-down. First-match semantics and rule shadowing are invisible in prose and obvious the moment a packet watches rows highlight above it. This milestone ships `firewall` with full Arabic content, the rule-table verdict scene, the pass/drop/bounce ambient loop, the precision pass, and its quiz.

**Sub-milestone M44.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `firewall`, minutes 6, difficulty مبتدئ.
- **Tasks:**
  - Author `src/content/networking/firewall.ar.ts` (+ `.en.ts`): title «جدار الحماية (Firewall)», tagline «حارس يقرأ كل حزمة قبل أن تمر».
  - Overview: (1) the wall as a policy checkpoint between a trusted network and the internet; (2) the rule table — evaluated top-down, first match wins, default deny as the safe floor; (3) stateless vs stateful: tracking connections so replies to allowed traffic return without new rules.
  - Analogy: «حارس العمارة بقائمة أسماء: يقرأ من الأعلى إلى الأسفل، وأول سطر يطابق الزائر يقرر مصيره — وما لا يطابق شيئًا لا يدخل». keyTerms: جدول القواعد (Rule Table), أول تطابق (First Match), الرفض الافتراضي (Default Deny), الحالة (Stateful Inspection), الحجب (Shadowing).
  - realWorld: cloud security groups; home router firewalls; why telnet port 23 is blocked everywhere.
  - Register the five keyTerms in the networking glossary.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - ByteByteGo — https://bytebytego.com — firewall policy framing
- **Acceptance criteria:**
  - [ ] Content model complete; rule rows in the text match the scene's table exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M44.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the wall and its gate, the rule table, per-packet verdicts, the rule-order trap, and the stateful upgrade.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/firewall.ar.ts`):
    1. «بوابة الشبكة» — internet traffic streams toward a LAN; a brick wall with a gate rises between them — every packet must pass the verdict.
    2. «جدول القواعد» — the table materializes with columns # / البروتوكول / المنفذ / المصدر / القرار and rows: 1 allow TCP 443 any؛ 2 allow TCP 80 any؛ 3 allow UDP 53 any؛ 4 deny TCP 23 any؛ 5 deny any 203.0.113.66؛ then «افتراضي: رفض».
    3. «قرار لكل حزمة» — packets arrive carrying port chips; a scan highlight walks the rows top-down; the first matching row lights — green packets pass through the gate opening, red ones bounce off the wall and fade with «أُسقطت».
    4. «الترتيب يهم» — a `deny any any` row is dragged above row 1: row 1 turns gray with a «قاعدة محجوبة» chip and allowed packets start dropping; reordering restores — first match is the law.
    5. «جدار واعٍ بالحالة» — a connection-tracking table appears beside the rules: the reply to an allowed outbound request passes without any new rule — «يعرف الجواب لأنه عرف الطلب».
  - Build `src/components/animations/networking/firewall-scene.tsx`; the scan highlight and verdict are state-synced readouts; packets stop at the wall plane — never through it.
  - Port and IP chips Latin mono LTR; rule actions bilingual chips (سماح/إسقاط).
- **Resources:**
  - Motion — https://motion.dev/docs — row-scan highlights and drag-reorder transitions
  - Brilliant — https://brilliant.org — first-match policy intuition
- **Acceptance criteria:**
  - [ ] Every verdict comes from the topmost matching row — verified across all scripted packets in every play
  - [ ] Exclusive steps; every moving element named (Packet, ScanHighlight, GateOpening, BounceMark, ConnTrackRow)
  - [ ] No packet glyph passes through a brick; the wall plane is a hard boundary

**Sub-milestone M44.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: an eternal cadence of pass, drop, and bounce at the wall.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/firewall-loop.tsx`: the compact wall with three numbered rule chips and a gate.
  - `PassDots` (green, port 443) cross through the gate; `DropDots` (red, port 23) bounce off the wall and fade; occasionally a `GrayDot` from a blocked source IP bounces too — each fate labeled by its matching chip.
  - 10 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loopDescription naming the three fates.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — windowed travel and bounce
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Bounces reflect off the wall plane, never tunnel through it, every cycle
  - [ ] All dots carry port chips — every moving element is a packet with a verdict, nothing decorative

**Sub-milestone M44.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `firewall`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); the five-column table is the risk — explicit column x-positions and mono digit widths.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify the grayed «قاعدة محجوبة» state passes contrast in Paper (the risk case).
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] Bounce marks never overlap the rule table or device glyphs
  - [ ] Labels horizontal, chips ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M44.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `firewall`.
- **Tasks:**
  - Author `src/content/quizzes/firewall.ts` (6 questions): 4 MCQ (how the firewall decides per packet; why rule order matters; what default deny means; what stateful inspection adds), 1 ordering (packet arrives → rows scanned → first match → verdict), 1 matching (rule ↔ packet fate).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `tls`, next `vpn`).
  - Update the AGENTS.md ledger row for M44.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `firewall` ships end-to-end — first-match verdicts truthful, rule shadowing demonstrated, audits green in both languages and themes, ambient pass/drop loop, quiz, and wiring complete.

---

#### Milestone M45 — الشبكة الافتراضية الخاصة (VPN)
**Phase:** C — Networking Module · **Track:** Animation · **Depends on:** M44

The module's capstone security concept closes the loop the last four opened: your traffic is readable (M42), encryption fixes that (M43), a gatekeeper filters it (M44) — and a VPN wraps the whole journey in a tunnel that also hides who is traveling. The scene must stay honest about the trade: the destination no longer sees you, but the VPN provider now does. This milestone ships `vpn` and with it completes the Networking module — 15 of 15 concepts.

**Sub-milestone M45.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `vpn`, minutes 7, difficulty متوسط.
- **Tasks:**
  - Author `src/content/networking/vpn.ar.ts` (+ `.en.ts`): title «الشبكة الافتراضية الخاصة (VPN)», tagline «نفق يخفي طريقك وعنوانك».
  - Overview: (1) the exposed path — your IP and plaintext visible to the ISP, the network's eavesdroppers, and the destination; (2) the tunnel — encryption plus encapsulation plus IP masking through a VPN server; (3) the trust shift — the provider now sees what the ISP used to see.
  - Analogy: «ترسل خطابك داخل مظروف مختوم إلى صديق لك في مدينة أخرى، وهو يرسله باسمه — فلا يعرف المرسَل إليه عنوانك أبدًا». keyTerms: النفق (Tunnel), التغليف (Encapsulation), إخفاء العنوان (IP Masking), خادم الـVPN (VPN Server).
  - realWorld: corporate remote access; public-wifi protection; why a VPN is privacy from your ISP, not anonymity from everyone.
  - Register the four keyTerms in the networking glossary.
- **Resources:**
  - ByteByteGo — https://bytebytego.com — VPN tunnel framing
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; the trust-shift caveat appears in overview and quiz
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M45.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the exposed path, the masking, the wrap, the ride through the tunnel, and the unwrap at the exit.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/networking/steps/vpn.ar.ts`):
    1. «المسار المكشوف» — laptop → internet → site directly; eye glyphs at the ISP hop and mid-wire; address chips read the real IP and the plaintext content — «كل شيء مكشوف».
    2. «ماذا يخفي الـVPN؟» — the masking preview: your IP chip 197.34.12.8 crosses out and the VPN server's 203.0.113.40 replaces it; the site's view flips to the new origin.
    3. «تغليف النفق» — the wrap animation: the original packet (header + payload) slides into an encrypted layer, then an outer header addressed to the VPN server — a labeled nesting diagram, inner header visible but sealed.
    4. «عبر النفق» — the wrapped packet travels the tunnel; the eyes' lenses show only «بيانات مشفّرة» and the tunnel endpoints — nothing about the true destination inside.
    5. «الفتح عند المخرج» — the VPN server unwraps and forwards to the destination; summary triad تشفير + إخفاء + نفق, with the honest caveat chip «الثقة تنتقل إلى مزوّد الخدمة»; a module-complete badge «15 من 15».
  - Build `src/components/animations/networking/vpn-scene.tsx`; the nesting diagram is the teaching centerpiece — layers labeled غلاف مشفّر / ترويسة خارجية / الحزمة الأصلية.
  - IP chips Latin mono; the crossover animation masks identity, never deletes the packet (the packet survives, wrapped).
- **Resources:**
  - Motion — https://motion.dev/docs — wrap/unwrap layer transitions
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one mechanism per step
- **Acceptance criteria:**
  - [ ] The nesting diagram shows all three layers labeled — inner header sealed, outer header readable — in every play
  - [ ] Exclusive steps; every moving element named (ExposedPkt, WrapLayer, TunnelArc, WrappedPkt, ExitNode)
  - [ ] IP chips mono LTR; the site's view state-syncs with the masking

**Sub-milestone M45.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: exposed-phase versus tunnel-phase, alternating forever.
- **Tasks:**
  - Build `src/components/animations/ambient/networking/vpn-loop.tsx`: laptop, a mid-wire eye, and a site node, with a VPN server node below the direct path.
  - Phase A (exposed): `ExposedPkt` crosses directly; the eye glows; chips read the real IP.
  - Phase B (tunneled): `TunnelArc` curves the path through the VPN server; `WrappedPkt` rides it; the eye dims over «بيانات مشفّرة»; the site chip shows the server's IP.
  - 12 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loopDescription.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — phase windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The two phases never bleed — end fades keep the exposed chips out of the tunnel phase
  - [ ] Every moving element maps to a named VPN mechanism; the arc is the tunnel, not decoration

**Sub-milestone M45.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `vpn` — and the module-wide closeout check.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first + last step); the three-layer nesting diagram is the risk — explicit layer offsets and label lanes.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Run `npm run audit:all -- --module=networking` — all 15 concepts must be green in both languages, closing Phase C with the reference platform's standard.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits and module sweep
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations for `vpn` in both languages
  - [ ] The module-wide audit:all report is green for all 15 networking concepts, AR + EN
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M45.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `vpn`, closing the Networking module.
- **Tasks:**
  - Author `src/content/quizzes/vpn.ts` (6 questions): 4 MCQ (what the destination sees with a VPN on; what encapsulation wraps; what the eavesdropper observes on the wire; where the trust moves), 1 ordering (wrap → tunnel → unwrap → forward), 1 matching (benefit ↔ mechanism: privacy / encryption / IP masking).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `firewall`, next `rb-origins` through the registry once Phase D ships — never hardcoded).
  - Update the AGENTS.md ledger row for M45; verify the module header shows 15 of 15.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly across the module boundary through the registry

**Milestone exit gate:** `vpn` ships end-to-end — tunnel mechanics honest, trust-shift caveat taught, audits green — and Phase C closes with the Networking module complete: 15 concepts, all audits green in both languages and themes.

### 7.4 Phase D — Robotics Module (M46–M60)

#### Milestone M46 — ما هو الروبوت؟ (Robot Origins)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M45

Opens Phase D and plants the Robotics module's house style — the engineering-blueprint frame: corner brackets, crosshair ticks, and a bottom-right DWG title block (`DWG RB-01 · ORIGINS`), carried by a shared `RbScene` wrapper built here and inherited by all fifteen concepts. The content comes from Prof. Ronny Hartanto's lecture: the word "robot" was born on a theater stage in 1921, from Czech "robota" — forced labor. This milestone ships `rb-origins` complete: Arabic content (plus the module's glossary file), the word-morph guided scene, the ambient loop, the precision pass, and its quiz.

**Sub-milestone M46.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-origins` — and the Robotics module's glossary file.
- **Tasks:**
  - Author `src/content/robotics/rb-origins.ar.ts` (+ `.en.ts`): title «ما هو الروبوت؟», tagline «كلمة من مسرح 1921 غيّرت المصانع», minutes 7, difficulty مبتدئ, accent token `--mod-robotics`.
  - Overview: (1) the word's birth — Karel Čapek's play «R.U.R.» (Rossum's Universal Robots), premiered 1921, where artificial workers replace human labor; (2) the etymology — Czech «robota» meaning forced labor or serf dues, the compulsion baked into the word itself; (3) the working definition for this module — a programmable machine that senses its environment, decides, and acts physically in it.
  - Analogy: «الفرق بين الغسالة والروبوت: الأولى تكرّر دورة واحدة لا تتغيّر، والثاني آلة تُبرمَج لمهام جديدة وتستشعر بيئتها». keyTerms: روبوتا (Robota), مسرحية R.U.R (R.U.R. 1921), كارل تشابك (Karel Čapek), آلة قابلة للبرمجة (Programmable Machine).
  - realWorld: the word entered roughly one hundred languages from that one play; more than three million industrial robots operate worldwide today; Czech «robota» still means drudgery.
  - Create `src/content/glossary/entries-robotics.ts` (the file M29 reserved) and register the four keyTerms.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - W3C Internationalization — https://www.w3.org/International/ — Arabic script authoring guidance
- **Acceptance criteria:**
  - [ ] Content model complete; play title, year, and etymology match the lecture and the scene exactly
  - [ ] `entries-robotics.ts` created and passes the orphan-term CI check

**Sub-milestone M46.2 — Guided scene storyboard and build (with the Robotics blueprint kit)**
- **What:** The robotics scene kit — `RbScene` blueprint wrapper and `RobotGlyph` — plus the five-step guided scene: the play, the etymology morph, the definition, the "is this a robot?" quiz stage, and the bridge to industry.
- **Tasks:**
  - Build `src/components/animations/robotics/shared.tsx`: `RbScene` (960×540, dot grid, corner brackets, crosshair ticks, DWG block `DWG RB-01 · ORIGINS` at opacity ≤ 0.55 behind content) and `RobotGlyph` (wheeled robot: body, wheels, sensor head).
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-origins.ar.ts`):
    1. «مسرحية 1921» — a poster card: «R.U.R. — روسوم الآلي العالمي»، كارل تشابك، العرض الأول 1921؛ artificial workers stand in ranks.
    2. «روبوتا: العمل القسري» — the word-morph: the Latin token `robota` reshapes into `robot` glyph by glyph; the meaning chip settles on «العمل القسري» — the machine born to toil.
    3. «ما الذي يجعل الآلة روبوتًا؟» — the definition stage: three criteria chips assemble beside `RobotGlyph` — قابل للبرمجة / يستشعر بيئته / يتحرك ويتفاعل.
    4. «هل هذا روبوت؟» — the quiz stage: four cards flip one by one — غسالة (لا: دورة ثابتة لا تتغير)، مصعد (لا: لا يستشعر بيئته)، طائرة بدون طيار (نعم)، سيارة تحكم عن بعد (لا: تفتقد الاستقلالية) — each verdict names the deciding criterion.
    5. «من الخيال إلى الواقع» — the bridge: the theater poster dissolves into a factory-arm silhouette; a module phase map lights الجذور → الحلقة → الأنظمة الموزعة.
  - Build `src/components/animations/robotics/rb-origins-scene.tsx`; register in `src/components/animations/registry.tsx`; stage URL `deepwire://robotics/rb-origins/visualizer`.
  - Exclusive step blocks throughout — the reference's first origins scene stacked two Notes and a label over the morph text into one unreadable pile; that failure is the law (M08.4).
  - Position the morph text (anchor x≈462) and its meaning chip by explicit coordinates — no collisions.
- **Resources:**
  - Motion — https://motion.dev/docs — glyph morph and card flip transitions
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one idea per step
- **Acceptance criteria:**
  - [ ] Five exclusive steps; nothing from step N lingers into step N+1; the morph never shares space with another Note
  - [ ] Every moving element named and semantic (PosterCard, MorphGlyph, CriterionChip, QuizCard) — no decorative particles
  - [ ] DWG title block horizontal, muted, behind content, identical position in AR and EN

**Sub-milestone M46.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the word is born — «روبوتا» morphs into «روبوت» while the robot assembles.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-origins-loop.tsx`: a compact stage with the DWG block scaled down.
  - `MorphWord`: the token `robota` cycles to `robot` (cross-fading glyph groups on a shared clock); `RobotGlyph` assembles part by part beneath it — body, wheels, sensor head; the three `CriterionChips` light in sequence as the glyph completes: قابل للبرمجة، يستشعر، يتحرك.
  - 9 s cycle, pure SMIL, clamped keyTimes spanning [0,1], ~3% end fades, per-attribute repeat; Arabic labels inline; author the loopDescription naming the morph and the three criteria.
- **Resources:**
  - MDN animateTransform — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateTransform — assembly transforms
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Seamless 9 s cycle (end state equals start state); zero JavaScript per frame
  - [ ] Every element semantic — the morph is the etymology, the chips are the definition; nothing floats free

**Sub-milestone M46.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-origins` — and the standard-setter for all fifteen blueprint scenes.
- **Tasks:**
  - Run bounds and text-overlap audits at first and last step, AR + EN; Arabic quiz verdicts («تفتقد الاستقلالية») run ~20% wider — measure the AR strings, not just EN.
  - Wire camera and orbit (M24) for both modes; verify mobile 390 px, both themes, reduced motion.
  - Verify the DWG block never overlaps scene content in either language; verify the robotics accent token resolves in both themes.
  - Failure-mode sweep: no glyph crosses the stage edge; all motion belongs to named elements; labels horizontal ≥12 px.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic strings inside LTR SVG
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations, AR + EN, first and last step
  - [ ] Blueprint frame renders identically positioned in both languages and both themes
  - [ ] Every moving element maps to a named concept — decorative motion deleted

**Sub-milestone M46.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-origins`.
- **Tasks:**
  - Author `src/content/quizzes/rb-origins.ts` (6 questions): 4 MCQ (where and when the word was born; what «robota» means; which machine qualifies as a robot by the three criteria; who wrote R.U.R.), 1 ordering (from word to industry: المسرح 1921 → التعريف → Unimate 1961 → عصر الخدمة), 1 matching (criterion ↔ the question it asks about a machine).
  - Wire glossary anchors and the AI tutor payload (overview, analogy, keyTerms, current step); verify prev/next (previous `vpn` across the module boundary, next `rb-laws`) through the registry; update the AGENTS.md ledger row for M46.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; quiz completion marks seen at ≥70%
  - [ ] Cross-module prev navigation resolves correctly; deep link `/robotics/rb-origins?mode=guided` cold-loads

**Milestone exit gate:** `rb-origins` ships end-to-end with the blueprint house style installed (`RbScene`, DWG RB-01), audits green in both languages and themes, ambient morph loop, quiz, and wiring — the production pattern for M47–M60.

---

#### Milestone M47 — القوانين الثلاثة (The Three Laws)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M46

Asimov's Three Laws are usually taught as a list; they are actually a strict priority stack — the first law overrides the second, the second overrides the third — and the stack is what makes the thought experiments interesting. The lecture uses them to open the ethics conversation that real robotics still has today. This milestone ships `rb-laws` with the priority-stack guided scene, card-reveal choreography, the law-stack ambient loop, the precision pass, and its quiz.

**Sub-milestone M47.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-laws`, minutes 6, difficulty مبتدئ.
- **Tasks:**
  - Author `src/content/robotics/rb-laws.ar.ts` (+ `.en.ts`): title «القوانين الثلاثة», tagline «هرم أخلاقي للآلات — وُلد في الخيال العلمي», DWG title `DWG RB-02 · LAWS`.
  - Overview: (1) Isaac Asimov's Three Laws, first stated in the 1942 story «Runaround» — fiction's answer to the "Frankenstein complex"; (2) the laws as a priority stack: the first law is absolute, the second obeys the first, the third obeys the first two; (3) they are fiction, but they seed the real ethics frameworks guiding robots among humans today.
  - Analogy: «قوانين أسيموف كإشارات المرور داخل عقل الروبوت: إشارة حمراء مطلقة — لا تُؤذِ إنسانًا — تسبق كل الإشارات الأخرى مهما بلغت أهميتها». keyTerms: إسحاق أسيموف (Isaac Asimov), القانون الأول (First Law), هرم الأولويات (Priority Stack), قصة «Runaround» (Runaround 1942).
  - realWorld: modern robotics principles (safety-first design); the autonomous-vehicle dilemma debates; why no real system can simply "install" the three laws.
  - Register the four keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - Brilliant — https://brilliant.org — rule-priority reasoning framing
- **Acceptance criteria:**
  - [ ] Content model complete; the three law texts match the scene cards verbatim
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M47.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: Asimov's problem, three card reveals, and the priority stack with two conflict scenarios.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-laws.ar.ts`):
    1. «أسيموف والمشكلة» — the 1942 context card: fiction feared its machines; Asimov gave them laws — robots that were tools, not monsters.
    2. «القانون الأول» — card one slides in: «لا يجوز أن يُصيب الروبوت إنسانًا بأذى، أو يترك، بتقاعسه، إنسانًا يقع في أذى» — the absolute law.
    3. «القانون الثاني» — card two: «على الروبوت أن يطيع أوامر الإنسان، إلا إذا تعارض الأمر مع القانون الأول» — obedience, subordinated.
    4. «القانون الثالث» — card three: «على الروبوت أن يحمي وجوده، إلا إذا تعارض ذلك مع القانون الأول أو الثاني» — self-preservation, last.
    5. «هرم الأولويات» — the cards stack into a pyramid, law one on top; two scenario chips play: أمر بإيذاء إنسان → «مرفوض: القانون الأول يعلو»، and الروبوت يدخل الخطر لإنقاذ إنسان → «القانون الأول يهزم الثالث»; an implications note: fiction today, ethics frameworks tomorrow.
  - Build `src/components/animations/robotics/rb-laws-scene.tsx` inside `RbScene` (DWG RB-02); card reveals staggered 40–80 ms; the pyramid stack animates cards sliding into place.
  - Scenario chips are interactive-feeling readouts: the arrival of a conflicting order lights the stack top-down, and the winning law glows — the resolution is the lesson.
- **Resources:**
  - Motion — https://motion.dev/docs — card reveal, stacking, and glow transitions
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one law per step
- **Acceptance criteria:**
  - [ ] Law texts render fully inside their cards in both languages — Arabic law sentences are long; explicit card heights and width checks
  - [ ] Exclusive steps; every moving element named (LawCard, StackSlot, OrderChip, VerdictGlow)
  - [ ] The pyramid shows 1 above 2 above 3 with no overlap of card text

**Sub-milestone M47.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the stack breathing through a conflict, forever.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-laws-loop.tsx`: the compact three-card pyramid.
  - A `CommandDot` arrives carrying an order glyph; the stack flashes top-down (law 1 → 2 → 3) as the rules are consulted; the winning law's card glows and the verdict chip «القانون الأعلى يسود» appears; the dot either passes (obey) or bounces off law one (refuse).
  - Alternate cycles: one pass scenario, one refusal scenario; 10 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loopDescription.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — windowed flash sequences
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The top-down flash always precedes the verdict glow — priority is shown in motion, every cycle
  - [ ] All motion semantic — the dot is an order, the flash is rule evaluation, nothing decorative

**Sub-milestone M47.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-laws` — text-heavy cards are the risk.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); the Arabic law sentences are the longest strings in the module so far — explicit card paddings and line clamps, Arabic line-height 1.75–1.95.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify law-card text contrast in Terminal (light text on card fills) — the risk case.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — long Arabic strings in cards
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No law text clipped by its card or overlapping the pyramid structure
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M47.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-laws`.
- **Tasks:**
  - Author `src/content/quizzes/rb-laws.ts` (6 questions): 4 MCQ (which law is absolute; what happens when an order conflicts with human safety; where the laws come from; when law three yields), 1 ordering (the laws by priority), 1 matching (law ↔ its text fragment).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-origins`, next `rb-industrial`).
  - Update the AGENTS.md ledger row for M47.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-laws` ships end-to-end — three cards verbatim, the priority stack dramatized in motion, audits green in both languages and themes, ambient stack loop, quiz, and wiring complete.

---

#### Milestone M48 — الروبوت الصناعي: Unimate (The Industrial Robot)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M47

The flagship precision milestone of the entire plan. Unimate (1961) is where the lecture's history becomes kinematics: a teleoperator contributed the arm, a CNC machine contributed programmable precision, and their marriage — Devol and Engelberger's Unimate unloading die-casting machines at General Motors — is the birth of industrial robotics. This scene carries the platform's hardest engineering: a planar 3R articulated arm animated as a true FK chain with static revolute bearings, IK-verified poses, and a frame-exact part hand-off. Historic failure mode #2 lives here: the label «Unimate 1961» must be unmistakably readable — this exact label once failed on the reference platform.

**Sub-milestone M48.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-industrial`, minutes 10, difficulty متقدم, DWG title `DWG RB-03 · UNIMATE`.
- **Tasks:**
  - Author `src/content/robotics/rb-industrial.ar.ts` (+ `.en.ts`): title «الروبوت الصناعي (Unimate)», tagline «ذراع المشغّل عن بعد + دقة آلة CNC = أول روبوت صناعي».
  - Overview: (1) the two parents — teleoperators (master joystick, steel linkage, slave arm in a hot cell) and CNC machines (punched tape, tool paths, X/Y axes); (2) the marriage — Devol's patent and Engelberger's Unimation; Unimate installed 1961 at a GM plant, unloading die-casting machines; (3) the anatomy of an articulated arm — base, revolute joints, links, end effector — and why the die-casting job (hot, dangerous, repetitive) was the perfect first task.
  - Analogy: «الذراع ورثت القوة من المشغّل عن بعد والدقة من آلة CNC — فكان المولود الأول Unimate عام 1961». keyTerms: المشغّل عن بعد (Teleoperator), آلة CNC (CNC Machine), مفصل دوّار (Revolute Joint), الملقط (End Effector/Gripper), الصب تحت الضغط (Die-Casting).
  - realWorld: Unimate memorized and replayed motion sequences; die-casting unloading injured workers routinely before it; every articulated industrial arm today descends from that lineage.
  - Register the five keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - Brilliant — https://brilliant.org — two-link arm geometry intuition
- **Acceptance criteria:**
  - [ ] Content model complete; the parentage story and 1961 date match the scene step for step
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M48.2 — Guided scene storyboard and build (the FK articulated arm)**
- **What:** The robotics precision kit — `Joint`, `Dim`, `Conveyor`, `DieCast`, `ArticulatedArm` — and the five-step guided scene culminating in the Unimate die-cast cell with a live pick-and-place cycle.
- **Tasks:**
  - Build `src/components/animations/robotics/precision.tsx`: `Joint` (static revolute bearing — outer circle + crosshair + numbered tag — drawn ABOVE rotating links so the crosshair never moves), `Dim` (dimension line with end ticks), `Conveyor` (belt with streaming dashes + rollers), `DieCast` (hazard-striped body with mold mouth), and `ArticulatedArm` (planar 3R FK chain).
  - `ArticulatedArm` structure: base plate → column → `shoulder` group (upper arm, child of base frame) → `elbow` group (forearm, child of shoulder frame) → `wrist` group (palm + two fingers, child of elbow frame). Each joint carries `<animateTransform type="rotate" values="θ₁;θ₂;…" keyTimes="…">` — all joint animations share one `dur` (7.5 s) and begin at document time 0, so they stay synchronized; keyTimes are the shared phase boundaries [0, .15, .25, .32, .48, .58, .72, 1] (home → reach → close → lift → swing → open/drop → retract → home), strictly monotonic, and the final value equals the first for a seamless loop. The payload part renders as a child of the gripper group so it rides the FK chain; gripper finger splay animates around the close/open boundaries.
  - IK verification: links L1=110 px (upper arm), L2=90 px (forearm), shoulder pivot at S=(430,300). Using law of cosines in SVG's angle convention (0°=+x, clockwise positive, y down): pick target at the mold mouth (565,385) → α=atan2(85,135)≈32.2°, d≈159.5, β≈32.9°, interior γ≈105.4°, giving the elbow-high solution θ1≈−1°, θ2≈+75°; place target on the belt (270,400) → θ1≈+130.5°, θ2≈+39°. Encode the math in `src/lib/robotics/ik.ts` and write `src/lib/robotics/ik.test.ts` asserting the FK tip lands within 2 px of every named pose target; free poses (home, retract) are bounds-checked, not IK-targeted.
  - Part hand-off: one physical die-cast part rendered as three synchronized instances — at the mold mouth (opacity window 0.85–1.0 plus 0.0–0.25), in the gripper (0.25–0.58), on the belt (0.58–0.94 with a 3% tail fade) — so the part appears on the belt exactly when the gripper releases it.
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-industrial.ar.ts`):
    1. «الوالد الأول: المشغّل عن بعد» — the hot cell: radioactive rod behind glass, master joystick, steel linkage to the slave arm; the operator moves, the arm copies — «الذراع».
    2. «الوالد الثاني: آلة CNC» — punched tape feeds the controller; the tool traces an X/Y path — «دقة قابلة للبرمجة».
    3. «الزواج» — the equation stage: [المشغّل عن بعد → الذراع] + [آلة CNC → الدقة القابلة للبرمجة] = الروبوت، مع Devol وEngelberger وUnimation chips.
    4. «خلية Unimate 1961» — the cell assembles: DieCast machine right (hazard stripes, mold mouth), arm center on its column, conveyor left; a `Dim` dimension line marks the reach; the arm holds HOME; the label «Unimate 1961» sits large and clear.
    5. «دورة التقاط ووضع» — the 7.5 s cycle runs: reach into the mold mouth → close (fingers splay around the part) → lift → swing → open/drop onto the belt → retract → home; a live readout shows θ1/θ2/θ3 and the cycle phase.
  - Build `src/components/animations/robotics/rb-industrial-scene.tsx` inside `RbScene` (DWG RB-03); register in the scene registry.
- **Resources:**
  - MDN animateTransform — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateTransform — nested rotate composition (FK rule 5)
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — monotonic clamped phase boundaries
  - Motion — https://motion.dev/docs — step transitions and readouts
- **Acceptance criteria:**
  - [ ] The FK chain composes correctly — the forearm rotates in the shoulder's frame (frame-sampled evidence); the loop's last pose equals its first
  - [ ] IK tests green: gripper tip within 2 px of pick and place targets; bearings coincide with true rotation centers
  - [ ] Frame-exact hand-off: at every sampled frame exactly one part instance is visible (no gap, no double)
  - [ ] Exclusive steps; every moving element named (MasterStick, SlaveArm, TapeReader, ToolPath, ArticulatedArm, PartInstance)

**Sub-milestone M48.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: a miniature Unimate cell performing the pick-and-place forever — the scene that once earned the "floating dots" complaint, rebuilt with real parts.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-industrial-loop.tsx`: the same `ArticulatedArm` instantiated small on a pedestal, a compact `DieCast`, and a `Conveyor` with rollers.
  - The coral part travels mold mouth → gripper → belt via the same three synchronized SMIL opacity windows (scaled timing); the arm cycles home → reach → close → lift → swing → open → retract on the 8 s master clock.
  - Two parent labels ride the loop: «المشغّل عن بعد → الذراع» and «آلة CNC → الدقة القابلة للبرمجة» — the etymology of the machine, permanently visible.
  - 8 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loopDescription.
- **Resources:**
  - W3C — https://www.w3.org — SMIL timing model
  - MDN animateTransform — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateTransform — the mini FK chain
- **Acceptance criteria:**
  - [ ] Zero floating dots — every moving element is the part, a belt dash, or the arm itself
  - [ ] The part is always attached to something real (mold, gripper, or belt) at every sampled frame

**Sub-milestone M48.4 — Precision and integration pass**
- **What:** The strictest precision pass in the plan — this milestone is the reference standard for failure modes #1 and #2.
- **Tasks:**
  - The «Unimate 1961» label law: ≥16 px bold, horizontal, positioned in dedicated clear space, contrast ≥4.5:1 in both themes — asserted by a dedicated Playwright check (computed font size, bbox, contrast) plus a VLM screenshot read-back that must transcribe the label correctly. This exact label failed historically; it ships only when a fresh agent can read it.
  - The joint law: sample the animated joint groups across the cycle and assert each static bearing's center stays within 1 px of its joint's rotation center (historic failure mode #1); assert no link's bbox intersects the DieCast or conveyor bboxes at any sampled frame.
  - Run bounds and text-overlap audits (AR + EN, first and last step, plus time-sampled frames across the 7.5 s cycle); Arabic labels («الدورة القابلة للبرمجة», «حزام ناقل») are ~20% wider — measure them.
  - Wire camera and orbit (learners must zoom into the mold mouth and the joints); verify 390 px, both themes, reduced motion (the arm holds its home pose).
- **Resources:**
  - Playwright — https://playwright.dev — sampling audits, label assertions
  - MDN getBoundingClientRect — https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect — bearing-vs-pivot geometry
- **Acceptance criteria:**
  - [ ] «Unimate 1961» passes the label law including the VLM transcription check
  - [ ] Joints on pivots within 1 px across sampled frames; no link stabs through the machine, the belt, or the stage edge
  - [ ] Bounds 0 and text-overlap 0 violations, AR + EN, static and time-sampled
  - [ ] Every motion is a named mechanical or protocol fact — no decorative particles anywhere in the cell

**Sub-milestone M48.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-industrial`.
- **Tasks:**
  - Author `src/content/quizzes/rb-industrial.ts` (6 questions): 4 MCQ (the two parents of the industrial robot; what Unimate did in 1961; why the payload renders as the gripper's child — it stays in the hand's frame; what the static bearing drawn above each link proves — the true pivot), 1 ordering (the pick-and-place cycle), 1 matching (component ↔ role: Joint, Dim, Conveyor, Gripper).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-laws`, next `rb-timeline`).
  - Update the AGENTS.md ledger row for M48; record the precision kit's props in the animation cookbook for reuse.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly; deep link `/robotics/rb-industrial?mode=loop` cold-loads the live cycle

**Milestone exit gate:** `rb-industrial` ships end-to-end — real FK chain with static bearings, IK-verified poses, frame-exact hand-off, the «Unimate 1961» label provably readable — the plan's flagship, and the precision bar for every scene that follows.

---

#### Milestone M49 — ستة عقود (Six Decades Timeline)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M48

Fifty years of robotics history compresses onto one rail — 1956 to 2006 — and the rail is where the reference platform's labels got clipped: milestone text escaped the canvas and nobody could read the dates. This milestone makes index-based positioning and large labels the law, with the bounds audit as the gate. This is `rb-timeline` (DWG RB-04 · TIMELINE): the milestone rail with its sweep, full Arabic content, the ambient decade-sweep loop, the precision pass, and its quiz.

**Sub-milestone M49.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-timeline`, minutes 8, difficulty متوسط.
- **Tasks:**
  - Author `src/content/robotics/rb-timeline.ar.ts` (+ `.en.ts`): title «ستة عقود», tagline «من 1956 إلى 2006: كيف نما الروبوت».
  - Overview: (1) 1956 — Unimation founded on Devol's patent with Engelberger; 1961 — Unimate in service at General Motors; (2) 1966–1972 — Shakey at SRI: the first mobile robot to perceive, reason, and plan its own actions, the ancestor of see–think–act; (3) the 1980s industrial boom and the 1990s–2006 rise of service robots — vacuum robots (2002), surgical assistants, planetary rovers.
  - Analogy: «خط الزمن كخط مترو: كل محطة عقدٌ غيّر وجه الروبوتات — ومن محطة إلى أخرى تتغير المدينة كلها». keyTerms: Unimation (Unimation), شايكي (Shakey), روبوتات الخدمة (Service Robots), الصناعة (Industrial Boom).
  - realWorld: automotive lines full of arms by the late 1980s; Roomba 2002 in homes; surgical robotics in operating theaters from 2000.
  - Register the four keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - Brilliant — https://brilliant.org — timeline-as-story framing
- **Acceptance criteria:**
  - [ ] Content model complete; every year and milestone matches the rail's nodes exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M49.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the rail, then three eras revealed node by node, ending on the service age and the future dot.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-timeline.ar.ts`):
    1. «خط الزمن» — the rail spans the canvas with decade ticks; six milestone nodes sit by explicit index: `x(i) = 90 + i × 156` for i = 0…5 (90, 246, 402, 558, 714, 870) — never computed from string lengths; labels alternate above and below the rail in fixed rows.
    2. «1956–1961: الفكرة تدخل المصنع» — nodes 1–2 light: تأسيس Unimation، ثم Unimate في جنرال موتورز 1961 — the word becomes a machine.
    3. «1966–1972: شايكي يفكّر» — node 3: Shakey with its camera and range finder, planning its own routes — the first robot that reasoned.
    4. «الثمانينيات: التوسع الصناعي» — node 4: arms spread through automotive and electronics lines worldwide.
    5. «التسعينيات حتى 2006: عصر الخدمة» — nodes 5–6: robots leave the factory — المنزل، الطب، الفضاء — ending on a future dot at the rail's end.
    A sweep cursor travels the rail as each step's era activates; the camera stays available for close reading of each node.
  - Build `src/components/animations/robotics/rb-timeline-scene.tsx` inside `RbScene` (DWG RB-04); milestone labels ≥14 px with year in Latin mono and the Arabic title beneath it.
  - Node cards render in fixed alternating rows; nothing is positioned by glyph-width arithmetic.
- **Resources:**
  - Motion — https://motion.dev/docs — node reveal and sweep cursor motion
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — era per step
- **Acceptance criteria:**
  - [ ] All six labels fully inside the 960×540 canvas at every step — the bounds audit is the gate (historic clipping failure)
  - [ ] Explicit index positioning only — no string-math layout; `charCodeAt` banned by lint
  - [ ] Years in mono LTR; Arabic titles horizontal ≥14 px in both themes

**Sub-milestone M49.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the decade sweep traveling the rail forever.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-timeline-loop.tsx`: the compact rail `x(i) = 40 + i × 80` with all six nodes and small labels.
  - `SweepCursor` (a labeled decade marker) travels 1956 → 2006 along the rail; each node pulses and its label brightens as the cursor passes; at the end the cursor wraps to the start with the 3% end-fade law.
  - 10 s cycle, pure SMIL, clamped keyTimes; Arabic labels inline; author the loopDescription naming the sweep and the six milestones.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — the sweep window
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The sweep hits every node in chronological order each cycle; labels never move — only their brightness does
  - [ ] All six ambient labels inside 480×270 — bounds audit green at every sampled frame

**Sub-milestone M49.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-timeline` — the clipping regression milestone.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step, plus sampled frames mid-sweep); Arabic milestone titles («تأسيس Unimation», «عصر الخدمة») are the wide strings — measure AR, not just EN.
  - Wire camera and orbit (zooming into a node is the intended close-read); verify 390 px, both themes, reduced motion.
  - Verify the alternating label rows never collide with the rail, ticks, or each other across all six nodes.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits and sweep sampling
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages — no clipped dates anywhere
  - [ ] Labels horizontal, ≥14 px, contrast ≥4.5:1 in both themes
  - [ ] The sweep cursor rides the rail exactly — no drift off the line, no decorative motion

**Sub-milestone M49.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-timeline`.
- **Tasks:**
  - Author `src/content/quizzes/rb-timeline.ts` (6 questions): 4 MCQ (what happened in 1961; what made Shakey different; what the 1990s–2006 era is called; who founded Unimation), 1 ordering (the milestones chronologically), 1 matching (year ↔ milestone).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-industrial`, next `rb-service`).
  - Update the AGENTS.md ledger row for M49.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-timeline` ships end-to-end — six milestones readable at a glance, sweep truthful, no clipped labels in either language, audits green, ambient loop, quiz, and wiring complete.

---

#### Milestone M50 — روبوتات الخدمة (Service Robots)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M49

Closes the Robotics module's first phase (الجذور). Service robots are defined by where they live — unstructured environments among people, not caged factory cells — and the scene's grid of domains plus one roving, sensing robot makes that distinction physical. This milestone ships `rb-service` (DWG RB-05 · SERVICE) with full Arabic content, the domains-grid guided scene with the sensor-sweep rover, the ambient patrol loop, the precision pass, and its quiz.

**Sub-milestone M50.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-service`, minutes 7, difficulty متوسط.
- **Tasks:**
  - Author `src/content/robotics/rb-service.ar.ts` (+ `.en.ts`): title «روبوتات الخدمة», tagline «روبوتات تغادر المصنع إلى حياتنا اليومية».
  - Overview: (1) the definition — semi or fully autonomous robots performing useful services for humans or equipment, excluding industrial automation; (2) the domains — domestic, medical, logistics, field (agriculture, inspection, cleaning), education and entertainment; (3) what unites them — unstructured environments, human proximity, heavy sensing.
  - Analogy: «الروبوت الصناعي أسد في قفص يعرف كل سنتيمتر منه، وروبوت الخدمة يعيش بين الناس — والفرق كله في البيئة». keyTerms: روبوت الخدمة (Service Robot), بيئة غير مهيكلة (Unstructured Environment), الاستقلالية (Autonomy), الاستشعار (Sensing).
  - realWorld: robot vacuums in millions of homes; warehouse mobile robots moving shelves; surgical assistants holding instruments.
  - Register the four keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - W3C Internationalization — https://www.w3.org/International/ — domain-name authoring guidance
- **Acceptance criteria:**
  - [ ] Content model complete; domain names match the scene's grid cells exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M50.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the definition, the domain grid in two waves, and the roving robot demonstrating sensing in an unstructured space.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-service.ar.ts`):
    1. «ما روبوت الخدمة؟» — the contrast frame: caged industrial cell vs a robot moving freely among furniture and people — «بيئة مفتوحة، بشر قريبون».
    2. «المنزل والطب» — the grid's first wave: منزلي (مكنسة تلمس الأرض), طبي (ذراع تحمل أدوات الجراحة) — each cell an icon, a domain name, one example.
    3. «اللوجستيات والميدان» — the second wave: لوجستي (روبوت مستودع يحمل رفًّا), ميداني (روبوت زراعة وتفتيش), تعليمي ترفيهي — the grid completes.
    4. «روبوت يتجول ويستشعر» — the demonstration stage: the rover patrols an open floor; its lidar sweep cone rotates; an obstacle appears and the robot arcs around it — sensing made visible as motion.
    5. «قاسم مشترك» — the unifying traits light up over the grid: استشعار + استقلالية + قرب البشر; the phase map closes الجذور (5 من 5).
  - Build `src/components/animations/robotics/rb-service-scene.tsx` inside `RbScene` (DWG RB-05); the rover stays inside the floor's bounds (the reference's rover drifted to the canvas edge — fixed positions here: rover lane y=478, chips at y=424, notes compact at y=54).
  - The sweep cone is a labeled sensor — «مسح ليزري» — never a decorative glow; the obstacle is a named thing the robot senses and avoids.
- **Resources:**
  - Motion — https://motion.dev/docs — grid reveals and rover path transitions
  - Brilliant — https://brilliant.org — sensing-avoidance intuition
- **Acceptance criteria:**
  - [ ] Every grid cell, chip, and the rover fully inside the 960×540 canvas at every step — the reference's clipping fixes are baked in
  - [ ] Exclusive steps; every moving element named (DomainCell, Rover, SweepCone, ObstacleDot)
  - [ ] The rover's avoidance arc follows the sensor sweep in every play — sense, then act

**Sub-milestone M50.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the service robot patrolling with its sensor sweep, forever.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-service-loop.tsx`: the rover patrols a looped path around a small floor with one fixed obstacle.
  - `SweepCone` rotates with the rover's heading; `DomainChips` (المنزل، الطب، اللوجستيات، الميدان) light in sequence along the patrol; when the rover nears the obstacle it widens its arc — the avoidance repeats each cycle.
  - 11 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loopDescription naming the patrol, the sweep, and the domains.
- **Resources:**
  - MDN animateMotion — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — patrol path
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The sweep cone always leads the avoidance arc — sensing precedes turning, every cycle
  - [ ] All motion semantic — the rover, its sensor, the obstacle, and the domain chips; nothing decorative

**Sub-milestone M50.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-service`, closing Robotics Phase 1.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); grid cell labels in Arabic («اللوجستيات والميدان») are wide — explicit cell widths.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Run `npm run audit:all -- --module=robotics` over the five shipped concepts — Phase 1 closes green.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No rover path or sweep cone crosses the stage edge or a grid cell
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M50.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-service`, closing Phase 1.
- **Tasks:**
  - Author `src/content/quizzes/rb-service.ts` (6 questions): 4 MCQ (the definition of a service robot; which domain warehouse robots belong to; the key environmental difference from industrial robots; a medical example), 1 matching (domain ↔ example), 1 ordering (sense → avoid → resume patrol).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-timeline`, next `rb-questions`).
  - Update the AGENTS.md ledger row for M50; verify the phase header shows الجذور complete (5 of 5).
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly; phase completion indicator flips

**Milestone exit gate:** `rb-service` ships end-to-end with the domain grid, the sensing rover, and audits green — closing Robotics Phase 1 (الجذور): five concepts, all green in both languages and themes.

#### Milestone M51 — الأسئلة الثلاثة (The Three Questions)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M50

Opens Robotics Phase 2 (الحلقة) with the lecture's organizing insight: every autonomous robot, forever, answers three questions — Where am I? Where am I going? How do I get there? Each maps to a discipline (localization, goal selection, path planning) and each gets its own milestone later in the phase; here they are introduced as a fork of stations that merges into a loop. This milestone ships `rb-questions` (DWG RB-06 · QUESTIONS) with full Arabic content, the fork/stations guided scene, the ambient loop, the precision pass, and its quiz.

**Sub-milestone M51.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-questions`, minutes 6, difficulty مبتدئ.
- **Tasks:**
  - Author `src/content/robotics/rb-questions.ar.ts` (+ `.en.ts`): title «الأسئلة الثلاثة», tagline «أين أنا؟ إلى أين أذهب؟ كيف أصل؟».
  - Overview: (1) autonomy reduces to three continuously repeated questions; (2) each question maps to a discipline — تحديد الموقع، تحديد الهدف، تخطيط المسار — which the module treats one by one; (3) the questions never stop being asked — the world changes, so the answers expire.
  - Analogy: «أنت في مدينة جديدة بلا خريطة، وتكرر طوال الطريق: أين أنا الآن؟ إلى أين أريد الذهاب؟ وما الطريق إليه؟». keyTerms: تحديد الموقع (Localization), تحديد الهدف (Goal Selection), تخطيط المسار (Path Planning), الاستقلالية (Autonomy).
  - realWorld: a maps app answers exactly these three — fix position, take destination, compute route — then re-answers them every few seconds.
  - Register the four keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - Brilliant — https://brilliant.org — problem-decomposition framing
- **Acceptance criteria:**
  - [ ] Content model complete; question wording matches the scene's station titles exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M51.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: a lost robot, three question stations, and the fork merging into a loop with the capabilities each question demands.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-questions.ar.ts`):
    1. «روبوت في مكان مجهول» — a map canvas with the robot glyph and three empty question bubbles hovering, waiting to be filled.
    2. «أين أنا؟» — station one lights: a belief cloud settles on the map around the robot — the localization question, answered uncertainly for now.
    3. «إلى أين أذهب؟» — station two: goal flags appear at map landmarks; one is selected and marked — the goal question.
    4. «كيف أصل؟» — station three: candidate paths sketch out from robot to flag; one route thickens — the planning question.
    5. «ثلاثة أسئلة، حلقة واحدة» — the three stations merge into a circular loop with the robot traveling its chosen path; as it moves, all three bubbles re-light in rotation — the questions repeat; beside the loop, four stacked capability rows name what answering requires: استشعار، إدراك، تخطيط، تحكم.
  - Build `src/components/animations/robotics/rb-questions-scene.tsx` inside `RbScene` (DWG RB-06); the capability rows render as stacked full-width rows (the reference collapsed a 2×2 grid into four rows to fit — keep that fix).
  - The belief cloud, goal flags, and candidate paths are labeled things — «سحابة الاعتقاد», «الهدف», «مسار مرشح» — each introduced by its station.
- **Resources:**
  - Motion — https://motion.dev/docs — station reveals and loop assembly
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one question per step
- **Acceptance criteria:**
  - [ ] Three stations appear in order, each with its named artifact (cloud, flag, paths) — nothing stacks between steps
  - [ ] Every moving element named (QuestionBubble, BeliefCloud, GoalFlag, CandidatePath, CapabilityRow)
  - [ ] The loop's rotation visibly re-asks all three questions — repetition is the lesson

**Sub-milestone M51.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the three stations pulsing in sequence while a robot dot travels its answered route.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-questions-loop.tsx`: three station nodes (أين أنا؟ / إلى أين أذهب؟ / كيف أصل؟) in a triangle around a mini map.
  - `StationPulse` lights each node in order with its icon (خريطة، هدف، مسار); after the third pulse, `RobotDot` travels the drawn route once; the cycle restarts and the pulses begin again.
  - 10 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loopDescription naming the stations and the traveling dot.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — pulse windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Pulse order never breaks — localization, goal, planning, then motion, every cycle
  - [ ] All motion semantic — pulses are questions being asked, the dot is the robot acting on answers

**Sub-milestone M51.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-questions`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); the Arabic question bubbles («إلى أين أذهب؟») and the four capability rows are the collision risks — explicit row heights.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify the loop's re-asking rotation stays centered — the rotating bubble highlight never clips the map corners.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No bubble, flag, or path crosses the station nodes or the capability rows
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M51.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-questions`.
- **Tasks:**
  - Author `src/content/quizzes/rb-questions.ts` (6 questions): 4 MCQ (which question localization answers; why the loop repeats; which capability path planning needs; what happens to old answers when the world changes), 1 ordering (the three questions in loop order), 1 matching (question ↔ discipline).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-service`, next `rb-see-think-act`).
  - Update the AGENTS.md ledger row for M51.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-questions` ships end-to-end — fork-and-loop diagram truthful, capabilities named, audits green in both languages and themes, ambient loop, quiz, and wiring complete.

---

#### Milestone M52 — ارَ–فكّر–تحرَّك (See–Think–Act)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M51

The master cycle of the entire lecture: sensors feed perception, perception feeds cognition and planning, plans drive motion control, actuators change the environment, and the environment feeds the sensors again. Every remaining concept in Phase 2 is one station on this loop. The scene must also teach the honest constraint the lecture stresses — a wheeled robot cannot move sideways, so plans must respect what the platform can physically do. This milestone ships `rb-see-think-act` (DWG RB-07 · SEE-THINK-ACT) with the full cycle diagram, phase-glow sync, the ambient loop-dots scene, the precision pass, and its quiz.

**Sub-milestone M52.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-see-think-act`, minutes 9, difficulty متوسط.
- **Tasks:**
  - Author `src/content/robotics/rb-see-think-act.ar.ts` (+ `.en.ts`): title «ارَ–فكّر–تحرَّك (See–Think–Act)», tagline «الحلقة التي تحكم كل روبوت مستقل».
  - Overview: (1) the full cycle — بيئة → مستشعرات → إدراك → إدراك عالٍ وتخطيط → تحكم بالحركة → مشغلات → بيئة again; (2) the loop never stops — perception must refresh as the world changes; (3) the constraint lesson — wheeled platforms are nonholonomic: they cannot slide sideways, so a legal plan must respect the machine's motion constraints.
  - Analogy: «كما تقود سيارتك: عيناك ترى، وعقلك يقرر، وقدماك تنفّذان — والدورة تتكرر في كل لحظة من الرحلة». keyTerms: الحلقة الإدراكية (Perception Loop), الإدراك (Perception), التحكم بالحركة (Motion Control), المشغلات (Actuators), القيد غير الهولونومي (Nonholonomic Constraint).
  - realWorld: a car cannot parallel-park sideways — drivers curve into place because the platform forbids lateral motion; cruise control is a single-station loop.
  - Register the five keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — diagram-first explanation
- **Acceptance criteria:**
  - [ ] Content model complete; the cycle's stations match the scene's diagram nodes exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M52.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the master diagram assembled station by station with phase-glow sync, capped by the wheel-constraint note.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-see-think-act.ar.ts`):
    1. «الحلقة الكاملة» — the whole diagram appears at once as a map of what is coming: بيئة box, then مستشعرات، إدراك، إدراك عالٍ وتخطيط، تحكم بالحركة، مشغلات — arrows closing the circle back to the environment.
    2. «ارَ: المستشعرات والإدراك» — the sensing half glows: camera and lidar glyphs feed the إدراك node, which emits a world-model chip «نموذج العالم».
    3. «فكّر: الإدراك العالي والتخطيط» — the thinking node glows: the world model enters, a plan chip exits «خطة الحركة» — deciding what to do.
    4. «تحرَّك: التحكم والمشغلات» — the acting half glows: motion control converts the plan into motor commands; actuator glyphs (wheels, arm) respond; the wheel-constraint note pins at the top of the stage: «الروبوت بعجلات لا يتحرك جانبيًا — القيود تحكم الخطة».
    5. «الحلقة لا تتوقف» — a signal dot travels the entire cycle with phase-glow sync (each node lights as the dot passes); an obstacle in the environment box shifts position, forcing the next sensing pass to update — the loop's reason for being.
  - Build `src/components/animations/robotics/rb-see-think-act-scene.tsx` inside `RbScene` (DWG RB-07); the constraint note renders in the fixed top lane (the reference's note sat at y=530 until the bounds audit moved it to y=30 — keep the fix).
  - The traveling dot is the control signal — named `SignalDot` — and each glow is the station processing it; nothing else moves.
- **Resources:**
  - Motion — https://motion.dev/docs — phase-glow choreography
  - MDN SVG — https://developer.mozilla.org/en-US/docs/Web/SVG — path layout for the cycle arrows
- **Acceptance criteria:**
  - [ ] The dot's circuit visits all six stations in causal order every play; glows sync with its position
  - [ ] Exclusive steps; every moving element named (SignalDot, StationGlow, WorldModelChip, ConstraintNote)
  - [ ] The constraint note never overlaps the diagram at any step, in either language

**Sub-milestone M52.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the eternal cycle — loop dots traveling the stations with synced glows.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-see-think-act-loop.tsx`: the compact six-node cycle.
  - `LoopDots` travel the circuit (two to three dots, negative-delay staggered so the loop always has life); `StationGlow` lights each node as a dot passes; the three phase headers — ارَ / فكّر / تحرَّك — group the nodes and pulse in rotation.
  - 12 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loopDescription naming the dots and the phases.
- **Resources:**
  - MDN animateMotion — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — circuit travel
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Dots never overtake each other on the circuit; glows fire only on passage
  - [ ] All motion semantic — dots are signals, glows are stations processing them

**Sub-milestone M52.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-see-think-act` — the most diagram-dense scene of Phase 2.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); six node labels plus three phase headers on one canvas — explicit node coordinates and label lanes.
  - Wire camera and orbit (zooming into one station is the intended read); verify 390 px, both themes, reduced motion.
  - Verify the environment box's shifting obstacle stays inside the box in both languages' label layouts.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No arrow crosses a node label; the constraint note stays clear of the diagram
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M52.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-see-think-act`.
- **Tasks:**
  - Author `src/content/quizzes/rb-see-think-act.ts` (6 questions): 4 MCQ (the cycle's correct order; where sensors sit; what nonholonomic means; why the loop repeats after acting), 1 ordering (sensors → perception → planning → control → actuators → environment), 1 matching (station ↔ role).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-questions`, next `rb-perception`).
  - Update the AGENTS.md ledger row for M52.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-see-think-act` ships end-to-end — the lecture's master cycle reproduced faithfully, constraint taught honestly, audits green in both languages and themes, ambient loop, quiz, and wiring complete.

---

#### Milestone M53 — الإدراك (Perception)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M52

Perception is where physics becomes geometry: a time-of-flight laser spins, and the returning light's travel time becomes a range point; thousands of points become a contour; noise is filtered away; what survives are features — the landmarks localization will need. The scene must make that pipeline visible as motion: beam, points, filter, features. This milestone ships `rb-perception` (DWG RB-08 · PERCEPTION) with the ToF sweep guided scene, the ambient echoes loop, the precision pass, and its quiz.

**Sub-milestone M53.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-perception`, minutes 8, difficulty متوسط.
- **Tasks:**
  - Author `src/content/robotics/rb-perception.ar.ts` (+ `.en.ts`): title «الإدراك (Perception)», tagline «من ضوضاء المستشعرات إلى معالم مفهومة».
  - Overview: (1) sensors deliver noisy, incomplete streams — perception turns them into a usable world model; (2) time-of-flight ranging — light leaves, bounces, returns; half the round trip times the distance; a rotating sweep plots range points around the robot; (3) filtering removes outliers, and features — line segments and corners — become the compact landmarks handed to localization.
  - Analogy: «كأنك تمشي في ضباب كثيف وتلمس الجدار بيدك: كل لمسة نقطة، والنقاط تتراكم حتى تتشكل في ذهنك خريطة الغرفة». keyTerms: زمن الطيران (Time of Flight), سحابة النقاط (Point Cloud), الترشيح (Filtering), المعالم (Features/Landmarks), المستشعرات (Sensors).
  - realWorld: phone lidar scanning rooms; robot vacuums building floor plans; why one bad sensor reading should never move a whole map.
  - Register the five keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - Manim — https://www.manim.community — reference standard for mathematically precise sweep visualizations
- **Acceptance criteria:**
  - [ ] Content model complete; the ToF relation (distance = half the round trip) stated correctly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M53.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: raw noise, the ToF sweep, the sensor modality grid, the filter pass, and the feature payoff.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-perception.ar.ts`):
    1. «ضوضاء بلا معنى» — the raw stream: scattered dots jitter around a hidden room outline — «هذا ما يسمعه الروبوت».
    2. «الليزر يقيس المسافة» — the ToF beam rotates from the robot; a chip shows the relation «الزمن ⟶ المسافة: نصف رحلة الذهاب والعودة»; each beam halt drops a range dot (keypoint) onto the true wall — the contour emerges dot by dot.
    3. «عيون أخرى» — the modality grid: كاميرا (ضوء مرئي), ليدار (مسافات), سونار (صدى صوتي), IMU (تسارع ودوران), مُرمّزات (دوران العجلات) — each cell names what it measures.
    4. «الترشيح: تنظيف الضوضاء» — the filter pass sweeps the cloud: outlier dots fade and vanish; surviving dots snap onto clean line segments — «الحقيقة أبسط من الضوضاء».
    5. «معالم للخريطة» — the payoff: the segments and corners become landmark chips — زاوية، جدار — the compact world model handed to the next station; a compact payoff banner closes the stage (fixed banner lane, y≈472–524).
  - Build `src/components/animations/robotics/rb-perception-scene.tsx` inside `RbScene` (DWG RB-08); the sweep is a labeled beam («شعاع ليزر»), the dots are named measurements, the fade-out is the filter.
  - The payoff banner replaces the reference's overflowing corner note — compact, centered, inside bounds.
- **Resources:**
  - Motion — https://motion.dev/docs — beam rotation and dot placement timing
  - Brilliant — https://brilliant.org — time-of-flight intuition
- **Acceptance criteria:**
  - [ ] Range dots land on the true wall geometry in every play — measurement honesty, no random scatter after the sweep
  - [ ] Exclusive steps; every moving element named (LaserBeam, RangeDot, ModalityCell, OutlierDot, LandmarkChip)
  - [ ] The filter visibly removes only outliers — surviving dots never move after placement

**Sub-milestone M53.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the eternal ToF sweep tracing the room.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-perception-loop.tsx`: a mini robot at center, a room outline of walls around it.
  - `SweepBeam` rotates continuously; `RangeDots` appear at the beam's intersection with each wall and linger; once the full contour is traced, the dots fade together and the sweep begins again — scan, hold, clear.
  - 12 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline («مسح ليزري», «نقطة مدى»); author the loopDescription.
- **Resources:**
  - MDN animateTransform — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateTransform — beam rotation
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Dots appear only where the beam currently points — causality between beam and dot every cycle
  - [ ] All motion semantic — the beam is the sensor, the dots are measurements; nothing decorative

**Sub-milestone M53.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-perception`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); the modality grid's Arabic labels («مُرمّزات العجلات») are wide — explicit cell sizing.
  - Wire camera and orbit (zooming into the sweep is the intended read); verify 390 px, both themes, reduced motion.
  - Verify the payoff banner lane never intersects the room outline at either language's string widths.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No range dot lands outside the walls or on a label
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M53.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-perception`.
- **Tasks:**
  - Author `src/content/quizzes/rb-perception.ts` (6 questions): 4 MCQ (what ToF measures; why filtering exists; what features are; which sensor measures wheel rotation), 1 ordering (raw stream → sweep → filter → features), 1 matching (sensor ↔ what it measures).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-see-think-act`, next `rb-localization`).
  - Update the AGENTS.md ledger row for M53.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-perception` ships end-to-end — ToF sweep truthful, filtering shown as removal not decoration, audits green in both languages and themes, ambient sweep loop, quiz, and wiring complete.

---

#### Milestone M54 — تحديد الموقع (Localization)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M53

The lecture's localization story is genuinely dramatic: a robot counting its steps drifts, and its uncertainty grows into a cloud — until it recognizes a pillar, and the cloud collapses onto the truth in one measurement. Predict, measure, correct: the Bayesian loop, taught here with a belief cloud that breathes. This milestone ships `rb-localization` (DWG RB-09 · LOCALIZATION) with the belief-space guided scene, the ambient pillar cycle, the precision pass, and its quiz.

**Sub-milestone M54.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-localization`, minutes 9, difficulty متقدم.
- **Tasks:**
  - Author `src/content/robotics/rb-localization.ar.ts` (+ `.en.ts`): title «تحديد الموقع (Localization)», tagline «سحابة اعتقاد تنمو بالانجراف وتنكمش عند المعلم».
  - Overview: (1) odometry drifts — wheel slips accumulate, so the estimate and the truth diverge; uncertainty is not a detail, it is the state; (2) the landmark rescue — a known pillar in view is a measurement that collapses the belief onto the truth; (3) the loop — تنبّأ (predict), قِس (measure), صحّح (correct) — runs forever, the belief cloud breathing between them.
  - Analogy: «تمشي في الظلماء وتعدّ خطواتك: الشك يتراكم مع كل خطوة، حتى تلمس عمودًا تعرفه فتعرف مكانك فورًا». keyTerms: الانجراف (Drift), سحابة الاعتقاد (Belief Cloud), المعلم (Landmark), خريطة الاعتقاد (Belief Map), مرشح بايز (Bayesian Filter).
  - realWorld: GPS-denied warehouses where robots localize by lidar landmarks; why a robot that never re-localizes eventually believes it is inside a wall.
  - Register the five keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - Manim — https://www.manim.community — reference for belief-distribution visualization
- **Acceptance criteria:**
  - [ ] Content model complete; predict/measure/correct named exactly as the scene's phases
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M54.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: drift made visible as a growing cloud, the pillar collapse, and the belief heatmap.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-localization.ar.ts`):
    1. «أين أنا حقًّا؟» — the map shows the true robot pose (solid) and the estimated pose (ghost); they stand together at first — the gap will open.
    2. «الانجراف يتراكم» — the robot drives; wheel-slip sparks nudge the ghost off the truth; the belief cloud around the ghost grows with distance — «كل خطوة تزيد الشك».
    3. «العمود ينقذ» — a known pillar enters view; the measurement ray strikes it; the cloud snaps tight onto the true pose — the ghost and the robot reunite — «قياس واحد يعيد اليقين».
    4. «خريطة الاعتقاد» — the belief as a heatmap over candidate poses: the peak is the best estimate, the spread is confidence — tall and narrow means certain.
    5. «تنبّأ–قِس–صحّح» — the loop recap: three phase chips rotate as the cloud breathes — grow while moving, collapse at the pillar, grow again — forever.
  - Build `src/components/animations/robotics/rb-localization-scene.tsx` inside `RbScene` (DWG RB-09); the cloud is a labeled ellipse («سحابة الاعتقاد») whose radius is a state-synced readout.
  - The measurement ray is named («شعاع القياس»); the collapse animates radius, never position teleporting — correction is a pull, not a jump cut.
- **Resources:**
  - Motion — https://motion.dev/docs — cloud breathing and collapse springs
  - Brilliant — https://brilliant.org — uncertainty-as-distribution intuition
- **Acceptance criteria:**
  - [ ] Cloud radius grows monotonically while driving and collapses only on the pillar sighting — every play
  - [ ] Exclusive steps; every moving element named (GhostPose, DriftSpark, BeliefCloud, MeasureRay, HeatmapCell)
  - [ ] The collapse pulls the ghost — it never teleports; causality is preserved

**Sub-milestone M54.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the pillar cycle — move and drift, see and collapse, move again.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-localization-loop.tsx`: a mini map with the robot, its ghost, one pillar.
  - SEE–ACT–SEE rhythm: the robot moves (cloud grows, ghost drifts), the robot sees the pillar («رأى المعلم»), the cloud collapses (ghost snaps home), the robot moves again — the loop that never ends.
  - 12 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loopDescription naming the ghost, the cloud, and the pillar.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — growth and collapse windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Growth and collapse alternate strictly — no collapse without a preceding pillar sighting, every cycle
  - [ ] All motion semantic — the cloud is uncertainty, the ray is measurement, the drift is error

**Sub-milestone M54.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-localization`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); the heatmap's axis labels and the cloud's radius chip are the collision risks — explicit lanes.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion (the cloud holds mid-growth — a meaningful static frame).
  - Verify the cloud's maximum radius never swallows the pillar or crosses the map frame.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No glyph crosses the map frame or a heatmap label
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M54.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-localization`.
- **Tasks:**
  - Author `src/content/quizzes/rb-localization.ts` (6 questions): 4 MCQ (why drift accumulates; what collapses the belief cloud; what the heatmap peak means; what the predict step does), 1 ordering (predict → measure → correct), 1 matching (term ↔ meaning).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-perception`, next `rb-cognition`).
  - Update the AGENTS.md ledger row for M54.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-localization` ships end-to-end — drift, collapse, and the Bayesian loop dramatized truthfully, audits green in both languages and themes, ambient pillar cycle, quiz, and wiring complete.

---

#### Milestone M55 — الإدراك العالي والتخطيط (Cognition & Planning)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M54

Closes Robotics Phase 2 (الحلقة). Once the robot knows where it is and where it is going, thinking becomes search: the world model turns into a graph, a wavefront expands through it, and the first path found becomes the plan — until the world changes and a local detour must be found without starting over. This milestone ships `rb-cognition` (DWG RB-10 · COGNITION) with the graph-search guided scene, the detour ambient loop, the precision pass, and its quiz.

**Sub-milestone M55.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-cognition`, minutes 9, difficulty متقدم.
- **Tasks:**
  - Author `src/content/robotics/rb-cognition.ar.ts` (+ `.en.ts`): title «الإدراك العالي والتخطيط (Cognition & Planning)», tagline «من خريطة إلى قرار إلى مسار».
  - Overview: (1) the world model becomes a graph — nodes are places, edges are traversable connections; (2) goal selection plus graph search — a wavefront expands from the start until it reaches the goal, and the traced-back frontier is the path; (3) when an obstacle blocks an edge, local replanning explores around it — repair, not recompute.
  - Analogy: «خريطة المترو: المحطات عقد والخطوط أضلاع، وتطبيق الرحلات يبحث عن أقصر مسار — وإذا توقف خط، أعاد الحساب حول العطل دون أن يبدأ من الصفر». keyTerms: الرسم البياني (Graph), البحث في الرسم البياني (Graph Search), الهدف (Goal), إعادة التخطيط المحلي (Local Replanning), مسار الموجة (Wavefront).
  - realWorld: delivery robots re-routing around a closed corridor; vacuum robots planning room-by-room coverage; why planning and control are separate stations on the loop.
  - Register the five keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - Brilliant — https://brilliant.org — graph-search intuition
- **Acceptance criteria:**
  - [ ] Content model complete; graph terms match the scene's node and edge labels exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M55.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: map-to-graph, goal selection, the wavefront search, the obstacle detour, and the hand-off to motion.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-cognition.ar.ts`):
    1. «العالم رسم بياني» — a room map dissolves into its graph: place nodes connected by traversable edges — «هكذا يفكر الروبوت في المكان».
    2. «اختر هدفك» — a goal flag drops on one node; the start node lights; the search's question is set.
    3. «موجة البحث» — the wavefront expands from the start node by node («زيّن العقدة، ثم جيرانها»); reached nodes tint; the wave touches the goal and the found path lights edge by edge back to the start.
    4. «عقبة! أعد التخطيط» — an obstacle seals an edge mid-path; the affected segment grays; a local wavefront explores the neighboring edges; a detour locks in — «إصلاح موضعي لا حساب من الصفر»; the narration banner sits in the fixed top lane (y≈42, the reference's overflow fix).
    5. «من الخريطة إلى الحركة» — the final path hands off as a plan chip to the motion-control station (closing the M52 loop); the Phase 2 recap shows all five loop concepts complete (5 من 5).
  - Build `src/components/animations/robotics/rb-cognition-scene.tsx` inside `RbScene` (DWG RB-10); wavefront expansion is one frontier ring at a time — breadth, not a starburst.
  - The obstacle is a named node-state change («حافة مسدودة»); the detour path differs visibly from the original — the repair is legible.
- **Resources:**
  - Motion — https://motion.dev/docs — frontier ring expansion timing
  - Manim — https://www.manim.community — reference standard for search-algorithm visualization
- **Acceptance criteria:**
  - [ ] The wavefront expands one ring per beat and reaches the goal before any path lights — order is causality, every play
  - [ ] Exclusive steps; every moving element named (MapNode, GraphEdge, GoalFlag, FrontierRing, DetourPath, ObstacleSeal)
  - [ ] The detour avoids the sealed edge and reconnects to the original path downstream

**Sub-milestone M55.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: search, obstacle, detour — the planning drama in miniature, forever.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-cognition-loop.tsx`: a compact nine-node graph with start and goal.
  - `FrontierPulse` expands node to node toward the goal; the path lights; then an `ObstaclePop` seals the middle edge; the pulse re-expands locally; `DetourPath` glows as the new route; reset with the 3% end-fade law and begin again.
  - 12 s cycle, pure SMIL, clamped keyTimes; Arabic labels inline («بداية», «هدف», «عقبة», «مسار بديل»); author the loopDescription.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — phase windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Search always completes before the obstacle appears; detour always completes before reset — causal order every cycle
  - [ ] All motion semantic — pulses are the frontier, the pop is the world changing, the glow is the new plan

**Sub-milestone M55.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-cognition`, closing Robotics Phase 2.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); node labels on a graph are the classic collision risk — explicit node spacing and label offsets.
  - Wire camera and orbit (zooming into the wavefront is the intended read); verify 390 px, both themes, reduced motion.
  - Run `npm run audit:all -- --module=robotics` over the ten shipped concepts — Phase 2 closes green.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No edge line crosses a node label; the banner never overlaps the graph
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M55.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-cognition`, closing Phase 2.
- **Tasks:**
  - Author `src/content/quizzes/rb-cognition.ts` (6 questions): 4 MCQ (what graph nodes and edges represent; what the wavefront does; when local replanning triggers; what happens to the sealed edge), 1 ordering (graph → goal → search → path → obstacle → detour), 1 matching (term ↔ meaning).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-localization`, next `rb-middleware`).
  - Update the AGENTS.md ledger row for M55; verify the phase header shows الحلقة complete (5 of 5).
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly; phase completion indicator flips

**Milestone exit gate:** `rb-cognition` ships end-to-end — graph search and detour replanning truthful, audits green in both languages and themes — closing Robotics Phase 2 (الحلقة): five concepts complete.

#### Milestone M56 — الوسيط (Middleware)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M55

Opens Robotics Phase 3 (الأنظمة الموزعة). A robot is no longer one program: sensors, planners, and drivers run as separate modules — often on separate processors — and wiring every pair together point-to-point collapses into spaghetti. Middleware replaces the spaghetti with a bus and the discipline of publish/subscribe. This milestone ships `rb-middleware` (DWG RB-11 · MIDDLEWARE) with the bus guided scene, the DOS→NOS→middleware evolution, the ambient spine loop, the precision pass, and its quiz.

**Sub-milestone M56.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-middleware`, minutes 8, difficulty متوسط.
- **Tasks:**
  - Author `src/content/robotics/rb-middleware.ar.ts` (+ `.en.ts`): title «الوسيط (Middleware)», tagline «ناقل واحد يربط كل برمجيات الروبوت».
  - Overview: (1) the problem — n modules wired point-to-point need n(n−1)/2 links and every change rewires them; (2) the middleware bus — every module plugs in once and talks through named topics; publish/subscribe decouples producers from consumers; (3) the architectural evolution — distributed operating systems (DOS) gave a single system image, network operating systems (NOS) left machines autonomous but explicit, and middleware returned transparency as a layer above the network.
  - Analogy: «بدل أن يحفظ كل موظف أرقام زملائه ويتصل بكل واحد على حدة، لوحة إعلانات واحدة في الشركة: من ينشر يعلّق، ومن يهمّه الأمر يقرأ». keyTerms: الناقل (Bus), النشر والاشتراك (Publish/Subscribe), الموضوع (Topic), الوسيط (Middleware), نظام تشغيل الشبكة (NOS).
  - realWorld: ROS topics as the robotics house example; DDS in industrial fleets; CORBA as middleware history.
  - Register the five keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - ByteByteGo — https://bytebytego.com — pub/sub and bus framing
- **Acceptance criteria:**
  - [ ] Content model complete; the n(n−1)/2 claim matches the scene's spaghetti count exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M56.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: spaghetti, the bus, pub/sub in motion, the three-era evolution, and what middleware provides.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-middleware.ar.ts`):
    1. «وصلات السباغيتي» — six module boxes (مستشعرات، إدراك، تخطيط، تحكم، محركات، سجل) wired point-to-point; the link count chip climbs toward 15 — «كل وحدة جديدة تعقّد الشبكة».
    2. «الناقل» — the links dissolve; one horizontal bus appears; each module plugs into it exactly once — «من 15 وصلة إلى ستّ قابسات».
    3. «النشر والاشتراك» — the odometry node publishes a topic chip «odometry» onto the bus; it travels the bus; the planner node, subscribed, receives it — publishers and subscribers never name each other, only the topic.
    4. «تطور البنى» — three era columns: DOS «صورة نظام واحد»، NOS «أجهزة مستقلة واستدعاءات صريحة»، الوسيط «طبقة فوق الشبكة تعيد الشفافية» — an arrow of evolution across them.
    5. «ماذا يوفر الوسيط؟» — the service chips: اكتشاف الخدمات، تنظيم البيانات، جودة الخدمة — plus a ROS note «ROS هو الوسيط الأشهر في الروبوتات»; recap.
  - Build `src/components/animations/robotics/rb-middleware-scene.tsx` inside `RbScene` (DWG RB-11); topic chips are the only travelers, riding the bus and hopping off at subscribers (keep chips in the fixed center lane, x≈460 — the reference's overlap fix).
  - The link-count readout is state-synced with the spaghetti step; topic tokens stay Latin mono.
- **Resources:**
  - Motion — https://motion.dev/docs — dissolving links and chip travel
  - Brilliant — https://brilliant.org — decoupling intuition
- **Acceptance criteria:**
  - [ ] Topic chips depart the publisher and arrive at the subscriber in that order, riding the bus, never free-flying
  - [ ] Exclusive steps; every moving element named (ModuleBox, BusLine, TopicChip, EraColumn, ServiceChip)
  - [ ] The link-count chip matches the drawn links exactly (15 for six modules)

**Sub-milestone M56.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the middleware spine carrying topics forever.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-middleware-loop.tsx`: a horizontal spine with publisher nodes above and subscriber nodes below.
  - `TopicChips` (odometry, scan, cmd_vel) drop from publishers onto the spine, ride it, and hop off at their subscribers; subscriber glow marks receipt; chips stagger on negative delays so the spine always has traffic.
  - 11 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline («ناشر», «مشترك»); author the loopDescription naming the spine and the chips.
- **Resources:**
  - MDN animateMotion — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — chip paths
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Chips never leave the spine mid-ride and never land on a non-subscriber — routing is honest every cycle
  - [ ] All motion semantic — chips are topics, glows are receipt; nothing decorative

**Sub-milestone M56.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-middleware`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); the spaghetti step is dense — explicit node coordinates so links never cross a label; the era columns' Arabic captions are wide.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify topic tokens render mono LTR inside Arabic captions without reordering.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Latin tokens inside Arabic strings
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No link line crosses a module label; chips stay in their lane
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M56.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-middleware`.
- **Tasks:**
  - Author `src/content/quizzes/rb-middleware.ts` (6 questions): 4 MCQ (the problem middleware solves; what pub/sub decouples; what a topic is; the DOS→NOS→middleware order), 1 ordering (publish → ride the bus → deliver to subscriber), 1 matching (term ↔ role).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-cognition`, next `rb-distributed`).
  - Update the AGENTS.md ledger row for M56.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-middleware` ships end-to-end — the bus and pub/sub truthful, the three-era evolution taught, audits green in both languages and themes, ambient spine loop, quiz, and wiring complete.

---

#### Milestone M57 — الأنظمة الموزعة (Distributed Systems)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M56

A modern robot is a fleet of computers that must behave as one machine. The lecture grounds this in hardware: multiprocessor systems share memory inside one box; multicomputer systems pass messages across a network — and middleware spans the machines so modules stop caring which is which. The Lamport quip about the machine you never knew existed belongs here. This milestone ships `rb-distributed` (DWG RB-12 · DISTRIBUTED) with the hardware guided scene, the ambient spanning layer, the precision pass, and its quiz.

**Sub-milestone M57.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-distributed`, minutes 8, difficulty متوسط.
- **Tasks:**
  - Author `src/content/robotics/rb-distributed.ar.ts` (+ `.en.ts`): title «الأنظمة الموزعة (Distributed Systems)», tagline «حين يصبح الروبوت أسطولًا من الحواسيب».
  - Overview: (1) why distribute — perception, planning, and control cannot all meet their deadlines on one processor, and redundancy buys fault tolerance and scaling; (2) the two hardware shapes — multiprocessor: shared memory, one machine, tightly coupled; multicomputer: private memory per node, message passing over a network, each with its own OS; (3) middleware spans the machines and hides the network — the doorway to transparency.
  - Analogy: «المكتب الواحد بغرفة مشتركة يتحدث فيها الجميع وجهًا لوجه، مقابل فريق موزع بين مدن يتراسل — والوسيط هو نظام المراسلات الذي يجعل العمل واحدًا رغم المسافات». keyTerms: المعالجات المتعددة (Multiprocessor), الحواسيب المتعددة (Multicomputer), الذاكرة المشتركة (Shared Memory), تمرير الرسائل (Message Passing), الشفافية (Transparency).
  - realWorld: the Lamport quip in Arabic — «نظام موزع هو الذي يُعطِّل حاسوبك فشلُ حاسوب لم تكن تعرف بوجوده أصلًا»; autonomous cars running perception on separate compute units.
  - Register the five keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - ByteByteGo — https://bytebytego.com — distributed-system framing
- **Acceptance criteria:**
  - [ ] Content model complete; the Lamport quote appears verbatim in realWorld and in the scene
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M57.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the load problem, the two hardware shapes, the spanning middleware band, and the transparency doorway.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-distributed.ar.ts`):
    1. «لماذا التوزيع؟» — one CPU box juggles إدراك، تخطيط، تحكم balls; deadline chips blink late — «معالج واحد لا يكفي».
    2. «معالجات متعددة داخل جهاز» — the multiprocessor box: several CPUs over one shared-memory block — tight, fast, one machine — «ذاكرة واحدة للجميع».
    3. «حواسيب متعددة عبر شبكة» — the multicomputer: several boxes, each with private memory and its own OS, joined by a network; messages travel as packets — «لا ذاكرة مشتركة — رسائل فقط».
    4. «الوسيط يمتد عبر الأجهزة» — a middleware band stretches across all the boxes; modules plug into the band, not into each other's machines — «الوحدات لا تسأل: على أي جهاز يعمل زميلي؟».
    5. «مقدمة في الشفافية» — a module calls a service; the call lands on another machine without the caller ever learning where — the teaser for the eight dimensions; the Lamport quote pins in the fixed top lane; objective chips sit in one compact line (the reference's overflow fixes, kept).
  - Build `src/components/animations/robotics/rb-distributed-scene.tsx` inside `RbScene` (DWG RB-12); in step 4, the illusion box (modules appearing side by side) hides as the quote replaces it — the storytelling beat the reference discovered.
  - Message packets are named travelers; the middleware band is a labeled layer («طبقة الوسيط»), not a decorative stripe.
- **Resources:**
  - Motion — https://motion.dev/docs — band spanning and call-travel transitions
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one architecture per step
- **Acceptance criteria:**
  - [ ] Shared memory appears only in the multiprocessor step; packets appear only in the multicomputer step — no cross-contamination of models
  - [ ] Exclusive steps; every moving element named (CpuBox, SharedMemoryBlock, MsgPacket, MiddlewareBand, ServiceCall)
  - [ ] The remote call visibly crosses the network beneath the band — hiding the network is shown, not asserted

**Sub-milestone M57.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: two machines, one spanning layer, topics crossing forever.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-distributed-loop.tsx`: two machine boxes side by side, app nodes atop each, the middleware band spanning both.
  - `TopicDots` published on machine A ride the band and land at a subscriber on machine B, then the reverse — traffic flows both ways across the boundary; machine glyphs pulse on receipt.
  - 12 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline («جهاز أ», «جهاز ب», «طبقة الوسيط»); author the loopDescription.
- **Resources:**
  - MDN animateMotion — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — crossing paths
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Dots ride the band across the machine boundary — never teleport, never leave the band
  - [ ] All motion semantic — dots are messages, pulses are receipt, the band is middleware

**Sub-milestone M57.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-distributed`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); the Lamport quote in Arabic is the longest string on the stage — dedicated top lane with explicit width; objective chips on one line.
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify the middleware band spans the machine boxes symmetrically in both language layouts.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No packet or band edge crosses a machine label or the quote lane
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M57.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-distributed`.
- **Tasks:**
  - Author `src/content/quizzes/rb-distributed.ts` (6 questions): 4 MCQ (what multiprocessor systems share; how multicomputers communicate; the honest reason to distribute; what the middleware band spans), 1 ordering (DOS → NOS → middleware evolution), 1 matching (architecture ↔ trait).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-middleware`, next `rb-transparency`).
  - Update the AGENTS.md ledger row for M57.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-distributed` ships end-to-end — both hardware shapes taught without contamination, the spanning layer shown in motion, audits green in both languages and themes, ambient loop, quiz, and wiring complete.

---

#### Milestone M58 — الشفافية (Transparency)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M57

The lecture's taxonomy moment: eight dimensions of transparency, each answering "what does the system hide from you?" — access, location, migration, relocation, replication, concurrency, scaling, failure. A static list is forgettable; an interactive card grid where each card plays its own mini-drama is the module's most re-readable scene. This milestone ships `rb-transparency` (DWG RB-13 · TRANSPARENCY) with the card-grid guided scene, the ambient cycle, the precision pass, and its quiz.

**Sub-milestone M58.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-transparency`, minutes 9, difficulty متقدم.
- **Tasks:**
  - Author `src/content/robotics/rb-transparency.ar.ts` (+ `.en.ts`): title «الشفافية (Transparency)», tagline «ثمانية أبعاد تخفي بها المنظومة توزيعها».
  - Overview: (1) transparency defined — the system hides its distribution so users and programmers act as if everything were local and single; (2) the eight dimensions, each with a one-line drama: الوصول (same operations, local or remote), الموقع (you never learn where the resource lives), الهجرة (it moved; you noticed nothing), إعادة التموضع (it moved while you were using it), النسخ (many copies behave as one), التزامن (many users share without conflict), التوسع (the system grows without breaking your call), الفشل (a component dies and availability survives); (3) the honest caveat — perfect transparency is impossible; design chooses which dimensions to honor.
  - Analogy: «الهاتف: لا تعرف — ولا تحتاج أن تعرف — في أي مدينة يقف محدّثك ولا كيف يصل الصوت إليك». keyTerms: شفافية الوصول (Access Transparency), شفافية الموقع (Location Transparency), شفافية الهجرة (Migration Transparency), شفافية إعادة التموضع (Relocation Transparency), شفافية النسخ (Replication Transparency), شفافية التزامن (Concurrency Transparency), شفافية التوسع (Scaling Transparency), شفافية الفشل (Failure Transparency).
  - realWorld: cloud storage replicas you never see; a video call continuing through a server handover; why a site "never going down" usually means failures being hidden, not absent.
  - Register the eight keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - W3C Internationalization — https://www.w3.org/International/ — Arabic term-list consistency
- **Acceptance criteria:**
  - [ ] Content model complete; all eight dimensions named identically in content, scene, and quiz
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M58.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the concept, four waves of card reveals, and the interactive grid finale.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-transparency.ar.ts`):
    1. «ما الشفافية؟» — one service call travels to a remote machine; the caller's screen never shows the distance — «النظام يخفي توزيعه».
    2. «الوصول والموقع» — cards 1–2 reveal with mini-dramas: the same call works local or remote (الوصول); the resource's address stays unknown (الموقع).
    3. «الهجرة وإعادة التموضع» — cards 3–4: the resource node slides to a new machine between calls (الهجرة); then it moves mid-call and the call still completes (إعادة التموضع).
    4. «النسخ والتزامن والتوسع والفشل» — cards 5–8: replicas split the load yet behave as one (النسخ); two callers use the resource simultaneously (التزامن); nodes multiply while the call's shape stays unchanged (التوسع); a node dies and a replica answers instead (الفشل).
    5. «الجدول التفاعلي» — the full 4×2 grid settles; each card is clickable and expands its mini-drama; a challenge chip asks: «أي شفافية تخفي تعطل خادم؟» — the learner clicks الفشل to close.
  - Build `src/components/animations/robotics/rb-transparency-scene.tsx` inside `RbScene` (DWG RB-13); grid geometry explicit — 4×2 at fixed x/y, card width reserved for the longest Arabic name («شفافية إعادة التموضع», the reference's rescale fix).
  - Card interactions are keyboard-accessible buttons with `aria-pressed`; expanded cards render their drama inside the card's bounds.
- **Resources:**
  - Motion — https://motion.dev/docs — card reveal and expand transitions
  - Radix primitives — https://www.radix-ui.com/primitives — accessible interactive card patterns
- **Acceptance criteria:**
  - [ ] All eight cards fit the 960×540 grid with their Arabic names fully readable — no truncation, no clipping
  - [ ] Exclusive steps; every moving element named (TransparencyCard, ResourceNode, ReplicaNode, CallerDot, FailNode)
  - [ ] The interactive grid works by mouse and keyboard; the challenge resolves to الفشل

**Sub-milestone M58.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the eight cards breathing in sequence, each playing a hint of its drama.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-transparency-loop.tsx`: the compact 4×2 card grid with dimension numbers 1–8.
  - Each card pulses in order; while active, its icon animates a hint: the node slides (هجرة), replicas flash (نسخ), two dots arrive together (تزامن), a node dims while a twin answers (فشل) — one dimension at a time, a full cycle per eight pulses.
  - 14 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic card labels inline and static (only glow moves); author the loopDescription.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — eight-pulse windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Exactly one card is active at a time — strict sequencing, no overlapping pulses
  - [ ] All motion semantic — each pulse is one dimension hiding one fact of the distribution

**Sub-milestone M58.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-transparency` — the most label-dense scene in the module.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); eight long Arabic dimension names on one canvas — explicit card widths measured against the AR strings (~20% wider than EN), both grid rows checked.
  - Wire camera and orbit (zooming into one card's drama is the intended read); verify 390 px, both themes, reduced motion.
  - Verify the expanded card state stays inside its grid cell in both languages; verify the challenge chip never overlaps the grid.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — long Arabic labels in fixed cards
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages — all eight names readable in both themes
  - [ ] No expanded card, pulse, or chip crosses a neighboring card or the stage edge
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M58.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-transparency`.
- **Tasks:**
  - Author `src/content/quizzes/rb-transparency.ts` (6 questions): 4 MCQ (what transparency hides; which dimension hides a server crash; which dimension makes many copies behave as one; which covers a resource moving while in use), 1 ordering (the eight dimensions as taught), 1 matching (dimension ↔ its drama).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-distributed`, next `rb-scaling`).
  - Update the AGENTS.md ledger row for M58.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-transparency` ships end-to-end — eight dimensions taught as dramas, interactive grid accessible, audits green in both languages and themes, ambient eight-card loop, quiz, and wiring complete.

---

#### Milestone M59 — قابلية التوسع (Scaling)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M58

Every centralized system meets the same wall: one server, every client, one queue — and then the queue wins. The lecture's answer is a toolkit of three recipes — replication, partitioning, caching — each trading something (usually consistency) for capacity. The scene must show the bottleneck physically: dots piling up at one node, then flowing again through the decentralized fixes. This milestone ships `rb-scaling` (DWG RB-14 · SCALING) with the bottleneck guided scene, the ambient bottleneck-to-mesh loop, the precision pass, and its quiz.

**Sub-milestone M59.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-scaling`, minutes 8, difficulty متوسط.
- **Tasks:**
  - Author `src/content/robotics/rb-scaling.ar.ts` (+ `.en.ts`): title «قابلية التوسع (Scalability)», tagline «كيف تكبر المنظومة دون أن تنهار؟».
  - Overview: (1) the centralized bottleneck — one node serves everyone; latency grows with the queue, not the work; (2) the three recipes — النسخ (replication: copies share the load, at a consistency price), التقسيم (partitioning: split by domain, each slice serves its own), الذاكرة المؤقتة (caching: answers repeated questions close to the askers); (3) the honest ledger — every technique buys capacity and pays in coordination or staleness.
  - Analogy: «مطعم بنادل واحد يغرق في الطلبات: افتح فروعًا (نسخ)، خصّص كل فرع لجزء من القائمة (تقسيم)، وجهّز الأطباق الشائعة مسبقًا (ذاكرة مؤقتة)». keyTerms: عنق الزجاجة (Bottleneck), النسخ (Replication), التقسيم (Partitioning), الذاكرة المؤقتة (Caching), التناسق (Consistency).
  - realWorld: content delivery networks as caching at planetary scale; database shards; why a replica can briefly disagree with its master.
  - Register the five keyTerms in `entries-robotics.ts`.
- **Resources:**
  - ByteByteGo — https://bytebytego.com — scaling-techniques framing
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
- **Acceptance criteria:**
  - [ ] Content model complete; each technique's trade-off named, not just its benefit
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M59.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the collapse of the one-server world, then the three recipes, then the combined fleet.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-scaling.ar.ts`):
    1. «الخادم الواحد ينهار» — client dots stream toward one server; the queue grows visibly; the latency chip climbs into the red — «عنق الزجاجة».
    2. «النسخ (Replication)» — server copies appear; the dot stream splits among them; a consistency note lights — «النسخ قد تختلف لحظيًا».
    3. «التقسيم (Partitioning)» — the data splits by domain (طلبات، ملفات، رسائل); each partition serves its own dots — «كل شريحة تخدم جزءها».
    4. «الذاكرة المؤقتة (Caching)» — cache nodes sit near the clients; repeated requests answer locally; a hit-rate chip counts «إصابات الذاكرة».
    5. «الوصفات مجتمعة» — the final fleet: replicas + partitions + caches serving a wide client field smoothly; the latency chip returns to green; the consistency note returns as the closing caveat in its fixed lane (y≈170 — the reference's fix).
  - Build `src/components/animations/robotics/rb-scaling-scene.tsx` inside `RbScene` (DWG RB-14); technique cards live in the compact upper band (y≈430 — the reference's rescale), dots are the only travelers.
  - Queue length, latency color, and hit-rate are state-synced readouts driven by the same counters that draw the dots.
- **Resources:**
  - Motion — https://motion.dev/docs — stream splitting and queue growth
  - Brilliant — https://brilliant.org — load intuition
- **Acceptance criteria:**
  - [ ] The queue grows only in step 1 and shrinks or never forms after each recipe lands — every play
  - [ ] Exclusive steps; every moving element named (ClientDot, QueueBlob, ReplicaNode, PartitionSlice, CacheNode, LatencyChip)
  - [ ] The consistency caveat appears with the first replica, not as an afterthought in the summary alone

**Sub-milestone M59.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: from choke to mesh, forever.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-scaling-loop.tsx`: one compact stage, two phases on a shared clock.
  - Phase A: all dots converge on the single central node; the node pulses hot; a queue blob thickens beneath it («عنق الزجاجة»).
  - Phase B: replicas light around it, the stream splits, the queue dissolves, dots flow — «التوزيع يعالج». Reset with the 3% end-fade law.
  - 12 s cycle, pure SMIL, clamped keyTimes; Arabic labels inline; author the loopDescription naming the two phases.
- **Resources:**
  - MDN keyTimes — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/keyTimes — phase windows
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] The queue blob thickens only during the choke phase and dissolves only after replicas light — causal order every cycle
  - [ ] All motion semantic — dots are requests, the blob is the queue, lights are capacity

**Sub-milestone M59.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-scaling`.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); the fleet step is the densest — explicit node coordinates and card lanes (cards y≈430, note y≈170 — both reference fixes kept).
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Verify the latency chip's red state passes contrast in Terminal (the risk case).
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations in both languages
  - [ ] No dot stream crosses a technique card or the consistency note
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M59.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-scaling`.
- **Tasks:**
  - Author `src/content/quizzes/rb-scaling.ts` (6 questions): 4 MCQ (what a bottleneck is; what replication trades for capacity; what caching serves; what partitioning splits), 1 ordering (bottleneck → replicate → partition → cache → green latency), 1 matching (technique ↔ its restaurant-analogy move).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-transparency`, next `rb-architectures`).
  - Update the AGENTS.md ledger row for M59.
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly through the registry

**Milestone exit gate:** `rb-scaling` ships end-to-end — bottleneck and recipes dramatized truthfully with their trade-offs, audits green in both languages and themes, ambient choke-to-mesh loop, quiz, and wiring complete.

---

#### Milestone M60 — DOS/NOS والعميل–الخادم (Architectures)
**Phase:** D — Robotics Module · **Track:** Animation · **Depends on:** M59

The module capstone assembles Phase 3's argument: three ways to organize a distributed system — DOS with a single system image, NOS with autonomous machines and explicit remote access, middleware restoring transparency above both — plus client-server in its three-tier shape. With it, Phase D closes: fifteen concepts on the blueprint discipline that began with a word from 1921. This milestone ships `rb-architectures` (DWG RB-15 · ARCHITECTURES).

**Sub-milestone M60.1 — Arabic content authoring**
- **What:** The Arabic concept record (with English mirror) for `rb-architectures`, minutes 9, difficulty متقدم.
- **Tasks:**
  - Author `src/content/robotics/rb-architectures.ar.ts` (+ `.en.ts`): title «DOS/NOS والعميل–الخادم (Architectures)», tagline «ثلاث عمارات لتنظيم المنظومات الموزعة».
  - Overview: (1) DOS — a distributed operating system presents one system image; one kernel rules all machines; users see a single virtual machine; tightly integrated, hard to scale across ownership boundaries; (2) NOS — each machine keeps its own OS; remote resources are accessed explicitly (the NFS pattern); users know the network exists; (3) middleware — a layer above heterogeneous operating systems that returns transparency — and the three-tier client-server layering (عرض، منطق، بيانات) as the era's dominant deployment shape.
  - Analogy: «ثلاث طرق لإدارة شركة متعددة الفروع: إدارة مركزية واحدة تحكم كل شيء (DOS)، أو فروع مستقلة تتناسق صراحةً (NOS)، أو طبقة إدارة وسطى توحّد التعامل فوق الجميع (الوسيط)». keyTerms: نظام التشغيل الموزع (DOS), نظام تشغيل الشبكة (NOS), الوسيط (Middleware), العميل–الخادم (Client-Server), الطبقات (Tiers).
  - realWorld: NFS as the NOS classic; web applications as three-tier everywhere; microservices as the middleware-era descendants.
  - Register the five keyTerms in `entries-robotics.ts`.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — term renderings
  - ByteByteGo — https://bytebytego.com — client-server layering framing
- **Acceptance criteria:**
  - [ ] Content model complete; the comparison table's row labels match the scene's table exactly
  - [ ] Glossary registration passes the orphan-term CI check

**Sub-milestone M60.2 — Guided scene storyboard and build**
- **What:** The five-step guided scene: the three architecture families one by one, then the comparison table and the three-tier diagram side by side.
- **Tasks:**
  - Storyboard five exclusive steps (Arabic titles + narrations in `src/content/robotics/steps/rb-architectures.ar.ts`):
    1. «ثلاث عمارات» — three empty architecture frames stand side by side with their names — DOS، NOS، الوسيط — the step's question: what differs?
    2. «DOS: صورة نظام واحد» — the DOS frame fills: one kernel glyph spanning every machine; a user sees a single desktop — «كل الأجهزة تعمل كجهاز واحد».
    3. «NOS: أجهزة مستقلة» — the NOS frame: each machine keeps its own OS glyph; a user explicitly mounts a remote disk (NFS chip) — «ترى الشبكة وتخاطبها بالاسم».
    4. «الوسيط: طبقة فوق الجميع» — the middleware frame: heterogeneous machines, a spanning band above them, modules calling services unaware of place — «الشفافية تعود فوق التنوع».
    5. «العميل–الخادم بثلاث طبقات» — the final composition: a compressed comparison table (DOS/NOS/الوسيط × الصورة، الاستقلالية، الشفافية) in the upper band (y≈246, the reference's fix) above a three-tier diagram: عميل (عرض) → خادم التطبيق (منطق) → خادم البيانات (بيانات); a request dot descends the tiers, a response dot ascends; module-close badge «الروبوتات: 15 من 15».
  - Build `src/components/animations/robotics/rb-architectures-scene.tsx` inside `RbScene` (DWG RB-15); tier devices stay in the lower band (y≈485); request/response dots are chained Exchange messages.
  - The table is a readout — its cells state-sync with whichever architecture step is active before step 5 settles it.
- **Resources:**
  - Motion — https://motion.dev/docs — frame-fill and tier-dot choreography
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — one architecture per step
- **Acceptance criteria:**
  - [ ] Each architecture's defining glyph appears only in its own step — no model blending; the table summarizes only settled facts
  - [ ] The request dot visits tiers in order (عرض → منطق → بيانات) and the response reverses it, chained on arrival — every play
  - [ ] Exclusive steps; every moving element named (KernelGlyph, OsGlyph, MountChip, TierNode, RequestDot, ResponseDot)

**Sub-milestone M60.3 — Ambient loop scene**
- **What:** The 480×270 ambient loop: the three-tier request cycle running forever.
- **Tasks:**
  - Build `src/components/animations/ambient/robotics/rb-architectures-loop.tsx`: three tier bands labeled عرض / منطق / بيانات with a client, application, and data node.
  - `RequestDot` descends the tiers with a GET chip; at the data tier a `ResponseDot` ascends with a payload chip; the client glows on receipt; staggered repeats keep a second pair in flight so the bands always breathe.
  - 11 s cycle, pure SMIL, clamped keyTimes, ~3% end fades; Arabic labels inline; author the loopDescription naming the tiers and the two dots.
- **Resources:**
  - MDN animateMotion — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — tier paths
  - W3C — https://www.w3.org — SMIL timing model
- **Acceptance criteria:**
  - [ ] Response departs exactly when the request reaches the data tier — chained causality every cycle
  - [ ] All motion semantic — dots are requests and responses, bands are tiers; nothing decorative

**Sub-milestone M60.4 — Precision and integration pass**
- **What:** The audit and integration sweep for `rb-architectures` — and the Phase D module closeout.
- **Tasks:**
  - Run bounds and text-overlap audits (AR + EN, first and last step); the table-plus-tiers composition is the module's densest — explicit cell widths, table at y≈246, tier devices at y≈485 (both reference fixes).
  - Wire camera and orbit with the reset law; verify 390 px, both themes, reduced motion.
  - Run `npm run audit:all -- --module=robotics` — all fifteen concepts green in both languages; record the Phase D audit row in the AGENTS.md ledger.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audits and module closeout
  - axe-core — https://github.com/dequelabs/axe-core — overlay accessibility scan on the final concept
- **Acceptance criteria:**
  - [ ] Bounds 0 and text-overlap 0 violations for `rb-architectures` in both languages
  - [ ] The module-wide audit:all report is green for all fifteen robotics concepts, AR + EN — Phase D closes at the reference platform's standard
  - [ ] Labels horizontal, ≥12 px, contrast ≥4.5:1 in both themes

**Sub-milestone M60.5 — Quiz and deep-dive wiring**
- **What:** The question bank and wiring for `rb-architectures`, closing the Robotics module.
- **Tasks:**
  - Author `src/content/quizzes/rb-architectures.ts` (6 questions): 4 MCQ (what DOS presents to its users; the NOS access pattern; where middleware sits; the three tiers in order), 1 ordering (a request's descent through the tiers and the response's ascent), 1 matching (architecture ↔ its defining property).
  - Wire glossary anchors, the AI tutor payload, and prev/next (previous `rb-scaling`, next `py-variables` through the registry once Phase E ships — never hardcoded).
  - Update the AGENTS.md ledger row for M60; verify the module header shows الروبوتات complete (15 of 15).
- **Resources:**
  - Vitest — https://vitest.dev — bank validation
- **Acceptance criteria:**
  - [ ] Bank passes M30 validation; completion wires progress
  - [ ] Prev/next resolve correctly across the module boundary; the Robotics completion indicator flips

**Milestone exit gate:** `rb-architectures` ships end-to-end — three architectures distinguished without blending, three-tier causality chained, module-close audits green — and Phase D closes with the Robotics module complete: fifteen concepts, every audit green in both languages and themes, the blueprint house style carried from `DWG RB-01` to `DWG RB-15`.

### 7.5 Phase E — Python Module (M61–M75)

#### Milestone M61 — المتغيرات (Variables)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M60 (Phases A–D complete: engine, camera, audits, Networking + Robotics)

Opens Phase E and plants the module's house style — a syntax-colored code-editor language: CodeBox (chrome with line numbers), CodeLine (role-colored tokens), VarBox (variable memory cells), built once and inherited by all fifteen concepts. Variables come first: every later concept manipulates this binding. Technical truth: assignment re-binds a name, never mutates it; identifiers stay Latin, LTR, mono.

**Sub-milestone M61.1 — Arabic content authoring**
- **What:** Author the complete Arabic content record for `py-variables`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-variables`, phase «الأساسيات», order 1, minutes 8, accent `#4F7A52`; title «المتغيرات (Variables)» + tagline; overview ×3 (trio; assignment creates the name; labels re-bind).
  - Analogy «الاسم ملصقة لا إناء» — a sticky label on a kitchen jar; moving the label never changes the jars.
  - keyTerms (Latin + Arabic gloss): assignment (الإسناد), binding (الربط), reassignment (إعادة الإسناد), garbage collection (تجميع النفايات), `id()`; realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic terminology
  - W3C Internationalization — https://www.w3.org/International/ — locale conventions
- **Acceptance criteria:**
  - [ ] Typecheck passes; overview is exactly 3 paragraphs of 3-5 sentences
  - [ ] Every keyTerm carries Latin term + Arabic gloss; first-use parenthesis rule grepped

**Sub-milestone M61.2 — Guided scene storyboard + build**
- **What:** Build module primitives and the five-step guided scene `src/components/animations/python/py-variables.tsx` (960×540, exclusive step blocks).
- **Tasks:**
  - Create `src/components/animations/python/shared.tsx`: CodeBox (chrome, gutter), CodeLine (`segs: [text,color][]`, LTR mono), VarBox (name + value cell), token colors KW/STR/NUM/FN/CM/OP via CSS variables.
  - Step 1 «ثلاث أفكار تتشاركها كل اللغات» — three cards VALUE / VARIABLE / TYPE.
  - Step 2 «الإسناد يخلق الاسم» — `x = 10`; a cell materializes; the name tag `x` binds to it.
  - Step 3 «الأسماء ملصقات لا صناديق» — two name tags point at one shared cell.
  - Step 4 «إعادة الإسناد تعيد توجيه الملصق» — `x = 5`; the tag hops cells; the old 10 dims («تُجمَع كنفاية»); `id()` addresses on both cells.
  - Step 5 «النمط يتوسع» — `name = "Ali"`, `is_student = True`, `x = x + 1` with right-side-first annotation; readouts `type(x) → <class 'int'>`, `x → 11`.
  - Register in `src/components/animations/registry.tsx`; stage URL `deepwire://python/py-variables/visualizer`.
- **Resources:**
  - Motion — https://motion.dev — tag-hop keyframes, step entrances
  - MDN `dir` attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR code in RTL documents
- **Acceptance criteria:**
  - [ ] Copy-exact readouts; identifiers LTR mono, never translated; exclusive blocks, no stacking
  - [ ] Three failure modes green: arrows anchor to cell edges, labels horizontal ≥12px ≥4.5:1, motion named (hop = rebinding, dim = garbage collection)

**Sub-milestone M61.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-variables.tsx`, 8s cycle.
- **Tasks:**
  - Static: code line `x = 10` in token colors; memory cells `10` and `5`.
  - Moving, each named: the name tag `x` hops from cell 10 to cell 5 (`animateTransform`); the binding arrow swaps targets; cell 10 dims — the orphaned value.
  - keyTimes clamped to [0,1], strictly monotonic; end fades ≤3% of cycle; Arabic labels inline («الأسماء ملصقات لا صناديق») with the mono → Arabic font chain; verify card and Loop mode.
- **Resources:**
  - MDN `animateTransform` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateTransform — SMIL translate windows
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic strings in LTR SVG
- **Acceptance criteria:**
  - [ ] Zero JS per frame; 8s cycle; keyTimes span [0,1], strictly monotonic
  - [ ] Every moving element named; labels ≥12px horizontal, both themes legible; reduced-motion static frame

**Sub-milestone M61.4 — Precision & integration pass**
- **What:** Run deterministic audits and full integration (camera, orbit, themes, languages, mobile); fix every violation.
- **Tasks:**
  - Bounds audit: every visible SVG element's bbox inside the stage rect, 2px tolerance, first + last step, AR + EN.
  - Text-overlap audit: pairwise text bbox intersections >5×5px fail; measure Arabic strings (≈20% wider than EN).
  - Camera: cursor-anchored wheel zoom (1–4.5×), right-drag pan, orbit tilt (~35°/25°), reset on concept/mode change.
  - Both themes (CSS variables only); mobile 390px letterbox check.
- **Resources:**
  - Playwright — https://playwright.dev — headless audit runner
  - MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties — RTL-safe fixes
- **Acceptance criteria:**
  - [ ] 0 out-of-bounds elements, 0 text-on-text overlaps, both languages, first + last step
  - [ ] Failure modes re-verified after fixes: true anchors, readable labels, named motion
  - [ ] Camera + orbit verified programmatically; both themes pass; 390px clean

**Sub-milestone M61.5 — Quiz + deep-dive wiring**
- **What:** Wire quiz, glossary links, tutor payload, and navigation.
- **Tasks:**
  - Author `src/content/python/quizzes/py-variables.ts`: 4 Arabic-explained MCQs — rebinding vs mutation, fate of the old 10, `x = x + 1` order, `id()` meaning.
  - Link every keyTerm to its deep-dive «المصطلحات» anchor and the module glossary.
  - Export the tutor context payload (overview, analogy, keyTerms, five step narrations) shaped for `/api/explain` (M76).
  - Navigation: prev = last Robotics concept (module boundary); next `py-types`; header «الأساسيات · 1/3».
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
  - Vitest — https://vitest.dev — payload-shape unit test
- **Acceptance criteria:**
  - [ ] Quiz renders in the shared quiz component with verified answer logic
  - [ ] Payload validates against TutorContext; prev/next cross the module boundary

**Milestone exit gate:** Content, guided scene, ambient loop, green AR+EN audits, quiz/payload/nav wired — plus the reusable CodeBox/CodeLine/VarBox primitives M62–M75 inherit.

#### Milestone M62 — الأنواع (Types)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M61

Every value a learner creates lives in one of eight boxes, and this milestone makes the taxonomy physical: two shelves — scalars (int, float, str, bool) above, collections (list, tuple, dict, set) below — each box filling with a live example while a `type()` readout echoes it. Technical truth: readouts are copy-exact (`<class 'float'>`) and illegal mixing raises a real, shown `TypeError`.

**Sub-milestone M62.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-types`: the eight-box taxonomy, dynamic typing, operation legality.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-types`, phase «الأساسيات», order 2, minutes 8; overview ×3 (two shelves; what each scalar holds; collections as design choice).
  - Analogy «مطبخ برفّين» — a shelf of single ingredients above, a shelf of containers below.
  - keyTerms: dynamic typing (التنميط الديناميكي), `type()`, TypeError (خطأ النوع), scalar (قيمة مفردة), collection (مجموعة); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic terminology
  - Brilliant — https://brilliant.org — taxonomy-first pacing reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; all eight type names Latin with Arabic glosses on first use
  - [ ] Overview is 3 paragraphs of 3-5 sentences

**Sub-milestone M62.2 — Guided scene storyboard + build**
- **What:** Build the five-step scene `src/components/animations/python/py-types.tsx` — two shelves of eight type boxes with live `type()` readouts.
- **Tasks:**
  - Step 1 «ثمانية صناديق» — two shelf rails: scalar boxes above, collection boxes below; captions «القيم المفردة» / «المجموعات».
  - Step 2 «القيم المفردة» — boxes fill with `10`, `3.14`, `"Python"`, `True`; readout `type(3.14) → <class 'float'>`.
  - Step 3 «المجموعات» — boxes fill with `[1,2,3]`, `(1,2,3)`, `{"name": "Ali"}`, `{1,2,3}`; shapes mirror their brackets.
  - Step 4 «ديناميكي لكنه صارم» — REPL strip: assign without declaring; `"1" + 1` raises a `TypeError` collision flash.
  - Step 5 «الاختيار تصميم» — intent-to-box strip: نص ← str، مرتب ويُحرَّر ← list، ثابت ← tuple، بحث بالتسمية ← dict، الفرادة ← set.
  - Register in the scene registry; state-sync readouts update per step.
- **Resources:**
  - Motion — https://motion.dev — staggered box entrances (40-80 ms)
  - MDN `dir` attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR literals in Arabic captions
- **Acceptance criteria:**
  - [ ] `type()` readouts copy-exact; the `TypeError` fires at the true failing expression
  - [ ] Three failure modes green: boxes anchored on rails, labels horizontal ≥12px ≥4.5:1, every animated fill a named example value

**Sub-milestone M62.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-types.tsx`, 10s cycle: eight type boxes flashing in sequence.
- **Tasks:**
  - Layout mirrors the guided scene: scalar row above, collection row below, each box with its example value.
  - Timed windows light each box ~1.15s in turn (index-based positions — never `charCodeAt` math); a PhaseFlash tick marks the `type()` moment.
  - Arabic labels inline («ثمانية صناديق، كل قيمة في أحدها» + shelf captions); end fades ≤3%.
- **Resources:**
  - MDN `animate` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animate — opacity window keying
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions in LTR SVG
- **Acceptance criteria:**
  - [ ] Pure SMIL, zero JS per frame; 10s cycle; keyTimes clamped, strictly monotonic
  - [ ] Each flash is the named type on stage; labels ≥12px horizontal; reduced-motion static all-boxes frame

**Sub-milestone M62.4 — Precision & integration pass**
- **What:** Audits and integration for `py-types`, focused on the eight boxed literals — the widest text in the module so far.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; the dict literal is the widest string — measure its Arabic-captioned variant too.
  - Camera + orbit wired, reset on mode change; both themes — box strokes and readouts use CSS variables only.
  - Mobile 390px: the two-shelf grid letterboxes without horizontal overflow.
- **Resources:**
  - Playwright — https://playwright.dev — deterministic audit execution
  - web.dev — https://web.dev — contrast and legibility checks
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages
  - [ ] Arabic label widths measured and fitted (≈20% wider than EN); both themes pass; 390px clean
  - [ ] Failure modes re-verified: anchors exact, labels readable, motion named

**Sub-milestone M62.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-types`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-types.ts`: predicting `type()` outputs, scalar vs collection, legal operations per box, choosing the box for an intent.
  - Extend `src/content/python/glossary.ts` with the eight type names; deep-dive links; export the tutor payload (step-3 narration included so the tutor can discuss collections).
  - Navigation: prev `py-variables`, next `py-operators`, header «الأساسيات · 2/3».
- **Resources:**
  - Vitest — https://vitest.dev — quiz answer-key test
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key verified by unit test; explanations MSA with Latin type names
  - [ ] Glossary links resolve; payload includes all five step narrations; prev/next correct

**Milestone exit gate:** The eight-box taxonomy ships as content, a guided scene with exact `type()` readouts, a flashing ambient loop, and green audits in AR + EN.

#### Milestone M63 — العمليات (Operators)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M62

Operators are where beginners meet silent surprises — `6 / 3` returning `2.0`, `//` quietly flooring, `==` confused with `=`. This milestone turns the operator system into a landscape: family cards, a precedence tower, live special-arithmetic evaluation, and a register evolving through a `+=` chain. Technical truth: precedence rules evaluation, `/` always yields float, and `=` assigns — never equality.

**Sub-milestone M63.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-operators`: four families, the special trio, the assignment family.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-operators`, phase «الأساسيات», order 3, minutes 9; overview ×3 (operators act on values; families and precedence; the `+=` shorthand family).
  - Analogy «ورشة بعدّادات» — a workshop of machines posting results; comparison machines only post «نعم» أو «لا».
  - keyTerms: operator (المعامل), precedence (أسبقية العمليات), floor division (القسمة المحذوفة), remainder (الباقي), augmented assignment (الإسناد المركّب); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic operator terminology
  - ByteByteGo — https://bytebytego.com — layered-explanation structure reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; operator symbols stay Latin mono inside Arabic prose
  - [ ] Overview covers all four families and states `/` always yields float

**Sub-milestone M63.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-operators.tsx`, five steps: family cards + precedence tower, special arithmetic, comparisons, logical lanes, `+=` register.
- **Tasks:**
  - Step 1 «أربع عائلات» — four family cards plus the precedence tower: `()` → `**` → `* / // %` → `+ -` → comparisons → `not` → `and` → `or`.
  - Step 2 «الحسابية — ومعها الثلاثة الخاصة» — live evaluations `10 // 3 → 3`, `10 % 3 → 1`, `10 ** 3 → 1000`; `6 / 3 → 2.0` flagged with a float badge.
  - Step 3 «المقارنة — أسئلة بإجابات منطقية» — `==` vs `=` callout; `x = 5`, `y = 3`: `x == y → False`, `x != y → True`, `x > y → True`.
  - Step 4 «المنطقية — and وor وnot» — truth lanes: `a and b`, `a or b`, `not a` chips flowing into True/False bins.
  - Step 5 «الإسناد — عائلة +=» — the register evolves `10 → 15 → 12 → 24 → 6.0 → 2` via `+=`, `-=`, `*=`, `/=`, `%=`, each operator stamped on apply.
  - Register in the scene registry; a readout strip tracks the register per step.
- **Resources:**
  - Motion — https://motion.dev — register transitions, chip flows
  - Manim — https://www.manim.community — stepwise evaluation framing reference
- **Acceptance criteria:**
  - [ ] Every displayed result is copy-exact Python output (`2.0` keeps its `.0`); tower rungs never overlap
  - [ ] Failure modes green: chips anchored to lanes, labels ≥12px horizontal ≥4.5:1, motion named (chip = operand, register change = one augmented assignment)

**Sub-milestone M63.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-operators.tsx`, 9s cycle: expression evaluations beside a pulsing `+=` register.
- **Tasks:**
  - Left column: five expressions time-slice in (`10 // 3 → 3` «قسمة محذوفة», `10 % 3 → 1` «الباقي», `10 ** 3 → 1000`, `5 > 3 → True`, `True and False → False`).
  - Right: the register `x += …` cycling values `15 → 12 → 24 → 2` in timed windows — the accumulator updating.
  - True/False tints green/coral matching the guided scene; end fades ≤3%; caption «حساب · مقارنة · منطق · إسناد».
- **Resources:**
  - MDN `animate` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animate — timed text windows
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic labels beside LTR expressions
- **Acceptance criteria:**
  - [ ] Pure SMIL; 9s cycle; keyTimes clamped, strictly monotonic; no phase ghosting
  - [ ] Each timed element maps to a named expression or register update; labels ≥12px horizontal; reduced-motion static frame

**Sub-milestone M63.4 — Precision & integration pass**
- **What:** Audits and integration for `py-operators`, focused on dense inline math text — Phase 1's highest text-collision risk.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; tower rungs and expression results are the priority pairs.
  - Camera + orbit wired, reset on mode change; both themes — operators use the OP token variable, never hardcoded hex.
  - Bidi check: every expression is one LTR run (`direction="ltr"`) even between Arabic labels; mobile 390px verification.
- **Resources:**
  - Playwright — https://playwright.dev — audit runner
  - MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties — RTL layout fixes
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages; audits in the CI batch
  - [ ] Failure modes re-verified: exact anchors, readable labels, named motion
  - [ ] Both themes render; 390px clean; camera + orbit reset correctly

**Sub-milestone M63.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-operators`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-operators.ts`: `//` vs `/` vs `%` outputs, `==` vs `=`, precedence prediction, the register chain's final value.
  - Extend the glossary with family and precedence terms; export the tutor payload (narrations must let the tutor explain `6 / 3 → 2.0`).
  - Navigation: prev `py-types`, next `py-conditions`; header «الأساسيات · 3/3» — closing Phase 1.
- **Resources:**
  - Vitest — https://vitest.dev — answer-key and precedence tests
  - Brilliant — https://brilliant.org — difficulty laddering reference
- **Acceptance criteria:**
  - [ ] Answer key unit-tested against real Python semantics
  - [ ] Glossary links resolve; payload complete; Phase 1 shows 3/3 on return

**Milestone exit gate:** Four families taught with exact results, a precedence tower, the `+=` register, green AR+EN audits, and Phase 1 «الأساسيات» complete.

#### Milestone M64 — الشروط (Conditions)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M63

Conditions are the first place a program gains agency, and the mental model that sticks is a flowchart: a token arrives at a diamond and one path lights. This milestone renders `if`/`elif`/`else` as exactly that — a flowing token taking branches, a truthiness meter showing what Python actually tests, and a live console. Technical truth: checks evaluate top-to-bottom, the first true branch wins, and skipped checks must visibly dim rather than vanish.

**Sub-milestone M64.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-conditions`: branching, exclusivity, first-match-wins, truthiness.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-conditions`, phase «التحكم», order 4, minutes 9; overview ×3 (the single fork of `if`; the two roads of `else`; the `elif` ladder and first-match-wins).
  - Analogy «مفتش مفترق الطرق» — an officer sends each car down exactly one road, checking signs top to bottom; once one matches, the rest are ignored.
  - keyTerms: condition (الشرط), branching (التفرّع), truthiness (الصدقية), exclusive branches (الفروع الحصرية), indentation (الإزاحة); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic control-flow terminology
  - W3C Internationalization — https://www.w3.org/International/ — Arabic punctuation in samples
- **Acceptance criteria:**
  - [ ] Typecheck passes; `if`/`elif`/`else` stay Latin in all Arabic prose
  - [ ] Overview states exclusivity and first-match-wins explicitly

**Sub-milestone M64.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-conditions.tsx` — a code panel beside a flowchart, a token flowing through it, and a live output console.
- **Tasks:**
  - Step 1 «if — المفترق الواحد» — oval start → diamond `x > 0 ?` → action rectangle; a falsy meter makes the token visibly skip the block.
  - Step 2 «if / else — الطريقان» — branches «نعم» / «لا»; the token takes exactly one; the other dims.
  - Step 3 «سلاسل elif — أول مطابقة تفوز» — three diamonds; the token stops at the first true check; downstream checks dim, never evaluated.
  - Step 4 «شكل مخطط التدفق» — anatomy labels: بيضاوي البداية، معيّن القرار، مستطيلات الأفعال، النهاية — mapping indentation to shapes.
  - Step 5 «مباشر: موجب، صفر، سالب» — three runs (`x = 10`, `x = 0`, `x = -7`); the truthiness meter fills per value; the console prints «موجب» / «صفر» / «سالب».
  - Register in the scene registry; the console is a state-sync readout.
- **Resources:**
  - Motion — https://motion.dev — token path animation, branch highlighting
  - MDN `dir` attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR conditions, Arabic console strings
- **Acceptance criteria:**
  - [ ] Causality exact: a branch lights only after its diamond evaluates; skipped checks stay visible but dimmed
  - [ ] Failure modes green: token anchored to wire paths, labels ≥12px horizontal ≥4.5:1, motion named (token = program flow, meter = truthiness)

**Sub-milestone M64.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-conditions.tsx`, 9s cycle: the decision diamond with a dot taking alternating branches.
- **Tasks:**
  - Static: diamond `x > 0 ?` with two wires — «نعم ← if» green, «لا ← else» coral; `x = 10` flipping to `x = -3` mid-cycle via fill keyTimes.
  - Moving: a PhaseDot travels the true wire in the first half, the false wire in the second — two named runs (x positive, x negative).
  - Result chips time-slice in («موجب» true path, «سالب» false path); fades ≤3%; caption «أول فرع مطابق يفوز».
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — windowed dot travel
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic labels in LTR flowcharts
- **Acceptance criteria:**
  - [ ] Pure SMIL; 9s cycle; keyPoints/keyTimes clamped to [0,1], strictly monotonic
  - [ ] Both dot windows are named runs; labels ≥12px horizontal; no phase ghosting; reduced-motion static diamond

**Sub-milestone M64.4 — Precision & integration pass**
- **What:** Audits and integration for `py-conditions` — flowcharts are label-dense, so text overlap is the primary risk.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; the three-diamond ladder is the worst case — add a mid-step audit for this concept.
  - Camera + orbit; both themes — diamond strokes and branch colors from CSS variables.
  - Verify meter labels fit at 390px; console strings render in the Arabic face while `x > 0` stays mono LTR.
- **Resources:**
  - Playwright — https://playwright.dev — audit execution including the ladder mid-step
  - web.dev — https://web.dev — label contrast verification
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps across first + mid + last steps, both languages
  - [ ] Failure modes re-verified: exact anchors, readable labels, named motion
  - [ ] Camera + orbit reset; both themes pass; 390px clean

**Sub-milestone M64.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-conditions`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-conditions.ts`: which branch runs for a given x, first-match ordering, truthiness of `0`, `""`, `"text"`, `elif` vs multiple `if`s.
  - Glossary entries for branching and truthiness; export the tutor payload (step-5 live-run narrations let the tutor trace specific x values).
  - Navigation: prev `py-operators`, next `py-loops`; header «التحكم · 1/3».
- **Resources:**
  - Vitest — https://vitest.dev — branch-outcome answer-key tests
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key covers exclusivity and truthiness edge cases
  - [ ] Glossary links resolve; payload complete; prev/next correct

**Milestone exit gate:** Branching taught as a causal flowchart with a truthiness meter and live console, an ambient decision-diamond loop, audits green including the ladder mid-step, Phase 2 «التحكم» opened.

#### Milestone M65 — الحلقات (Loops)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M64

Loops are where programs earn their keep — and where beginners create their first infinite one. This milestone animates `for` as an item highlight stepping across list cells with a `range` rail, `while` as a condition meter that must drain, and `break`/`continue` as real exits from a circular track. Technical truth: `while` re-tests before every iteration and `break` leaves immediately.

**Sub-milestone M65.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-loops`: iteration over sequences, condition-driven repetition, loop control.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-loops`, phase «التحكم», order 5, minutes 10; overview ×3 (`for` walks any iterable; `while` repeats while a condition holds; `break`/`continue` control from inside).
  - Analogy «طابور المدرسة» — a teacher calls names one by one (`for`); a gatekeeper admits students while the yard is not full (`while`); one is sent home early (`break`), another skipped (`continue`).
  - keyTerms: iteration (التكرار), iterable (قابل للتكرار), loop variable (متغير الحلقة), infinite loop (حلقة لانهائية), early exit (خروج مبكر); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic iteration terminology
  - Brilliant — https://brilliant.org — stepwise pacing reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; `for`, `while`, `break`, `continue` stay Latin throughout
  - [ ] Overview names the three-part `while` pattern and the infinite-loop failure

**Sub-milestone M65.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-loops.tsx` — list-cell stepping with a highlight cursor, a `range` rail, a draining condition meter, and a circular track with break/continue gates.
- **Tasks:**
  - Step 1 «for — مرّ على تسلسل» — cells `[10, 20, 30, 40]` with an index ruler; the cursor steps cell-to-cell; a `range(1, 6)` rail lights five ticks.
  - Step 2 «while — كرّر حتى الكذب» — countdown `n = 5`; the condition meter drains one segment per lap; a no-change variant loops forever, flagged «حلقة لانهائية».
  - Step 3 «break — توقف كل شيء» — the token exits mid-lap through the break gate; remaining items stay unvisited.
  - Step 4 «continue — تخطَّ هذا» — a marked item is skipped: the cursor jumps to the next iteration without leaving the track.
  - Step 5 «الاختيار بينهما» — split panel: `for` (known collection) vs `while` (condition); both print `1 2 3 4 5`.
  - Register in the scene registry; exclusive blocks per story beat.
- **Resources:**
  - Motion — https://motion.dev — cursor stepping with scene springs (200/26)
  - Manim — https://www.manim.community — tick-by-tick count-up framing reference
- **Acceptance criteria:**
  - [ ] Causality exact: the meter drops only after a completed lap; the break exit happens mid-track
  - [ ] Failure modes green: cursor anchored to cell centers, labels ≥12px horizontal ≥4.5:1, cursor/meter/gates all named concepts

**Sub-milestone M65.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-loops.tsx`, 8s cycle: the circular loop with a break exit arc.
- **Tasks:**
  - Static: elliptical track; counter `i` centered above `for i in range(1, 6):`; a dashed coral exit wire to a `break` chip.
  - Moving: three FlowDots orbit the track (negative-delay stagger) — three iterations in flight; at a fixed window one dot exits through the arc.
  - The exit window flashes «خروج فوري» beside the break chip; fades ≤3%; caption «كرِّر — حتى يقول break توقّف».
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — orbital motion, negative delays
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions around LTR code
- **Acceptance criteria:**
  - [ ] Pure SMIL; 8s cycle; travel windows clamped to [0,1], strictly monotonic
  - [ ] The exiting dot is a named event (break fired); dots are iterations, never decoration; reduced-motion static track

**Sub-milestone M65.4 — Precision & integration pass**
- **What:** Audits and integration for `py-loops`, with the circular track and stepping cursor as the geometry under test.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; the step-5 split panel is densest — verify its output rows do not collide.
  - Camera + orbit wired with reset on mode change; both themes via CSS variables.
  - Verify the elliptical track and exit arc fit the 480×270 canvas; mobile 390px cursor and meter stay distinguishable.
- **Resources:**
  - Playwright — https://playwright.dev — audit runner
  - MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties — RTL split-panel layout
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages, first + last step
  - [ ] Failure modes re-verified: exact track geometry, readable labels, named motion
  - [ ] Camera + orbit verified; both themes pass; 390px clean

**Sub-milestone M65.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-loops`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-loops.ts`: `range(1, 6)` output count, the missing-change infinite loop, break vs continue outcomes, for-vs-while choice.
  - Glossary entries for iteration, loop variable, early exit; export the tutor payload (narrations walk the countdown meter).
  - Navigation: prev `py-conditions`, next `py-functions`; header «التحكم · 2/3».
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests for range semantics
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz structure
- **Acceptance criteria:**
  - [ ] Answer key verified, including the `range` end-exclusive boundary
  - [ ] Glossary links resolve; payload complete; prev/next correct

**Milestone exit gate:** Both loop kinds taught with causally exact stepping, a circular break-exit ambient loop, green AR+EN audits, and navigation into `py-functions` wired.

#### Milestone M66 — الدوال (Functions)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M65

Functions are the moment programs stop being scripts and start being systems, and this milestone teaches them as a machine: arguments slide into the intake, the body executes, a return value drops out. A call-stack strip pushes and pops frames so learners see calls as events, and the builtin toolbox shows the language itself is a library of machines. Technical truth: arguments bind to parameters positionally, `return` exits immediately, locals die with the frame.

**Sub-milestone M66.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-functions`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-functions`, phase «التحكم», order 6, minutes 10; overview ×3 (`def` names a machine; a call runs the body with your arguments; why functions — DRY, organization, abstraction).
  - Analogy «آلة البيع» — coins in (arguments), hidden machinery works, one snack drops (return); nobody rebuilds the machine per purchase.
  - keyTerms: function (دالة), parameter (معامل), argument (وسيطة), return value (القيمة المعادة), call stack (مكدس الاستدعاءات); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic function terminology
  - Brilliant — https://brilliant.org — machine-metaphor pacing reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; `def`, `return` stay Latin in all Arabic prose
  - [ ] Overview is 3 paragraphs of 3-5 sentences; DRY stated explicitly

**Sub-milestone M66.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-functions.tsx` — a function machine with intake, body window, and return chute, plus a live call-stack strip.
- **Tasks:**
  - Step 1 «def — سمِّ الآلة» — the `def square(x):` header assembles a machine with a name plate and empty body window.
  - Step 2 «استدعِها: معاملات للداخل، قيمة للخارج» — `result = add(5, 7)`: chips 5 and 7 enter the intake; the body computes; 12 exits into `result`; the stack pushes frame `add(5,7)` then pops it.
  - Step 3 «صندوق الأدوات المدمج» — builtin wall: `print`, `len`, `max`, `type`, `int`, `str` with live demos (`len("Python") → 6`); nested `max(3, len("hi"))` stacks two frames.
  - Step 4 «لماذا الدوال أصلًا؟» — a repeated code block collapses into one `def` + two calls (DRY); an abstraction curtain hides the body from the caller.
  - Step 5 «التشريح للحفظ» — `square` fully labeled: header, docstring, `y = x ** 2`, `return y`; `square(4) → 16` runs end-to-end with push/pop.
  - Register in the scene registry; state-sync readouts echo current values.
- **Resources:**
  - Motion — https://motion.dev — chip intake/exit choreography
  - MDN `dir` attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR code, Arabic labels
- **Acceptance criteria:**
  - [ ] Causality exact: body runs only after arguments arrive; the return chip departs only after `return` executes
  - [ ] Failure modes green: arrows anchor to machine ports, labels ≥12px horizontal ≥4.5:1, motion named (chip = argument, frame = one call)
  - [ ] Stack frames push/pop in true LIFO order

**Sub-milestone M66.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-functions.tsx`, 9s cycle: the function machine pulse.
- **Tasks:**
  - Static: machine box `add(a, b)` with body note `return a + b` and a glow node pulsing on the roof.
  - Moving, each named: an args chip `5, 7` travels into the machine (`animateMotion`); a return chip `12` departs after a delay — one full call per half-cycle, two calls per cycle.
  - Labels «معاملات للداخل ← قيمة للخارج» and «اكتب مرة، ونادِ إلى الأبد»; end fades ≤3%; keyTimes clamped, strictly monotonic.
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — chip journeys
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic labels around LTR code
- **Acceptance criteria:**
  - [ ] Pure SMIL; 9s cycle; return departs only after arrival (shared clock), no ghosting
  - [ ] Every moving chip is a named argument or return; labels ≥12px horizontal; reduced-motion static frame

**Sub-milestone M66.4 — Precision & integration pass**
- **What:** Audits and integration for `py-functions`, with the stacked-frames layout as the risk area.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; the two-frame nested call (step 3) is the priority case.
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Verify stack-strip labels and builtin demos fit at 390px; Arabic labels ≈20% wider measured.
- **Resources:**
  - Playwright — https://playwright.dev — audit runner
  - web.dev — https://web.dev — contrast checks
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages
  - [ ] Failure modes re-verified: true anchors, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M66.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-functions`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-functions.ts`: `return` vs `print`, argument-to-parameter order, stack behavior on nested calls, builtin outputs.
  - Glossary entries for parameter, return, call stack; export the tutor payload.
  - Navigation: prev `py-loops`, next `py-lists`; header «التحكم · 3/3» — closing Phase 2.
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key verified; explanations MSA with Latin keywords
  - [ ] Glossary links resolve; payload complete; Phase 2 shows 3/3 on return

**Milestone exit gate:** Functions taught as a causal machine with a live call stack, builtin toolbox, and DRY story; ambient machine pulse; audits green in AR + EN; Phase 2 «التحكم» complete.

#### Milestone M67 — القوائم (Lists)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M66

Lists are the workhorse container, rendered here as a row of numbered cells under an index ruler — including negative indices counting from the end. The scene performs live surgery: `append` drops a new cell, `insert` shifts the row, `pop` returns and removes, and the final step replays the whole chain on one list. Technical truth: mutation happens in place, and `b = a` is a second name for the same cells — the aliasing bug this scene makes unforgettable.

**Sub-milestone M67.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-lists`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-lists`, phase «هياكل البيانات», order 7, minutes 10; overview ×3 (ordered, mutable, mixed-type creation; growth and removal; in-place editing, queries, aliasing).
  - Analogy «قطار بعربات مرقّمة» — couple a car at the rear (`append`), insert one mid-train and the rest shift (`insert`), uncouple and take the car away (`pop`).
  - keyTerms: index (فهرس), mutable (قابل للتغيير), append, pop, reference (مرجع) vs copy (نسخة); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic list terminology
  - ByteByteGo — https://bytebytego.com — container-datastructure framing reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; method names `append`/`insert`/`pop` stay Latin in prose
  - [ ] Overview states index-from-zero, negative indices, and aliasing explicitly

**Sub-milestone M67.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-lists.tsx` — indexed cells with an index ruler, live surgery animations, and an aliasing split view.
- **Tasks:**
  - Step 1 «أنشِئ — مرتبة، قابلة للتحرير، مختلطة» — `nums = [10, 20, 30, 'Ali', 3.5]` builds five cells; the ruler shows 0-4 above and −1 to −5 below.
  - Step 2 «الإضافة — append وinsert وextend» — `append(4)` drops a cell at the end; `insert(1, 9)` slides in and shifts the row; `extend` merges a second list.
  - Step 3 «الحذف — remove وpop وclear» — `remove(2)` deletes by value; `pop()` lifts the last cell into a variable; `clear` empties the row.
  - Step 4 «التحرير في المكان — والاستعلام» — `a[0] = 100` rewrites a cell in place; `b = a` puts two name tags on the same cells while `c = a.copy()` builds a separate row — mutations show through `b` only.
  - Step 5 «سلسلة التغيير الكاملة» — surgery replay on one list: `[1,2,3]` → `append(4)` → `insert(1,9)` → `remove(2)` → `a[0]=100` → `pop()`, the row state-synced each beat.
  - Register in the scene registry; readout strip shows `len()` + contents.
- **Resources:**
  - Motion — https://motion.dev — cell shift and pop choreography
  - GSAP — https://gsap.com — timeline sequencing for the step-5 replay chain
- **Acceptance criteria:**
  - [ ] Copy-exact states after every operation; shifts move cells without overlapping the ruler
  - [ ] Failure modes green: cells anchor to ruler ticks, labels ≥12px horizontal ≥4.5:1, motion named (drop = append, lift = pop, shift = insert)
  - [ ] Aliasing view shows the second name tag on the same row, not a duplicate row

**Sub-milestone M67.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-lists.tsx`, 11s cycle: list sweep plus append.
- **Tasks:**
  - Static: cells `[1, 9, 3, ?]` with index labels 0-3; caption `a = [1, 9, 3] — مرتبة، قابلة للتغيير`.
  - Moving, each named: a violet highlight sweeps cell-to-cell (iteration); a green `4` chip slides in from the right into the `?` slot (`append(4)`); method chips `insert · remove · pop` time-slice in.
  - End fades ≤3%; keyTimes clamped, strictly monotonic; index-based positions.
- **Resources:**
  - MDN `animate` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animate — sweep window keying
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions around LTR cells
- **Acceptance criteria:**
  - [ ] Pure SMIL; 11s cycle; sweep visits cells in index order, never overlapping values
  - [ ] Each moving element named (sweep = iteration, slide-in = append); labels ≥12px horizontal; reduced-motion static row

**Sub-milestone M67.4 — Precision & integration pass**
- **What:** Audits and integration for `py-lists`, focused on cell-shift geometry — elements move, so bounds must be checked mid-animation.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; add a mid-step audit during the step-5 replay (worst case: row at maximum length after `insert`).
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Verify negative-index ruler fits under the row at 390px; Arabic label width measured.
- **Resources:**
  - Playwright — https://playwright.dev — audit execution including the mid-replay case
  - MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties — RTL layout fixes
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, first + mid + last steps, both languages
  - [ ] Failure modes re-verified: cells on ruler ticks, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M67.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-lists`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-lists.ts`: negative index meaning, `insert` shift direction, what `pop()` returns, `b = a` aliasing outcome.
  - Glossary entries for index, mutable, reference; export the tutor payload.
  - Navigation: prev `py-functions`, next `py-dicts`; header «هياكل البيانات · 1/4».
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests for every surgery operation
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key verified against real Python semantics, aliasing case included
  - [ ] Glossary links resolve; payload complete; prev/next correct

**Milestone exit gate:** Lists taught as indexed cells with live surgery, an aliasing split view, a sweep-and-append ambient loop, audits green including the mid-replay case, and Phase 3 «هياكل البيانات» opened.

#### Milestone M68 — القواميس (Dictionaries)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M67

Dictionaries answer by name instead of position, and this milestone opens the hood: a key flows through a hash function into a bucket holding the value — near-instant lookup regardless of size. Collisions chaining into a bucket and a load-factor meter filling toward rehash make the data structure honest, not magical. Technical truth: the same key always hashes the same way, assignment to an existing key overwrites, and `d['x']` on a missing key raises `KeyError` while `.get()` returns a default.

**Sub-milestone M68.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-dicts`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-dicts`, phase «هياكل البيانات», order 8, minutes 11; overview ×3 (key:value pairs; hash-table lookup by label; add/overwrite/delete, views and `get`).
  - Analogy «دفتر الهاتف» — you never scan the directory front to back; you jump straight to the name and read the number beside it.
  - keyTerms: key-value pair (زوج مفتاح:قيمة), hash table (جدول التجزئة), collision (تصادم), load factor (معامل الحمل), KeyError; realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic dictionary terminology
  - W3C Internationalization — https://www.w3.org/International/ — Arabic key strings in samples
- **Acceptance criteria:**
  - [ ] Typecheck passes; `dict`, `keys()`, `items()` stay Latin in prose
  - [ ] Overview states uniqueness of keys and the overwrite rule explicitly

**Sub-milestone M68.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-dicts.tsx` — paired cells above, a revealed hash table below (key → hash box → bucket → value), and an editing panel.
- **Tasks:**
  - Step 1 «أزواج مفتاح:قيمة» — `student = {'name': 'Ali', 'age': 20, 'city': 'Cairo'}` renders as three key→value pairs; keys uniquely colored.
  - Step 2 «ابحث بالتسمية — فورًا» — `student['age']`: the key chip flows into the hash box, a deterministic hash value prints, the bucket lights, 20 returns — contrasted with a list scanning cell-by-cell.
  - Step 3 «أضِف، اكتب فوق، احذف» — `d['c'] = 3` fills an empty bucket; `d['a'] = 10` overwrites inside the same bucket (key stays unique); `del d['b']` empties one.
  - Step 4 «keys وvalues وitems وget» — three view strips fill; `d['x']` raises `KeyError` while `d.get('x', 0)` returns 0 safely.
  - Step 5 «لماذا تحكم القواميس العالم» — a JSON object morphs into a dict; `word_freq[w] = word_freq.get(w, 0) + 1` counts words live; the load-factor meter fills and triggers a labeled rehash (buckets double).
  - Register in the scene registry; a collision case chains two keys into one bucket with a visible link.
- **Resources:**
  - Motion — https://motion.dev — key-chip flow and bucket lighting
  - Manim — https://www.manim.community — hash-function framing reference
- **Acceptance criteria:**
  - [ ] Causality exact: lookup returns only after the bucket lights; same key → same hash every time
  - [ ] Failure modes green: chips anchor to bucket edges, labels ≥12px horizontal ≥4.5:1, motion named (chip = key, chain = collision, meter = load factor)
  - [ ] `KeyError` fires only on the bracket form, never on `.get()`

**Sub-milestone M68.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-dicts.tsx`, 8s cycle: key→value pulses.
- **Tasks:**
  - Static: three key→value rows (`'name'→'Ali'`, `'age'→20`, `'city'→'Cairo'`) with arrow glyphs.
  - Moving, each named: a PhaseDot pulses along each row's key→value path in staggered windows — one lookup at a time; an amber «فوري» chip flashes when a pulse lands.
  - Captions «مفتاح ← قيمة، بالتسمية» and «المفاتيح فريدة · جدول تجزئة تحت الغطاء»; end fades ≤3%.
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — windowed pulses
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions beside LTR pairs
- **Acceptance criteria:**
  - [ ] Pure SMIL; 8s cycle; pulses staggered without overlap; keyTimes clamped, strictly monotonic
  - [ ] Every pulse is a named lookup; labels ≥12px horizontal; reduced-motion static pairs

**Sub-milestone M68.4 — Precision & integration pass**
- **What:** Audits and integration for `py-dicts`, with the hash-table panel as the densest geometry.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; the rehash moment (step 5, doubled buckets) is the priority case.
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Verify Arabic key strings and the load-factor label fit at 390px; measure Arabic widths.
- **Resources:**
  - Playwright — https://playwright.dev — audit execution
  - web.dev — https://web.dev — contrast checks
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages
  - [ ] Failure modes re-verified: bucket anchors exact, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M68.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-dicts`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-dicts.ts`: overwrite behavior, `KeyError` vs `.get()`, why keys must be hashable, the word-count pattern.
  - Glossary entries for hash table, collision, load factor; export the tutor payload.
  - Navigation: prev `py-lists`, next `py-sets`; header «هياكل البيانات · 2/4».
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests
  - Brilliant — https://brilliant.org — hashing-question framing reference
- **Acceptance criteria:**
  - [ ] Answer key verified; explanations MSA with Latin method names
  - [ ] Glossary links resolve; payload complete; prev/next correct

**Milestone exit gate:** Dictionaries taught with an honest hash-table reveal (deterministic hashing, collisions, load factor, rehash), key→value ambient pulses, green AR+EN audits, and navigation into `py-sets` wired.

#### Milestone M69 — المجموعات (Sets)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M68

Sets are defined by what they refuse: duplicates bounce at the door. This milestone animates that refusal literally — a stream of values enters a membership door and duplicates are turned away — then unlocks the algebra: Venn diagrams filling for union, intersection, and difference. Technical truth: `s[0]` is an error (no order), membership is near-instant, and `remove` raises `KeyError` on absence while `discard` stays silent.

**Sub-milestone M69.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-sets`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-sets`, phase «هياكل البيانات», order 9, minutes 9; overview ×3 (uniqueness at construction; no order, no indices, fast membership; set algebra and daily dedupe patterns).
  - Analogy «باب النادي بقائمة أعضاء» — the doorkeeper checks each arrival against the member list; a duplicate is turned away without ceremony.
  - keyTerms: uniqueness (الفرادة), membership test (اختبار العضوية), union (الاتحاد), intersection (التقاطع), difference (الفرق); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic set terminology
  - Brilliant — https://brilliant.org — Venn-algebra pacing reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; `|`, `&`, `-` operators stay Latin in prose
  - [ ] Overview states no-order/no-index and the `remove`/`discard` difference explicitly

**Sub-milestone M69.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-sets.tsx` — a duplicate-rejection door, a set bubble, and a Venn algebra stage.
- **Tasks:**
  - Step 1 «التكرارات تذوب عند الباب» — the stream `{1, 2, 3, 4, 4, 2}` approaches the door; each 4 and the second 2 bounce off («مكرر — يُرفض»); the bubble holds `{1, 2, 3, 4}`.
  - Step 2 «لا ترتيب، لا فهارس» — `s[0]` raises `TypeError`; `4 in s` answers instantly with a door-light flash, contrasted with a list scanning every cell.
  - Step 3 «قوة جبر المجموعات» — two circles a and b: `a | b` fills both, `a & b` fills only the overlap, `a - b` fills a-only, labeled with Arabic names and Latin operators.
  - Step 4 «add وremove وdiscard» — `add(5)` enters the bubble; `remove(9)` raises `KeyError` on absence; `discard(9)` passes silently — the tolerant twin.
  - Step 5 «النمط اليومي» — `set(my_list)` pipeline: a list with duplicates flows through the door and exits unique — the most-used set operation in real code.
  - Register in the scene registry; readout strip shows current set contents per step.
- **Resources:**
  - Motion — https://motion.dev — bounce-off and Venn-fill animations
  - MDN `dir` attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR expressions, Arabic labels
- **Acceptance criteria:**
  - [ ] Causality exact: only duplicates bounce; the Venn fills exactly the region each operator names
  - [ ] Failure modes green: bubbles anchor to centers, labels ≥12px horizontal ≥4.5:1, motion named (bounce = rejection, fill = region membership)
  - [ ] `remove` raises where `discard` stays silent — both shown

**Sub-milestone M69.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-sets.tsx`, 10s cycle: dedupe at the door plus a Venn pulse.
- **Tasks:**
  - Static: the set bubble holding glowing 1-4 nodes; two Venn circles at right with the `a & b` overlap.
  - Moving, each named: a coral `4` dot travels toward the bubble and bounces off («مكرر — يُرفض»); the Venn overlap pulses in a windowed fill — intersection highlighted.
  - Caption «فريد فقط · | & - مجانًا»; end fades ≤3%; index-based positions.
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — bounce path timing
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic labels in the scene
- **Acceptance criteria:**
  - [ ] Pure SMIL; 10s cycle; the bounce happens at the bubble edge, never inside; keyTimes clamped
  - [ ] Every moving element named (dot = rejected duplicate, pulse = intersection); labels ≥12px horizontal; reduced-motion static frame

**Sub-milestone M69.4 — Precision & integration pass**
- **What:** Audits and integration for `py-sets`, with Venn label placement as the risk area — three labels compete for the overlap.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; step 3's Venn (union, intersection, difference labels) is the priority case.
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Verify the door and bubble fit at 390px; Arabic rejection label measured.
- **Resources:**
  - Playwright — https://playwright.dev — audit execution
  - MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties — RTL layout fixes
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages
  - [ ] Failure modes re-verified: exact bubble geometry, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M69.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-sets`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-sets.ts`: dedupe result of a given list, `s[0]` outcome, union/intersection outputs on small sets, `remove` vs `discard`.
  - Glossary entries for uniqueness, union, intersection; export the tutor payload.
  - Navigation: prev `py-dicts`, next `py-tuples`; header «هياكل البيانات · 3/4».
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key verified against real Python semantics
  - [ ] Glossary links resolve; payload complete; prev/next correct

**Milestone exit gate:** Sets taught through a duplicate-rejection door and Venn algebra, a dedupe ambient loop, green AR+EN audits, and navigation into `py-tuples` wired.

#### Milestone M70 — الصفوف (Tuples)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M69

Tuples are the frozen sibling of lists, and this milestone makes the freeze physical: cells sealed inside an ice frame that rejects every write with a `TypeError` flash. Any "change" is exposed as an illusion — a brand-new frozen row — and the milestone closes the container saga with the structure-choice table that interviews love. Technical truth: immutability enables hashing, so tuples can be dict keys while lists cannot.

**Sub-milestone M70.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-tuples`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-tuples`, phase «هياكل البيانات», order 10, minutes 9; overview ×3 (the frozen sequence; apparent changes create new tuples; why freezing pays — hashability, intent, lightness).
  - Analogy «شهادة داخل إطار زجاجي مغلق» — readable forever, but any change means framing a new certificate; the original is never edited.
  - keyTerms: immutable (غير قابل للتغيير), hashable (قابل للتجزئة), packing (الحزم), unpacking (التفكيك); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic tuple terminology
  - W3C Internationalization — https://www.w3.org/International/ — Arabic sample strings
- **Acceptance criteria:**
  - [ ] Typecheck passes; `tuple`, `TypeError` stay Latin in prose
  - [ ] Overview states the dict-key rule (tuple yes, list no) explicitly

**Sub-milestone M70.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-tuples.tsx` — an ice-framed cell row, a write-rejection animation, new-row spawns, and the structure-choice table.
- **Tasks:**
  - Step 1 «التسلسل المجمّد» — `t = (10, 'Ali', 3.14, True)` renders inside a dashed ice frame; reads work (`t[0]`, `.index`, `.count`, `len`); the write `t[0] = 10` strikes the frame and bounces with a `TypeError` flash.
  - Step 2 «التغييرات الوحيدة تصنع صفوفًا جديدة» — `t + (4, 5)` spawns a second sealed row; `t * 2` spawns another; the original stays untouched, visually identical.
  - Step 3 «لماذا التجميد ميزة» — a tuple key slides into a dict's hash box and is accepted; a list key is rejected (unhashable); an intent badge «هذه القيم تنتمي معًا» and a lighter/faster meter.
  - Step 4 «الحزم والتفكيك» — `return min_val, max_val` packs two values into a tuple; `x, y = point` unpacks in one arrow move.
  - Step 5 «اختيار الصندوق الصحيح» — the choice table: `[ ]` طابور مهام · `{ }` ملف شخصي · `{ }` وسوم · `( )` تاريخ ميلاد — four brackets, four intents.
  - Register in the scene registry; readout strip shows tuple length and contents.
- **Resources:**
  - Motion — https://motion.dev — bounce-off and spawn animations
  - Manim — https://www.manim.community — table-framing reference
- **Acceptance criteria:**
  - [ ] Causality exact: writes always bounce; spawned rows are new objects with distinct `id()` labels
  - [ ] Failure modes green: cells sealed inside the frame border, labels ≥12px horizontal ≥4.5:1, motion named (bounce = immutability, spawn = new object)
  - [ ] The dict-key test accepts the tuple and rejects the list, both labeled

**Sub-milestone M70.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-tuples.tsx`, 9s cycle: the frozen frame holding against a write attempt.
- **Tasks:**
  - Static: the tuple row `(10, 'Ali', 3.14, True)` inside a dashed ice frame; caption «مجمّد يعني مجمّد».
  - Moving, each named: a coral write arrow `t[0]=10` flies at the frame and bounces off with a `TypeError` flash; in a later window a new row spawns beside the original (concatenation), the original never changing.
  - End fades ≤3%; keyTimes clamped, strictly monotonic.
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — arrow bounce timing
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions around LTR tuples
- **Acceptance criteria:**
  - [ ] Pure SMIL; 9s cycle; the bounce happens at the frame edge; no ghosting between phases
  - [ ] Every moving element named (arrow = rejected write, spawn = new tuple); labels ≥12px horizontal; reduced-motion static frame

**Sub-milestone M70.4 — Precision & integration pass**
- **What:** Audits and integration for `py-tuples`, with the choice table as the widest block in the container phase.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; step 5's four-column table is the priority case — audit its Arabic variant specifically.
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Verify the ice frame and spawn row stay inside the 480×270 ambient canvas; 390px check.
- **Resources:**
  - Playwright — https://playwright.dev — audit execution
  - web.dev — https://web.dev — contrast checks
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages, including the Arabic table
  - [ ] Failure modes re-verified: frame geometry exact, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M70.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-tuples`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-tuples.ts`: which operations raise `TypeError`, tuple-as-dict-key legality, unpacking count rules, choosing among list/dict/set/tuple for an intent.
  - Glossary entries for immutable, hashable, packing; export the tutor payload.
  - Navigation: prev `py-sets`, next `py-oop`; header «هياكل البيانات · 4/4» — closing Phase 3.
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key verified; explanations MSA with Latin type names
  - [ ] Glossary links resolve; payload complete; Phase 3 shows 4/4 on return

**Milestone exit gate:** Tuples taught as a sealed frozen row with write rejection and new-object spawns, the structure-choice table closing the container phase, an ice-frame ambient loop, and green AR+EN audits.

#### Milestone M71 — الكائنات (OOP)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M70

Object-oriented programming is where code starts modeling the world, and this milestone teaches it with one strong image: a class is a blueprint that stamps objects, each carrying its own data. `__init__` fires at stamping time, an inheritance tree grows with `speak()` overrides and `super()` calls, and the closing step shows that every major Python library hands you classes to instantiate. Technical truth: instances get independent attributes from `__init__`, methods run through the instance, and `super().__init__()` runs before the child's own setup.

**Sub-milestone M71.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-oop`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-oop`, phase «المتقدّم», order 11, minutes 12; overview ×3 (the class as blueprint; `__init__` and instantiation; the four big ideas and why they change everything).
  - Analogy «قالب البسكويت» — one mold stamps many biscuits; each biscuit carries its own decorations, but the shape comes from the mold.
  - keyTerms: class (صنف), object (كائن), `__init__` (الباني), inheritance (الوراثة), override (التجاوز); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic OOP terminology
  - Brilliant — https://brilliant.org — blueprint-metaphor pacing reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; `class`, `self`, `super()` stay Latin in all prose
  - [ ] Overview covers all four ideas; `__init__` timing stated explicitly

**Sub-milestone M71.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-oop.tsx` — a blueprint sheet stamping object cards, plus an inheritance tree.
- **Tasks:**
  - Step 1 «الصنف مخطط» — `class Student:` renders as a blueprint sheet listing attributes and methods; writing it costs nothing yet.
  - Step 2 «__init__ — الباني» — the stamping press fires: `self.name = name`, `self.age = age` lines flash as an object forms beneath the blueprint.
  - Step 3 «الكائنات: بسكويت من القالب» — `s1 = Student("Ali", 20)` and `s2 = Student("Sara", 22)` stamp two objects; `s1.info()` and `s2.info()` speak about their own data.
  - Step 4 «الأفكار الأربع الكبرى» — inheritance tree Animal → Cat/Dog; each child overrides `speak()`; a `super().__init__()` arrow climbs to the parent; an encapsulation shield and abstraction curtain flank the tree.
  - Step 5 «لماذا يغيّر كل شيء» — an ecosystem wall of class stamps: Django models, pandas `DataFrame`, PyTorch layers — all blueprints the learner will instantiate.
  - Register in the scene registry; state-sync readout lists current instances.
- **Resources:**
  - Motion — https://motion.dev — stamp-press and tree-growth animations
  - MDN `dir` attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR code, Arabic labels
- **Acceptance criteria:**
  - [ ] Causality exact: `__init__` fires during stamping, never after; each instance shows its own attribute values
  - [ ] Failure modes green: stamps anchor to the press, labels ≥12px horizontal ≥4.5:1, motion named (stamp = instantiation, arrow = super call)

**Sub-milestone M71.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-oop.tsx`, 10s cycle: blueprint stamping.
- **Tasks:**
  - Static: the blueprint card at top-left with attribute/method lines; an instance row waiting at bottom.
  - Moving, each named: the blueprint pulses, a press stamps an object card carrying its own data, and the card slides into the instance row — two stamps per cycle.
  - Caption «الصنف مخطط والكائنات نسخ منه»; end fades ≤3%; keyTimes clamped, strictly monotonic.
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — card slide paths
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions in the scene
- **Acceptance criteria:**
  - [ ] Pure SMIL; 10s cycle; stamped cards never overlap the instance row; no phase ghosting
  - [ ] Each stamp is a named instantiation; labels ≥12px horizontal; reduced-motion static blueprint

**Sub-milestone M71.4 — Precision & integration pass**
- **What:** Audits and integration for `py-oop`, with the inheritance tree as the label-dense risk area.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; step 4's tree with override badges is the priority case.
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Verify tree node labels and the ecosystem wall fit at 390px; Arabic widths measured.
- **Resources:**
  - Playwright — https://playwright.dev — audit execution
  - web.dev — https://web.dev — contrast checks
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages
  - [ ] Failure modes re-verified: true tree anchors, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M71.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-oop`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-oop.ts`: when `__init__` runs, what `self` refers to, which method a child runs after override, what `super()` calls.
  - Glossary entries for class, inheritance, override; export the tutor payload.
  - Navigation: prev `py-tuples`, next `py-modules`; header «المتقدّم · 1/5».
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key verified; explanations MSA with Latin keywords
  - [ ] Glossary links resolve; payload complete; prev/next correct

**Milestone exit gate:** OOP taught with a stamping blueprint, live `__init__`, an inheritance tree with override and `super()`, a stamping ambient loop, and green AR+EN audits — Phase 4 «المتقدّم» opened.

#### Milestone M72 — الوحدات (Modules)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M71

Modules are the bridge that turns one file into a ecosystem: this milestone animates `import` as a literal bridge between two file cards, with a symbol chip crossing it. The `__name__ == "__main__"` guard gets its honest explanation (run directly vs imported), the stdlib shelf shows what arrives free, and pip opens the door to the wider ecosystem. Technical truth: importing runs the module's top-level code once, and the guard exists so the same file can be both script and module.

**Sub-milestone M72.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-modules`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-modules`, phase «المتقدّم», order 12, minutes 9; overview ×3 (every `.py` file is a module; four import forms and the stdlib; pip and organizing your own code into packages).
  - Analogy «ورشة الجار» — instead of buying your own drill, you borrow the neighbor's workshop; his tools work exactly as advertised.
  - keyTerms: module (وحدة), import (استيراد), namespace (نطاق الأسماء), package (حزمة), `__name__`; realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic module terminology
  - ByteByteGo — https://bytebytego.com — import-flow framing reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; `import`, `from`, `pip` stay Latin in prose
  - [ ] Overview explains the `__main__` guard and warns about `import *`

**Sub-milestone M72.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-modules.tsx` — two file cards joined by an import bridge, plus a stdlib shelf and a package tree.
- **Tasks:**
  - Step 1 «كل ملف .py وحدة» — `my_module.py` (holding `PI` and `def area(r)`) and `main.py` face each other; run directly and `__name__` prints `"__main__"`; import it and the name is the module's — the guard explained.
  - Step 2 «أربع طرق للاستيراد» — four bridge variants: `import module`, `as m`, `from module import name`, and `import *` (drawn with a pollution warning on the importer's namespace).
  - Step 3 «المكتبة القياسية — مجانًا مع اللغة» — a shelf of stdlib boxes (`math`, `random`, `os`, `json`, `datetime`); each import line lights its box on the bridge.
  - Step 4 «المنظومة وراء ذلك» — `pip install` lands a package box from the ecosystem cloud into the shelf, then the same import line works.
  - Step 5 «نظّم شفرتك أنت» — a project package tree: `parsing.py`, `io.py`, `logic.py` importing each other; folders as packages.
  - Register in the scene registry; readout strip shows the current namespace.
- **Resources:**
  - Motion — https://motion.dev — chip crossings and package landings
  - MDN `dir` attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR imports, Arabic labels
- **Acceptance criteria:**
  - [ ] Causality exact: the symbol chip crosses only after the import line executes; the guard comparison renders both outcomes
  - [ ] Failure modes green: bridge anchors to file edges, labels ≥12px horizontal ≥4.5:1, motion named (chip = imported symbol, box = module)

**Sub-milestone M72.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-modules.tsx`, 9s cycle: the import bridge flow.
- **Tasks:**
  - Static: two file cards — `my_module.py` and `main.py` — joined by a dotted bridge; the definition lines `PI = 3.14159` and `def area(r)` visible inside the source card.
  - Moving, each named: a symbol chip (alternating `PI` and `area`) crosses the bridge into the importer; on arrival the importer's line `import my_module` brightens.
  - Caption «الاستيراد جسر بين ملفين»; end fades ≤3%; keyTimes clamped.
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — chip crossing paths
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions around LTR cards
- **Acceptance criteria:**
  - [ ] Pure SMIL; 9s cycle; the chip departs the source only, arrives at the importer only; no ghosting
  - [ ] Every crossing is a named import; labels ≥12px horizontal; reduced-motion static bridge

**Sub-milestone M72.4 — Precision & integration pass**
- **What:** Audits and integration for `py-modules`, with the package tree as the widest layout.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; step 5's three-file tree plus folder nodes is the priority case.
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Verify file-card titles and the namespace readout fit at 390px; Arabic widths measured.
- **Resources:**
  - Playwright — https://playwright.dev — audit execution
  - MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties — RTL layout fixes
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages
  - [ ] Failure modes re-verified: exact card anchors, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M72.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-modules`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-modules.ts`: the `__main__` guard outcome, differences among the four import forms, why `import *` is discouraged, what a package is.
  - Glossary entries for module, namespace, package; export the tutor payload.
  - Navigation: prev `py-oop`, next `py-files`; header «المتقدّم · 2/5».
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests
  - Brilliant — https://brilliant.org — question framing reference
- **Acceptance criteria:**
  - [ ] Answer key verified; explanations MSA with Latin import syntax
  - [ ] Glossary links resolve; payload complete; prev/next correct

**Milestone exit gate:** Modules taught as a bridge between files with an honest `__main__` guard, stdlib shelf, pip flow, and package tree; a bridge ambient loop; audits green in AR + EN.

#### Milestone M73 — الملفات (Files)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M72

Files are how data outlives the process, and Python's entire interface is one function plus one letter — so this milestone builds a cabinet with four keys: `r`, `w`, `a`, `x`. The scene's warning moment is unforgettable: opening with `"w"` visibly erases the cabinet's contents before a single write. A buffer fills and flushes, and the `with` block wraps the lifecycle so closing is guaranteed. Technical truth: `"w"` truncates on open (not on write), `"r"` fails on a missing file, and `"a"` only ever appends.

**Sub-milestone M73.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-files`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-files`, phase «المتقدّم», order 13, minutes 10; overview ×3 (`open()` plus a mode letter; reading and writing APIs; `with` and the four keys memorized).
  - Analogy «خزانة بأربعة مفاتيح» — each key has strict rules: one only looks, one empties the cabinet first, one only adds to the back, one refuses an occupied cabinet.
  - keyTerms: file mode (وضع الملف), buffer (المخزن المؤقت), flush (الإفراغ), context manager (مدير السياق); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic file terminology
  - W3C Internationalization — https://www.w3.org/International/ — Arabic file contents in samples
- **Acceptance criteria:**
  - [ ] Typecheck passes; mode letters and `open()` stay Latin in prose
  - [ ] Overview states `"w"` truncation-on-open and the `with` guarantee explicitly

**Sub-milestone M73.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-files.tsx` — a file-mode cabinet with four keys, a cursor, a buffer bar, and a `with` lifecycle bracket.
- **Tasks:**
  - Step 1 «open() + حرف واحد» — `open("data.txt", "r")` turns a key; the cabinet opens; `"w"` opens and its existing contents fall away in a red flash — the erase moment, labeled «"w" تمسح كل شيء لحظة الفتح».
  - Step 2 «القراءة: read وreadline وreadlines» — a cursor walks the lines; `read()` returns the whole string, `readline()` one line advancing the cursor, `readlines()` a list of lines.
  - Step 3 «الكتابة: write وwritelines» — `write(s)` fills a buffer bar; a note warns `\n` is your job; when the bar fills, a flush arrow pushes it to the disk cabinet.
  - Step 4 «with open(...) — العبارة الآمنة» — a `with` bracket wraps the block; even an exception arc escaping mid-read still passes the close gate on exit.
  - Step 5 «المفاتيح الأربعة — محفوظة» — recap table: `"r"` اقرأ فقط · `"w"` أفرغ ثم اكتب · `"a"` ألحق بالنهاية · `"x"` ارفض إن وُجد — each key re-fired with its micro-action.
  - Register in the scene registry; readout strip shows mode and cursor position.
- **Resources:**
  - Motion — https://motion.dev — key-turn, erase-flash, and flush animations
  - Manim — https://www.manim.community — lifecycle framing reference
- **Acceptance criteria:**
  - [ ] Causality exact: erase happens at open, before any write; the flush follows buffer fill; close always follows the `with` exit
  - [ ] Failure modes green: keys anchor to the lock, labels ≥12px horizontal ≥4.5:1, motion named (flash = truncation, bar = buffer, arrow = flush)

**Sub-milestone M73.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-files.tsx`, 10s cycle: the mode-key cycling.
- **Tasks:**
  - Static: the cabinet with its key ring of four modes.
  - Moving, each named: keys rotate through the lock in turn; each turn triggers its signature micro-action — `"r"` an eye/scan, `"w"` a red erase flash, `"a"` a chip appended to the back, `"x"` a refusal cross on an occupied cabinet.
  - Caption «المفاتيح الأربعة»; end fades ≤3%; keyTimes clamped, strictly monotonic.
- **Resources:**
  - MDN `animateTransform` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateTransform — key rotation
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions in the scene
- **Acceptance criteria:**
  - [ ] Pure SMIL; 10s cycle; each micro-action starts only after its key turns; no ghosting
  - [ ] Every action is a named mode behavior; labels ≥12px horizontal; reduced-motion static cabinet

**Sub-milestone M73.4 — Precision & integration pass**
- **What:** Audits and integration for `py-files`, with the four-key recap table and the Arabic warning label as risk items.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; the erase-moment label «"w" تمسح كل شيء لحظة الفتح» is the longest Arabic string — measure it in both steps it appears.
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Verify cabinet, buffer bar, and recap table fit at 390px.
- **Resources:**
  - Playwright — https://playwright.dev — audit execution
  - web.dev — https://web.dev — contrast checks
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages, warning label included
  - [ ] Failure modes re-verified: exact lock anchors, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M73.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-files`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-files.ts`: which mode erases on open, `"r"` on a missing file, why `with` guarantees closing, what `"x"` does.
  - Glossary entries for file mode, buffer, context manager; export the tutor payload.
  - Navigation: prev `py-modules`, next `py-exceptions`; header «المتقدّم · 3/5».
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key verified; explanations MSA with Latin mode letters
  - [ ] Glossary links resolve; payload complete; prev/next correct

**Milestone exit gate:** Files taught as a four-key cabinet with the `"w"` erase moment, buffer fill/flush, and the `with` lifecycle; a key-cycling ambient loop; audits green in AR + EN.

#### Milestone M74 — الاستثناءات (Exceptions)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M73

Exceptions are the difference between a program that dies mid-sentence and one that recovers, and this milestone makes the failure physical: an error bolt raises from `10 / 0`, unwinds the call stack frame by frame, and — uncaught — kills the run. The `try`/`except` net catches it, `else` runs the clean path, and `finally` sweeps up no matter what. Technical truth: handlers match by exception type, `else` runs only when nothing was raised, and `finally` runs even on the way out of an uncaught error.

**Sub-milestone M74.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-exceptions`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-exceptions`, phase «المتقدّم», order 14, minutes 10; overview ×3 (unhandled exceptions crash; try/except catches by type; else/finally and the common names).
  - Analogy «شبكة الأمان تحت البهلوان» — the fall is expected and caught by name; the cleanup crew sweeps the ring after every show, caught or not.
  - keyTerms: exception (استثناء), raise (رفع), stack unwinding (فك المكدس), handler (معالج), finally; realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic exception terminology
  - Brilliant — https://brilliant.org — failure-path pacing reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; exception class names stay Latin in prose
  - [ ] Overview states typed handlers and the anti-pattern of bare `except`

**Sub-milestone M74.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-exceptions.tsx` — a code panel with a call stack, an error bolt that unwinds it, and the try/except/else/finally flow stage.
- **Tasks:**
  - Step 1 «بلا معالج: انهيار» — `10 / 0` fires a ZeroDivisionError bolt; the stack strip's frames pop one by one (unwinding); the program halts mid-sentence, labeled «توقّف كامل».
  - Step 2 «try / except — التقط السقوط» — the risky code sits inside a try zone; the bolt arcs into a ZeroDivisionError net and is defused; a ValueError net catches a different bolt — typed handlers, different responses.
  - Step 3 «else — مسار النجاح» — when no bolt fires, the else branch runs — success logic kept outside the try zone.
  - Step 4 «finally — مهما كان» — three arrows (success, caught, uncaught) all converge on the finally gate; cleanup always executes.
  - Step 5 «اعرفها بأسمائها» — the table: ZeroDivisionError, ValueError, TypeError, FileNotFoundError, IndexError, KeyError — each with an Arabic one-liner; bare `except` crossed out.
  - Register in the scene registry; readout strip shows the current flow path.
- **Resources:**
  - Motion — https://motion.dev — bolt arcs and frame pops
  - MDN `dir` attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR exception names, Arabic labels
- **Acceptance criteria:**
  - [ ] Causality exact: unwinding pops innermost frame first; a handler catches only its named type; finally runs on all three paths
  - [ ] Failure modes green: bolts anchor to frames, labels ≥12px horizontal ≥4.5:1, motion named (bolt = exception, pop = unwinding, net = handler)

**Sub-milestone M74.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-exceptions.tsx`, 9s cycle: the exception arc.
- **Tasks:**
  - Static: a try zone box, an except net beside it, and a finally gate at the end.
  - Moving, each named: an error bolt rises from the try zone, arcs into the net, and is defused; a second window shows a clean dot passing through to finally — the success path.
  - Caption «التقط السقوط باسمه»; end fades ≤3%; keyTimes clamped, strictly monotonic.
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — bolt arc paths
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions in the scene
- **Acceptance criteria:**
  - [ ] Pure SMIL; 9s cycle; the bolt's arc stays inside the canvas; no ghosting between paths
  - [ ] Every moving element named (bolt = raised exception, dot = clean run); labels ≥12px horizontal; reduced-motion static frame

**Sub-milestone M74.4 — Precision & integration pass**
- **What:** Audits and integration for `py-exceptions`, with the six-row exception table as the widest block.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; the step-5 table mixing Latin class names and Arabic glosses is the priority case.
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Verify bolt arcs stay in the 480×270 ambient canvas; 390px check on the table.
- **Resources:**
  - Playwright — https://playwright.dev — audit execution
  - MDN logical properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties — RTL table layout
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps, both languages, table included
  - [ ] Failure modes re-verified: exact frame anchors, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M74.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-exceptions`.
- **Tasks:**
  - Author `src/content/python/quizzes/py-exceptions.ts`: which handler catches a given error, when `else` runs, what `finally` guarantees, matching errors to their types.
  - Glossary entries for exception, handler, stack unwinding; export the tutor payload.
  - Navigation: prev `py-files`, next `py-libraries`; header «المتقدّم · 4/5».
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key verified; explanations MSA with Latin class names
  - [ ] Glossary links resolve; payload complete; prev/next correct

**Milestone exit gate:** Exceptions taught with visible stack unwinding, typed nets, else/finally paths, and the common-types table; an arc ambient loop; audits green in AR + EN.

#### Milestone M75 — المكتبات (Libraries)
**Phase:** E — Python Module · **Track:** Animation · **Depends on:** M74

Python's superpower is not the language but the ecosystem around it, and this milestone closes Phase E with the professional workflow: stdlib on the disk, `pip install` from the ecosystem, one import line — decades of engineering inherited. The data-science pipeline (Requests fetching, pandas framing, NumPy computing, matplotlib drawing) assembles on stage as connected stations. Technical truth: vectorized NumPy operations replace Python loops, and every station's import line is shown working before it contributes.

**Sub-milestone M75.1 — Arabic content authoring**
- **What:** Author the Arabic content record for `py-libraries`.
- **Tasks:**
  - Append to `src/content/python/concepts.ts`: id `py-libraries`, phase «المتقدّم», order 15, minutes 11; overview ×3 (the ecosystem idea; NumPy/pandas/matplotlib/Requests; the full pipeline).
  - Analogy «مطبخ مجهّز بالكامل» — you never build an oven to bake bread; the professional kitchen arrives equipped, and you learn where things are.
  - keyTerms: library (مكتبة), pip, stdlib (المكتبة القياسية), vectorization (التوجيه), pipeline (خط الأنابيب); realWorld ×3.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — Arabic library terminology
  - ByteByteGo — https://bytebytego.com — pipeline framing reference
- **Acceptance criteria:**
  - [ ] Typecheck passes; package names stay Latin in all prose
  - [ ] Overview states the pip→import workflow and vectorization's advantage

**Sub-milestone M75.2 — Guided scene storyboard + build**
- **What:** Build `src/components/animations/python/py-libraries.tsx` — the ecosystem pipeline: stdlib shelf, pip spout, and four data-science stations.
- **Tasks:**
  - Step 1 «اللغة أقلّ ما فيها» — the pipeline assembles: stdlib shelf → pip spout → import line; a package box rides the spout into place.
  - Step 2 «NumPy — المحرك العددي» — `arr = np.array([1, 2, 3])`; `arr + 1` increments every cell at once while a Python-loop counter ticks cell-by-cell beside it — vectorization visualized.
  - Step 3 «pandas — جداول وتحليل» — `pd.read_csv("data.csv")` fills a DataFrame table; `df.head()` shows the first rows highlighted.
  - Step 4 «matplotlib وseaborn — شاهدها» — `plt.plot(...)` draws a line on a mini axes; an `sns.barplot` renders bars in one line — both labeled with their import lines.
  - Step 5 «Requests + خط الأنابيب الكامل» — the full chain runs: Requests fetches a data package, pandas frames it, NumPy computes on it, matplotlib renders it — each station handing off.
  - Register in the scene registry; readout strip names the station currently active.
- **Resources:**
  - Motion — https://motion.dev — station hand-offs and vectorization race
  - Manim — https://www.manim.community — vectorized-math framing reference
- **Acceptance criteria:**
  - [ ] Causality exact: each station activates only after its import line; the vectorized row finishes before the loop counter
  - [ ] Failure modes green: hand-off anchors to station edges, labels ≥12px horizontal ≥4.5:1, motion named (box = package, package dot = data flowing)

**Sub-milestone M75.3 — Ambient loop scene**
- **What:** A 480×270 pure-SMIL loop at `src/components/animations/ambient/py-libraries.tsx`, 11s cycle: the library pipeline.
- **Tasks:**
  - Static: three stations labeled fetch / compute / visualize with their import lines beneath.
  - Moving, each named: a data package dot travels fetch → compute → visualize, transforming at each hop (packet shape → table glyph → chart glyph).
  - Caption «استورد وترث عقودًا من الهندسة»; end fades ≤3%; keyTimes clamped.
- **Resources:**
  - MDN `animateMotion` — https://developer.mozilla.org/en-US/docs/Web/SVG/Element/animateMotion — package journey
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic captions around LTR stations
- **Acceptance criteria:**
  - [ ] Pure SMIL; 11s cycle; the package visits stations in order, transforming once per hop; no ghosting
  - [ ] Every hop is a named pipeline stage; labels ≥12px horizontal; reduced-motion static pipeline

**Sub-milestone M75.4 — Precision & integration pass**
- **What:** Audits and integration for `py-libraries`, closing the module — the full-module audit batch must be green.
- **Tasks:**
  - Bounds + text-overlap audits, AR + EN, first + last step; step 5's four chained stations is the priority case.
  - Camera + orbit wired, reset on mode change; both themes via CSS variables.
  - Run the module-wide audit batch (all 15 concepts) once more — Phase E must close with 0 violations everywhere; 390px check.
- **Resources:**
  - Playwright — https://playwright.dev — full module audit batch
  - web.dev — https://web.dev — contrast checks
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps for this concept and for all 15 Python concepts, both languages
  - [ ] Failure modes re-verified: station anchors, readable labels, named motion
  - [ ] Both themes pass; 390px clean; camera + orbit reset

**Sub-milestone M75.5 — Quiz + deep-dive wiring**
- **What:** Quiz, glossary, tutor payload, navigation for `py-libraries` — and module completion wiring.
- **Tasks:**
  - Author `src/content/python/quizzes/py-libraries.ts`: the pip→import order, which library fits a task, what vectorization replaces, the pipeline order.
  - Glossary entries for library, pip, vectorization; export the tutor payload.
  - Navigation: prev `py-exceptions`, next = first Phase F milestone; header «المتقدّم · 5/5»; module completion badge «اكتملت وحدة بايثون 15/15».
- **Resources:**
  - Vitest — https://vitest.dev — answer-key tests
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — quiz pacing
- **Acceptance criteria:**
  - [ ] Answer key verified; explanations MSA with Latin package names
  - [ ] Glossary links resolve; payload complete; module badge fires at 15/15

**Milestone exit gate:** Libraries taught as the stdlib→pip→import workflow with the full data pipeline, a station ambient loop, the 15-concept audit batch fully green, and the Python module «بايثون» complete at 15/15.

### 7.6 Phase F — Advanced Interactivity & Platform Services (M76–M85)

#### Milestone M76 — AI Tutor in Arabic (المساعد الذكي)
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Engineering + Content · **Depends on:** M13, M21, M75

The AI tutor is the platform's only server dependency and its most personal surface: a learner watches a step, gets confused, and asks «ماذا يحدث لو فشل هذا؟». Where the reference platform hard-wired one SDK, this milestone rebuilds it platform-agnostically: a streaming SSE route, a provider adapter layer, and the real deliverable, a system prompt teaching in Modern Standard Arabic while every code identifier stays Latin. The 45 tutor payloads already exist (M31–M75).

**Sub-milestone M76.1 — `/api/explain` route and the SSE streaming contract**
- **What:** A POST route at `src/app/api/explain/route.ts` taking `{conceptId, moduleId, stepIndex, question, lang}` and answering `text/event-stream`: markdown chunks as they generate.
- **Tasks:**
  - Contract in `src/lib/ai/contract.ts`: `zod`-validated request; events `delta` (markdown fragment), `done`, `error` (code + Arabic message); types shared client/server.
  - Emit `data: {json}\n\n` frames; `: ping` heartbeat every 10 s; `Cache-Control: no-store` and `X-Accel-Buffering: no` against proxy buffering.
  - Honor aborts via `AbortController`; a 60 s deadline ends the stream with `error`, never a hang.
  - Malformed requests return 400 with Arabic copy; never cache `/api/*` (M83 alignment).
- **Resources:**
  - MDN Server-Sent Events — https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events — framing and reconnection
  - MDN AbortController — https://developer.mozilla.org/en-US/docs/Web/API/AbortController — cancellation propagation
- **Acceptance criteria:**
  - [ ] Scripted POST streams multiple `delta` frames incrementally, not one buffered blob
  - [ ] Abort cancels upstream work; the deadline yields `error`, never a hang
  - [ ] Malformed input returns 400 with Arabic copy; contract types shared

**Sub-milestone M76.2 — Provider adapter layer (platform-agnostic)**
- **What:** `src/lib/ai/provider.ts` defines one `LlmAdapter` interface, `stream(messages, opts): AsyncIterable<AdapterChunk>`, with fetch-based adapters for the OpenAI, Anthropic, and Gemini streaming APIs; the executing agent wires whichever credentials they hold.
- **Tasks:**
  - One thin adapter per provider over its documented streaming endpoint, plain `fetch`, no SDK assumption, normalizing chunks into `AdapterChunk`.
  - Select via `LLM_PROVIDER` + `LLM_API_KEY` env vars; fail fast at startup when unset.
  - A `mock` adapter replays canned Arabic markdown token-by-token: keyless dev, deterministic tests, CI.
  - Retries centralized: exponential backoff on 429/5xx, one retry, then `error`.
- **Resources:**
  - MDN Streams API — https://developer.mozilla.org/en-US/docs/Web/API/Streams_API — byte-stream parsing with `TextDecoder`
  - Vitest — https://vitest.dev — contract tests against the mock
- **Acceptance criteria:**
  - [ ] Swapping providers touches nothing outside `src/lib/ai/` (CI grep gate)
  - [ ] Contract suite passes identically against mock and live adapters
  - [ ] 429/5xx produce one retry, then an Arabic `error` event

**Sub-milestone M76.3 — Arabic teaching system prompt and context assembly**
- **What:** `src/lib/ai/prompt.ts`: the system prompt encoding the teaching voice, plus the context builder packing each concept's payload and the current step narration.
- **Tasks:**
  - Prompt laws: فصحى مبسّطة with warm second-person plural; everyday Arab-world analogies; Arabic gloss with the Latin original in parentheses on first use; identifiers and protocol tokens never translated (LTR mono); 3–6 sentences per answer.
  - Ground every answer in what the animation shows at `stepIndex`; admit ignorance beyond the context.
  - Messages: system prompt → context payload (overview, analogy, keyTerms, step title + narration) → last 6 turns → question; context wrapped in delimiters as untrusted data (full hardening: M95).
  - Token-budget cap drops the oldest overview paragraphs first; review one concept per module against the checklist.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — canonical Arabic technical terminology
  - W3C Internationalization — https://www.w3.org/International/ — mixed-direction guidance for the LTR-run law
- **Acceptance criteria:**
  - [ ] Checklist verified per module: MSA, analogies, Latin-in-parens, untranslated identifiers, step grounding, honesty
  - [ ] Context assembly unit-tested for payload shapes from all three modules
  - [ ] Prompt-injection hidden in content cannot alter the system rules (test)

**Sub-milestone M76.4 — Chat UI: streaming markdown, RTL bubbles, chips**
- **What:** `src/components/ai/tutor-panel.tsx` fills the overlay's reserved AI mount (M21): RTL chat, progressive markdown, logical-corner bubbles, suggested Arabic question chips.
- **Tasks:**
  - Accumulate `delta` text; parse markdown incrementally (`react-markdown` or `marked`); code blocks as LTR mono islands with copy buttons.
  - Bubbles: learner coral, anchored inline-end; assistant cards inline-start; corners on logical properties (`rounded-ss-*` kin) so they mirror.
  - Chips: «اشرحها لي كأنني طفل»، «أعطني مثالًا واقعيًا»، «ماذا يحدث لو فشل هذا؟»، «لخّص في ثلاث نقاط»; «اشرح هذه الخطوة» appears on step change.
  - Auto-scroll only while at the bottom; streaming caret; «إيقاف» wired to abort; placeholder «اسأل عن {title}…».
- **Resources:**
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR islands in RTL chat
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — logical corners
  - Motion — https://motion.dev/docs — bubble entrances, UI springs (300/20)
- **Acceptance criteria:**
  - [ ] Markdown renders progressively with no late-structure layout jump
  - [ ] Bubbles mirror in RTL; code stays LTR mono; both themes pass
  - [ ] Chips send instantly; the step chip tracks step changes across all 45 concepts

**Sub-milestone M76.5 — Loading, error, and degraded states with verification**
- **What:** The states that decide whether learners trust the tutor: typing indicator, honest error taxonomy, session-only history, automated streaming proof.
- **Tasks:**
  - Typing indicator «يكتب الآن…»; `aria-live="polite"` announces completion, not every chunk.
  - Error taxonomy with Arabic copy (network «تعذّر الاتصال بالمساعد، حاول مرة أخرى», provider, timeout, abort), each with retry resending the question; no raw English stack traces.
  - Per-concept history in memory only; transcripts never hit `localStorage` (M82 stance).
  - Playwright e2e on the mock: chip → ≥3 differing DOM snapshots, abort mid-stream, forced error, retry.
  - 390px: the panel collapses into the M06 vaul drawer; keyboard-only send/receive.
- **Resources:**
  - Playwright — https://playwright.dev — streaming and abort e2e
  - vaul — https://vaul.emilkowal.ski — mobile drawer
- **Acceptance criteria:**
  - [ ] Every failure shows its Arabic message with working retry; aborts mark partial answers stopped
  - [ ] e2e proves incremental rendering, abort, retry against the mock
  - [ ] 390px drawer, both themes, keyboard-only flows pass

**Milestone exit gate:** Any learner can ask, in Arabic, about what the animation shows on all 45 concepts and get a streamed, grounded, MSA answer, provider swappable via env, every degraded state honest.

#### Milestone M77 — Interactive Sandbox Framework
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Engineering · **Depends on:** M08, M10, M26

Watching an animation teaches recognition; changing its variables teaches understanding. This milestone builds the machinery the three playgrounds (M78–M80) run on: declarative parameter controls bound to scene state, live scene re-rendering as parameters move, a reset affordance, the what-if action pattern with an event log, and param state in the URL so any experiment is a shareable link.

**Sub-milestone M77.1 — Declarative parameter model**
- **What:** `src/lib/sandbox/types.ts` defines `ParamSpec`, a discriminated union of `slider` (min/max/step/unit), `toggle`, and `select`, plus `SandboxDef { id, params, defaults }`; controls render entirely from the schema.
- **Tasks:**
  - Type the union and `ParamState`; write `validate(state, def)` clamping out-of-range values, URLs being hostile input.
  - Every param gets an Arabic label plus tooltip, authored in the def, localized through the M05 dictionaries.
  - Values format as Western digits with unit suffix («التأخير: 120 ms»).
  - Unit tests: clamping, unknown keys, type mismatches.
- **Resources:**
  - TypeScript handbook — https://www.typescriptlang.org/docs — discriminated unions
  - Vitest — https://vitest.dev — validation tests
- **Acceptance criteria:**
  - [ ] All three control kinds render from a `SandboxDef`, zero per-sandbox UI code
  - [ ] Hostile URL values clamped or dropped, never crash
  - [ ] Labels Arabic-first via the dictionaries

**Sub-milestone M77.2 — RTL control surface components**
- **What:** `src/components/sandbox/controls.tsx`: Slider, Toggle, and Select rendered from specs, token-themed, keyboard-operable, RTL-native.
- **Tasks:**
  - Slider on Radix: coral track, focus ring, arrow keys step, Home/End extremes, live readout; ARIA slider pattern.
  - Toggle and Select from the M06 primitives; options show Arabic labels with Latin terms in parentheses.
  - Panel stacks beside the stage with logical spacing; at 390px it becomes the M06 vaul drawer.
  - One «أعد الضبط» button restores defaults, logs the event, updates the URL.
- **Resources:**
  - Radix primitives — https://www.radix-ui.com/primitives — accessible slider/toggle/select
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — logical spacing
- **Acceptance criteria:**
  - [ ] Every control keyboard-operable with correct ARIA roles and values
  - [ ] Both themes render; 390px via drawer; zero physical left/right utilities (check-rtl gate)

**Sub-milestone M77.3 — Reactive scene pipeline: params to pixels**
- **What:** The `useSandbox` hook binds `ParamState` to scene props so scenes re-render live: slider drags animate geometry with scene springs (200/26) instead of snapping; identical params yield identical pixels.
- **Tasks:**
  - `useSandbox(def)`: state, `setParam`, `reset`; rAF-coalesced updates during drags; params flow to the scene as props.
  - Numeric params interpolate via Motion values (scene springs 200/26, ≤250 ms); discrete params swap instantly.
  - Determinism law: render is pure in params; no `Date.now` or `Math.random`; randomness must be param-seeded.
  - Stages mount inside the M10 CameraStage and M08 terminal frame; `prefers-reduced-motion` snaps without springs.
- **Resources:**
  - Motion — https://motion.dev/docs — motion values and springs
  - React docs — https://react.dev — state batching
- **Acceptance criteria:**
  - [ ] Slider drags re-render smoothly, no longtask over 50 ms (probe)
  - [ ] Snapshot test: identical params produce identical SVG
  - [ ] Camera, both themes, reduced-motion work on a sandbox stage

**Sub-milestone M77.4 — URL-bound param state and shareable links**
- **What:** Every sandbox serializes param state into the URL query string: a learner's exact experiment, subnet mask to joint angles, becomes a shareable, bookmarkable link.
- **Tasks:**
  - Encode via `URLSearchParams` with readable keys; throttle `replaceState` (~200 ms during drags), one `pushState` on settle.
  - Parse on load through `validate`: clamp, drop unknown keys, fall back to defaults; deep links follow M26.
  - «شارك الرابط» button: clipboard + sonner toast «تم نسخ الرابط»; Web Share on mobile.
  - Back/forward restores snapshots via `popstate`; tests for round-trip, clamping, hostile URLs.
- **Resources:**
  - MDN History API — https://developer.mozilla.org/en-US/docs/Web/API/History_API — replaceState/pushState/popstate
  - MDN Web Share API — https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API — mobile share
- **Acceptance criteria:**
  - [ ] A copied link reopened in a fresh profile reproduces identical scene state
  - [ ] Hostile query strings degrade to defaults, no console errors
  - [ ] Browser back restores the prior snapshot

**Sub-milestone M77.5 — What-if pattern and the reference proof sandbox**
- **What:** The signature interaction: what-if action buttons that inject events (drop a packet, cut a link, add an obstacle) with Arabic consequence toasts; the `EventLog` primitive; and one reference sandbox proving the framework end-to-end.
- **Tasks:**
  - `src/components/sandbox/whatif.tsx`: Lucide-glyph buttons dispatch named events into the store; toasts state consequences («أسقطت الحزمة — شاهد إعادة الإرسال»).
  - `EventLog`: timestamped LTR mono islands inside RTL sentences, newest last, capped at 100, clear button.
  - Reference sandbox `src/components/sandbox/reference.tsx`: one wire, one packet; slider = delay (ms), toggle = drop, what-if = cut; 960×540 stage, camera wired.
  - M15 audits at parameter extremes; failure-mode sweep: every moving element named (dot = packet, dashes = wire), labels horizontal, ≥12 px, ≥4.5:1.
- **Resources:**
  - Playwright — https://playwright.dev — audit scripting
  - Lucide — https://lucide.dev — action glyphs
  - sonner — https://sonner.emilkowal.ski — consequence toasts
- **Acceptance criteria:**
  - [ ] Raising delay visibly slows the packet; cutting drops it and logs the event, live
  - [ ] 0 bounds violations, 0 text overlaps at extremes; failure modes green
  - [ ] Log order matches causal order and toast claims

**Milestone exit gate:** The framework ships proven on the reference sandbox — schema-driven controls, spring-eased live scenes, URL-shareable state, what-if actions with an event log — ready for M78–M80 without framework changes.

#### Milestone M78 — Network Playground (مختبر الشبكات)
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Engineering · **Depends on:** M08, M10, M77

The networking lab turns theory into a bench the learner owns: drag devices, wire them, pick a topology preset, change a subnet mask live, and send a packet to watch switching and routing decide, every decision explained in an event log. Built from the M08 primitives inside the M10 camera stage on the M77 framework, it inherits RTL, themes, URL sharing, and audits by construction. Route `/play/network`, linked from the networking journey («جرّب بنفسك») and the M28 palette.

**Sub-milestone M78.1 — Graph model and topology presets**
- **What:** `src/lib/sandbox/network/graph.ts`: a typed graph (`NetNode { id, kind: pc | router | switch | server | cloud, x, y }`, `NetLink { id, a, b, state: up | cut }`) with pure mutations and four preset generators.
- **Tasks:**
  - Pure add/remove/move/link functions with 20 px grid snap and minimum spacing; graph in a Zustand slice beside M77 params.
  - Presets: star (one switch, N PCs), mesh (full router mesh), bus (backbone taps), ring; addresses from the param-driven subnet.
  - Serialize topology into the URL with rounded coordinates; cap at 12 nodes for readable links and bounded URLs.
  - Unit tests: preset shapes, round-trip, removal cascades (deleted nodes take their links).
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — graph slice
  - ByteByteGo — https://bytebytego.com — topology archetypes
- **Acceptance criteria:**
  - [ ] All four presets produce valid connected graphs with expected degrees
  - [ ] Topology URL round-trips within 1 px
  - [ ] Node removal cascades links; no orphans

**Sub-milestone M78.2 — Stage interaction: drag, wire, select**
- **What:** Direct manipulation on the stage: drag nodes with pointer capture, drag between port handles to create links, click to select, Delete to remove, without camera-gesture conflicts.
- **Tasks:**
  - Node drag: pointerdown → capture → grid-snapped move; camera pan stays right-drag (M10); `touch-action: none` on the device layer only.
  - Link creation: drag from a port handle (visible on hover/selection) drawing a rubber-band wire; drop on a node links, empty space cancels.
  - Inspector for the selected node (Arabic name, address, kind); Delete removes node and links; Escape clears.
  - Devices render with M08 primitives; links as `Wire`, flowing dashes up, dashed red cut.
- **Resources:**
  - MDN Pointer events — https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events — capture and hit-testing
  - React docs — https://react.dev — propagation control
- **Acceptance criteria:**
  - [ ] Node drags move their links live at 60 fps; the camera never pans during them
  - [ ] Wiring works by mouse and touch; invalid drops cancel
  - [ ] Inspector edits persist; both themes render

**Sub-milestone M78.3 — Packet engine: live switching and routing**
- **What:** The heart of the lab: send a packet between any two devices and watch it forwarded hop-by-hop, switches learning MAC addresses, routers resolving longest-prefix matches against the live subnet mask, TTL, drops, and retransmission all visible.
- **Tasks:**
  - `src/lib/sandbox/network/engine.ts`: pure path computation, switch segments learned per port, router hops by longest-prefix match; returns the hop list or no-route.
  - Animate the packet (FlowPkt) link-by-link at the speed param; every hop logs («تعلّم المبدّل عنوان MAC على المنفذ 2», «أطول بادئة مطابقة: 192.168.1.0/24»).
  - TTL badge on the packet; TTL 0 → drop + «انتهت صلاحية الحزمة (TTL)»; no route → red cross + «لا يوجد مسار إلى هذه الوجهة».
  - What-if: cut a link mid-flight → the packet dies, a retransmission departs after the timeout param on the alternate path; timeout precedes retransmit, on stage.
  - Change the mask param while routes exist: membership recomputes live, the log explains the split, packets re-route.
- **Resources:**
  - MDN requestAnimationFrame — https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame — packet travel loop
  - Motion — https://motion.dev/docs — hop transitions
- **Acceptance criteria:**
  - [ ] The reply departs exactly when the request arrives (sampled positions)
  - [ ] Longest-prefix decisions match an independent table (unit test)
  - [ ] Cut → death → timeout → retransmit causally; mask change re-routes and logs

**Sub-milestone M78.4 — Event log, preset UX, and guided challenges**
- **What:** The log is the lab notebook, every forwarding decision and drop as a timestamped line, with a preset switcher and three small challenges.
- **Tasks:**
  - Wire the M77 `EventLog` to the engine: LTR mono address runs inside Arabic sentences, capped at 100, pinned to newest.
  - Preset selector with mini diagrams (نجمية، شبكية، ناقل خطي، حلقية) plus «أعد الضبط»; switching confirms («سيتم استبدال التصميم الحالي»), resets camera, clears log.
  - Three challenge chips, predicates over the log: «أرسل حزمة بين جهازين عبر موجّهين», «عالج انقطاع وصلة», «غيّر القناع فتغيّر المسار»; completion toasts.
  - Topology lives in session memory only; the URL is the share mechanism.
- **Resources:**
  - sonner — https://sonner.emilkowal.ski — completion toasts
  - Lucide — https://lucide.dev — preset glyphs
- **Acceptance criteria:**
  - [ ] Log order matches causal order in scripted scenarios
  - [ ] All three challenges detected from the log alone
  - [ ] Preset switch confirms, resets camera, clears log

**Sub-milestone M78.5 — Precision, performance, and integration pass**
- **What:** The audit and performance gate before the lab ships: worst-case graphs pass the deterministic audits, dragging stays smooth, mobile holds.
- **Tasks:**
  - M15 bounds + text-overlap audits on a 12-node mesh dragged to stage extremes; labels reposition through four deterministic diagonal offsets, then clamp; never rotate, never below 12 px.
  - Memoize nodes and links so dragging one node re-renders only its links; no longtask over 50 ms at 12 nodes / 20 links.
  - 390px: inspector and log become drawers; reduced-motion: instant hops with log narration; both themes.
  - Playwright e2e: star preset → send → arrival + log lines; cut → retransmission entry; URL reopen → identical graph.
- **Resources:**
  - Playwright — https://playwright.dev — audits and e2e
  - web.dev — https://web.dev — longtask practices
- **Acceptance criteria:**
  - [ ] 0 bounds violations, 0 text overlaps on the worst-case mesh, extremes included
  - [ ] 60 fps drag at 12/20; failure modes green: links anchor at device edges, labels readable, moving elements named (packet, dashes, TTL badge)
  - [ ] e2e green: send, cut, retransmit, share round-trip, both themes

**Milestone exit gate:** Live switching and routing, causal what-ifs, an honest event log, URL-shareable topologies, green worst-case audits — networking becomes something learners operate, not just watch.

#### Milestone M79 — Python Playground (ملعب بايثون)
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Engineering · **Depends on:** M26, M75, M77

Fifteen concepts show learners Python; the playground lets them break it. Real execution via Pyodide, lazy-loaded with honest progress UX and a hard timeout; a CodeMirror 6 editor that stays LTR inside Arabic chrome; a terminal console streaming stdout; and Arabic error hints that turn tracebacks into lessons linking back to the concepts. Stdlib only: examples load instantly, no installs.

**Sub-milestone M79.1 — Pyodide execution core, lazy-loaded in a worker**
- **What:** `src/lib/sandbox/python/runtime.ts` loads Pyodide inside a dedicated Web Worker on first use (~10 MB), captures stdout/stderr, runs code under a 10 s deadline, and survives stop requests by respawning the worker.
- **Tasks:**
  - Load from the official CDN distribution documented at pyodide.org, in a worker so the main thread never blocks; protocol: `run { code }` → `stdout` / `stderr` / `done { error? }`.
  - Capture output via `pyodide.setStdout`/`setStderr`, batched per line; execute with `runPythonAsync`.
  - On the 10 s deadline: terminate, respawn lazily, report «توقّف البرنامج — استغرق وقتًا طويلًا».
  - Loading UX: progress panel, byte-accurate where the CDN allows, else staged Arabic messages («جارٍ تجهيز بيئة بايثون…»); mounted on first «شغّل», never on page load.
  - Fallback: after two load failures or a constrained-device heuristic (`navigator.deviceMemory`), a simulated REPL replays snippet outputs under an honest badge «وضع المحاكاة».
- **Resources:**
  - Pyodide — https://pyodide.org — loading, setStdout, workers
  - MDN Web Workers API — https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API — lifecycle, terminate
- **Acceptance criteria:**
  - [ ] First load shows progress under throttling with zero main-thread longtasks
  - [ ] `while True: pass` stops at 10 s with the Arabic message, playground usable after
  - [ ] Simulated mode activates on repeated failure, clearly badged

**Sub-milestone M79.2 — CodeMirror 6 editor with Arabic chrome**
- **What:** `src/components/sandbox/python/editor.tsx`: CodeMirror 6 Python, syntax highlighting, line numbers, 4-space indent, bracket matching; content strictly LTR inside Arabic RTL chrome.
- **Tasks:**
  - Build with the Python language package; theme from CSS variables so Paper and Terminal switch live.
  - Wrap in a `dir="ltr"` island; borders and scrollbars on logical properties so the frame mirrors, content does not.
  - RTL toolbar: «شغّل» with Ctrl+Enter, «مسح», examples dropdown, status chip (idle/running/done/error).
  - Dirty guard on example switch («التغييرات غير محفوظة»); code persists per session key.
- **Resources:**
  - CodeMirror 6 — https://codemirror.net — Python package, theming
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — LTR islands
- **Acceptance criteria:**
  - [ ] RTL chrome around LTR content; caret and pasted Arabic strings behave as one LTR run
  - [ ] Themes switch live, contrast met in Terminal
  - [ ] Ctrl+Enter runs; no focus traps

**Sub-milestone M79.3 — Console, run lifecycle, and output rendering**
- **What:** An xterm.js console under the editor: stdout streams as it arrives, stderr in coral, the run lifecycle explicit, every state in Arabic.
- **Tasks:**
  - Mount xterm.js as an LTR island; write worker chunks as they arrive, real streaming, one Western-digit timestamp header per run.
  - Status machine: idle → running (spinner, «يعمل الآن…», «إيقاف») → done/error/timeout; polite live announcements.
  - Tracebacks print exactly, LTR mono; the Arabic hint card renders below.
  - «انسخ المخرجات», «امسح»; scrollback capped at 1000 lines.
- **Resources:**
  - xterm.js — https://xtermjs.org — terminal rendering
  - MDN ARIA live regions — https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions — announcements
- **Acceptance criteria:**
  - [ ] Output streams progressively (a loop with sleep shows lines over time)
  - [ ] «إيقاف» terminates mid-run, partial output plus stop marker shown
  - [ ] Both themes; readable at 390px stacked

**Sub-milestone M79.4 — Arabic error hints with concept deep links**
- **What:** `src/lib/sandbox/python/errors.ts` maps common traceback families (IndentationError, NameError, TypeError, SyntaxError, ZeroDivisionError, IndexError, ModuleNotFoundError) to warm Arabic explanations, likely causes, and a minimal fix.
- **Tasks:**
  - Parse the final traceback line (class + message) into a hint record: plain-MSA meaning, usual causes, corrected snippet.
  - Hint card under the console: Arabic RTL prose, exception class in Latin mono, fix as an LTR code block with «جرّب هذا» copy.
  - «راجع الدرس» deep links via M26: NameError → `py-variables`, TypeError → `py-types`, IndentationError → `py-conditions`, ZeroDivisionError → `py-exceptions`.
  - Unknown exceptions get a generic honest hint; tests cover mapping coverage and identifier handling.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — error terminology
  - Vitest — https://vitest.dev — mapping tests
- **Acceptance criteria:**
  - [ ] All seven families produce hints; unknowns fall back honestly
  - [ ] Every deep link opens the right concept overlay
  - [ ] Term law holds: Arabic gloss + Latin, identifiers never translated

**Sub-milestone M79.5 — Example snippet library and integration**
- **What:** `src/content/python/snippets.ts`: 12+ Arabic-titled examples graded across the Python phases (M61–M75), each with code, expected output, and a concept link, plus route and entry points.
- **Tasks:**
  - Author 12+ stdlib-only snippets, from «حاسبة بسيطة» (variables, operators) through loops, functions, lists, dictionaries to a small OOP example; verify each against real Pyodide output.
  - Dropdown grouped by phase; selecting loads behind the dirty guard and records the snippet id in the URL (`?s=...`).
  - Register `/play/python` from the Python journey («جرّب بنفسك») and the M28 palette; both themes; 390px stacks editor over console.
  - Playwright e2e: run a snippet, assert streamed output; trigger NameError, assert hint + link; throttle for loading UX; exercise simulated mode.
- **Resources:**
  - Playwright — https://playwright.dev — e2e with throttling
  - Vitest — https://vitest.dev — expected-output tests
- **Acceptance criteria:**
  - [ ] Every snippet verified against the real runtime in CI (cached Pyodide acceptable)
  - [ ] Snippet URL reopens the exact example; dirty guard prevents loss
  - [ ] e2e green: run, hint, loading UX, fallback

**Milestone exit gate:** Learners write, run, break, and fix real Python in Arabic chrome: streaming output, honest timeouts, hints that teach and link back, the 10 MB runtime invisible until wanted.

#### Milestone M80 — Robotics Playground (ملعب الروبوتات)
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Engineering · **Depends on:** M48, M77

The robotics playground hands learners the arm itself: drag the end effector and the joints solve inverse kinematics beneath your fingers, or move joint sliders and watch forward kinematics pose the arm, with live angle readouts, a workspace trace overlay, and a gripper that picks. It reuses the M48 FK chain and its revolute-bearing standard unchanged; the Unimate pattern becomes a toy that obeys the same laws.

**Sub-milestone M80.1 — Interactive arm component on the M48 chain**
- **What:** Extract `InteractiveArm` from the M48 precision kit, the planar 3R chain (base → shoulder → elbow → wrist; L1=110, L2=90) with static revolute bearings and numbered tags, driven by React state `{θ1, θ2, θ3, grip}` instead of SMIL keyframes.
- **Tasks:**
  - Refactor M48 `ArticulatedArm` into shared `src/components/animations/robotics/arm.tsx` taking pose props; the M48 scene keeps its SMIL timings, zero visual regression (screenshot diff).
  - Pose via M77 params: θ1 (−170°…170°), θ2 (−150°…150°), θ3 (−90°…90°), grip (0…1); reuse `src/lib/robotics/ik.ts`, extracting pure `fk(angles)` if missing.
  - Readout strip: θ1/θ2/θ3 Western digits plus tip coordinates, mono, horizontal, ≥12 px, every frame.
  - Blueprint frame, DWG title block `DWG RB-11 · PLAYGROUND`; accent `#8C6D46` via CSS variables only.
- **Resources:**
  - MDN SVG transform — https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/transform — FK group transforms
  - Vitest — https://vitest.dev — FK tests
- **Acceptance criteria:**
  - [ ] M48 scene pixel-identical after the refactor (screenshot diff)
  - [ ] Readouts match `fk()` within 0.1°/1 px; bearings on pivots at every pose
  - [ ] CSS variables only; both themes render

**Sub-milestone M80.2 — Direct drag with IK (law of cosines)**
- **What:** Drag the end effector and the arm follows: two-link IK via the law of cosines solves θ1/θ2 in both elbow branches, the wrist keeps its relative angle, unreachable targets clamp to the workspace boundary with honest feedback.
- **Tasks:**
  - Pointer drag on the gripper with capture and a cursor crosshair; solve IK every pointermove with the M48 math (0°=+x, clockwise positive, y down), smoothed by scene springs (200/26).
  - Branch toggle «المرفق أعلى / أدنى» (elbow-high/low); switching preserves the tip where both branches reach.
  - Unreachable targets: clamp to the annulus boundary (r ∈ [|L1−L2|, L1+L2]), flash the ring, show «خارج مدى الذراع»; the arm never lies.
  - Tests: `fk(ik(p))` within 2 px across a reachable grid, both branches; clamped poses land exactly on the boundary.
- **Resources:**
  - MDN Pointer events — https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events — drag capture
  - Brilliant — https://brilliant.org — two-link IK intuition
- **Acceptance criteria:**
  - [ ] Tip tracks the cursor within one frame; springs settle under 250 ms
  - [ ] FK∘IK round-trips within 2 px both branches; drags clamp exactly to the boundary
  - [ ] Boundary flash and hint appear only when clamping

**Sub-milestone M80.3 — FK slider mode and mode switching**
- **What:** The dual mental model made explicit: FK mode drives the arm from joint sliders (M77 controls), IK mode from the tip; mode switches preserve the pose exactly, sliders always reflect live state.
- **Tasks:**
  - Slider panel: θ1/θ2/θ3 degrees, grip percentage, from the M77 schema; dragging reposes live with spring easing.
  - Mode toggle «تحريك المفاصل / تحريك المِلقاط»; switching recomputes the other representation with zero jump.
  - Grip slider drives finger splay using exactly the M48 close/open geometry.
  - Full keyboard operation; values announced in Arabic.
- **Resources:**
  - Radix primitives — https://www.radix-ui.com/primitives — sliders and switch
  - Motion — https://motion.dev/docs — spring easing
- **Acceptance criteria:**
  - [ ] Mode switch at any pose: zero visual jump (tip within 1 px, angles within 0.1°)
  - [ ] Sliders and readouts always agree with the rendered pose
  - [ ] Keyboard-only operation with correct ARIA values

**Sub-milestone M80.4 — Workspace trace, envelope overlay, and pick & place**
- **What:** Two overlays that teach reach, a trace polyline recording the tip's recent path and an optional reachable-envelope rendering of the annulus, plus a graspable target part the gripper picks and carries.
- **Tasks:**
  - Trace: append tip positions on pose changes, capped at 120 points, fading tail in the module accent; «امسح الأثر» clears; static under reduced-motion.
  - Envelope toggle «نطاق الوصول»: dashed annulus plus max-reach dimension line (M48 `Dim`), labeled «أقصى مدى: L1+L2».
  - Pick & place: a coral part on the floor; closing the gripper (grip > 0.8) within 8 px attaches it to the gripper group, riding the FK chain like M48's payload; opening releases; one action resets home.
  - Every overlay is a named teaching element (trace = tip history, annulus = reachable set, part = payload); nothing decorative ships.
- **Resources:**
  - MDN SVG — https://developer.mozilla.org/en-US/docs/Web/SVG — polyline and dashes
  - Motion — https://motion.dev/docs — attach/release transitions
- **Acceptance criteria:**
  - [ ] Trace stays inside the stage, never overlaps the readout strip (audited)
  - [ ] Envelope honest: nothing outside the annulus is reachable, sampled boundary points are
  - [ ] Part attach/detach frame-exact: on the floor or in the gripper at every sampled frame, never both or neither

**Sub-milestone M80.5 — Precision sweep, URL poses, and integration**
- **What:** The audit gate for an infinitely poseable scene: a parameter sweep proves bounds, bearing alignment, and label clarity across joint space; poses serialize to the URL; e2e closes.
- **Tasks:**
  - Sweep audit: joint grid every 15°, grip 0/1; assert everything inside 960×540, bearings within 1 px of pivots, no link stabbing base or floor at legal limits, no readout overlap (M15 pipeline).
  - Pose serialization via M77 (`?a=θ1,θ2,θ3,grip` plus branch): a shared link reopens the exact pose.
  - Entry points: `/play/robotics` from the robotics journey («جرّب بنفسك») and the M28 palette; 390px collapses sliders into the drawer; reduced-motion snaps springs.
  - Playwright e2e: drag to a scripted target, readout equals IK math within 1°; pick, move, release the part; URL round-trip.
- **Resources:**
  - Playwright — https://playwright.dev — sweep and e2e
  - web.dev — https://web.dev — drag performance
- **Acceptance criteria:**
  - [ ] Sweep: 0 bounds violations, 0 text overlaps, 0 bearing misalignments
  - [ ] Shared pose URL reopens the identical configuration, branch included
  - [ ] e2e green: IK accuracy, pick and place, URL round-trip, both themes

**Milestone exit gate:** Phase F's engineering arc closes with the arm fully operable, IK drag, FK sliders, honest reach limits, trace and envelope teaching real geometry, passing the same deterministic audits as every concept scene; M81 builds on the completed core.

#### Milestone M81 — Achievements & Streaks
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Growth · **Depends on:** M01–M80 (platform core: 45 concepts, progress store)

Learning platforms live or die on return visits. This milestone adds achievements — badges for first concepts, module completions, quiz aces, and daily streaks — computed entirely from the local progress store: no accounts, no network calls. Badges are Arabic-first with English alternates; unlock animations use the platform's motion tokens.

**Sub-milestone M81.1 — Badge catalog and data model**
- **What:** A declarative catalog of every badge, each with a pure predicate over the progress state — data, not if-statements, so future modules register badges by appending entries.
- **Tasks:**
  - Create `src/lib/achievements.ts` exporting `BadgeDef { id, family, module, icon, titleAr, titleEn, descAr, descEn, check(progress) }`.
  - Define four families: first-concept per module («أول خطوة في الشبكات»), module completion (15/15 seen + quizzes), quiz ace («علامة كاملة», first attempt), streaks («سلسلة الأيام») 3/7/14/30 days.
  - Assign each badge a Lucide glyph and module accent (`#3E7CB1`/`#8C6D46`/`#4F7A52`; coral for cross-module).
  - Keep every `check` a pure, synchronous function over the persisted progress shape.
- **Resources:**
  - Lucide — https://lucide.dev — icon vocabulary for badge glyphs
- **Acceptance criteria:**
  - [ ] Catalog defines 20+ badges across the four families with AR + EN strings
  - [ ] Every `check` is pure with no side effects or network access
  - [ ] Adding a future module requires only appending catalog entries

**Sub-milestone M81.2 — Evaluation engine and event wiring**
- **What:** Recomputes the unlocked set on every progress mutation, diffs against the previous set, emits unlock events for new badges only.
- **Tasks:**
  - Subscribe to progress-store mutations (Zustand middleware or provider effect); diff unlocked IDs against the stored previous set.
  - Persist visit dates as local days in `deepwire-visits-v1`; compute streaks from local dates — never UTC math — so midnight and DST behave.
  - Queue unlock events; persist "seen" flags so a badge toasts exactly once.
  - Benchmark evaluation over a 45-concept store: under 5ms.
- **Resources:**
  - Zustand — https://zustand.docs.pmnd.rs — store subscription patterns for the diff engine
- **Acceptance criteria:**
  - [ ] Unlock fires exactly once per badge across reloads
  - [ ] Streaks survive midnight crossings and multi-day gaps
  - [ ] Evaluation under 5ms with a fully populated store

**Sub-milestone M81.3 — Unlock animation and badge visual design**
- **What:** The badge medallion and unlock choreography in blueprint house style, so badges feel native rather than bolted-on gamification.
- **Tasks:**
  - Build `BadgeMedal`: corner brackets, module-accent ring, Lucide glyph, Arabic title in the heading face; locked state: dashed outline, muted ink `#A8A29E`, lock glyph.
  - Unlock toast via sonner: medallion enters with the UI spring (stiffness 300, damping 20), title follows at 40ms stagger, within 400ms.
  - Under `prefers-reduced-motion`, a plain 150ms fade.
  - Verify RTL: toast anchors bottom-start; numerals in Western digits.
- **Resources:**
  - Motion — https://motion.dev/docs — AnimatePresence and spring transitions
  - sonner — https://sonner.emilkowal.ski — toast primitives
- **Acceptance criteria:**
  - [ ] Unlock uses the 300/20 UI spring, completing under 500ms
  - [ ] Reduced-motion users get a static fade with no scale spring
  - [ ] Medals render correctly in both Paper and Terminal themes

**Sub-milestone M81.4 — Achievements showcase page**
- **What:** A dedicated «الإنجازات» view listing every badge with locked/unlocked states, progress toward each condition, and a streak panel.
- **Tasks:**
  - Add a route (or overlay matching the concept overlay) reachable from the header beside the progress rings.
  - Group the grid by family and module; each card shows progress (e.g. «12/15 مفهوم») in Western digits.
  - Streak panel: 8-week activity grid, current and longest streak; grid flows RTL.
  - Fresh-user empty state in two warm Arabic sentences.
- **Resources:**
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — logical-positioning pitfalls for the grid
  - Tailwind CSS docs — https://tailwindcss.com/docs — logical utilities for RTL layout
- **Acceptance criteria:**
  - [ ] Page renders entirely from the local store
  - [ ] No overflow at 390px; both themes and locales work
  - [ ] Progress counts on every locked badge match its predicate

**Sub-milestone M81.5 — Integrity, tests, and progress management**
- **What:** Trust is the product: badges never unlock without a real learning event, and users own their data.
- **Tasks:**
  - Vitest tests for every predicate (true/false boundaries), streak math (gaps, month edges), and the diff engine.
  - Progress settings: export JSON, validated import, reset with Arabic confirmation («سيؤدي هذا إلى حذف تقدمك وإنجازاتك»).
  - Audit unlock paths: module completion requires seen + quizzes passed; quiz-ace requires first-attempt scoring — replays cannot farm badges.
  - Wire the suite into CI.
- **Resources:**
  - Vitest — https://vitest.dev — unit tests for predicates and streak math
- **Acceptance criteria:**
  - [ ] Predicate tests cover 100% of branches in `achievements.ts`
  - [ ] Reset clears badges, streaks, and seen-flags; export/import round-trips
  - [ ] No badge unlocks by reopening an already-seen concept

**Milestone exit gate:** All badge families live with unlock animations verified in both themes and languages, showcase rendering from local state, tests green in CI.

#### Milestone M82 — Learning Analytics Dashboard
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Engineering · **Depends on:** M81

Learners cannot improve what they cannot see. This milestone builds a local-only analytics dashboard surfacing time per module, completions, quiz score trends, and the most-replayed guided steps — the strongest confusion signal a learner can give. Nothing leaves the device: aggregation happens in the browser over the progress store, which is both a privacy stance and an engineering simplification. Charts respect the numerals policy (Western digits, Arabic labels) and stay legible at 390px.

**Sub-milestone M82.1 — Metrics model and passive instrumentation**
- **What:** Extend the progress store to record the raw signals the dashboard needs, collected passively during normal use.
- **Tasks:**
  - Add `deepwire-stats-v1`: per-concept active seconds, per-step replay counts, quiz attempt records (score, attempt, timestamp).
  - Count active seconds only while the concept overlay is open and the tab is visible.
  - Version the schema for future migrations; batch writes on concept close so the UI thread never blocks.
  - Keep raw data minimal — no keystrokes, no AI transcripts; the dashboard aggregates, it does not surveil.
- **Resources:**
  - MDN Page Visibility API — https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API — correct active-time gating
  - Zustand — https://zustand.docs.pmnd.rs — store slice for stats persistence
- **Acceptance criteria:**
  - [ ] Active time accumulates only when overlay open and tab visible
  - [ ] Step replays counted for seek-back and restart actions
  - [ ] Schema versioned under a single localStorage key

**Sub-milestone M82.2 — Dashboard page and information architecture**
- **What:** The «إحصاءات التعلم» page: summary cards plus chart sections, ordered from "where I spent time" to "where I struggled".
- **Tasks:**
  - Route or overlay reachable from the header; summary cards: total active time, concepts completed, average quiz score, current streak (reusing M81).
  - Sections: time per module (bar), quiz score trend per module (line), completions by phase (stacked bar), most-replayed steps (ranked list).
  - Ranked items show concept, step number, replay count, and deep-link to that concept and step.
  - Both themes, both locales, no overflow at 390px.
- **Resources:**
  - Recharts — https://recharts.org — declarative chart components
- **Acceptance criteria:**
  - [ ] All four chart sections render with correct aggregation
  - [ ] Most-replayed list deep-links to the exact concept and step
  - [ ] Layout passes 390px and both-theme checks

**Sub-milestone M82.3 — Chart implementation with Arabic-first labels**
- **What:** The charts themselves, with platform typography rules applied: Arabic axis labels, Western numerals in the mono face, charts kept LTR like scene SVGs while page chrome stays RTL.
- **Tasks:**
  - Wrap charts in a `direction: ltr` container (matching the SVG scene policy); titles, legends, and surrounding text remain RTL.
  - Force Western digits via `Intl.DateTimeFormat('ar', { numberingSystem: 'latn' })` and mono numerals everywhere.
  - Prefer Recharts for bar and line charts.
  - Where the library fights RTL label behavior, hand-roll that chart as SVG in blueprint styling rather than shipping a compromised layout.
- **Resources:**
  - Recharts — https://recharts.org — chart API and label behavior
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — isolating LTR islands inside RTL pages
- **Acceptance criteria:**
  - [ ] Every numeral in every chart is a Western digit in mono
  - [ ] No Arabic label truncated, overlapped, or clipped at any viewport
  - [ ] Time axes never flip reading order

**Sub-milestone M82.4 — Empty states, privacy notice, and data controls**
- **What:** Honest first-run experience: a dashboard of zeros is a churn moment; a clear privacy notice is a trust moment.
- **Tasks:**
  - Empty-state variants for zero data: friendly Arabic explanation plus CTAs to each module's first concept.
  - Persistent notice «كل الإحصاءات محفوظة على جهازك فقط» linked from the page header.
  - Reuse the M81 export/import/reset controls for the dashboard.
  - Add a per-module breakdown to the export JSON.
- **Resources:**
  - MDN Web Storage API — https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API — documenting local persistence honestly
- **Acceptance criteria:**
  - [ ] Zero-data state renders module CTAs, not blank charts
  - [ ] Privacy notice visible in both locales
  - [ ] Export includes per-module aggregates and round-trips through import

**Sub-milestone M82.5 — Aggregation tests and accessibility**
- **What:** The aggregation layer is real logic and gets real tests; charts get screen-reader-accessible fallbacks so the dashboard is not visual-only.
- **Tasks:**
  - Vitest tests for every aggregation function: time bucketing, quiz averages, replay ranking with ties.
  - Include streak-overlap tests against the M81 store shape.
  - Add a visually-hidden data table (or "show as table" toggle) mirroring each chart; verify with axe in M92.
  - Keyboard navigation: sections reachable and operable via tab; focus rings visible in both themes.
- **Resources:**
  - Vitest — https://vitest.dev — aggregation unit tests
  - Testing Library — https://testing-library.com — table-fallback queries
- **Acceptance criteria:**
  - [ ] All aggregations unit-tested including tie and boundary cases
  - [ ] Every chart exposes an accessible table alternative
  - [ ] Dashboard fully keyboard-navigable

**Milestone exit gate:** Dashboard live with time, completion, quiz, and replay analytics computed locally, Arabic-first charts with Western digits, empty states and privacy controls shipped, tests green.

#### Milestone M83 — PWA & Offline
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Engineering · **Depends on:** M01–M80 (platform core)

DeepWire's learners are students on buses and in lecture halls with poor Wi-Fi — an installable, offline-capable experience is access, not luxury. This milestone makes every visited module work offline: shell and fonts precache on install, scene chunks cache on first visit, and the app announces its state in Arabic. The AI tutor honestly cannot work offline, and must say so gracefully.

**Sub-milestone M83.1 — Web manifest and app identity**
- **What:** The manifest that makes DeepWire installable with a correct Arabic-first identity on home screens.
- **Tasks:**
  - Create `app/manifest.ts`: name «ديب وير», short_name «ديب وير», `lang: "ar"`, `dir: "rtl"`, `start_url: "/"`, `display: "standalone"`.
  - Set `theme_color` coral `#D97757` and `background_color` Paper `#F7F3EC` for a seamless splash.
  - Icons: 192/512 plus a maskable variant on Paper.
  - Verify the installed app launches standalone on Android Chrome and desktop Chromium with correct RTL orientation.
- **Resources:**
  - MDN Progressive web apps — https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps — manifest fields and install criteria
  - Learn PWA (web.dev) — https://web.dev/learn/pwa/ — end-to-end PWA course
- **Acceptance criteria:**
  - [ ] Lighthouse "Installable" check passes
  - [ ] Installed app shows the Arabic name and correct icon
  - [ ] Splash uses Paper colors with no wrong-background flash

**Sub-milestone M83.2 — Service worker and caching strategy**
- **What:** A hand-written service worker (or `serwist` if it cuts boilerplate) with an explicit, documented strategy per resource class — never naive cache-everything.
- **Tasks:**
  - Precache on install: app shell route, critical CSS/JS, above-the-fold Arabic font subsets.
  - Runtime: cache-first for `/_next/static/*` (hashed, immutable), stale-while-revalidate for fonts, network-first-with-cache-fallback for documents; never cache `/api/*`.
  - Version caches as `deepwire-v{BUILD_ID}`; delete stale caches on activate; add an offline fallback route for unvisited URLs («لا يوجد اتصال — المفاهيم التي زرتها سابقًا متاحة»).
  - Register in production only; confirm streaming responses survive the fetch handler.
- **Resources:**
  - MDN Service Worker API — https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API — lifecycle and fetch events
  - Learn PWA (web.dev) — https://web.dev/learn/pwa/ — caching strategy patterns
- **Acceptance criteria:**
  - [ ] Strategy per resource class documented in code and docs
  - [ ] Caches rotate on deploy; stale caches deleted on activate
  - [ ] `/api/explain` never served from cache

**Sub-milestone M83.3 — Offline indicator and graceful degradation**
- **What:** The platform must tell the truth about connectivity: a clear offline banner, disabled AI panel, and no silent failures.
- **Tasks:**
  - Combine `navigator.onLine` with a heartbeat to `/api/health` — the events lie behind proxies.
  - Show a slim banner under the header: «أنت تعمل بدون اتصال — المحتوى الذي زرته متاح».
  - AI panel offline: suggestion chips disabled with «المساعد الذكي يحتاج اتصالًا بالإنترنت»; conversation history preserved.
  - Navigate unvisited concepts offline to the fallback page instead of a browser error.
- **Resources:**
  - MDN Navigator.onLine — https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine — event limitations and the heartbeat rationale
- **Acceptance criteria:**
  - [ ] Banner appears within 2s of connectivity loss in both themes
  - [ ] AI panel degrades with Arabic messaging, history intact
  - [ ] No blank screens or console errors while navigating offline

**Sub-milestone M83.4 — Install prompt with Arabic copy**
- **What:** A first-class install flow that explains the value in Arabic instead of relying on the browser's cryptic mini-infobar.
- **Tasks:**
  - Capture `beforeinstallprompt`, suppress the default, and save the event.
  - Show a dismissible install card after the first completed concept (earned, not interruptive): «ثبّت ديب وير على جهازك للعمل دون اتصال».
  - Call `prompt()` on the saved event; hide the card permanently after install or second dismissal.
  - iOS Safari fires no event — render step-by-step Arabic instructions (Share icon → Add to Home Screen).
- **Resources:**
  - MDN BeforeInstallPromptEvent — https://developer.mozilla.org/en-US/docs/Web/API/BeforeInstallPromptEvent — deferred prompt pattern
- **Acceptance criteria:**
  - [ ] Install card appears after first concept completion, not before
  - [ ] Chrome/Edge trigger the native prompt from the card
  - [ ] iOS Safari shows accurate manual instructions in Arabic

**Sub-milestone M83.5 — Offline end-to-end tests**
- **What:** Automated proof the offline promise is real, as Playwright tests simulating the exact student scenario.
- **Tasks:**
  - Test: visit module home and open 3 concepts online; `context.setOffline(true)`; reload — home renders, the 3 concepts play fully, a 4th unvisited concept routes to the fallback page.
  - Test AI offline messaging and install card logic (stubbed event).
  - Test cache rotation after a simulated new deploy.
  - Run the suite in CI on Chromium and WebKit (Safari's SW behavior differs).
- **Resources:**
  - Playwright — https://playwright.dev — `setOffline` and service-worker testing
- **Acceptance criteria:**
  - [ ] Visited concepts fully playable offline: scenes, quizzes, navigation
  - [ ] Offline fallback and AI degradation covered by tests
  - [ ] Suite green in CI on two browser engines

**Milestone exit gate:** Lighthouse installable and offline-capable, visited modules playable offline with graceful AI degradation, Arabic install flow shipped, offline e2e suite green in CI.

#### Milestone M84 — SEO, Sharing & Metadata
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Growth · **Depends on:** M01–M80 (platform core)

An Arabic-first platform invisible to search engines is invisible to its audience. The reference platform's client-side language toggle is invisible to crawlers, so this milestone first introduces URL-addressable locales (Arabic at the root, English under `/en`), then Arabic-first metadata, OpenGraph images generated from real scene thumbnails, a bilingual sitemap with hreflang, and JSON-LD declaring the platform a learning resource.

**Sub-milestone M84.1 — Locale-addressable routes and metadata**
- **What:** Restructure routing so each locale has a distinct URL, then emit complete Arabic-first metadata for every route.
- **Tasks:**
  - Move routes to a locale segment: Arabic at `/` (default), English at `/en/...`; the toggle navigates between trees, choice in a cookie.
  - Implement `generateMetadata` for home, module, and concept pages with the Arabic title template «{المفهوم} — ديب وير».
  - Set description from the tagline, canonical URL, hreflang alternates, and `og:locale`.
  - Set `<html lang>`/`dir` server-side per route so crawlers and screen readers get correct semantics without client JS.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — metadata API, routing, cookies
  - MDN lang attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang — language declaration semantics
- **Acceptance criteria:**
  - [ ] Every route exists under both `/` and `/en` with server-rendered `lang`/`dir`
  - [ ] Concept pages emit title, description, canonical, hreflang
  - [ ] Language toggle navigates locale trees with state preserved

**Sub-milestone M84.2 — OpenGraph images from scene thumbnails**
- **What:** One 1200x630 share image per module and concept, composed from the concept's actual ambient-loop frame — the best advertisement is the animation itself.
- **Tasks:**
  - Build-time pipeline: Playwright renders each ambient scene's first frame at 1200x630 on Paper.
  - Composite title and accent bar via `@vercel/og`/`satori` with the Arabic font subset embedded (verify shaping — test لا/لأ ligatures).
  - Emit `opengraph-image` files per route via App Router conventions; Twitter card `summary_large_image`.
  - Fallback OG image for non-concept routes from the hero composition.
- **Resources:**
  - Vercel — https://vercel.com — OG image generation runtime (`@vercel/og`)
  - Playwright — https://playwright.dev — deterministic headless scene rendering
- **Acceptance criteria:**
  - [ ] All 45 concepts + 3 modules + home have generated OG images
  - [ ] Arabic text renders with correct shaping, no tofu glyphs
  - [ ] Images under 300KB each, visually verified

**Sub-milestone M84.3 — Sitemap, robots, and hreflang wiring**
- **What:** The crawl infrastructure: complete sitemap, robots policy, and verified hreflang pairs for both language trees.
- **Tasks:**
  - `app/sitemap.ts`: home + 3 modules + 45 concepts × 2 locales with `alternates.languages`; exclude utility routes.
  - `app/robots.ts`: allow public routes, disallow `/api/*`, link the sitemap.
  - Verification test: for every sitemap URL, assert matching canonical plus reciprocal hreflang links — no dangling alternates in either locale.
  - Exclude overlay-only routes from both sitemap and hreflang maps.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — `sitemap.ts` and `robots.ts` conventions
  - W3C Internationalization — https://www.w3.org/International/ — hreflang best practice
- **Acceptance criteria:**
  - [ ] Sitemap lists 98+ URLs (both locales) with valid alternates
  - [ ] Every page's hreflang set complete and reciprocal
  - [ ] Robots blocks `/api/*` and utility routes

**Sub-milestone M84.4 — JSON-LD structured data**
- **What:** Declare what DeepWire is to machines: modules as courses, concepts as learning resources, with breadcrumb context — and only truthful claims.
- **Tasks:**
  - Emit `Course` JSON-LD at module level: AR + EN names, description, provider «ديب وير», `inLanguage: ar`.
  - Emit `LearningResource` per concept and `BreadcrumbList` for module → phase → concept.
  - Validate in a Playwright test: parse every `application/ld+json` block, assert required fields and absolute URLs.
  - No invented claims about certification or pricing the platform does not offer.
- **Resources:**
  - JSON-LD 1.1 specification — https://www.w3.org/TR/json-ld11/ — syntax and context rules
- **Acceptance criteria:**
  - [ ] Valid JSON-LD on all module and concept pages, both locales
  - [ ] Automated validation passes for structure and absolute URLs
  - [ ] Structured data contains only truthful claims

**Sub-milestone M84.5 — Share actions and metadata verification**
- **What:** Learner-facing sharing that carries the metadata into the world, plus automated verification on every deploy.
- **Tasks:**
  - Per-concept share button («شارك هذا المفهوم») using the Web Share API with Arabic text (title + tagline + URL).
  - Clipboard-copy fallback with a sonner confirmation on desktop.
  - E2e suite asserting rendered meta tags (title, description, og:image, hreflang) over a sampled route matrix, run against every preview deployment.
  - Lighthouse SEO wired into M85 with a ≥ 95 gate.
- **Resources:**
  - MDN Web Share API — https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API — native share with fallback
  - Lighthouse CI — https://github.com/GoogleChrome/lighthouse-ci — SEO assertions
- **Acceptance criteria:**
  - [ ] Share works on mobile (native sheet) and desktop (clipboard) in both locales
  - [ ] Meta-tag e2e matrix green on preview deployments
  - [ ] Lighthouse SEO ≥ 95 on home and module routes

**Milestone exit gate:** Both language trees crawlable with complete Arabic-first metadata, scene-derived OG images for all 45 concepts, valid JSON-LD, and Lighthouse SEO ≥ 95 — verified automatically on every deployment.

#### Milestone M85 — CI/CD & Deployment
**Phase:** F — Advanced Interactivity & Platform Services · **Track:** Engineering · **Depends on:** M81, M82, M83, M84

Phase F ends by making quality mechanical: every push runs the gauntlet — lint, typecheck, unit tests, e2e, the deterministic audits, and Lighthouse CI with hard budgets — and every PR gets a live Vercel preview. Precision becomes infrastructure; the rollback runbook is written before it is needed.

**Sub-milestone M85.1 — Full GitHub Actions pipeline**
- **What:** One workflow taking every push from install to verified build with zero manual steps, structured for fan-out.
- **Tasks:**
  - `.github/workflows/ci.yml`: checkout → Node LTS with cache → `npm ci`.
  - Then lint (ESLint + `check-rtl.sh` + M87 glossary lint) → `tsc --noEmit` → `vitest run` → `next build`.
  - Fail fast on lint/typecheck with inline PR annotations.
  - Pin action versions; cancel superseded runs via concurrency groups.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — workflow syntax, caching, concurrency
  - Vitest — https://vitest.dev — CI-friendly test invocation
- **Acceptance criteria:**
  - [ ] Pipeline green on main in under 10 minutes
  - [ ] A planted RTL violation or type error fails the run
  - [ ] Superseded PR runs cancelled automatically

**Sub-milestone M85.2 — Deterministic audits and e2e in CI**
- **What:** The audits that define the platform's reputation — geometry, text-overlap, readability over all 45 concepts — run headlessly on every push, with the Playwright journeys.
- **Tasks:**
  - Run the audit scripts headlessly across 45 concepts × 2 languages × first/last step; emit a JSON report; fail above the committed baseline (target 0).
  - Playwright e2e: module journeys, guided playback, loop mode, camera interactions, quiz.
  - Also achievements, analytics, and offline scenarios — the whole suite sharded by module.
  - Upload traces and screenshots on failure (30-day retention).
- **Resources:**
  - Playwright — https://playwright.dev — sharding, traces, headless execution
- **Acceptance criteria:**
  - [ ] Audit job reports 0 violations across all 90 scenes on main
  - [ ] E2e suite sharded and inside the CI time budget
  - [ ] Failure artifacts attached to every red run

**Sub-milestone M85.3 — Lighthouse CI with budget gates**
- **What:** Performance and quality budgets as hard gates: a red Lighthouse assertion blocks the merge exactly like a failing test.
- **Tasks:**
  - `lighthouserc.json` assertions: LCP < 2,500ms and CLS < 0.1 on desktop and mobile presets across three key routes.
  - Category floors: performance ≥ 90, accessibility ≥ 95, SEO ≥ 95.
  - Run LHCI against the built app in CI and against Vercel previews when available.
  - Bundle assertion: initial route JavaScript under 200KB gzipped from the build manifest, with the budget committed so raising it is a reviewed decision.
- **Resources:**
  - Lighthouse CI — https://github.com/GoogleChrome/lighthouse-ci — assertions and budgets
  - web-vitals — https://github.com/GoogleChrome/web-vitals — metric definitions behind the budgets
- **Acceptance criteria:**
  - [ ] A PR regressing LCP past 2.5s or a category floor fails CI
  - [ ] Initial JS budget enforced from the build manifest
  - [ ] Budget numbers documented and change-tracked in-repo

**Sub-milestone M85.4 — Vercel deployment and preview environments**
- **What:** Continuous deployment from main plus a live preview per pull request, where reviewers verify fixes against real scenes before merge.
- **Tasks:**
  - Connect the repo to Vercel: production on main, preview per PR with commented URLs; AI key and analytics credentials as encrypted env vars scoped per environment.
  - Previews run e2e + audits and post a status summary on the PR.
  - Production domain with HTTPS and Arabic routes canonical (M84).
  - Immutable caching for `/_next/static` aligned with the M83 service worker.
- **Resources:**
  - Vercel — https://vercel.com — previews, environment scoping, domains
  - GitHub Actions — https://github.com/features/actions — PR status reporting
- **Acceptance criteria:**
  - [ ] Every PR gets a live preview URL within the CI run
  - [ ] Previews run e2e + audits and report results on the PR
  - [ ] Production deploys only from fully green main builds

**Sub-milestone M85.5 — Rollback plan and release runbook**
- **What:** The plan for the worst day: a bad production deploy. Learner data lives in localStorage, so rollback is code-only — documented and rehearsed.
- **Tasks:**
  - Write `docs/runbook.md`: rollback via dashboard or CLI.
  - Include the localStorage rule (never ship an older reader for a newer stored schema — include the version check) and a post-rollback smoke checklist (home, one concept per module, AI tutor).
  - Adopt release tags `vX.Y.Z` with bilingual `CHANGELOG.md`; releases cut only after the pipeline is green.
  - Rehearse once on staging: deploy a broken build, roll back, record recovery time.
- **Resources:**
  - Vercel — https://vercel.com — instant rollback and deployment history
  - GitHub Actions — https://github.com/features/actions — tag-triggered release workflows
- **Acceptance criteria:**
  - [ ] Runbook documents rollback, schema rule, and smoke checklist
  - [ ] Rollback drill executed with recovery time recorded
  - [ ] Bilingual changelog maintained per release

**Milestone exit gate:** Push-to-production fully gated — lint, types, unit, e2e, audits, Lighthouse budgets — live PR previews with posted results, and a rehearsed rollback runbook.

### 7.7 Phase G — Content Depth, QA & Launch (M86–M100)

#### Milestone M86 — Linguistic QA Pass I
**Phase:** G — Content Depth, QA & Launch · **Track:** QA · **Depends on:** M85

Phase G exists because the reference platform's user demanded "preciseness" — and precision begins with the Arabic itself. Machine-authored Arabic drifts: dialect leaks in, calques produce translation-ese. This milestone runs a structured native-speaker review over every Arabic word — 45 concepts' content, 225 step narrations, all UI strings, every scene label — against a fixed rubric with logged issues and a re-review loop. It ends with an automated Arabic-hygiene lint so the pass never repeats by hand.

**Sub-milestone M86.1 — Reviewer protocol and rubric**
- **What:** A written protocol any native reviewer can execute without project context, defining exactly what "good" means here.
- **Tasks:**
  - Author `docs/reviews/linguistic-protocol.md` with five rubric dimensions.
  - Dimension 1 — MSA consistency (فصحى مبسّطة): no dialectal vocabulary or structures.
  - Dimension 2 — no translation-ese: verb-led native Arabic, never calques (forbidden: «عمل تحديثًا للنظام»; natural: «حدّث النظام»).
  - Dimensions 3–5 — warm teaching voice (second person plural); tashkeel policy (none in UI chrome, buttons, labels, or scene text; sparing long-form use only where ambiguity demands); narration–animation match (narration describes what the scene shows now).
  - Include pass/fail examples for every dimension.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — reference register for modern technical Arabic
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — Arabic UI-text phrasing precedent
- **Acceptance criteria:**
  - [ ] Protocol defines all five dimensions with pass/fail examples
  - [ ] A reviewer unfamiliar with the project can apply it unaided
  - [ ] Tashkeel policy states the UI prohibition with character ranges

**Sub-milestone M86.2 — Review worksheet and issue logging**
- **What:** The structured log that makes the review actionable and auditable — not a pile of opinions.
- **Tasks:**
  - Create `docs/reviews/linguistic-pass-1.md` (one section per concept) with columns: location, quoted Arabic, issue type (dialect | calque | awkward | term-mismatch | tashkeel | narration-mismatch), severity, suggested fix.
  - Severity scale: 1 = meaning error or dialect; 2 = unnatural but clear; 3 = polish.
  - Reviewer reads per concept: title, tagline, overview, analogy, keyTerms, realWorld, all 5 narrations, and scene labels for both modes.
  - Log UI dictionary strings in a final section — nothing on the platform is exempt.
- **Resources:**
  - Internal worksheet artifact — no external resource required
- **Acceptance criteria:**
  - [ ] Worksheet covers all 45 concepts plus the UI dictionary, nothing skipped
  - [ ] Every issue has type, severity, quote, and suggested fix
  - [ ] Severity-1 issues separately countable

**Sub-milestone M86.3 — Fix workflow with per-concept commits**
- **What:** Apply findings with code-level discipline: small, traceable, individually verifiable commits.
- **Tasks:**
  - Fix in severity order (all 1s, then 2s, then 3s), one commit per concept (`fix(content): linguistic pass — {concept-id}`).
  - Where a fix touches a term, update the glossary source (M87) first, then propagate — never leave synonyms behind.
  - Re-run the glossary and Arabic lints after each batch.
  - Keep content files and i18n dictionaries both in scope.
- **Resources:**
  - ESLint docs — https://eslint.org — conventions if content rules later move into the lint config
- **Acceptance criteria:**
  - [ ] All severity-1 issues fixed with per-concept commits
  - [ ] No fix introduces a glossary violation (lint confirms)
  - [ ] Commits reference worksheet entries

**Sub-milestone M86.4 — Re-review and sign-off**
- **What:** Verification that fixes landed and introduced nothing new — the reviewer re-reads changed strings only.
- **Tasks:**
  - Generate a changed-strings report from the fix commits; reviewer re-reads only those strings in rendered context.
  - Reviewer records a per-module verdict.
  - Any string bounced twice escalates to an explicit wording decision, not another blind fix.
  - Final sign-off appended to the worksheet and the AGENTS.md ledger: date, reviewer, scope, verdict.
- **Resources:**
  - Sign-off is procedural — no external resource required
- **Acceptance criteria:**
  - [ ] 100% of changed strings re-read; zero unresolved severity-1/2 issues
  - [ ] Per-module sign-off recorded with reviewer identity and date
  - [ ] Twice-bounced strings resolved by documented wording decisions

**Sub-milestone M86.5 — Automated Arabic-hygiene lint**
- **What:** Permanent tooling from the review: a script catching the error classes the reviewer found, so Pass I is the last manual sweep.
- **Tasks:**
  - `scripts/lint-arabic.ts` scanning content files and i18n dictionaries.
  - Flag Arabic diacritics (U+064B–U+0652) in UI/label keys per the tashkeel policy (long-form fields allowlisted), mixed-direction hazards (Latin runs that flip rendering), stray tatweel (ـ), doubled spaces.
  - Maintain a banned-phrase list seeded from Pass I findings — calques and dialect caught once become permanent patterns.
  - Wire as `npm run lint:arabic` and a PR-blocking CI job.
- **Resources:**
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — why mixed-direction text needs deliberate markup
- **Acceptance criteria:**
  - [ ] Lint catches every tashkeel, direction-hazard, and banned-phrase class, proven by fixtures
  - [ ] `npm run lint:arabic` green across the whole content surface
  - [ ] CI blocks PRs on new violations

**Milestone exit gate:** Native-reviewer sign-off on all 45 concepts and UI strings, zero open severity-1/2 issues, per-concept fixes committed, Arabic lint gating CI.

#### Milestone M87 — Terminology Glossary Enforcement
**Phase:** G — Content Depth, QA & Launch · **Track:** QA · **Depends on:** M86

Synonym drift quietly kills bilingual technical content: one page says القولبة for casting, another says الصب, and learners cannot tell one concept from two. This milestone makes the glossary executable — one source of truth mapping every term to exactly one Arabic rendering plus its Latin original — enforced by a linter verifying the first-mention-parentheses rule and flagging drift, gated in CI.

**Sub-milestone M87.1 — Canonical glossary as data**
- **What:** The machine-readable glossary that the linter and the learner-facing keyTerms sections both read from.
- **Tasks:**
  - Create `src/content/glossary.ts`: entries `{ latin, arabic, bannedSynonyms[], domain, definitionAr }`.
  - Seed from the v1 plan titles and the M86 review — القولبة (casting), الحزمة (packet), الموجِّه (router), جدار الحماية (firewall), الوسيط (middleware) — plus every recurring technical term across the 45 concepts.
  - Each entry lists banned synonyms observed or plausible (الصب، السبك for casting) so the linter catches drift, not just absence.
  - Export a typed API so keyTerms sections validate against glossary entries at type-check or test time.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — canonical Arabic renderings cross-check
- **Acceptance criteria:**
  - [ ] Glossary covers every term used in more than one concept, each with Latin + canonical Arabic + banned list
  - [ ] keyTerms data validates against glossary entries
  - [ ] No entry carries two acceptable Arabic renderings — one canonical term, always

**Sub-milestone M87.2 — Content lint with first-mention rule**
- **What:** The linter enforcing both glossary laws: first mention carries the Latin term in parentheses; every mention uses the canonical Arabic term.
- **Tasks:**
  - `scripts/lint-glossary.ts`: for each content file (concepts, narrations, UI dictionary), find each term's first occurrence per concept.
  - Assert the Latin original appears in parentheses in that sentence («تحديد الموقع (Localization)»).
  - Flag any banned synonym anywhere, and any later occurrence that swaps Arabic renderings (drift).
  - Scene labels: exempt from the parentheses rule (tight space) but never from canonical terms. Code identifiers and protocol tokens (IP، TCP، `def`): exempt entirely.
- **Resources:**
  - ESLint docs — https://eslint.org — report conventions for folding into ESLint later
- **Acceptance criteria:**
  - [ ] First-mention rule verified for every term in every concept that uses it
  - [ ] Banned-synonym and drift detection proven by fixtures per violation type
  - [ ] Exemption rules explicit in code and docs

**Sub-milestone M87.3 — Reports and autofix**
- **What:** Clear reports with file, line, term, violation, and correction — plus safe autofix for the mechanical classes.
- **Tasks:**
  - Report format: one line per violation with `file:line`, offending Arabic, violation type (`missing-parens` | `synonym-drift` | `banned-term`), and the canonical replacement.
  - `--fix` mode handles only `missing-parens` (insert the parenthetical after first mention) and `banned-term` (substitution).
  - Drift stays manual — it may need sentence-level judgment.
  - Exit codes wired so CI fails on any violation; `--summary` prints per-concept counts for the audit trail.
- **Resources:**
  - Vitest — https://vitest.dev — fixture tests for report and fix behavior
- **Acceptance criteria:**
  - [ ] Reports actionable without opening source files
  - [ ] Autofix idempotent, tested to never mangle Arabic word order
  - [ ] Summary mode produces per-concept counts for evidence

**Sub-milestone M87.4 — CI gate and maintainer workflow**
- **What:** Wire the glossary lint into the M85 pipeline as a blocking job, with a documented workflow for adding terms.
- **Tasks:**
  - Add the glossary job to `ci.yml` beside lint; PRs show violations as inline file annotations.
  - Document term addition: propose entry (latin, arabic, banned synonyms), check M86 reviewer decisions, merge, run `--fix` where safe.
  - Freeze the glossary during content errata fixes (M96): term changes there require the reviewer protocol, not drive-by edits.
  - Prove the gate once with a deliberately broken test PR, then revert it.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — PR annotations and blocking checks
- **Acceptance criteria:**
  - [ ] Glossary job blocks merge, proven by the test PR
  - [ ] Term-addition workflow documented with a worked example
  - [ ] Every canonical choice commit-tracked with rationale

**Sub-milestone M87.5 — Glossary surface for learners**
- **What:** Close the loop by surfacing the same source of truth to learners: consistent keyTerms everywhere and a browseable glossary.
- **Tasks:**
  - Verify every concept's keyTerms renders from glossary data (term with Latin original + Arabic definition), replacing hand-maintained duplicates.
  - Add a glossary index («المصطلحات») grouped by module with Arabic-first ordering and Latin search.
  - Cross-link keyTerms to glossary entries; entries link back to using concepts.
  - Confirm adding a term updates all surfaces automatically.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — precedent for Arabic technical glossaries
- **Acceptance criteria:**
  - [ ] All 45 concepts' keyTerms sourced from the single glossary file
  - [ ] Glossary page browsable in both locales with working cross-links
  - [ ] One edit propagates to every surface

**Milestone exit gate:** Glossary lint green over all content, first-mention rule verified per concept, one canonical Arabic term platform-wide, gate blocking CI, learner-facing glossary shipped.

#### Milestone M88 — Precision Audit I: Geometry
**Phase:** G — Content Depth, QA & Launch · **Track:** QA · **Depends on:** M85, M86

This systematizes the work that saved the reference platform: a deterministic sweep of all 45 guided scenes and 45 ambient loops proving every joint sits on a true pivot, nothing overlaps, nothing escapes its stage — in Arabic and English, because Arabic runs roughly 20% wider and English-only audits are how defects survive. Target: 0 violations on all 45 concepts, frozen as a CI baseline.

**Sub-milestone M88.1 — Audit tooling hardening and coverage**
- **What:** One unified deterministic runner covering all 90 scenes, both languages, multiple timeline samples.
- **Tasks:**
  - Guided scenes: snap to first, middle, and last step and collect `getBoundingClientRect()` for every visible SVG element.
  - Ambient loops: sample 5 evenly spaced timestamps across one cycle.
  - Bounds check: every sampled rect inside the stage rect (2px tolerance); text-overlap check: pairwise text bbox intersections over 5x5px fail; both honor effective ancestor opacity.
  - Run the full matrix (45 × 2 modes × 2 languages), emit JSON plus per-scene breakdowns; keep the runner deterministic — fixed seeds, consistent viewport.
- **Resources:**
  - Playwright — https://playwright.dev — headless execution and deterministic waiting
  - MDN Element.getBoundingClientRect — https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect — exact semantics used
- **Acceptance criteria:**
  - [ ] Runner covers 90 scenes × 2 languages with documented sampling points
  - [ ] Report lists per-scene violation counts with element identifiers
  - [ ] Two consecutive runs on one commit produce identical reports

**Sub-milestone M88.2 — Joint and pivot sweep (robotics FK chains)**
- **What:** The specialized audit for the failure mode that started this precision era: rotation centers drifting off pivots, links stabbing through machines.
- **Tasks:**
  - For the FK arm and every articulated mechanism: assert joint-bearing centers stay static (within 1px) while child links rotate.
  - Re-verify arm poses against 2-link IK math (law of cosines; 0° = +x, clockwise positive, y down): computed end-effector positions must match rendered within 2px.
  - Define per-scene allowed-contact pairs (a die-cast part may touch the gripper).
  - Fail any link–machine bbox intersection outside the allowlist.
- **Resources:**
  - W3C SVG 1.1 specification — https://www.w3.org/TR/SVG11/ — `animateTransform` composition semantics the FK chain depends on
- **Acceptance criteria:**
  - [ ] Every joint bearing proven static through the cycle
  - [ ] IK recomputation matches rendered poses within 2px
  - [ ] Zero non-allowlisted link–machine intersections across sampled frames

**Sub-milestone M88.3 — Full sweep and fix pass**
- **What:** Run the unified audit over everything and fix scenes until the counter reads zero.
- **Tasks:**
  - Execute the full matrix; classify each violation (out-of-bounds, text-on-text, joint-drift, contact) with a screenshot at the offending sample.
  - Fix per the proven countermeasures: reposition by explicit index (never `charCodeAt` arithmetic), exclusive step blocks against stacking, clamped SMIL travel windows.
  - End every keyframe list with the starting pose for seamless cycles.
  - Re-run after each batch; log every scene's violations, root cause, and fix.
- **Resources:**
  - Playwright — https://playwright.dev — screenshot-at-failure capture
- **Acceptance criteria:**
  - [ ] Full-matrix report shows 0 violations across all 45 concepts, both modes, both languages
  - [ ] Every fix documented with root cause in the audit log
  - [ ] Full re-run green after fixes — no scene regressed by another's fix

**Sub-milestone M88.4 — Ambient loop integrity checks**
- **What:** Loop-specific correctness: SMIL timing hygiene and seamless cycling, where the historic bugs (frozen packets, phase ghosting) lived.
- **Tasks:**
  - Static analysis of every ambient scene: `keyTimes` spans [0,1] strictly monotonically with clamping (the `start + 0.82 > 1` freeze bug).
  - Check per-property framer-motion transitions carry their own repeat, and phase fade-outs occupy ~3% of cycle.
  - Dynamic check: sample positions across two cycles; cycle 2 must mirror cycle 1 — no drift, nothing frozen.
  - Repeat the visual sweep in Terminal; flag low-contrast elements to M89.
- **Resources:**
  - W3C SVG 1.1 specification — https://www.w3.org/TR/SVG11/ — normative `keyTimes`/`keyPoints` rules
- **Acceptance criteria:**
  - [ ] Static SMIL analyzer green on all 45 ambient scenes
  - [ ] Two-cycle sampling proves seamless looping
  - [ ] Both-theme sweep completes with all elements visible

**Sub-milestone M88.5 — CI baseline and regression freeze**
- **What:** Turn zero violations into a permanent invariant: the audit runs on every push and any new violation fails the build.
- **Tasks:**
  - Commit the clean report as `docs/audits/geometry-baseline.json`; CI (M85.2) compares live results against it — any count above zero fails.
  - The baseline changes only by reviewed commit documenting why.
  - Attach audit reports to release evidence; every tagged release ships its report.
  - Document runner flags and sampling points in `docs/audits/README.md`.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — artifact upload and gate wiring
- **Acceptance criteria:**
  - [ ] CI fails on a planted out-of-bounds element (verified once, reverted)
  - [ ] Baseline changes require reviewed commits with justification
  - [ ] Release tags carry audit reports as artifacts

**Milestone exit gate:** Geometry audit reports 0 violations for all 90 scenes in both languages and themes, IK/pivot checks pass, baseline frozen as a blocking CI gate.

#### Milestone M89 — Precision Audit II: Labels & Readability
**Phase:** G — Content Depth, QA & Launch · **Track:** QA · **Depends on:** M88

The second historic failure was a user who could not read "Unimate 1961" on a robot — a label too small, low-contrast, or rotated with the scene. This milestone makes readability measurable and gated: every label at least 12px, contrast at least 4.5:1 in both themes, always horizontal, never truncated, with leader lines where dense areas demand them. The Unimate 1961 label itself becomes the named acceptance story — a permanent automated test rendering that exact label under every condition.

**Sub-milestone M89.1 — Automated readability auditor**
- **What:** Extend the audit stack with a readability pass that computes — rather than eyeballs — every rule for every label in every scene.
- **Tasks:**
  - `scripts/audit/readability.ts`: for every text node in every stage, compute effective font size (`getComputedStyle` ≥ 12px).
  - Compute rotation from the effective transform matrix — any non-zero rotation on a label fails.
  - Compute truncation (SVG: `getComputedTextLength` vs the available band; HTML: `scrollWidth` vs `clientWidth`).
  - Resolve each label's fill through the CSS-variable chain for both themes against its actual backdrop; require ≥ 4.5:1 WCAG contrast in both.
- **Resources:**
  - W3C WCAG overview — https://www.w3.org/WAI/standards-guidelines/wcag/ — the contrast and text-sizing requirements enforced
  - Playwright — https://playwright.dev — computed-style and layout extraction
- **Acceptance criteria:**
  - [ ] Auditor computes size, rotation, truncation, and both-theme contrast for every label in all 90 scenes
  - [ ] Fixture tests prove each check catches a deliberately broken label
  - [ ] Report and CI gating integrated with the M88 pipeline

**Sub-milestone M89.2 — The Unimate 1961 acceptance test**
- **What:** The named story anchoring this audit: a permanent test rendering the "Unimate 1961" label from the `rb-industrial` scene under every adverse condition.
- **Tasks:**
  - Playwright test: open `rb-industrial` guided step 4, sample the label at 100% zoom in both themes, both languages, at 390px and 1280px.
  - Assert ≥ 12px, ≥ 4.5:1, zero rotation, fully inside the stage, zero overlaps.
  - Capture per-condition screenshots into the audit evidence folder — the artifact reviewers check first when touching that scene.
  - Mark the test permanent with an in-code comment recording the historic failure it guards against.
- **Resources:**
  - Playwright — https://playwright.dev — screenshot assertions for the evidence set
- **Acceptance criteria:**
  - [ ] Test passes under all 8 combinations (2 themes × 2 languages × 2 viewports)
  - [ ] Evidence screenshots regenerated and archived per release
  - [ ] Test marked permanent with its rationale documented in-code

**Sub-milestone M89.3 — Dense-area callouts and leader lines**
- **What:** Where scenes legitimately need many labels (protocol exchanges, table-driven scenes), stacking rules fail — the answer is spatial separation with leader lines.
- **Tasks:**
  - Add a cluster detector: group labels whose bboxes fall within a proximity threshold; scenes over the threshold are flagged for callout retrofit.
  - Retrofit flagged scenes with a `Callout` primitive — label in clear space, thin leader line, dot anchor — in the blueprint house style (hairline stroke, numbered where ordered).
  - Re-run M88/M89 audits after each retrofit; callout labels participate in the overlap audit like any other text.
  - Manual spot-check confirms the detector flags all genuinely dense scenes.
- **Resources:**
  - W3C SVG 1.1 specification — https://www.w3.org/TR/SVG11/ — line marker and stroke semantics for the Callout primitive
- **Acceptance criteria:**
  - [ ] Cluster detector flags all genuinely dense scenes
  - [ ] All flagged scenes retrofitted; both audits stay green
  - [ ] Callout primitive documented for the animation cookbook (M94)

**Sub-milestone M89.4 — Bilingual width fitting policy**
- **What:** Arabic runs roughly 20% wider than English at the same size, so English-fitted labels silently clip their Arabic renderings. Arabic becomes the fitting constraint, not the afterthought.
- **Tasks:**
  - Fitting order rule: all layout decisions are made against the Arabic string first; English then fits trivially.
  - Fitting ladder per label: (1) widen the band by repositioning neighbors via explicit index; (2) shorten the Arabic wording per the M86/M87 canonical terms.
  - Last resort: reduce font size with an absolute 12px floor — below that the layout changes, never the type.
  - Record every scene reaching the last step in the audit log as a design smell to revisit.
- **Resources:**
  - RTL Styling 101 — https://rtlstyling.com/posts/rtl-styling/ — Arabic width behavior in mixed layouts
- **Acceptance criteria:**
  - [ ] Zero Arabic labels truncated or overflowing across all 90 scenes
  - [ ] No label below 12px in either language
  - [ ] Font-shrink occurrences counted and justified in the audit log

**Sub-milestone M89.5 — Meaning never encoded by color alone**
- **What:** The final readability dimension: semantic distinctions (pass vs drop, encrypted vs plain) must survive color-blindness and Terminal-theme color shifts.
- **Tasks:**
  - Sweep all scenes for color-only encodings: every meaningful color distinction must pair with a glyph (check/cross), label, or shape difference.
  - Verify the palette under color-blindness simulation for both themes; adjust accent pairings where distinctions collapse.
  - Extend the auditor with a static check: semantic color classes (pass/drop, safe/blocked) must reference an accompanying glyph or label constant.
  - Document findings in the audit log alongside geometry and readability evidence.
- **Resources:**
  - W3C WCAG overview — https://www.w3.org/WAI/standards-guidelines/wcag/ — use-of-color criterion (1.4.1)
- **Acceptance criteria:**
  - [ ] No semantic distinction depends on color alone
  - [ ] Color-blind simulation pass documented for both themes
  - [ ] Static color-encoding check added to the CI audit

**Milestone exit gate:** Readability audit reports 0 violations across all scenes and both themes — every label ≥ 12px, ≥ 4.5:1, horizontal, untruncated — with the Unimate 1961 test green under all eight conditions as a permanent CI fixture.

#### Milestone M90 — Precision Audit III: Semantic Motion & Causal Truth
**Phase:** G — Content Depth, QA & Launch · **Track:** QA · **Depends on:** M88

The third historic failure was aesthetic: decorative dots flowing in the air with no teaching meaning — motion as noise. This milestone audits meaning itself. Every moving element in all 90 scenes must map to a named teaching concept, documented in an element-to-meaning inventory; anything unnameable is deleted. Protocol scenes face a stricter test — causality: responses depart exactly when requests arrive, timeouts precede retransmits, translations happen after arrival — proven by time-sampling the DOM. Findings feed the animation cookbook, so future scenes inherit the semantic contract.

**Sub-milestone M90.1 — Element-to-meaning inventory**
- **What:** The definitive accounting of every moving element: per scene, a table mapping each animated element to the teaching concept it embodies.
- **Tasks:**
  - Author `docs/audits/semantic-motion.md`: per scene, columns element ID, animation type (flow, pulse, rotate, fade), named teaching concept, justification.
  - Example: the coral part traveling mold→gripper→belt in the industrial loop embodies the die-casting workpiece, replacing the historic floating dots.
  - Rule of judgment: if an element's motion cannot be named as a concept a learner should learn, it is decoration — mark it DELETE.
  - Build the inventory alongside a headless pass so element IDs match the real DOM, not stale memory.
- **Resources:**
  - Internal artifact — built from the v1 plan §4.5 technical-truth rules and the M88 runner's element enumeration
- **Acceptance criteria:**
  - [ ] Inventory covers 100% of animated elements across all 90 scenes with real DOM IDs
  - [ ] Every entry names a teaching concept or is marked DELETE
  - [ ] Inventory committed and referenced from the cookbook

**Sub-milestone M90.2 — Decorative-motion purge**
- **What:** Execute the DELETE verdicts: remove or repurpose every unnameable moving element — glows, ripples, and particles face the same bar as dots, guided scenes included.
- **Tasks:**
  - Delete marked elements; where an element is nearly meaningful, repurpose it with a label (a ripple becomes a labeled broadcast; an ambient glow becomes a labeled status lamp).
  - Re-run M88/M89 audits after each scene's purge — deletions must not orphan labels or break layout.
  - Keep one documented exception: the stage's corner auras are page-level ambience outside scene semantics, already reduced-motion-aware.
  - Each repurposed element carries its new label in both languages.
- **Resources:**
  - Motion — https://motion.dev/docs — exit animations so deletions leave no layout ghosts
- **Acceptance criteria:**
  - [ ] Zero DELETE-marked elements remain; every survivor named in the inventory
  - [ ] Geometry and readability audits still green after the purge
  - [ ] Repurposed elements carry bilingual labels

**Sub-milestone M90.3 — Causality verification by time-sampling**
- **What:** Automated proof that protocol choreography tells the truth: a DOM time-series test asserting the causal order the narrations claim.
- **Tasks:**
  - Build the harness: record positions/opacity of message elements every 100ms across each choreographed exchange.
  - Assert: message N+1 departs only at or after message N arrives (within the 50ms design tolerance of the shared clock); a timeout gap always precedes a retransmission; NAT translation visibly occurs after the packet arrives at the router.
  - Cover every protocol scene: TCP handshake, TCP reliability (loss + retransmit), DNS chain, DHCP DORA, NAT round-trip, MAC per-hop rewrite, router longest-prefix forwarding.
  - Extend labels where causality needs naming: seq/ack numbers, ports, record types, matching prefix lengths.
- **Resources:**
  - Playwright — https://playwright.dev — time-series DOM sampling and clock control
- **Acceptance criteria:**
  - [ ] Time-sampling suite green on all seven choreographies, both languages
  - [ ] Every assertion documents its tolerance and the teaching claim it verifies
  - [ ] Suite runs in CI with the deterministic audit job

**Sub-milestone M90.4 — Motion honesty and timing standards**
- **What:** The plausibility rules: constant wire speeds within a scene, no element faster than its label claims, timing tokens respected — motion never contradicts narration.
- **Tasks:**
  - Static review of durations: guided steps match narration length (roughly 15–20 Arabic words per 4s at 1×); ambient cycles hold the 8–14s band; spring tokens (300/20, 200/26) used as specified.
  - Speed audit: elements sharing a medium (same wire, same conveyor) move at one speed; exceptions (explicitly faster priority traffic) must be labeled as such.
  - Verify causality at 0.5×, 1×, and 2× playback: choreography scales uniformly — no message outruns its predecessor.
  - Document any deviation from the timing bands with reasons.
- **Resources:**
  - Motion — https://motion.dev/docs — timing and orchestration primitives referenced by the standards
- **Acceptance criteria:**
  - [ ] All scenes within timing bands; deviations documented
  - [ ] Shared-medium speed rule holds (labeled exceptions only)
  - [ ] Causality suite green at all three playback speeds

**Sub-milestone M90.5 — Semantic contract documentation**
- **What:** Freeze the findings into the documentation future scene authors read before writing another line of SVG: each primitive gets a semantic contract.
- **Tasks:**
  - Draft the contracts section for `docs/animation-cookbook.md` (finalized in M94): per primitive, what it may represent (FlowDot: a discrete message or part; Wire2: a medium; Ripple: a broadcast; PhaseDot: a windowed event) and what it must never represent (decoration).
  - Include the element-to-meaning inventories as appendix tables.
  - State the causality rules with their time-sampling tests as the enforcement mechanism.
  - Cross-reference the Three Historic Failure Modes so every contract lands on one of them.
- **Resources:**
  - W3C SVG 1.1 specification — https://www.w3.org/TR/SVG11/ — normative behavior the contracts build on
- **Acceptance criteria:**
  - [ ] Every animation primitive has a written contract with may/never examples
  - [ ] Contracts reference the enforcement test that polices them
  - [ ] Cookbook section reviewed against the final scene inventory

**Milestone exit gate:** Every moving element maps to a named teaching concept, decorative motion is purged, protocol causality is proven by time-sampling tests in CI, and the semantic contracts are documented for all future scene authors.

#### Milestone M91 — Performance Audit
**Phase:** G — Content Depth, QA & Launch · **Track:** QA · **Depends on:** M85, M88

Precision that loads slowly teaches nothing. This milestone turns performance from an aspiration into a set of hard gates already half-wired by M85: LCP under 2.5s, CLS under 0.1, INP under 200ms, and under 200KB of gzipped JavaScript for a route's initial load — with lazy scene chunks, subsetted Arabic fonts, and zero long tasks during scene playback. The work is measuring honestly (lab plus field signals), fixing the worst offenders, and committing the evidence so every future feature knows the ceiling it must live under.

**Sub-milestone M91.1 — Budgets as hard gates**
- **What:** Consolidate the platform's performance budgets into one authoritative, versioned document and wire every number into CI so regression is impossible to merge silently.
- **Tasks:**
  - Write `docs/audits/performance-budgets.md`: LCP < 2.5s and CLS < 0.1 on the three key routes (home, module journey, concept page) at mobile and desktop presets; INP < 200ms as the field target measured via the `web-vitals` library with lab TBT as its CI proxy; initial route JavaScript < 200KB gzipped; each lazy scene chunk < 40KB gzipped.
  - Enforce in the M85 pipeline: Lighthouse CI assertions for LCP/CLS/TBT and category floors; a post-build script asserting JS budgets from the Next.js build manifest (a `size-limit` config is an acceptable alternative).
  - Document the escalation path for budget overruns: a PR that needs headroom must move the number in this file in the same commit, with justification, for review.
- **Resources:**
  - web.dev Core Web Vitals — https://web.dev/vitals/ — definitions and thresholds for LCP, CLS, INP
  - Lighthouse CI — https://github.com/GoogleChrome/lighthouse-ci — assertion configuration
  - web-vitals — https://github.com/GoogleChrome/web-vitals — field-measurement library
- **Acceptance criteria:**
  - [ ] Budgets documented with numbers, measurement context, and CI wiring
  - [ ] A planted 250KB dependency fails the build via the manifest check
  - [ ] Budget changes are review-tracked in the budgets file alone

**Sub-milestone M91.2 — Bundle analysis and lazy-loading sweep**
- **What:** Know exactly what ships on first load and drive it down: analyze the bundle, convert every scene to a lazy chunk, and remove anything the first paint does not need.
- **Tasks:**
  - Run the bundle analyzer (`@next/bundle-analyzer`) and save the treemap artifact; identify the ten largest modules and account for each — no "mystery weight".
  - Verify every concept scene is behind a dynamic import keyed by concept ID, ambient cards lazy-mount via `useInView(once)`, and the AI panel code-loads only when opened.
  - Hunt silent importers: barrel files pulling all 90 scenes into a route chunk, icon libraries imported wholesale (switch to per-icon imports), date/i18n utilities bundled when only used in overlays.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — dynamic imports, lazy loading, and code splitting
- **Acceptance criteria:**
  - [ ] Initial route JS under 200KB gzipped on all three key routes
  - [ ] No scene code in any route's initial chunk (verified from the manifest)
  - [ ] Bundle analysis artifact attached to CI runs for future comparison

**Sub-milestone M91.3 — Arabic font loading strategy**
- **What:** Fonts are this platform's largest static cost and its biggest CLS risk. Subset them, split them by unicode-range, and preload only what first paint needs.
- **Tasks:**
  - Split the Arabic body and heading fonts into unicode-range subsets (Arabic block, Latin basic, punctuation) so a page loads only the subsets it renders; preload the Arabic body subset used above the fold.
  - Configure `font-display: swap` with metric-compatible fallbacks (size-adjust/line-gap-override on the fallback face) so the swap does not shift layout — critical for Arabic, whose ascenders/descenders differ sharply from Latin fallbacks.
  - Verify subset coverage: script the content corpus for every codepoint used, assert each maps to a shipped subset — no page may render a fallback glyph for a character in its own content.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — `next/font` local fonts, preload, and swap behavior
  - Google Fonts — https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic — the open-license fallback stack reference for weight/subset structure
- **Acceptance criteria:**
  - [ ] Font payload for first paint under 150KB with subsets proving their necessity per page
  - [ ] CLS contribution from font swap measured at effectively zero on key routes
  - [ ] Subset-coverage audit green over the full Arabic content corpus

**Sub-milestone M91.4 — Runtime smoothness: long tasks and animation jank**
- **What:** The platform's promise is animation that teaches — so the runtime budget matters more than the load budget: no long tasks during guided playback, no dropped frames in loops.
- **Tasks:**
  - Playwright instrumentation: attach a PerformanceObserver for `longtask` while a guided scene plays through all five steps and an ambient loop runs 10s; assert zero tasks over 50ms (one allowed during explicit chunk load).
  - Profile the heaviest scenes (the FK arm, the see–think–act master diagram, the OSI encapsulation) in the Performance panel; move any per-frame JS to transform/opacity-only CSS or SMIL — the engine's standing rule, now verified.
  - Check quiz submission, achievements evaluation (M81's < 5ms), and analytics writes (M82 batching) never run on the animation path.
- **Resources:**
  - web.dev Core Web Vitals — https://web.dev/vitals/ — INP context for interaction latency
  - Playwright — https://playwright.dev — performance observation inside e2e runs
- **Acceptance criteria:**
  - [ ] Long-task suite green on the three heaviest scenes at mid-range hardware emulation
  - [ ] All scene animation confirmed transform/opacity-only (audit passes on source)
  - [ ] No measurable interaction latency from achievements or analytics paths

**Sub-milestone M91.5 — Repeat-visit and cache-path performance**
- **What:** Most learning sessions are not the first visit: the service worker (M83) must make the second visit faster, not merely offline-capable, and the numbers must prove it.
- **Tasks:**
  - Measure cold versus warm LCP on the three key routes (cache emptied versus SW-populated) in Lighthouse CI runs; target warm LCP under 1.5s.
  - Verify the SW itself never becomes the bottleneck: registration deferred past first interaction, no main-thread work during scene playback from cache handling.
  - Record the cold/warm comparison in `docs/audits/performance.md` with route-by-route tables — the evidence the budgets document links to.
- **Resources:**
  - web.dev Core Web Vitals — https://web.dev/vitals/ — measurement methodology
  - Lighthouse CI — https://github.com/GoogleChrome/lighthouse-ci — repeat-run comparison
- **Acceptance criteria:**
  - [ ] Warm LCP < 1.5s on key routes, documented alongside cold numbers
  - [ ] SW registration work measurably absent from the playback path
  - [ ] Performance evidence document complete and linked from the budgets file

**Milestone exit gate:** All budgets green as blocking CI gates on key routes — LCP < 2.5s, CLS < 0.1, initial JS < 200KB gzipped, scene chunks lazy and under 40KB, zero long tasks during playback — with bundle and font evidence committed.

#### Milestone M92 — Accessibility Audit
**Phase:** G — Content Depth, QA & Launch · **Track:** QA · **Depends on:** M89

An Arabic-first learning platform serves learners the web usually forgets: screen-reader users navigating Arabic, keyboard-only users, and motion-sensitive users for whom endless animation is a barrier, not a feature. This milestone runs the full accessibility pass — axe-core across every route, theme, and locale; a complete keyboard-only user journey; NVDA and VoiceOver spot checks with real Arabic content; and static storyboard fallbacks for all 45 scenes under `prefers-reduced-motion`. Accessibility here is not compliance theater; it is the difference between "learning platform for Arabic speakers" and "learning platform for some Arabic speakers".

**Sub-milestone M92.1 — axe-core full pass**
- **What:** The automated floor: zero critical axe violations across every page, both themes, both locales — measured continuously, not once.
- **Tasks:**
  - Run axe-core (via `@axe-core/playwright`) over the route matrix: home, three module journeys, five sampled concept overlays per module, achievements, analytics, glossary — each in Paper and Terminal, Arabic and English.
  - Fix every critical and serious finding at the source (component or CSS variable level), never by post-hoc suppression; any accepted moderate finding gets a documented waiver with rationale.
  - Add the axe run to the CI e2e job so every PR re-proves the floor.
- **Resources:**
  - axe-core — https://github.com/dequelabs/axe-core — rule engine and severity model
  - Playwright — https://playwright.dev — test harness integration
- **Acceptance criteria:**
  - [ ] 0 critical and 0 serious axe violations across the full route × theme × locale matrix
  - [ ] Every waived finding documented with rationale and revisit date
  - [ ] Axe suite green in CI on every pull request

**Sub-milestone M92.2 — Keyboard-only user journey**
- **What:** A learner with no mouse must complete the core loop: arrive, open a concept, play it step by step, take the quiz, earn the badge toast, and leave — with visible focus and logical RTL tab order throughout.
- **Tasks:**
  - Scripted keyboard journey (automated where possible): tab from header through module tabs, journey cards, into the concept overlay; operate the player (play/pause, step seek, speed), camera buttons, quiz, and close — assert focus is visible (ring contrast in both themes), never lost, and overlays trap focus while open.
  - RTL tab order must follow visual reading order (inline-start first); Escape closes the overlay and returns focus to the opener.
  - Verify skip-to-content link, aria-labels on icon-only buttons (zoom, theme, language toggles), and that the achievements toast is announced without stealing focus.
- **Resources:**
  - W3C WCAG overview — https://www.w3.org/WAI/standards-guidelines/wcag/ — focus, order, and operability criteria
  - Testing Library — https://testing-library.com — keyboard-event driven component tests
- **Acceptance criteria:**
  - [ ] Full journey completable with keyboard only, zero dead ends, in both locales
  - [ ] Focus visible and correctly ordered everywhere, including RTL tab flow
  - [ ] Escape + focus-return behavior covered by automated tests

**Sub-milestone M92.3 — Screen-reader spot checks (NVDA + VoiceOver, Arabic)**
- **What:** Automated tools cannot judge the Arabic experience of a screen reader: real NVDA (Windows) and VoiceOver (macOS) sessions verify the platform announces itself correctly.
- **Tasks:**
  - Manual protocol on five checkpoints: home navigation (module tabs as a list), concept overlay (title, step narration updates announced via a polite live region as steps advance), guided scene summary (the stage SVG carries `role="img"` with an Arabic aria-label describing what animates), quiz results announcement, and the AI tutor streaming responses.
  - Verify Latin technical tokens (IP، TCP، `def`) announce sensibly inside Arabic sentences — including the bidi punctuation cases that trip screen readers.
  - Log findings in `docs/audits/screen-reader-log.md` with environment (OS, reader version, voice), issue, and fix.
- **Resources:**
  - W3C WAI — https://www.w3.org/WAI/ — screen-reader testing methodology and user perspectives
  - MDN ARIA live regions — https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions — narration announcement patterns
- **Acceptance criteria:**
  - [ ] All five checkpoints pass on both NVDA and VoiceOver with Arabic content
  - [ ] Step narration changes announced without interrupting ongoing speech queues wrongly
  - [ ] Screen-reader log complete with environments and resolutions

**Sub-milestone M92.4 — Reduced-motion storyboard fallbacks**
- **What:** For users with `prefers-reduced-motion`, every one of the 45 concepts renders as a static storyboard — the teaching survives; the motion does not.
- **Tasks:**
  - Implement the fallback: with reduced motion, guided scenes render each step's final state instantly on step change (no transitions), ambient loops hold their first labeled frame, page-level springs become 150ms fades, and corner auras become static.
  - Each step's still must remain pedagogically complete on its own: labels, readouts, and callouts visible — a storyboard, not a corpse of the scene.
  - Playwright test with `reducedMotion: 'reduce'` over all 45 concepts asserting: no SMIL/framer animation active, all step content reachable by stepping, and the geometry/readability audits (M88/M89) re-run green on the stills.
- **Resources:**
  - MDN prefers-reduced-motion — https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion — the media query semantics
  - Playwright — https://playwright.dev — reduced-motion emulation in tests
- **Acceptance criteria:**
  - [ ] All 45 concepts fully usable with reduced motion, both modes
  - [ ] Automated suite proves zero active animations and complete step content
  - [ ] Deterministic audits pass on the storyboard renders

**Sub-milestone M92.5 — WCAG conformance documentation**
- **What:** Claim what is true, in writing: a conformance statement mapping platform features to WCAG 2.1 AA criteria, produced after the M89 contrast work and this milestone's fixes.
- **Tasks:**
  - Write `docs/accessibility.md`: criterion-by-criterion status (contrast, focus visible, use of color, reduced motion, names/roles, live regions, target sizes), with links to the enforcing tests.
  - Re-verify contrast one final time across both themes after any fixes from M92.1–M92.4 shifted colors.
  - State known limitations honestly (e.g. third-party AI panel behavior) with workarounds.
- **Resources:**
  - W3C WCAG overview — https://www.w3.org/WAI/standards-guidelines/wcag/ — the criteria being mapped
- **Acceptance criteria:**
  - [ ] Conformance doc covers all applicable AA criteria with test references
  - [ ] Final contrast re-verification green in both themes after fixes
  - [ ] Known limitations documented with mitigations

**Milestone exit gate:** axe clean at 0 critical/serious in CI, keyboard journey complete, NVDA and VoiceOver pass the Arabic checkpoints, all 45 concepts ship reduced-motion storyboards, and the WCAG AA statement is written and true.

#### Milestone M93 — Cross-Browser & Device QA Matrix
**Phase:** G — Content Depth, QA & Launch · **Track:** QA · **Depends on:** M91, M92

The reference platform's bugs clustered at the edges: iOS Safari RTL quirks, Firefox SMIL timing differences, mobile touch fighting the camera stage. This milestone makes the edges the center of attention with a literal test matrix — browsers × viewports × themes × languages — executed via Playwright's cross-browser engines plus real-device passes, and delivered as a completed table where every cell is pass, fail, or blocked-with-ticket. The matrix document is the deliverable: launch cannot proceed while any P1/P2 cell is red.

**Sub-milestone M93.1 — Define the matrix and test cases**
- **What:** The matrix design: an explicit, complete factorial of environments crossed with a fixed test-case list, written down before testing begins so coverage cannot quietly shrink.
- **Tasks:**
  - Author `docs/qa-matrix.md` defining the environment axes: browsers {Chrome, Firefox, Safari, Edge} × {desktop 1280+, mobile 390px} × themes {Paper, Terminal} × locales {ar, en}; note which cells are automated (Playwright Chromium/Firefox/WebKit engines, Edge via the `msedge` channel) versus manual (physical iOS Safari, physical Android Chrome).
  - Fix the test-case list: home render, module tab switch, concept open, guided play through all steps, loop mode, camera pan/zoom/reset, quiz submit, AI tutor exchange, theme toggle, language toggle, achievements page, analytics page, offline banner, install prompt, share action — 15 cases.
  - Every cell records verdict, date, build hash, and a screenshot artifact link.
- **Resources:**
  - Playwright — https://playwright.dev — cross-browser engines, channels, and device emulation
- **Acceptance criteria:**
  - [ ] Matrix document enumerates every environment cell before execution begins
  - [ ] All 15 test cases defined with explicit pass conditions
  - [ ] Cell recording format fixed (verdict, date, build, screenshot)

**Sub-milestone M93.2 — Automated cross-browser suite**
- **What:** The automated share of the matrix: the e2e journey suite running on Chromium, Firefox, and WebKit, with Edge covered through its Chromium channel.
- **Tasks:**
  - Configure Playwright projects for the three engines plus `channel: msedge`; run the core journey (home → concept → guided → quiz → achievements) at both viewport presets in CI.
  - Triage engine-specific failures: Firefox SMIL timing tolerances, WebKit SVG font fallback behavior, Chromium scroll anchoring differences — fix in the platform, not in test skips; any unavoidable skip is documented with an upstream issue reference.
  - Fold results into the matrix document automatically (CI job emits a partial matrix row per run).
- **Resources:**
  - Playwright — https://playwright.dev — project configuration and per-engine fixtures
- **Acceptance criteria:**
  - [ ] Journey suite green on all four browser targets at both viewports
  - [ ] Engine-specific issues fixed at platform level or documented with upstream refs
  - [ ] CI writes automated matrix rows with build hashes

**Sub-milestone M93.3 — iOS Safari and real-device pass**
- **What:** The cells automation cannot honestly cover: physical iOS Safari (the platform's most quirk-prone target) and a physical Android Chrome spot check.
- **Tasks:**
  - Manual iOS Safari checklist: RTL layout under the dynamic toolbar (use `dvh` units, not `vh`), Safari's SVG font loading (web fonts in SVG text can flash), pinch-gesture coexistence with the camera stage (`touch-action` correctness), overscroll/rubber-band against full-screen overlays, and Arabic keyboard input in the AI panel.
  - Android Chrome spot check: same journey, plus install prompt and offline behavior on cellular.
  - Log every finding into the matrix with device, OS version, and reproduction steps; file P1/P2 items into the M96 triage queue.
- **Resources:**
  - MDN dir attribute — https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir — RTL behavior reference for manual checks
  - W3C Internationalization — https://www.w3.org/International/ — Arabic rendering and bidi context for device checks
- **Acceptance criteria:**
  - [ ] iOS Safari checklist executed on a physical device, all findings logged
  - [ ] Android Chrome spot check complete including install and offline
  - [ ] No P1/P2 device findings left unfiled

**Sub-milestone M93.4 — Mobile 390px and touch interaction pass**
- **What:** The 390px experience as a first-class target: layout, reachability, and touch camera controls verified cell by cell.
- **Tasks:**
  - Layout: zero horizontal overflow on every route in both locales (Arabic's wider strings are the usual culprit — re-run the M89 fitting rules); sticky player bar and narration panel stacking correct at 390px.
  - Touch: camera pan via one-finger drag on the stage, pinch zoom clamped 1–4.5×, zoom buttons ≥ 44px targets, hint chip dismisses on first touch, and page scroll still works outside stages (`touch-action: pan-y`).
  - Both themes at 390px: contrast and focus rings re-verified (feeding M92's documentation).
- **Resources:**
  - Playwright — https://playwright.dev — device emulation with touch and viewport presets
  - web.dev Core Web Vitals — https://web.dev/vitals/ — mobile-first performance framing for the pass
- **Acceptance criteria:**
  - [ ] Zero horizontal overflow across all routes at 390px in both locales
  - [ ] All camera touch gestures work and never trap page scroll
  - [ ] Every interactive target ≥ 44px on touch

**Sub-milestone M93.5 — Matrix closure and triage handoff**
- **What:** Complete the matrix: every cell executed, verdicts recorded, failures either fixed in-milestone or formally handed to the M96 triage queue with severity.
- **Tasks:**
  - Execute any remaining cells; sweep the matrix for stale entries (re-run cells whose underlying scenes changed after M88–M92 fixes).
  - Produce the closure summary: cells passed, failed-fixed, blocked-with-ticket; P1 (feature broken) blocks launch, P2 (visual/UX defect) enters M96, P3 (polish) logged for post-launch.
  - Archive the matrix and screenshots as release evidence alongside the M88/M89 audit reports.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — artifact archiving of matrix evidence
- **Acceptance criteria:**
  - [ ] 100% of matrix cells have a verdict with evidence links
  - [ ] Zero open P1/P2 issues at closure (or explicit launch-blocker escalation)
  - [ ] Matrix snapshot archived as part of release evidence

**Milestone exit gate:** The QA matrix is complete — every browser × viewport × theme × locale cell executed with evidence, automated engines green in CI, real-device passes done, and no open P1/P2 defects.

#### Milestone M94 — Documentation & Agent Handoff Kit
**Phase:** G — Content Depth, QA & Launch · **Track:** Engineering · **Depends on:** M86, M87, M88, M89, M90, M91, M92, M93

This platform will outlive any single agent session — but only if its knowledge is written down. Phase G's audits produced hard-won laws (SMIL timing rules, Arabic fitting ladders, semantic contracts, budget numbers) that currently live in scripts and commit history. This milestone consolidates everything into the documentation set a fresh agent session reads first: AGENTS.md in final form, the animation cookbook with every primitive and its contract, the Arabic content-authoring guide, and the architecture record. The acceptance test is brutal and simple: a cold session, given only these documents, must build a complete new concept end-to-end without asking a single question.

**Sub-milestone M94.1 — AGENTS.md final form**
- **What:** The single entry point for any future agent: mission, current state, the laws, and the resume procedure — with the progress ledger completed for all 100 milestones.
- **Tasks:**
  - Finalize AGENTS.md: mission summary (Arabic-first, animation-driven, precision-obsessed), stack, folder map, and the Laws section — the five SMIL rules, RTL/logical-property rules, the Three Historic Failure Modes with their countermeasures, camera-stage formulas, and the performance budgets.
  - Complete the progress ledger: all 100 milestone rows with final status and evidence links (audit reports, matrix, conformance docs).
  - Write the resume procedure: which docs to read in what order, which scripts to run first (`npm run lint:arabic`, audits, e2e), and the rule that every completed milestone updates the ledger.
- **Resources:**
  - AGENTS.md convention — the file name itself is the contract; agents look for it first
- **Acceptance criteria:**
  - [ ] Ledger complete for M01–M100 with statuses and evidence links
  - [ ] Laws section restates every engineering invariant with its enforcing test
  - [ ] Resume procedure executable by a session with zero prior context

**Sub-milestone M94.2 — docs/animation-cookbook.md**
- **What:** The complete animation reference: every primitive, its props, its semantic contract (from M90), the SMIL rules, and the audit commands that police it all.
- **Tasks:**
  - Document every primitive — `Scene`/`Amb` stages, `Wire2`, `FlowDot`, `PhaseDot`, `Pkt`, `Timed`, `Chip`, `Lbl`, `GlowNode`, `Ripple`, `Exchange`, blueprint frame, `Joint`, `Dim`, `Conveyor`, `ArticulatedArm`, `CameraStage` — each with a props table, a minimal code sketch, and its may-represent/never-represent contract.
  - Include the five SMIL critical rules with the historic bug each one prevents (keyTimes clamping, per-property repeat, 3% fades, explicit indexing, FK composition), plus motion tokens and reduced-motion behavior.
  - Add the audit chapter: how to run the geometry, readability, semantic, and causality suites, and how to read their reports.
- **Resources:**
  - W3C SVG 1.1 specification — https://www.w3.org/TR/SVG11/ — normative reference for SMIL behavior cited throughout
  - Motion — https://motion.dev/docs — framer-motion APIs used by guided choreography
- **Acceptance criteria:**
  - [ ] Every exported primitive documented with props and contract
  - [ ] Each SMIL rule paired with its historic failure story and test
  - [ ] Cookbook examples compile against the actual component APIs (spot-verified)

**Sub-milestone M94.3 — docs/content-authoring.md**
- **What:** The Arabic writing manual: everything M86 and M87 taught, turned into instructions that produce consistent content without a reviewer in the loop.
- **Tasks:**
  - Style guide: MSA register with warmth, second person plural; the no-translation-ese section with real before/after pairs from the Pass I worksheet; the tashkeel policy; narration rules (one idea per step, present tense describing what is on screen now).
  - Glossary usage: how to check canonical terms, how to propose new ones, and the first-mention parentheses rule with examples; analogy guidance (Arab-world everyday analogies where natural — البريد، سوق الخضار — universal otherwise).
  - Authoring workflow: content model field-by-field, quiz authoring standards, and the review protocol a new concept must pass before merge.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — register reference for technical Arabic
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — terminology decision precedent
- **Acceptance criteria:**
  - [ ] Guide contains at least 10 before/after rewriting pairs from real Pass I findings
  - [ ] Glossary workflow documented end-to-end including CI behavior
  - [ ] A writer unfamiliar with the platform can author a concept section from the guide alone

**Sub-milestone M94.4 — Architecture and QA documentation**
- **What:** The system-level record: how the pieces fit, where state lives, what quality means, and how every gate runs.
- **Tasks:**
  - `docs/architecture.md`: folder map with responsibilities, the module/scene registry pattern, i18n flow (locale routing from M84), theming via CSS variables, state schema (localStorage keys, versions, migration rule), and the service-worker strategy summary.
  - `docs/quality.md`: the complete gate inventory — lint (RTL, Arabic, glossary), typecheck, unit, e2e, deterministic audits (geometry, readability, semantic, causality), performance budgets, accessibility floor, QA matrix — each with its command, its CI job, and its evidence artifact.
  - Keep both documents honest: an automation check asserts every documented command exists in `package.json` and every CI job name referenced exists in the workflow files.
- **Resources:**
  - Next.js docs — https://nextjs.org/docs — architectural conventions referenced by the record
  - Zustand — https://zustand.docs.pmnd.rs — state patterns as documented
- **Acceptance criteria:**
  - [ ] Architecture doc covers every top-level folder and store schema
  - [ ] Quality doc lists every gate with command, CI job, and artifact
  - [ ] Command/job cross-check automation green

**Sub-milestone M94.5 — Cold-start handoff verification**
- **What:** The proof the kit works: a fresh agent session (or a simulated one — new context, documents only) completes a representative task end-to-end with zero questions.
- **Tasks:**
  - Task: add one stub concept to any module — content per the authoring guide, a simple guided scene and ambient loop per the cookbook, quiz, glossary entry, wiring — passing lint, audits, and e2e locally.
  - Measure: every question asked or blocker hit is a documentation defect; fix the docs (not just answer the question) and repeat until a clean run.
  - Record the verification run — date, task, questions asked (target: zero), result — in AGENTS.md as the handoff kit's certification.
- **Resources:**
  - Verification is procedural — the deliverable is the run record
- **Acceptance criteria:**
  - [ ] Cold-start run completes the stub concept with zero questions asked
  - [ ] Every earlier question became a documentation fix (traceable)
  - [ ] Certification recorded in AGENTS.md with date and scope

**Milestone exit gate:** The documentation kit — AGENTS.md, animation cookbook, content-authoring guide, architecture and quality records — is complete, cross-checked against the real codebase, and certified by a zero-question cold-start build.

#### Milestone M95 — Closed Beta & Feedback Instrumentation
**Phase:** G — Content Depth, QA & Launch · **Track:** Growth · **Depends on:** M93, M94

Before a public launch, the platform needs real Arabic-speaking learners using it under real conditions — and a system to hear them. This milestone prepares and executes the closed beta: a soft-launch checklist, an Arabic in-app feedback widget that captures structured reports with context, consent-first error reporting and privacy-conscious analytics, and a guided beta cohort of 15–30 learners given specific tasks. Beta feedback is the raw material M96 will triage; this milestone's job is to make that material high-quality and ethically collected.

**Sub-milestone M95.1 — Soft-launch checklist**
- **What:** The go/no-go list for opening the beta door: production readiness verified item by item, not assumed.
- **Tasks:**
  - Author `docs/beta/checklist.md`: CI green on main, all audit reports at 0 violations (M88–M90), accessibility conformance (M92), QA matrix closed (M93), docs certified (M94), rollback rehearsed (M85), production domain and HTTPS live, AI tutor rate limits and daily cost caps configured, uptime monitoring with alerts.
  - Apply AI tutor protections: per-IP rate limiting on `/api/explain`, a daily spend ceiling with graceful Arabic degradation («وصل المساعد الذكي إلى حدّه اليومي، عاوِد المحاولة غدًا»), and prompt-injection-safe context assembly.
  - Verify every checklist item with evidence links; beta does not open with an unchecked P1 item.
- **Resources:**
  - Vercel — https://vercel.com — production deployment, monitoring, and domain configuration
- **Acceptance criteria:**
  - [ ] Checklist fully green with evidence links before any beta invite sends
  - [ ] AI tutor rate limits and cost caps tested under simulated load
  - [ ] Degradation messages reviewed for Arabic quality (M86 rubric)

**Sub-milestone M95.2 — In-app feedback widget (Arabic)**
- **What:** A one-tap feedback path inside the product: a vaul drawer collecting categorized reports in Arabic, with automatic context attached and offline queueing.
- **Tasks:**
  - Floating action button («رأيك؟») opening a vaul drawer: category chips (خطأ / المحتوى / الرسوم المتحركة / اقتراح), free-text field (Arabic-first placeholder), optional contact field; submit confirms via sonner toast «شكرًا — وصلت ملاحظتك».
  - Auto-attach context: route, concept ID, step number, locale, theme, build hash, viewport — reporters never retype what the app already knows; no screenshots of user content without explicit action.
  - Submit to `/api/feedback` (rate-limited, spam-filtered) writing to the issue tracker via a server-side integration (GitHub issues through an action token, or a `Vercel KV` store); offline submissions queue locally and send on reconnect (reusing M83 patterns).
- **Resources:**
  - vaul — https://vaul.emilkowal.ski — the drawer primitive
  - sonner — https://sonner.emilkowal.ski — confirmation toasts
- **Acceptance criteria:**
  - [ ] Feedback submitted in under 30 seconds from any page, both locales
  - [ ] Every report carries full context (concept, step, build, viewport)
  - [ ] Offline submissions queue and deliver on reconnect

**Sub-milestone M95.3 — Error reporting and monitoring**
- **What:** When something breaks for a beta user, the platform should know before the user reports it: consent-gated error reporting with source maps.
- **Tasks:**
  - Integrate `Sentry` (SaaS or self-hosted) — or an equivalent self-hosted tracker if the open-source posture of M99 demands it — with Next.js server and client adapters; upload source maps in CI, scrubbed of user content.
  - Consent model: error reporting off by default; the consent banner (M95.4) enables both analytics and error reporting together, each separately revocable in settings with a plain-Arabic explanation of what is sent.
  - Alerting: regression alerts on new error types and error-rate spikes routed to the maintainer channel; weekly digest of top errors into the M96 triage queue.
- **Resources:**
  - Sentry (named package `@sentry/nextjs`) — integrate by its official docs; no link per catalog rules
- **Acceptance criteria:**
  - [ ] No telemetry of any kind before consent; both toggles independently revocable
  - [ ] Source-mapped errors with release/build hash attribution
  - [ ] Alert and digest paths verified with a planted test error

**Sub-milestone M95.4 — Privacy-conscious analytics with consent**
- **What:** Know how the platform is used without surveilling anyone: aggregate, cookie-light, consent-first analytics with a bilingual privacy page.
- **Tasks:**
  - Consent banner on first visit (respecting saved choice): «نسجل إحصاءات مجهولة الهوية لتحسين المنصة — هل توافق؟» with accept/decline and a link to the privacy page; decline leaves a fully functional platform (only aggregate counters are lost).
  - Instrument via Vercel Web Analytics (or self-hosted `umami`): page views, concept opens, quiz completions, loop-mode replays — no PII, no session replay, no cross-site tracking; document every collected event on the privacy page in Arabic and English.
  - Wire the launch metrics from M100's plan (activation, completion, quiz pass rate) as the dashboard's fixed views so measurement starts on day one of beta.
- **Resources:**
  - Vercel — https://vercel.com — Web Analytics and privacy posture
  - web-vitals — https://github.com/GoogleChrome/web-vitals — optional consented field-performance reporting
- **Acceptance criteria:**
  - [ ] Zero analytics events before consent, verified by network inspection
  - [ ] Privacy page enumerates every event type collected, bilingual
  - [ ] Declining consent leaves all features functional

**Sub-milestone M95.5 — Beta cohort recruitment and guidance**
- **What:** The humans: a guided cohort of 15–30 Arabic-speaking learners with structured tasks, a feedback rhythm, and a closing survey.
- **Tasks:**
  - Recruit through Arabic CS university groups and technical communities (Discord/Telegram/WhatsApp channels, university mailing lists — no paid acquisition); screen for target-learner mix (students, career-switchers, working engineers).
  - Onboarding message: what DeepWire is, the 2-week window, three structured tasks (complete one module phase, use the AI tutor on two concepts, report anything confusing via the widget), plus weekly office-hours invitation.
  - Run the cohort: weekly digest of fixes shipped (visible responsiveness keeps feedback flowing); closing survey capturing Net-Promoter-style and task-success signals feeding M96 and M100.
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — keeping beta tasks focused and low-friction
- **Acceptance criteria:**
  - [ ] Cohort of 15–30 learners onboarded with tasks delivered in Arabic
  - [ ] Feedback arriving through the widget (volume trend visible in the digest)
  - [ ] Closing survey executed with results stored for M96 triage

**Milestone exit gate:** Soft-launch checklist fully green, feedback widget and consented telemetry live in production, error reporting flowing, and a guided beta cohort actively using the platform and reporting through instrumented channels.

#### Milestone M96 — Feedback Iteration Sprint
**Phase:** G — Content Depth, QA & Launch · **Track:** Growth · **Depends on:** M95

Beta feedback arrives as an unstructured stream: a bug report about a camera gesture, a note that a narration "doesn't match the picture", a complaint about a label, praise for the Unimate scene. This milestone turns that stream into shipped improvements without breaking the precision the platform just proved. Its core is a triage process scoring every item by severity × frequency, a ranked top-10 fix list with acceptance criteria, a fast-track errata protocol for content errors, and — critically — regression re-audits after every fix batch, because a fix that reintroduces an overlap is worse than the bug.

**Sub-milestone M96.1 — Triage process and board**
- **What:** One funnel for every feedback source (widget, error reports, survey, office hours) with a scoring formula and a weekly rhythm, so nothing rots in an inbox.
- **Tasks:**
  - Consolidate all feedback into the tracker; tag each item with source, environment (auto-attached context from M95.2), and reproducibility.
  - Scoring: severity (P1 feature broken or data loss; P2 wrong content, animation lie, or misleading label; P3 polish) × frequency (number of distinct beta users affected); compute a priority score and sort weekly.
  - Weekly triage ritual: review the board, assign or close every new item, publish the digest to the beta cohort (fixes shipped + what is next) — visible responsiveness keeps feedback flowing.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — tracker automation (labels, boards, digest generation)
- **Acceptance criteria:**
  - [ ] 100% of beta feedback items tagged, scored, and statused within one week of arrival
  - [ ] Weekly digest shipped to the cohort for the whole sprint
  - [ ] Triage decisions (fix/defer/close) recorded with rationale on each item

**Sub-milestone M96.2 — Top-10 fix list and weekly fix batches**
- **What:** The ranked queue of the ten highest-impact issues, each with written acceptance criteria, shipped in weekly batches small enough to verify properly.
- **Tasks:**
  - Publish `docs/beta/top-10.md`: rank, item, affected users, acceptance criteria, and status; re-rank weekly as scores shift.
  - Ship fixes in weekly batches (2–4 items); every fix gets a regression test where feasible — a camera fix gets a camera e2e assertion, a narration fix gets a content snapshot check.
  - Close the loop with reporters: when their item ships, the digest names it («حُلَّت مشكلة التحكم بالكاميرا على iOS»); unclosed items get honest status notes.
- **Resources:**
  - Playwright — https://playwright.dev — regression tests for interaction fixes
  - Vitest — https://vitest.dev — unit tests for content and logic fixes
- **Acceptance criteria:**
  - [ ] Top-10 list current, published, and re-ranked every week
  - [ ] Every shipped fix carries a test or a documented reason it cannot have one
  - [ ] All P1s resolved or escalated within one week of triage

**Sub-milestone M96.3 — Content errata protocol**
- **What:** Wrong teaching content is the gravest defect class on a learning platform; it gets a fast, rigorous path — verify, fix, re-check language and terminology, and tell learners what changed.
- **Tasks:**
  - Verify every content complaint against the authoritative source: the Hartanto lecture for robotics, the Arabic Python course for Python, and standard networking references for Networking — never fix from memory of "how it usually works".
  - Fix flow: correct the content → if terminology is involved, update the glossary (M87) first and propagate → linguistic re-check of changed Arabic strings per the M86 rubric → glossary/Arabic lints green.
  - Maintain a user-visible errata changelog («تصحيح: توضيح الفرق بين الموجِّه والمبدِّل في الخطوة 3») linked from the footer — corrections are trust, not embarrassment.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — terminology authority when glossary judgment calls arise
- **Acceptance criteria:**
  - [ ] Every content fix cites its authoritative source in the tracker
  - [ ] Changed strings pass linguistic re-check and all content lints
  - [ ] Errata changelog shipped with the release that contains each fix

**Sub-milestone M96.4 — Regression re-audits after fixes**
- **What:** The non-negotiable rule of this sprint: no fix merges until the full audit battery proves it broke nothing — the machinery of M88–M93 exists precisely for this moment.
- **Tasks:**
  - After each fix batch: run the deterministic audits (geometry, readability, semantic/causality), the e2e suite, and Lighthouse CI on the PR preview (per M85); merge only on green.
  - Watch for fix-shaped regressions specifically: camera fixes changing transform math (re-run IK/bearing checks), label fixes shifting layout (re-run overlap checks), content fixes changing string widths (Arabic fitting rules re-applied).
  - Keep the geometry baseline frozen at 0 violations — any fix that would trade one violation for another is redesigned, not merged.
- **Resources:**
  - Lighthouse CI — https://github.com/GoogleChrome/lighthouse-ci — budget re-verification on previews
  - Playwright — https://playwright.dev — full e2e re-run per batch
- **Acceptance criteria:**
  - [ ] Zero fix batches merged without full audit + e2e + Lighthouse green
  - [ ] Geometry baseline remains 0 violations throughout the sprint
  - [ ] Any trade-off regression caught and redesigned before merge

**Sub-milestone M96.5 — Beta closure report**
- **What:** The sprint's deliverable to the launch decision: what beta proved, what it fixed, what it deferred, and whether the platform is ready for v1.0.
- **Tasks:**
  - Write `docs/beta/closure-report.md`: feedback volume by category, fix/defer/close counts, survey results (task success, satisfaction, NPS-style signal), top thematic findings (e.g. "camera discoverability", "step pacing at 1×"), and remaining risks.
  - Each deferred item gets a disposition: scheduled post-launch (into M100's roadmap), parked with rationale, or wontfix with reasoning.
  - Feed the report into the M100 launch checklist: launch is blocked on zero open P1/P2 and a maintainer sign-off recorded here.
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — interpreting thematic usability findings properly
- **Acceptance criteria:**
  - [ ] Closure report complete with metrics, findings, and dispositions for every deferred item
  - [ ] Zero open P1/P2 items at closure (or explicit launch-blocker escalation)
  - [ ] Maintainer launch-readiness sign-off recorded

**Milestone exit gate:** All triaged feedback resolved, deferred, or closed with dispositions; top-10 shipped with regression re-audits green throughout; content errata protocol exercised end-to-end; and the beta closure report clears the platform for the M100 launch decision.

#### Milestone M97 — Expansion Module I: Security (الأمن)
**Phase:** G — Content Depth, QA & Launch · **Track:** Content · **Depends on:** M96

After launch-quality polish, the platform grows — and growth starts on paper. Security (الأمن) is the first expansion module: a planning milestone that produces the complete blueprint the build phase will execute — a concept list of 12–15 ideas with prerequisites anchored to existing concepts (TLS, firewall, VPN), one-line guided-scene sketches per concept, ambient-loop sketches, icon and asset mapping from the existing libraries, and glossary additions. No code ships here; the deliverable is a planning document precise enough that the build phase becomes execution rather than design.

**Sub-milestone M97.1 — Concept list and pedagogical ordering**
- **What:** The module's spine: 12–15 security concepts ordered from first principles to applied defense, each with an ID, Arabic title, and prerequisite mapping.
- **Tasks:**
  - Define `sec-*` concepts: `sec-cia` ثلاثية الأمن (CIA), `sec-hash` التلبيد, `sec-symmetric` التشفير المتماثل, `sec-asymmetric` التشفير غير المتماثل, `sec-signatures` التوقيع الرقمي, `sec-pki` البنية التحتية للمفاتيح العامة, `sec-passwords` كلمات المرور والتحقق بخطوتين, `sec-phishing` التصيّد والهندسة الاجتماعية, `sec-mitm` الهجوم الوسيط, `sec-dos` حجب الخدمة, `sec-malware` البرمجيات الخبيثة, `sec-injection` حقن الأكواد, `sec-owasp` أشهر مخاطر التطبيقات, `sec-zero-trust` انعدام الثقة.
  - Prerequisites: link each concept to existing networking concepts a learner should have seen (`tls` before `sec-pki`, `firewall` before `sec-zero-trust`, `vpn` before `sec-mitm`) and mark soft vs hard prerequisites.
  - Order the list in three phases mirroring the module structure convention (foundations of protection → cryptographic tools → attacks and defense), with difficulty and minutes estimates per concept.
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — sequencing concepts to keep each step learnable
- **Acceptance criteria:**
  - [ ] 12–15 concepts defined with IDs, Arabic titles, and English terms
  - [ ] Every concept carries prerequisite links into existing module content
  - [ ] Phase grouping and difficulty ordering documented

**Sub-milestone M97.2 — Guided scene sketches per concept**
- **What:** One storyboard sketch per concept — the five-step narrative arc written before any SVG exists, each step stating what the learner sees and what it teaches.
- **Tasks:**
  - Write the five-step arc per concept, e.g. `sec-cia`: (1) a vault with three properties labeled السرية/السلامة/التوافر, (2) a confidentiality attack blocked, (3) an integrity tamper detected via checksum, (4) an availability flood, (5) recap triangle; `sec-hash`: (1) input text, (2) fixed-length digest output, (3) one-bit input change → avalanche → entirely different digest, (4) same input → same digest (determinism), (5) why passwords store digests.
  - Apply the technical-truth rules at sketch time: every moving element named (a hash avalanche is a teaching moment, floating particles are not), protocol causality where exchanges appear.
  - Note per scene which existing scene patterns it reuses (Exchange choreography, blueprint frame, camera stage) and where it needs new vocabulary.
- **Resources:**
  - Brilliant — https://brilliant.org — interactive-explanation pacing reference for step arcs
- **Acceptance criteria:**
  - [ ] All concepts have five-step sketches with a visible idea per step
  - [ ] Every sketch's moving elements are named teaching concepts from day one
  - [ ] Reuse vs new-primitive assessment noted per scene

**Sub-milestone M97.3 — Ambient loop sketches and engine reuse audit**
- **What:** The 480x270 pure-SMIL loop sketch for each concept, plus a gap list of new primitives the ambient engine needs.
- **Tasks:**
  - Sketch loops: key exchange as two colored keys crossing a wire; signature verification as a wax seal morphing to a check; phishing as a lure descending over a real-vs-fake site pair; DoS as a request flood drowning a server while a load balancer intervenes; zero trust as every door demanding a badge.
  - Reuse audit against the existing primitives (`Wire2`, `FlowDot`, `PhaseDot`, `Timed`, `Lock`, `Ripple`): most scenes should compose existing pieces; list the genuinely new ones (`Vault`, `KeyPair`, `Seal`, `Flood`) with a one-line spec each.
  - Validate loop sketches against the SMIL laws at planning depth: cycle lengths in the 8–14s band, phase fade-outs at ~3% of cycle, no keyTimes hazards by design.
- **Resources:**
  - W3C SVG 1.1 specification — https://www.w3.org/TR/SVG11/ — SMIL constraints the sketches must respect
- **Acceptance criteria:**
  - [ ] Loop sketch per concept with labeled, named motion elements
  - [ ] New-primitive list complete with one-line specs and nothing speculative
  - [ ] Every sketch compatible with the existing ambient engine rules

**Sub-milestone M97.4 — Icon set and visual identity mapping**
- **What:** The module's visual vocabulary: which icons and assets represent each concept, its DWG code scheme, and its accent color — decided now so the build phase never improvises.
- **Tasks:**
  - Map icons: Lucide for concept glyphs (lock, key, shield, fingerprint, bug, alert-triangle), Future Architect Icons for infrastructure pieces in attack/defense scenes (firewalls, load balancers, routers); record the exact icon names per concept.
  - Define the blueprint scheme `DWG SEC-01 … SEC-15` following the robotics convention, and propose the module accent — a violet drawn from the Terminal palette's shell colors, documented as a CSS variable alongside the three existing accents.
  - Specify theme behavior: both Paper and Terminal renderings for every planned glyph, colors via CSS variables only (never hardcoded hex in SVG).
- **Resources:**
  - Lucide — https://lucide.dev — concept glyph vocabulary
  - Future Architect Icons — https://github.com/future-architect/icons — CC0 network/infrastructure icons for security scenes
- **Acceptance criteria:**
  - [ ] Icon mapping table complete for all concepts with exact icon names
  - [ ] DWG scheme and module accent documented as tokens
  - [ ] No planned visual depends on hardcoded colors

**Sub-milestone M97.5 — Planning document assembly and effort estimate**
- **What:** The consolidated `docs/expansion/security.md`: everything above plus glossary additions, quiz outlines, and an honest effort estimate the roadmap (M100) can schedule against.
- **Tasks:**
  - Assemble the document: concept list with prerequisites, scene sketches, loop sketches and new primitives, icon mapping, glossary additions (التلبيد hashing, التوقيع الرقمي digital signature, انعدام الثقة zero trust…), and quiz outlines (question types and target concepts per quiz).
  - Effort estimate per concept using the Phase C–E build experience as the baseline unit (one concept ≈ one concept-milestone's content + scene + loop + audits effort), with the module total and a recommended build order.
  - Review gate: the planning document passes the same scrutiny as code — a maintainer review against the Three Historic Failure Modes at sketch level, plus the M86/M87 linguistic and terminology rules applied to all proposed Arabic titles.
- **Resources:**
  - Microsoft Language Portal — https://learn.microsoft.com/en-us/globalization/reference/microsoft-language-portal — validating proposed Arabic security terminology
- **Acceptance criteria:**
  - [ ] Planning document complete: concepts, sketches, assets, glossary, quizzes, estimates
  - [ ] Arabic titles pass the terminology and linguistic rules before any build starts
  - [ ] Maintainer review sign-off recorded in the document

**Milestone exit gate:** A complete, reviewed Security module blueprint — concepts, scene and loop sketches, asset mapping, glossary additions, and effort estimates — ready to be scheduled and built without further design decisions.

#### Milestone M98 — Expansion Modules II: Linux + Cloud + Databases (لينكس، السحابة، قواعد البيانات)
**Phase:** G — Content Depth, QA & Launch · **Track:** Content · **Depends on:** M97

The remaining three "قريبًا" tabs become real plans. Each module gets the M97 treatment — concept list, scene sketches, asset mapping — but with one added engineering dimension: Linux demands a terminal-centric scene engine (xterm.js) that the platform has never had, Cloud needs architecture-diagram scenes built from theSVG's cloud assets, and Databases needs table-centric animation. This milestone plans all three and explicitly analyzes the engine gaps, so the roadmap can sequence the module whose build cost is lowest first.

**Sub-milestone M98.1 — Linux (لينكس) plan: terminal-centric scenes**
- **What:** The Linux module blueprint: 12–15 concepts whose scenes live inside an animated terminal — the most literal expression of the platform's "show the real thing" philosophy.
- **Tasks:**
  - Define `lx-*` concepts: `lx-filesystem` شجرة الملفات, `lx-permissions` الصلاحيات, `lx-users` المستخدمون وsudo, `lx-processes` العمليات, `lx-shell` الصدفة والأوامر, `lx-pipes` الأنابيب والتوجيه, `lx-packages` إدارة الحزم, `lx-services` الخدمات, `lx-cron` المهام المجدولة, `lx-kernel` النواة وفضاء المستخدم, `lx-network-tools` أوامر الشبكة, `lx-logs` السجلات, `lx-ssh` الاتصال الآمن.
  - Scene pattern: an xterm.js terminal where commands type themselves and outputs stream, paired with a semantic side-view (e.g. `chmod` toggles permission bits on file icons beside the terminal; pipes show tokens flowing between `cat`, `grep`, `wc` boxes).
  - Specify the terminal engine requirements: scripted session format (command, delay, output chunks), typing cadence matched to narration, scrollback limits, and both-theme terminal palettes matching the existing Terminal theme colors.
- **Resources:**
  - xterm.js — https://xtermjs.org — terminal emulator API and theming
- **Acceptance criteria:**
  - [ ] 13 concepts defined with IDs and Arabic titles following glossary rules
  - [ ] Terminal scene pattern specified with a worked example (`lx-permissions`)
  - [ ] Scripted-session format documented for the future engine

**Sub-milestone M98.2 — Cloud (السحابة) plan: architecture-diagram scenes**
- **What:** The Cloud module blueprint: 12–13 concepts taught through animated architecture diagrams composed from real cloud-shape SVG assets.
- **Tasks:**
  - Define `cl-*` concepts: `cl-what` ما هي الحوسبة السحابية, `cl-models` نماذج الخدمة IaaS/PaaS/SaaS, `cl-regions` المناطق ومناطق التوافر, `cl-vm` الأجهزة الافتراضية, `cl-containers` الحاويات, `cl-serverless` بدون خوادم, `cl-lb` موازنة الحمل, `cl-storage` التخزين الكائني, `cl-cdn` شبكات توصيل المحتوى, `cl-autoscale` التوسع التلقائي, `cl-iac` البنية ككود, `cl-monitor` المراقبة والتنبيه, `cl-shared` المسؤولية المشتركة.
  - Scene pattern: theSVG's provider-neutral AWS/GCP/Azure shapes on the blueprint stage — e.g. autoscaling as a fleet of instance glyphs multiplying under load and draining after; CDN as one origin fanning to edge nodes caching copies; shared responsibility as a responsibility boundary sliding across layers.
  - Prerequisites into existing content: `cl-lb` after router-switch, `cl-cdn` after DNS and packets, `cl-storage` referencing files.
- **Resources:**
  - theSVG — https://github.com/glincker/thesvg — 6,500+ cloud/architecture SVG assets for scene composition
  - Devicon — https://devicon.dev — tool logos (Docker, Terraform, providers) where brand-accurate glyphs aid recognition
- **Acceptance criteria:**
  - [ ] 13 concepts defined with Arabic titles and prerequisite links
  - [ ] Scene sketches reference concrete asset classes from theSVG per diagram
  - [ ] Architecture scenes conform to blueprint house style and camera stage

**Sub-milestone M98.3 — Databases (قواعد البيانات) plan: table-centric scenes**
- **What:** The Databases blueprint: 12–13 concepts whose scenes animate tables, keys, and queries — the module with the least new engine surface and therefore the recommended first build.
- **Tasks:**
  - Define `db-*` concepts: `db-tables` الجداول والصفوف, `db-keys` المفاتيح الأساسية والأجنبية, `db-sql` أساسيات SQL, `db-joins` أنواع الربط, `db-transactions` المعاملات وACID, `db-indexes` الفهارس, `db-normalization` التطبيع, `db-nosql` SQL مقابل NoSQL, `db-replication` النسخ المتماثل, `db-backups` النسخ الاحتياطي, `db-caching` التخزين المؤقت, `db-sharding` التقسيم الأفقي.
  - Scene sketches: joins as two tables' matching rows lighting up and merging (inner vs left visually distinct); transactions as a lock icon guarding a row's changes with COMMIT stamping and ROLLBACK rewinding; indexes as a seek through a B-tree versus a full table scan race; sharding as a giant table splitting into shards routing by key range.
  - Query scenes pair animated SQL text (mono font, syntax colors reusing the Python module's CodeBox primitives) with their effect on the animated table — code and consequence in one frame.
- **Resources:**
  - Devicon — https://devicon.dev — database tool logos where appropriate
- **Acceptance criteria:**
  - [ ] 12 concepts defined with Arabic titles and sketches
  - [ ] Table-scene vocabulary (row highlight, lock, merge, split) specified as reusable primitives
  - [ ] SQL text scenes reuse existing code-editor primitives by plan

**Sub-milestone M98.4 — Shared engine gap analysis**
- **What:** The cross-module engineering assessment: what the animation engine, content pipeline, and QA machinery need before any of the three modules can build — the input the sequencing decision needs.
- **Tasks:**
  - Engine gaps: terminal session player (Linux), cloud-asset composition layer with theSVG (Cloud), table primitives (Databases); estimate each as new-primitive work against the cookbook's existing set.
  - Pipeline gaps: three new module accents, tab/wiring, registries, per-module AI tutor context, and glossary expansions — all already designed to extend (M81/M84/M87 were built for this), verify and document.
  - QA impact: audits (geometry, readability, semantic) must cover new scene types; specify the terminal-scene readability rules (terminal text at native 12px+, narration sync) and cloud-asset bounds rules (large diagrams must still fit the 960x540 stage or use the camera stage's pan affordance honestly).
- **Resources:**
  - xterm.js — https://xtermjs.org — terminal embedding constraints feeding the gap analysis
  - theSVG — https://github.com/glincker/thesvg — asset scale and styling constraints
- **Acceptance criteria:**
  - [ ] Gap list per module with effort estimates for each new primitive
  - [ ] Audit-coverage extensions specified for terminal and diagram scenes
  - [ ] No gap identified that lacks a named owner pattern from the cookbook

**Sub-milestone M98.5 — Sequencing recommendation and roadmap integration**
- **What:** The decision document: which module builds first and why, folded into the platform roadmap (M100) with capacity estimates.
- **Tasks:**
  - Rank by (build cost) × (learner demand signal from beta analytics and survey): recommendation expected to be Databases first (smallest engine gap), Linux second (terminal engine unlocks a distinctive capability), Cloud third (largest asset surface); record the reasoning and the data behind it.
  - Write `docs/expansion/roadmap.md` consolidating M97 + M98 plans into one sequenced pipeline with per-module estimates and the engine work each requires.
  - Update the coming-soon tabs with honest status («قيد التخطيط») once plans merge, so public expectations match reality.
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — sequencing whole modules without overwhelming learners
- **Acceptance criteria:**
  - [ ] Sequencing decision documented with cost and demand evidence
  - [ ] Consolidated expansion roadmap merged into the M100 long-term plan
  - [ ] Coming-soon tabs reflect true planning status bilingually

**Milestone exit gate:** Three complete module blueprints — Linux, Cloud, Databases — with concept lists, scene sketches, asset mappings, and engine gap analysis, plus a documented build-order recommendation integrated into the platform roadmap.

#### Milestone M99 — Open-Source & Community Readiness
**Phase:** G — Content Depth, QA & Launch · **Track:** Growth · **Depends on:** M94, M98

DeepWire Arabic Edition was built by an agent from written laws; it is the kind of project that should survive its author. This milestone prepares the repository and the community machinery for public life: the public/private boundary decision (with the licensed-font problem solved honestly), license choice, contribution guides that encode the platform's precision standards, recruitment of Arabic technical reviewers, and a public roadmap board with a content-contribution workflow. The goal is a project where a stranger's first PR passes CI because the documentation told them exactly what precision means here.

**Sub-milestone M99.1 — Public repository decision and hygiene audit**
- **What:** Decide and prepare exactly what goes public — code and open assets — while secrets and licensed fonts stay out, with the split verified mechanically.
- **Tasks:**
  - Define the boundary: all application code, content (under its license), open-license font fallbacks, scripts, and docs are public; the licensed Mayson/Arsenica font files are never committed — the public build defaults to the open stack (Tajawal, IBM Plex Sans Arabic, Noto Naskh Arabic) with a documented private-build path for licensed fonts via environment-injected assets.
  - Hygiene audit: secret scanning across full git history (AI keys, tokens), `.env.example` with every required variable documented, no personal data in commit history, and a CI check that fails if font binaries or dotfiles with secrets appear in the tree.
  - Verify the open-font swap is real: build and run the entire audit battery with the open stack — layout metrics differ, so the M89 Arabic fitting ladder re-runs against the fallback faces.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — secret-scanning and path-protection workflows
  - Google Fonts — https://fonts.google.com/specimen/Tajawal — the open fallback stack source
- **Acceptance criteria:**
  - [ ] Full history scan clean of secrets and licensed font binaries
  - [ ] Public build runs green end-to-end on the open font stack with audits passing
  - [ ] Private-build path for licensed fonts documented and reproducible

**Sub-milestone M99.2 — License choice and licensing documentation**
- **What:** The legal layer: permissive code licensing with explicit content licensing, written so contributors and users know exactly what they may do.
- **Tasks:**
  - Choose and apply: MIT for code (agent-friendly, minimal friction); CC BY 4.0 for the educational content files (attribution-preserving reuse for teachers); fonts keep their own licenses and are never redistributed by this project.
  - Write `LICENSES.md` mapping the split by directory (code vs `src/content` vs assets vs fonts), with a header-comment convention for content files.
  - Add a license check script to CI: every content file carries the content license header, every source directory is covered by one of the two licenses, third-party assets carry upstream license files.
- **Resources:**
  - Licensing texts are standard (MIT, CC BY 4.0) — reproduce them verbatim from their canonical sources; no third-party summary links
- **Acceptance criteria:**
  - [ ] LICENSE and LICENSES.md present with the directory-level mapping
  - [ ] CI license check green (headers present, no orphan files)
  - [ ] Third-party asset licenses attributed in-tree

**Sub-milestone M99.3 — Contribution guides and templates**
- **What:** Contribution infrastructure that transmits the quality bar: bilingual guides, issue templates keyed to the platform's failure-mode taxonomy, and PR checklists wired to the CI gates.
- **Tasks:**
  - `CONTRIBUTING.md` (AR + EN): dev setup, the commit convention from M01, the PR checklist (lint, audits, e2e all green locally), content contributions routed through `docs/content-authoring.md` and linguistic review.
  - Issue templates: bug report (auto-including the QA matrix environment fields from M93), content errata (cites authoritative source, per M96.3), animation-precision report with the Three Historic Failure Modes as selectable categories, and concept/module proposal.
  - PR template requiring: which gate proves this change, which audit reports were re-run, and — for content — reviewer sign-off per the M86 protocol.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — template wiring and required checks on PRs
- **Acceptance criteria:**
  - [ ] Guides bilingual, accurate, and matching the actual CI gates
  - [ ] All four issue templates live with correct default fields
  - [ ] A sample external-style PR (prepared anonymously) passes the documented workflow end-to-end

**Sub-milestone M99.4 — Arabic technical reviewers recruitment**
- **What:** The human quality engine: a small bench of Arabic-speaking technical reviewers who can run the M86 protocol on community contributions.
- **Tasks:**
  - Recruit 3–5 reviewers from Arabic CS departments and technical communities; criteria: native Arabic, domain knowledge in at least one module area, willingness to follow the written protocol.
  - Write `docs/reviews/reviewer-guide.md` distilling the M86 rubric and M87 glossary workflow into a 30-minute onboarding; each new reviewer completes a calibration exercise (review a seeded concept with planted issues; must catch all severity-1 plants).
  - Recognition: a «المراجعون» (reviewers) page crediting the bench, reviewer badges in community channels, and named credit in release notes they reviewed.
- **Resources:**
  - MDN in Arabic — https://developer.mozilla.org/ar/ — shared reference point for reviewer calibration
- **Acceptance criteria:**
  - [ ] 3–5 reviewers onboarded and calibrated (100% severity-1 plant detection)
  - [ ] Reviewer guide complete and proven by the calibration exercise
  - [ ] Reviewers page live with consent-based credits

**Sub-milestone M99.5 — Public roadmap and contribution workflow**
- **What:** The community's forward view: a public roadmap board, a governance-light decision process, and the code of conduct that makes an Arabic technical community safe.
- **Tasks:**
  - Publish the roadmap board (GitHub Projects) mirroring M100's plan: Now / Next / Later columns with the M97/M98 expansion pipeline visible; maintain a `ROADMAP.md` snapshot for non-GitHub readers.
  - Document the contribution lifecycle: proposal issue → triage → planning doc (M97 format) → scheduled build → review gates → release; make clear that animation and content work follows the platform's audits, no exceptions for external PRs.
  - Adopt a code of conduct (`Contributor Covenant`, Arabic + English) with a private reporting path and named maintainers responsible for enforcement.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — board automation and status syncing
- **Acceptance criteria:**
  - [ ] Roadmap board and ROADMAP.md published and synchronized
  - [ ] Contribution lifecycle documented from proposal to release
  - [ ] Code of conduct live bilingually with a working report path

**Milestone exit gate:** Repository publishable — secrets and licensed fonts provably excluded, licenses applied and CI-checked, bilingual contribution guides and templates live, reviewer bench calibrated, and the public roadmap with code of conduct in place.

#### Milestone M100 — v1.0 Launch & Long-Term Roadmap
**Phase:** G — Content Depth, QA & Launch · **Track:** Growth · **Depends on:** M81–M99

Everything converges here. This milestone cuts the v1.0.0 release on evidence — every audit green, beta resolved, docs certified — executes the launch communications in Arabic-first channels with real scene imagery, switches on the success metrics, and publishes the long-term roadmap that makes DeepWire a living platform rather than a finished artifact. It closes with the versioning and maintenance policy that lets any future agent or maintainer pick the project up cold — the same property the documentation kit proved in M94, now extended to the project's public life.

**Sub-milestone M100.1 — Launch checklist and release cut**
- **What:** The final gate before the world arrives: an evidence-linked checklist where every item cites its proof artifact, then the tagged release itself.
- **Tasks:**
  - Verify and link: CI green on main; geometry, readability, and semantic audit baselines at 0 violations (M88–M90); accessibility conformance and reduced-motion storyboards (M92); QA matrix closed with no P1/P2 (M93); beta closure report signed (M96); docs certified by cold-start run (M94); rollback rehearsed (M85); OG images, sitemap, and JSON-LD verified live (M84).
  - One-week feature freeze before the cut; final maintainer ritual — a manual walkthrough of all 45 concepts in both languages and themes, because the last human pass is a gate, not a formality.
  - Cut `v1.0.0`: tag, `CHANGELOG.md` release notes in Arabic and English, production deploy, post-deploy smoke suite against the live domain.
- **Resources:**
  - Vercel — https://vercel.com — production promotion and rollback readiness
  - Lighthouse CI — https://github.com/GoogleChrome/lighthouse-ci — final production verification run
- **Acceptance criteria:**
  - [ ] Checklist green with evidence links for every item
  - [ ] Full 45-concept bilingual walkthrough completed and logged
  - [ ] `v1.0.0` tagged, deployed, and smoke-verified in production

**Sub-milestone M100.2 — Launch communications plan**
- **What:** The announcement that does what the platform does: teaches in 30 seconds — using the platform's own precise animations as the marketing.
- **Tasks:**
  - Prepare assets: three short screen captures from real scenes (the Unimate pick-and-place cell, the TCP handshake with seq/ack, the DNS resolution chain) captioned in Arabic, plus one 60-second narrated demo video script (Arabic voice, English subtitles).
  - Publish the launch post Arabic-first (with English version): what the platform is, who it is for, all 45 concepts listed by module, and the honest statement that expansion modules are planned; distribute through the beta cohort's communities, Arabic tech channels, and developer showcases.
  - Coordinate timing: announcement goes out only after 48 clean production hours; support channel staffed for the first week with the M96 triage process already running.
- **Resources:**
  - Vercel — https://vercel.com — production stability during traffic spikes
- **Acceptance criteria:**
  - [ ] Launch assets produced from real scenes and reviewed for Arabic quality
  - [ ] Announcement published bilingual with working links to all three modules
  - [ ] Support and triage staffed through the first week

**Sub-milestone M100.3 — Success metrics and review cadence**
- **What:** The numbers that define success — defined before launch so they can be measured from day one, with a review rhythm that turns them into decisions.
- **Tasks:**
  - Commit the metric set and initial targets in `docs/metrics.md`: activation (share of visitors opening at least one concept), module completion rate, quiz first-attempt pass rate (target ≥ 70%), loop-mode replay counts, 7-day return rate, and Lighthouse scores ≥ 95 across categories in production.
  - Instrument verification: consented analytics (M95.4) events map 1:1 to the metric definitions; a weekly automated report aggregates them into a maintainer dashboard.
  - Review cadence: weekly during the first month (with the M96 triage ritual), monthly thereafter; each review ends with explicit decisions (fix, iterate, roadmap change) recorded in the board.
- **Resources:**
  - web-vitals — https://github.com/GoogleChrome/web-vitals — production performance telemetry
  - web.dev Core Web Vitals — https://web.dev/vitals/ — the ≥ 95 Lighthouse and vitals targets
- **Acceptance criteria:**
  - [ ] Metrics defined with targets and mapped to live analytics events
  - [ ] Weekly automated report producing the dashboard without manual work
  - [ ] First month of reviews completed with recorded decisions

**Sub-milestone M100.4 — Long-term roadmap publication**
- **What:** The public commitment to what comes next: the prioritized pipeline from the expansion planning (M97/M98) plus the deeper learning features the community will ask for.
- **Tasks:**
  - Publish the roadmap: Security module first (M97 blueprint), then the M98 sequence (Databases → Linux → Cloud); feature tracks for Arabic voiceovers on step narrations, a spaced-repetition review mode built from the quiz bank (an `SM-2`-style scheduler), and a mobile-app decision gated on PWA install and retention data rather than enthusiasm.
  - For each item: the entry criteria (data or milestone gates), rough effort class, and what learner problem it solves — no feature enters the roadmap without a learner problem attached.
  - Sync the public board (M99.5) with this roadmap; community proposals compete through the same evidence bar.
- **Resources:**
  - NN/g cognitive load — https://www.nngroup.com/articles/minimize-cognitive-load/ — evaluating roadmap features against learner benefit
  - Brilliant — https://brilliant.org — reference for spaced practice and interactive pedagogy patterns
- **Acceptance criteria:**
  - [ ] Roadmap published with entry criteria and effort classes per item
  - [ ] Voiceover and spaced-repetition tracks specified to the level of the M97 blueprint
  - [ ] Public board synchronized with the published roadmap

**Sub-milestone M100.5 — Versioning policy and maintenance mode**
- **What:** The rules of continuation: how the platform versions, how content and code changes ship, and how a future agent inherits the project cold — the closing loop of the whole plan.
- **Tasks:**
  - Versioning policy: semver for the platform — MAJOR breaks the localStorage schema or content model (with written migration), MINOR adds concepts/modules/features, PATCH fixes; content versioning tracked in the changelog per errata protocol (M96.3).
  - Maintenance cadence: monthly full audit re-run (all baselines), dependency updates behind the CI gates, quarterly cold-start documentation verification (M94.5 repeated), and the AGENTS.md ledger rule — no milestone closes without its ledger row.
  - Archive the v1.0 evidence bundle (audit reports, QA matrix, accessibility docs, beta closure) as the baseline all future versions are compared against — the precision era's receipts.
- **Resources:**
  - GitHub Actions — https://github.com/features/actions — scheduled audit runs and release automation
  - Vercel — https://vercel.com — deployment history as the operational record
- **Acceptance criteria:**
  - [ ] Versioning and migration policy documented with worked examples
  - [ ] Monthly audit schedule live and enforcing all baselines
  - [ ] v1.0 evidence bundle archived and linked from AGENTS.md

**Milestone exit gate:** v1.0.0 live publicly on all evidence gates green, launch communications shipped Arabic-first, success metrics instrumented and reporting, the long-term roadmap published, and the versioning/maintenance policy in force — the platform is launched and continuously maintainable.

## Part 8 — Quality Gates, Audit Protocols & Risk Register

### 8.1 The audit suite (deterministic, CI-gated)

1. **Bounds audit** (Playwright, headless): for every concept, at first + last guided step, assert every visible SVG element's `getBoundingClientRect()` lies inside the stage rect with 2px tolerance. Exit: **0 violations**. The reference platform achieved 0 across all 45 concepts — twice, in EN and AR.
2. **Text-overlap audit**: pairwise intersection of text-node bounding boxes > 5×5px fails. Exit: **0 violations**, both languages (Arabic strings are ~20% wider — always test Arabic).
3. **Semantic-motion audit** (human/agent review, documented): every ambient scene ships an element→meaning map; elements without meanings are deleted. This encodes the "dots flowing in the air" complaint into process.
4. **Label readability audit**: automated font-size/contrast checks plus the named "Unimate 1961 test" — a person (or VLM) must read the hardest label comfortably at 100% zoom.
5. **Camera audit**: programmatic assertions that wheel/right-drag/buttons/reset all mutate the layer transform, and that `touch-action` allows page scroll.
6. **Static gates**: `tsc --noEmit` clean · `eslint` clean · zero console errors on module walks · axe-core 0 critical · Lighthouse budgets (LCP < 2.5s, CLS < 0.1, INP < 200ms) · mobile 390px no horizontal overflow.

### 8.2 Release gates

A module ships only when: all its concept milestones' sub-milestone checkboxes are green; the audit suite is 0-violation in AR+EN, Paper+Terminal, desktop+390px; quizzes pass their banks; AI tutor answers fluently in MSA with Latin terms preserved; and a full-module walk shows zero console errors.

### 8.3 Risk register

| # | Risk | Likelihood | Impact | Mitigation (milestone) |
|---|---|---|---|---|
| 1 | Mayson/Arsenica licensing blocked | Medium | Delays typography | Open-license fallback stack wired as a token-level swap (M03) |
| 2 | SMIL regressions resurface | Medium | Visual defects | The five SMIL laws + time-series DOM sampling in audits (M09, M15, M88) |
| 3 | Arabic text overlaps return | Medium | Readability defects | Deterministic overlap audit in AR every PR (M15, M88) |
| 4 | Scope creep before 45 concepts done | High | Project stalls | Phase ordering; M97–M98 are *planning-only* until Phase G completes |
| 5 | LLM adapter costs/limits | Medium | Tutor degradation | Provider-agnostic adapter + cached concept context + graceful errors (M76) |
| 6 | Pyodide weight hurts mobile | Medium | Playground unusable | Lazy load + simulated-REPL fallback + run timeout (M79) |
| 7 | Agent-session memory loss | High | Duplicated/conflicting work | AGENTS.md ledger + conventional commits + this plan's fixed milestone IDs (M01, M94) |
| 8 | Performance decay as scenes grow | Medium | Frame drops | Budgets in CI + lazy mounting + bundle analysis (M91) |
| 9 | Terminology drift across modules | Medium | Confused learners | Glossary enforcement lint (M29, M87) |
| 10 | Camera/orbit conflicts with page gestures | Low | Mobile scroll broken | `touch-action: pan-y` + native non-passive listeners + mobile e2e (M10, M24, M93) |

---

## Part 9 — Appendices

### Appendix A — The concept ID registry (45 concepts, canonical)

The executing agent MUST use these exact IDs and Arabic titles — the milestones, registries, deep links, and quizzes all key off them.

**Module: networking (الشبكات) — 15 concepts, 5 phases**
Phase 1 الأساسيات: `ip-address` عنوان IP · `dns` نظام أسماء النطاقات DNS · `ports` المنافذ · `mac-address` عنوان MAC · `packets` الحزم
Phase 2 العناوين والبنية: `nat` · `dhcp` · `osi` نموذج OSI · `subnetting` تقسيم الشبكات · `router-switch` الموجِّه مقابل المبدِّل
Phase 3 النقل والويب: `tcp-udp` · `http-https` · `tls` · `firewall` جدار الحماية · `vpn` الشبكة الافتراضية الخاصة

**Module: robotics (الروبوتات) — 15 concepts, 3 phases** (from Prof. Ronny Hartanto's Autonomous Robotics lecture)
Phase 1 الجذور: `rb-origins` ما هو الروبوت؟ · `rb-laws` القوانين الثلاثة · `rb-industrial` الروبوت الصناعي (Unimate) · `rb-timeline` ستة عقود · `rb-service` روبوتات الخدمة
Phase 2 الحلقة: `rb-questions` الأسئلة الثلاثة · `rb-see-think-act` ارَ–فكّر–تحرَّك · `rb-perception` الإدراك · `rb-localization` تحديد الموقع · `rb-cognition` الإدراك العالي والتخطيط
Phase 3 الأنظمة الموزعة: `rb-middleware` الوسيط · `rb-distributed` الأنظمة الموزعة · `rb-transparency` الشفافية · `rb-scaling` قابلية التوسع · `rb-architectures` DOS/NOS والعميل–الخادم

**Module: python (بايثون) — 15 concepts, 4 phases**
Phase 1 الأساسيات: `py-variables` المتغيرات · `py-types` الأنواع · `py-operators` العمليات
Phase 2 التحكم: `py-conditions` الشروط · `py-loops` الحلقات · `py-functions` الدوال
Phase 3 هياكل البيانات: `py-lists` القوائم · `py-dicts` القواميس · `py-sets` المجموعات · `py-tuples` الصفوف
Phase 4 المتقدم: `py-oop` الكائنات · `py-modules` الوحدات · `py-files` الملفات · `py-exceptions` الاستثناءات · `py-libraries` المكتبات

### Appendix B — Arabic technical glossary seed

Policy: first mention = Arabic gloss + Latin in parentheses; thereafter either. Consistency is enforced by lint (M87). Seed terms (extend, never synonym-split):

| Latin | Arabic (canonical) |
|---|---|
| packet | الحزمة |
| IP address | عنوان الـIP |
| subnet mask | قناع الشبكة الفرعية |
| router | الموجِّه |
| switch | المبدِّل |
| port | المنفذ |
| handshake | المصافحة |
| sequence number | رقم التسلسل |
| acknowledgment | الإشعار بالاستلام |
| retransmission | إعادة الإرسال |
| encryption | التشفير |
| tunnel | النفق |
| firewall | جدار الحماية |
| lease (DHCP) | عقد الإيجار |
| resolution (DNS) | الاستعلام / الترجمة |
| sensor | المستشعر |
| actuator | المشغِّل |
| perception | الإدراك الحسّي |
| localization | تحديد الموقع |
| cognition | الإدراك العالي |
| middleware | الوسيط |
| transparency | الشفافية |
| scalability | قابلية التوسع |
| client–server | العميل–الخادم |
| variable | المتغير |
| data type | نوع البيانات |
| loop | الحلقة |
| function | الدالة |
| dictionary | القاموس |
| set | المجموعة |
| tuple | الصفّ |
| class | الصنف |
| object | الكائن |
| inheritance | الوراثة |
| exception | الاستثناء |
| module | الوحدة |
| library | المكتبة |
| file handling | التعامل مع الملفات |

### Appendix C — Canonical code patterns

**C.1 The per-glyph SVG font chain (labels mixing Arabic + Latin tokens):**
```css
svg text {
  font-family: "JetBrains Mono", "Mayson Arabic", sans-serif;
  /* Latin protocol tokens render mono; Arabic glyphs fall through to Mayson */
  direction: ltr; /* scene content stays LTR; Arabic TEXT inside is shaped correctly */
}
```

**C.2 The camera wheel-zoom anchor (native listener, non-passive):**
```ts
const el = stageRef.current;
el.addEventListener("wheel", (e) => {
  e.preventDefault();
  const p = { x: e.offsetX, y: e.offsetY };          // cursor
  const z2 = clamp(zoom * (e.deltaY < 0 ? 1.12 : 0.89), 1, 4.5);
  // anchored zoom: t' = p − (p − t) · z2/zoom, with transform-origin: 0 0
  setPan({ x: p.x - (p.x - pan.x) * (z2 / zoom),
           y: p.y - (p.y - pan.y) * (z2 / zoom) });
  setZoom(z2);
}, { passive: false });
```

**C.3 The SMIL flow dot (negative-delay staggering, clamped windows):**
```tsx
<circle r="3" fill="var(--accent)">
  <animateMotion dur="9s" repeatCount="indefinite" path={wirePath}
    begin={`${-i * 0.9}s`} />
  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.9;1"
    dur="9s" repeatCount="indefinite" begin={`${-i * 0.9}s`} />
</circle>
```

**C.4 The FK joint chain (nested rotate, shared dur, static bearing above):**
```tsx
<g transform={`translate(${shoulderX},${shoulderY})`}>
  <animateTransform attributeName="transform" type="rotate" additive="sum"
    values="0;−28;−28;12;12;0" dur="7.5s" repeatCount="indefinite" />
  <rect x="0" y="-5" width={L1} height="10" rx="5" />      {/* upper arm rotates… */}
  <g transform={`translate(${L1},0)`}>                      {/* …elbow at its tip */}
    <animateTransform attributeName="transform" type="rotate" additive="sum"
      values="0;75;75;39;39;0" dur="7.5s" repeatCount="indefinite" />
    <rect x="0" y="-4" width={L2} height="8" rx="4" />      {/* forearm */}
    {/* payload renders here → rides the chain */}
  </g>
  <Bearing n={1} />  {/* static revolute bearing drawn AFTER/above links */}
</g>
```

**C.5 Memoized localized steps (the infinite-loop crash lesson):**
```ts
// UNMEMOIZED arrays change identity each render → player's render-time
// reset re-runs → setState in render → infinite loop. Memoize. Always.
const steps = useMemo(
  () => localizedSteps(moduleId, conceptId, lang),
  [moduleId, conceptId, lang]
);
```

### Appendix D — The agent feeding protocol (how to run this plan)

1. **Session bootstrap:** every work session begins by reading `AGENTS.md` (the progress ledger) and this plan's milestone list for the next incomplete milestone. Do not skip ahead; dependencies are real.
2. **One sub-milestone = one commit minimum**, message format `feat(scope): M{NN}.{k} — summary`.
3. **Resources discipline:** the "Resources" block of each sub-milestone lists vetted links (Part 5). Before adopting any dependency, read its docs page for the exact API — never guess an API from memory. If documentation and this plan disagree, documentation wins for APIs; this plan wins for product decisions.
4. **When blocked** (a library is dead, a license is unclear, a milestone assumption is false): record the blocker in AGENTS.md, choose the documented fallback (every risky choice has one — font licensing, Pyodide weight, LLM provider), and continue. Never stall silently.
5. **After every milestone:** check every acceptance box honestly, update the ledger, run `npm run audit` if animation files changed. A milestone with unchecked boxes is not done; a "done" milestone that fails its audit next week was never done.
6. **Precision always wins over speed.** That single preference, applied 500 times, is the difference between this platform and every other "educational animation" site on the internet.
