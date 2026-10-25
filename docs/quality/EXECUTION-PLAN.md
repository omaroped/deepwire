# DeepWire عربي — Quality Execution Plan (Q-track)

**Read first:** `docs/AGENT-RULES.md` (binding) · **Evidence for every item:** `docs/quality/AUDIT.md`
**Goal:** raise the visible quality of DeepWire ~10× and make it cheap to add many new courses (books, YouTube series) without repeating hand work.

---

## How to run this plan

1. **This Q-track takes priority over `docs/archive/plan/DEEPWIRE-1000.md`.** Finish Q-phases in order; you may interleave tasks inside a phase if they touch disjoint files. The 1,000-step plan resumes only as re-sequenced in Q10.
2. **One task = one branch/PR (or one commit on main if solo) = one evidence entry.** Commit subject: `Q3.4: SceneText primitive with per-string direction` (short, plain, ≤ 72 chars; details in the body).
3. **Evidence = screenshots + commands.** Every task that changes pixels attaches a contact sheet: **AR + EN × 390 px + 1440 px** (and terminal theme for color work). Store under `docs/evidence/Q<id>/` (PNG, max 1600 px wide, compressed), and link it in `docs/plan/Q-PROGRESS.md`.
4. **Visual Inspection Division of Labor:** If the implementation agent lacks multimodal vision capabilities to inspect screenshots directly, it must generate the contact sheets into `docs/evidence/Q<id>/`, push them, and request visual inspection from Antigravity IDE (the inspection agent). The inspection agent will analyze the rendered images at 390px and 1440px across AR/EN, document any visual defects or overlaps, and push the inspection report to GitHub for the implementation agent to fix.
5. **Status vocabulary:** `TODO · DOING · DONE (evidence link) · BLOCKED (why) · NEEDS-OMAR (question)`. Never mark DONE without the "Done when" checks passing *and* the screenshots reviewed by looking at them (either directly or via the inspection agent).
6. **Time budget is not a constraint; correctness is.** Small steps, frequent verification, no batching of unrelated fixes.
7. If a task reveals a bigger structural problem, **stop, write it up in `docs/plan/Q-DISCOVERED.md`, propose a task**, then continue with the current one.

---

## Q0 — Reset focus (do first, small)

| ID | Task | Done when |
|---|---|---|
| Q0.1 | Create `docs/plan/Q-PROGRESS.md` (table: ID · status · evidence · commit) and `Q-DISCOVERED.md`. Link both from `AGENTS.md` top. | Files exist; AGENTS.md top says "Q-track first" |
| Q0.2 | Merge the rulebook: put `docs/AGENT-RULES.md` into repo; make `AGENTS.md` a short index that points to it; reduce `CLAUDE.md` and `.cursorrules` to 3 lines each pointing to `AGENTS.md` (keep the git-author policy in ONE place). | One source of truth; no duplicated policy text |
| Q0.3 | Freeze list: mark W2 leftovers, W4, W6, W9, W10, W11 and all legal/ops/monitoring/runbook steps as `FROZEN (Q-track)` in `DEEPWIRE-1000.md` header. | Header note + list of frozen ranges |
| Q0.4 | Split gates: `gates:commit` (< 60 s: typecheck, lint, unit, smil scan) for pre-commit; move the rest to `gates:ci`. Pre-push runs `gates:commit` only. | `time bun run gates:commit` < 60 s on a laptop-class machine; CI runs the full set |
| Q0.5 | Docs budget: create `docs/README.md` index; move `docs/legal`, `docs/ops`, `docs/drills.md`, retros, and run receipts into `docs/archive/` (no deletion). | Top-level `docs/` has ≤ 15 entries; nothing lost |
| Q0.6 | Commit style: add `.gitmessage` template (Conventional Commit, ≤ 72-char subject, body = what/why/evidence) and a commit-msg hook that rejects subjects > 72 chars. | Hook active; README mentions it |

---

## Q1 — Quick wins learners see immediately (1–2 days)

| ID | Task | Done when |
|---|---|---|
| Q1.1 | **Pause control rewrite** (`pause-control.tsx`): move state into the settings store (no direct localStorage writes); a `MutationObserver` (or a `useScenePause` hook in `Scene`) pauses SMIL on newly mounted SVGs; wrap app in `<MotionConfig reducedMotion={paused || prefersReduced ? "always" : "never"}>`; CSS consumes `[data-paused="true"]` to stop CSS animations/transitions; shortcut ignored when focus is in `input, textarea, select, [contenteditable], .monaco-editor`; use a lucide icon; localized aria-label; place it inside the header/player controls, not `position: fixed`. | Playwright test: toggle → open a new concept → no SMIL time advance, no framer transform change over 1 s; typing "p" in feedback textarea does not toggle; no overlap with close button at 390 px (screenshot) |
| Q1.2 | EN leak: module chip in `concept-overlay.tsx:173,220` uses a localized module title. Add `title: {ar,en}` to module records. | EN screenshots show "Robotics"; grep finds no Arabic-only module title field |
| Q1.3 | Terms banner: single-language by current `lang`; compact bar that never overlaps player controls (reserve space or dock above footer); FABs hide while it shows. | AR/EN × 390/1440 screenshots: controls fully visible |
| Q1.4 | Touch-aware camera hint: detect `(pointer: coarse)`; strings "اسحب بإصبعين للتحريك · قرّب بإصبعين" / "Drag with two fingers · pinch to zoom" (or hide the hint on touch if pan/zoom is not supported by touch — then implement pinch/drag first). | Hint matches device; screenshot at 390 px |
| Q1.5 | RTL collision: camera toolbar vs DWG title block. Define **scene safe zones** (top caption strip, bottom-start title block, bottom-end toolbar) and keep the toolbar in a zone the scene never uses in either direction (e.g. outside the stage, in the frame bar). | AR + EN screenshots on 5 scenes: nothing under the toolbar |
| Q1.6 | Fix the measured defects: `rb-origins` s3 (EN clipping; robot glyph under THINK card), `py-lists` s3 AR (caption vs `append("سكر")`), `ports` s5 (port numbers on arrows), `dr-sky-conditions` s5 EN (`PLA` label vs caption). Fix by layout, not by 2-px nudges. | Q2 detector (or manual bbox check) reports 0 for these states in AR+EN; screenshots |
| Q1.7 | Header: at ≥ 1024 px nav items never wrap (use `whitespace-nowrap`, compact labels, or overflow "More" menu); search placeholder not truncated in AR. Test with a **fake 5th and 6th course** injected. | Screenshots at 1024/1280/1440 AR+EN with 6 courses: single-line nav |
| Q1.8 | Remove template leftovers: delete `src/app/api/route.ts` ("Hello, world!"); rename package to `deepwire`; gate `/glyph-ruler` and `/audit` behind `AUDIT_TOKEN` or exclude from production builds; remove committed `.env` (`git rm --cached .env`). | `curl /api` → 404 in prod build; `git ls-files .env` empty |
| Q1.9 | Tutor prompt diet: stop sending `LEDGER_SNAPSHOT` (41 KB engineering laws) to `/api/explain`; send concept content + glossary + current step + a short pedagogy/voice prompt (≤ 2 KB). | Request payload size logged ≤ 12 KB; 5 sample questions AR/EN answered correctly (evidence file) |
| Q1.10 | Content fix: `dr-battery` "60 to 80 hours" → mark `NEEDS-OMAR` with the source line, propose "minutes" or remove the fact; do not guess. | Flag raised; fact hidden or corrected after Omar answers |

---

## Q2 — Truth tooling: make the gates see what a learner sees

The existing audit is the right idea; extend it so it can fail on the defects in the audit report. **Every new detector must first be proven on a known-bad fixture (must-fail) and then on the real bug before it counts.**

| ID | Task | Done when |
|---|---|---|
| Q2.1 | **Contact-sheet tool** `bun run review:sheet <concept|all> [--lang ar,en] [--vp 390,1440]` → one PNG grid per concept (5 steps × 2 langs × 2 viewports) + an HTML index. This is the human and agent review surface for every visual PR. | Sheet generated for 3 concepts; linked in Q-PROGRESS |
| Q2.2 | Detector: **foreignObject / text-box clipping** (content scroll size > box size). | Fails on current `rb-origins` s3 EN; passes after Q1.6 |
| Q2.3 | Detector: **shape occlusion of labeled glyphs** — for elements tagged `data-dw-key="true"` (robot, device, packet), sample `elementsFromPoint` at 9 points of their bbox; fail if > 30% covered by a later sibling that is not tagged as an intended overlay. | Fails on robot-under-THINK-card fixture |
| Q2.4 | Detector: **chrome over scene** — toolbar/hint/FAB/banner rects vs scene content rects in both directions. | Fails on current AR DWG/toolbar collision |
| Q2.5 | Detector: **effective text size at 390 px and 1440 px** (font-size × CTM scale), threshold 12 px body / 14 px titles for scene text after Q4; ratchet from today's baseline. | Report lists today's 540 desktop states; ratchet file committed |
| Q2.6 | Detector: **bidi & font sanity** — for every scene text node: if it contains Arabic letters, computed `direction` must be `rtl` and computed font must be an Arabic family; Latin prose must not be monospace unless the node is a `Code` token. | Fails on today's `.svg-lbl`; passes after Q3 |
| Q2.7 | Detector: **text-on-text overlap** at both viewports (port the audit script from `01-…AUDIT.md §6`, 20% threshold). | Reproduces the 4 known states |
| Q2.8 | Wire Q2.2–Q2.7 into CI as one `visual-truth` job with sharding; publish contact sheets as CI artifacts for every PR touching `src/components/animations/**`. | CI job green on main after Q3/Q4; red on a seeded regression |
| Q2.9 | Evidence rule enforcement: PR template section "Screenshots (AR/EN × 390/1440)" required when `src/components/**` changes; CI fails if the section is empty. | Template + check live |

---

## Q3 — Scene text and bidi system (root cause a)

| ID | Task | Done when |
|---|---|---|
| Q3.1 | **Type roles & scale tokens** in `src/components/animations/typography.ts`: `sceneTitle`, `heading`, `body`, `caption`, `chip`, `code`, `numeric`; sizes in scene units chosen so they render ≥ 12 px at the *phone* composition (Q4). Replace magic numbers gradually (Q3.6). | Tokens exported + documented with a specimen page |
| Q3.2 | **Font by role, not globally**: prose/headings → `--font-arabic` for AR text, `--font-latin` for EN; code/protocol/numeric tokens → `--font-mono-latin`. Remove the mono-first stack from `.svg-lbl`. | Q2.6 passes on 5 pilot scenes |
| Q3.3 | **Per-string direction**: helper `textDir(s)` = first strong char (Arabic → rtl, Latin → ltr); `SceneText` sets `direction` + `unicode-bidi: isolate` per node; geometry stays LTR. | Punctuation at correct end in AR note (rb-origins s3 screenshot) |
| Q3.4 | **`SceneText` primitive** replaces `Lbl`: props `role`, `align: "start" | "center" | "end"` in *logical* terms, resolved to `text-anchor` using the string's direction; supports `maxWidth` (wrap) and `fit="shrink"` with a floor. | Unit tests for anchor mapping (AR start = right, EN start = left) |
| Q3.5 | **`Code` primitive** for tokens (`append("سكر")`, `192.168.1.10`, `SYN`) — always LTR isolated, mono font, inside Arabic sentences via `<tspan>` isolation. | Mixed sentence renders correctly in AR screenshots |
| Q3.6 | Migrate primitives: `Chip` (measure with `getComputedTextLength`, no char-count heuristic), `Note` (RTL-aware title/lines; logical padding), `foreignObject` blocks → `SceneParagraph` with `dir` and role font. | No `label.length *` width heuristics remain (`grep`) |
| Q3.7 | Migrate scenes **module by module** (networking → robotics → python → drones), one PR per module, contact sheets attached. | Q2.6 green for the module; before/after sheet |
| Q3.8 | Ambient loops: same migration for `ambText` captions. | Q2.6 green on loops |

---

## Q4 — Layout system and the phone (root causes b and c)

| ID | Task | Done when |
|---|---|---|
| Q4.1 | **Decision record (ADR)**: phone strategy. Recommended: *focus mode* — on narrow screens the scene renders a portrait composition (e.g. 540×960) or the camera frames the active region at ≥ 1.0 effective scale, while step narration moves to HTML below the stage. Show Omar two prototypes (`NEEDS-OMAR`). | ADR + 2 prototype screenshots at 390 px |
| Q4.2 | **Layout primitives** (`src/components/animations/layout/`): `Box` (measured content + padding), `Row`/`Column`/`Grid` with gap and logical alignment, `Slot` (named safe zones: caption strip, title block, toolbar zone), `Anchor` (attach label to a shape edge with automatic side choice). All measure text after fonts load (reuse the `Note` measurement approach). | Specimen scene rendering all primitives AR/EN at both viewports |
| Q4.3 | **Grow-aware cards**: `Note`/`Card` report their measured height; siblings positioned by layout, not fixed `y`. | rb-origins s3 definition + pillars reflow with no collision in AR/EN |
| Q4.4 | **Layering contract**: scene elements declare `layer` (`backdrop`, `wire`, `node`, `card`, `mover`, `label`, `overlay`); render order derived from layer, not JSX order. | Q2.3 green on 10 scenes |
| Q4.5 | **Dev overlay**: `?debug=layout` draws bboxes, safe zones and collision warnings in red during development. | Screenshot in PR |
| Q4.6 | Implement the phone composition from Q4.1 for the shared stage (`camera-stage.tsx`, `terminal-frame.tsx`): toolbar outside the scene, narration below, hint touch-aware, title wraps to 2 lines instead of truncating. | 390 px sheets for 10 concepts: all scene text ≥ 12 px effective |
| Q4.7 | Migrate scenes to layout primitives **worst-first** (use Q2 reports to rank), one concept per PR. | Q2 detectors green for that concept at both viewports and both langs |
| Q4.8 | Raise desktop floor: no scene text < 12 px effective at 1440 px (titles ≥ 16). Update the ratchet to zero. | Q2.5 reports 0/620 |

---

## Q5 — One i18n system and locale routing

| ID | Task | Done when |
|---|---|---|
| Q5.1 | ADR: single i18n model — typed message catalogs per namespace (`ui`, `course/<id>`, `concept/<id>`), AR source of truth, EN mirror, ICU-style interpolation; **no string literals in components** (lint rule). | ADR approved |
| Q5.2 | Type labels end-to-end: each scene exports `type Labels = typeof LABELS_AR`; registry typed with generics — delete all `as unknown as` label casts. Missing key = compile error. | `grep -c "as unknown as" src` ≤ 10 (justified ones listed) |
| Q5.3 | Move inline `lang === "ar" ? …` ternaries (55) and `ambText` strings into catalogs. | Custom lint rule `no-inline-bilingual` passes |
| Q5.4 | Lint rule: fail on Arabic-script literals in `.tsx` outside catalogs/content (allowlist file). | 105 → 0 files (allowlist ≤ 5) |
| Q5.5 | **Locale in the URL**: `/ar/...` and `/en/...` (Next App Router `[locale]` segment), `<html lang dir>` server-rendered per locale, `hreflang` alternates, localized metadata/OG. Keep old `?m=&c=` links working via redirect. | View-source of `/en/...` shows `lang="en" dir="ltr"` and English title |
| Q5.6 | **Real routes** for learning surfaces: `/[locale]/[course]/[concept]?step=n` rendered by the App Router (server components for shell/brief, client island for the player). Remove the query-string SPA router in `page.tsx`. | Back/forward, deep links, SSG for all concepts; Lighthouse SEO ≥ 95 on EN and AR |
| Q5.7 | Bilingual QA sweep with contact sheets: every string fits in both languages (AR is often shorter but taller; EN often longer). | Sheets attached per course |

---

## Q6 — Motion system and accessibility

| ID | Task | Done when |
|---|---|---|
| Q6.1 | **Motion tokens** `src/components/animations/motion.ts`: durations (`fast 0.18`, `base 0.4`, `slow 0.8`), easings (`standard [0.16,1,0.3,1]`, `enter`, `exit`), stagger, entrance presets. Replace 45× `EASE` / 44× `INTRO`. | `grep "const EASE ="` returns 0 in scenes |
| Q6.2 | `prefers-reduced-motion`: `<MotionConfig reducedMotion="user">` at the overlay root; SMIL paused via `pauseAnimations()` and a static composed frame; guided steps still convey meaning with fades only. | Playwright with `reducedMotion: "reduce"`: no transform animation; SMIL time frozen |
| Q6.3 | Motion review checklist per scene (purpose, one focal movement at a time, timing tied to narration, no competing loops) — apply to 10 flagship scenes with before/after video (short webm). | Checklist file + videos |
| Q6.4 | Keyboard & focus: all overlay controls reachable, visible focus in RTL, no single-key global shortcuts without a setting to disable them. | axe-core run: 0 serious/critical on home + overlay + lab (AR/EN) |
| Q6.5 | Contrast: finish the `ink-3` replacement in data-bearing text; verify both themes. | Q2 contrast gate 0 findings |

---

## Q7 — Course platform: add courses as data, not code

This is what makes "give the agent a new book / YouTube course" cheap and repeatable.

| ID | Task | Done when |
|---|---|---|
| Q7.1 | ADR: **course package** layout `courses/<courseId>/` → `course.yaml` (id, titles AR/EN, accent tokens light/dark, icon, phases, order, status), `concepts/<conceptId>/{content.ar.md, content.en.md, meta.yaml, quiz.yaml, scene.yaml | scene.tsx}`, `sources/` (citations). Schema in zod; validation CLI. | ADR + schema + validator with fixtures |
| Q7.2 | **Generated registry**: one build step reads `courses/**` and emits the course list, concept manifest, lazy loaders, search index and sitemap. Delete `registry.tsx`/`lazy-registry.tsx` duplication (eager audit registry becomes generated too). | Adding a course folder requires **zero** edits in `src/` |
| Q7.3 | Remove hard-coded module ids: `ModuleId` becomes `string` validated against the generated list; accent colors emitted as CSS variables from `course.yaml`. | `grep '"drones"' src` only in generated files |
| Q7.4 | Migrate the four existing courses into packages (script-assisted, byte-for-byte content parity test). | Parity test green; site identical in sheets |
| Q7.5 | **Scene archetype library** (layout-safe, bidi-safe, phone-ready by construction), driven by `scene.yaml`: `flow` (A→B→C with packets), `layers` (OSI-style stack), `timeline`, `compare` (A vs B), `anatomy` (labeled diagram with callouts), `state-machine`, `sequence` (handshake/message ladder), `code-trace` (Python state), `formula` (inputs → result, e.g. flight time), `map/network`. Each archetype: 5-step choreography, captions, safe zones, AR/EN tests. | 10 archetypes each with a demo concept and green Q2 detectors |
| Q7.6 | Rule: a new concept uses an archetype unless an ADR-lite note explains why bespoke code is needed. | Checklist in `new:concept` |
| Q7.7 | **Ingestion pipeline** `bun run ingest <source>` → `sources/<id>/` (raw transcript/book pages kept outside git or in LFS) → outline → concept map (Omar approves: `NEEDS-OMAR`) → content drafts with **structured citations** (`{source, page|timestamp, quote}`) → plausibility checks on numbers (units, ranges, known constants) → SME review sheet → scene specs → contact sheets. | Run end-to-end on one YouTube lesson; every numeric fact has a citation row |
| Q7.8 | **Numeric plausibility checker**: flags values outside physical ranges per unit (e.g. battery-only flight > 5 h, voltages per cell ≠ 3.0–4.35 V, speeds, percentages > 100). Blocks publish until SME clears. | Flags the "60–80 hours" line in a fixture |
| Q7.9 | Update `docs/adding-a-course.md` (one page) — the only guide an agent needs to add a course. | A dry-run adds a sample course in < 30 min of agent time |

---

## Q8 — Code health

| ID | Task | Done when |
|---|---|---|
| Q8.1 | Re-enable lint rules: `exhaustive-deps`, `no-unused-vars`, `no-explicit-any`, `no-console` (allow `warn/error` in API), `no-empty`, `prefer-const`, `no-unreachable`, `no-fallthrough`, `ban-ts-comment`; set `noImplicitAny: true`. Fix the 111 findings. | `bun run lint` 0 errors 0 warnings with the stricter config |
| Q8.2 | Split large files: `drones/kit.tsx` (986), `shared.tsx` (916) → `primitives/`, `glyphs/`, `effects/`; labs into `components + hooks + model`. Target ≤ 400 lines per file. | No `src` file > 500 lines except generated |
| Q8.3 | `page.tsx`: collapse the 4 navigation callbacks into one `navigate()`; single place for `markSeen`; selectors on all zustand hooks. | Diff review + unit test for routing helpers |
| Q8.4 | Comments explain *why*, not history: strip milestone tags (`M85 —`, `S359 —`, `Step 8 —`) from code comments; history stays in git. | `grep -E "^\s*(/\*|\*|//).*\b(M[0-9]{2}|S[0-9]{3})\b" src` ≈ 0 |
| Q8.5 | Unit tests (vitest or bun test) for pure logic: routing parse/serialize, stores migrations, text direction helper, layout primitives, reading-time model, quiz scoring. | Coverage on `src/lib/**` ≥ 80% |
| Q8.6 | Component tests for primitives with RTL/LTR snapshots (DOM, not pixels). | Tests green |

---

## Q9 — Repository hygiene

| ID | Task | Done when |
|---|---|---|
| Q9.1 | Move visual goldens to **Git LFS** (or CI artifact storage with hashes committed); add `.gitattributes`. | Fresh clone < 60 MB (excluding LFS) |
| Q9.2 | Move `upload/` raw sources to `sources/` in LFS or external storage; keep only manifests in git. | `upload/` removed from tree |
| Q9.3 | Lockfile registry host `registry.npmjs.org`; `bun install --frozen-lockfile` works behind a strict proxy. | CI install uses frozen lockfile |
| Q9.4 | Remove `z-ai-web-dev-sdk` from the client dependency graph (server-only import), document the tutor provider interface. | `next build` client chunks contain no SDK code (bundle scan) |
| Q9.5 | Worklog policy: `worklog.md` becomes append-only session summaries ≤ 15 lines each; old content archived. | File < 30 KB |

---

## Q10 — Re-sequence the 1,000-step plan

| ID | Task | Done when |
|---|---|---|
| Q10.1 | Re-order remaining waves by learner impact: **W5 Arabic/A11y → W3 motion remainder → W8 labs/code health → W7 pedagogy/content ops → W4 performance** → the frozen ones (ops/legal/company) only when Omar sets a launch date. | New order in plan header; Omar approves (`NEEDS-OMAR`) |
| Q10.2 | Merge duplicates: steps already covered by Q-tasks are marked `SUPERSEDED BY Q…`. | Cross-reference table |
| Q10.3 | Every remaining step gets a "learner-visible? yes/no" tag; the ≥ 70% product-visible ratio (Rules §2) applies per week. | Tag present on all open steps |

---

## Suggested order of the first 20 sessions

1. Q0.1–Q0.6 → 2. Q1.1 → 3. Q1.2–Q1.4 → 4. Q1.5–Q1.6 → 5. Q1.7–Q1.10 → 6. Q2.1 → 7. Q2.2–Q2.4 → 8. Q2.5–Q2.7 → 9. Q2.8–Q2.9 → 10. Q3.1–Q3.3 → 11. Q3.4–Q3.6 → 12–15. Q3.7 per module → 16. Q4.1 (wait for Omar's pick while doing Q4.2) → 17. Q4.2–Q4.5 → 18. Q4.6 → 19–20. Q4.7 worst-first.

**Definition of "10× better" for this plan:** every concept readable on a 390 px phone (≥ 12 px effective), zero clipping/occlusion/overlap in AR and EN, correct Arabic typography and punctuation, one i18n system with locale URLs, reduced-motion respected, and a new course added by dropping a folder plus content, with no platform code edits.
