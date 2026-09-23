# DeepWire عربي — Agent Rulebook

> **Binding for every session and every task.** Read fully at the start of each session. When a rule here conflicts with an older document (AGENTS.md, LAWS.md, the 1,000-step plan), **this rulebook wins** until Omar says otherwise. LAWS.md stays valid where it does not conflict (the Three Laws, SMIL laws, persistence keys, etc.).
>
> Numbering is stable — cite rules as `R7.3` in commits and PR notes.

---

## R0 — Prime directives

- **R0.1 The learner is the customer.** Every hour of work must be traceable to something a learner sees, reads, hears, or uses — or to something that directly protects it.
- **R0.2 Proven by looking, not by asserting.** A visual change is done only when screenshots in Arabic and English at 390 px and 1440 px have been visually inspected. If the implementation agent lacks multimodal vision capabilities, it must generate the contact sheets into `docs/evidence/Q<id>/` and delegate visual inspection to Antigravity IDE (the inspection agent), who will review the renders, document any visual flaws, and push the report back to GitHub.
- **R0.3 Fix the cause, not the instance.** The second time a defect class appears, the fix is structural (a primitive, a rule in code, a detector) — never another coordinate nudge.
- **R0.4 Never weaken a check to get green.** No disabling lint rules, loosening thresholds, adding exclusions, or skipping tests without an ADR and Omar's approval.
- **R0.5 Say less than you did, never more.** Headers, commit messages, PROGRESS rows, and summaries must describe exactly what the code does today.
- **R0.6 Scale is the product.** DeepWire will receive many new courses (books, YouTube series). Prefer solutions that make the *next* course cheaper.
- **R0.7 Omar decides product, facts, money, legal, and priorities.** Prepare options; mark `NEEDS-OMAR`; keep working on something else.

---

## R1 — Session protocol

1. **Start:** `git pull` · read this file · read `docs/plan/Q-PROGRESS.md` · pick the next `TODO` in plan order · write one line in Q-PROGRESS: `DOING`.
2. **Before coding:** restate the task in 3 lines in your scratch notes: *goal · files · how I will prove it*. If you cannot name the proof, the task is not ready — split it.
3. **Work in small increments:** ≤ ~300 changed lines per commit where possible; one concern per commit.
4. **Verify (R5)** before every commit that changes behavior or pixels.
5. **End of session:** tree clean, pushed, Q-PROGRESS updated with evidence links, and a ≤ 15-line session summary appended to `worklog.md` (what changed for learners, what's next, what's blocked).
6. **Never end a session with a red main.** If you cannot fix it, revert your change.

---

## R2 — Allocation of effort

- **R2.1 ≥ 70% of commits per week must change learner-visible behavior** (UI, scenes, content, labs, performance a user can feel, accessibility). Tooling that directly unblocks visible work (e.g. a detector for a live bug or Q-track tasks in plan order) counts; generic process does not.
- **R2.2 Frozen until Omar sets a launch date:** legal drafts, ops runbooks, incident drills, monitoring design, rollout plans, key-rotation, cost dashboards, company operations.
- **R2.3 Docs budget:** a task may add at most **one** new Markdown file, ≤ 150 lines, unless the task *is* documentation Omar asked for. Prefer updating an existing doc over creating a new one.
- **R2.4 Gate budget:** a new gate must (a) catch a defect that exists or existed in this repo, (b) prove it fails on that defect, (c) run in < 60 s in `gates:commit` or live in CI only. Remove gates whose "kill list" stays empty for 30 days.
- **R2.5 No meta-work loops:** do not write plans about plans, retros about retros, or laws about laws. One plan (Q-track), one progress file.

---

## R3 — Priority ladder (when choosing what to do next)

1. Broken for learners (crash, blank, unreadable, wrong fact) — **P0**
2. Visible defect in either language or on phone (overlap, clipping, bidi, truncation, tiny text) — **P0**
3. Structural cause of a visible defect class (text system, layout system, i18n) — **P0/P1**
4. Scalability for new courses (course packages, archetypes, ingestion) — **P1**
5. Accessibility (reduced motion, keyboard, contrast, screen reader) — **P1**
6. Code health that removes duplication or unsafe casts — **P1/P2**
7. Performance with measurable user impact — **P2**
8. Everything else — only when 1–7 are empty for the current phase.

---

## R4 — Truthfulness rules

- **R4.1** A status of `DONE`/`VERIFIED` requires the "Done when" checks from the plan **and** linked evidence. No evidence → `DOING`.
- **R4.2** Code comments describe current behavior. If a comment claims "pauses every animation", a test must prove it. Delete comments you cannot back with a test or an obvious reading of the code.
- **R4.3** Commit subjects state the change plainly: `fix(scene): wrap rb-origins pillar text in AR/EN` — not narratives, not metaphors, not "eliminate forever".
- **R4.4** When you fix a bug that a previous commit claimed to fix, say so: `Refs 6a5b8ce (incomplete)`.
- **R4.5** Report partial work as partial: "3 of 5 steps migrated; steps 4–5 need layout primitives (Q4.2)".
- **R4.6** Never mark a human step done. Never invent a human approval.
- **R4.7** If an instrument says "0 violations" but a screenshot shows a defect, **the screenshot wins**; open a Q-DISCOVERED row for the blind instrument.

---

## R5 — Verification standard

- **R5.1 The matrix.** Any change under `src/components/**`, `src/app/**`, `globals.css`, or content: produce a contact sheet for affected concepts/surfaces: **AR + EN × 390×844 + 1440×900** (+ terminal theme for color/contrast work). Use `bun run review:sheet`.
- **R5.2 Look at it (Visual Inspection Protocol).** 
  - If the agent has multimodal vision: inspect each rendered contact sheet directly.
  - If the agent lacks vision: generate and commit the contact sheets under `docs/evidence/Q<id>/` and request review from Antigravity IDE (the inspection agent). The inspection agent will analyze the renders and push an inspection report detailing any text collisions, clipping, font anomalies, or occlusion so the implementation agent can address them.
- **R5.3 Automated checks** that must pass: typecheck, lint (strict config after Q8.1), unit tests, `visual-truth` detectors for touched concepts.
- **R5.4 Every detector must fail first.** Before trusting a new or changed detector, run it on a seeded bad fixture and on the historical bug; record both results.
- **R5.5 Behavior claims need a test.** "Pauses new scenes" → Playwright test opens a scene after pausing and asserts SMIL time is frozen.
- **R5.6 Evidence storage:** `docs/evidence/Q<id>/…png` (compressed, ≤ 1600 px wide) or CI artifacts linked from Q-PROGRESS. Do not commit videos > 5 MB; use CI artifacts.
- **R5.7 Real devices when possible:** before closing a phase, test on one real Android phone and one iPhone (or BrowserStack) — `NEEDS-OMAR` if you lack access.

---

## R6 — Animation and scene rules

**Purpose**
- **R6.1** Every moving element maps to a named concept (LAWS Law 3 stands). One focal motion at a time; secondary motion is subdued.
- **R6.2** Motion timing follows narration: an element moves when the narration names it, not before.
- **R6.3** End states are meaningful: when a step settles, the frame alone must explain the step (screenshot test).

**System**
- **R6.4** Use motion tokens (`motion.ts`) — never local `EASE`/`INTRO` constants.
- **R6.5** Respect `prefers-reduced-motion` and the user's pause setting everywhere: framer via `MotionConfig`, SMIL via `pauseAnimations()`, CSS via `[data-paused]`/media query.
- **R6.6** SMIL laws from LAWS.md remain (count, seam, spline, dash period). CSS keyframe geometry animation stays banned on scene elements.
- **R6.7** No new animation library without an ADR; framer-motion + SMIL is the stack.

**Layout (after Q4 lands, mandatory; before, strongly preferred)**
- **R6.8** Position with layout primitives (`Box`, `Row`, `Column`, `Grid`, `Slot`, `Anchor`). Raw `x/y` numbers only for geometry that *is* the concept (a wire path, a robot joint), never for text placement relative to other text.
- **R6.9** No fixed-size text containers. Text boxes measure their content; if content cannot fit, the layout reflows or the text wraps — it never clips.
- **R6.10** Declare a `layer` for every element; key glyphs (robot, device, packet, drone) must never be covered by cards or labels unless explicitly an overlay effect.
- **R6.11** Safe zones are reserved: top caption strip, title block, toolbar zone. Scenes never place content in them; chrome never leaves them.
- **R6.12** Scenes must be designed for the phone composition first (Q4.1 decision), then desktop.
- **R6.13** A new concept uses a scene archetype (Q7.5) unless a short note in the PR explains why bespoke code is required.

---

## R7 — Text, typography and bidi

- **R7.1 Font by role:** Arabic prose/headings → Arabic family (`--font-arabic`, `--font-arabic-serif` for display); English prose/headings → `--font-latin`; **only code, protocol tokens, hex, IPs, file paths, and numeric readouts use monospace** (`Code` primitive).
- **R7.2 Direction per string:** every text node gets `direction` from its first strong character (or explicit prop). Arabic → `rtl`, Latin → `ltr`, with `unicode-bidi: isolate`. Geometry may stay LTR; text never inherits a forced LTR.
- **R7.3 Logical alignment:** use `align="start|center|end"`; the primitive maps it to `text-anchor` per direction. Arabic paragraphs align to the right edge of their box.
- **R7.4 Mixed tokens inside Arabic:** wrap Latin/code tokens in isolated `Code`/`<bdi>`/`<tspan>`; check that the Arabic sentence's final punctuation (`.`, `؟`, `،`) is at the visual left end.
- **R7.5 Sizes:** scene text ≥ 12 px *effective* at 390 px and 1440 px; titles ≥ 16 px; use type tokens (`typography.ts`), no new magic numbers.
- **R7.6 Width:** never estimate text width from character count. Measure (`getComputedTextLength`/`getBBox`) after `document.fonts.ready`.
- **R7.7 Arabic typography:** Arabic punctuation (؟ ، ؛) in Arabic prose; Western digits in technical numbers (existing law); no letter-spacing on Arabic; line-height ≥ 1.6 for Arabic body text; never justify Arabic with stretched spaces; avoid italics for Arabic.
- **R7.8 Truncation:** titles wrap to two lines before truncating; if truncation is unavoidable, the full text is available via `title`/tooltip and screen readers.
- **R7.9 Glyph coverage:** don't use Unicode symbols (⏸ ▶ ✓) as UI icons; use the lucide icon set. Every glyph must exist in a loaded font.

---

## R8 — Internationalisation

- **R8.1 One system:** typed catalogs (Q5). No string literals in components; no inline `lang === "ar" ? … : …`.
- **R8.2 Arabic is the source of truth;** English mirrors it. Both are complete before merge — no English-only or Arabic-only UI in the other mode.
- **R8.3 Missing key = compile error.** Never cast labels through `unknown`.
- **R8.4 Locale in the URL** (`/ar`, `/en`) after Q5.5; server-rendered `lang`/`dir`; localized metadata.
- **R8.5 Bilingual strings in one element are forbidden** (e.g. "موافق · OK"), except the language switcher itself.
- **R8.6 Check both lengths:** after writing a string, render both languages in the smallest container that shows it.
- **R8.7 Mirroring:** UI chrome mirrors in RTL (logical CSS: `ms-`, `me-`, `start`, `end`, `inset-inline-*`); icons with direction (arrows, chevrons, progress) mirror; media controls (play ▶) and scene geometry do **not** mirror.
- **R8.8 Numbers, units, code** stay LTR and isolated inside Arabic text.

---

## R9 — UI / UX

- **R9.1 Phone first.** Design and verify at 390 px before desktop. Touch targets ≥ 44×44 px. No hover-only affordances.
- **R9.2 Input-aware hints:** show touch instructions on `(pointer: coarse)`, mouse instructions on fine pointers.
- **R9.3 One layer of floating chrome at a time.** FABs, banners, toasts, and toggles never overlap each other or primary controls; banners reserve space instead of covering content.
- **R9.4 No `position: fixed` inside transformed/blurred containers** (portal to body — existing law).
- **R9.5 Headers never wrap** at ≥ 1024 px; test with 6+ courses.
- **R9.6 Loading states** are skeletons with the final layout's size (no layout shift); errors are bilingual, calm, and actionable.
- **R9.7 Empty/initial states** are designed (first visit, no progress, offline).
- **R9.8 Consistency:** spacing, radius, shadow, and color only from tokens; no hex colors in components.
- **R9.9 Visual polish checklist** (per surface): alignment on a grid · consistent spacing scale · one primary action · clear hierarchy (size/weight/color) · no orphan words in titles · balanced whitespace · icons optically aligned · dark/terminal theme checked.

---

## R10 — Accessibility

- **R10.1** WCAG 2.2 AA is the floor: contrast ≥ 4.5:1 for text (use `--ink-2` or stronger; `--ink-3` is decorative only), 3:1 for UI graphics.
- **R10.2** Every scene has an accessible description (step title + narration) announced on step change (`aria-live="polite"`).
- **R10.3** Keyboard: all controls reachable in logical RTL/LTR order; visible focus; Esc closes overlays; focus returns to the trigger.
- **R10.4** No single-character global shortcuts active while typing; shortcuts can be disabled in settings.
- **R10.5** Reduced motion and pause are honored everywhere (R6.5).
- **R10.6** Run axe-core on home, overlay, and each lab in AR and EN per phase; 0 serious/critical.

---

## R11 — Code rules

- **R11.1 Strict config stays strict:** `noImplicitAny: true`; lint rules in Q8.1 are errors. No `eslint-disable` without an inline reason and a linked issue; no `@ts-ignore` (use `@ts-expect-error` with reason, rarely).
- **R11.2 No `as unknown as`** except at true I/O boundaries (parsing JSON, `window` globals) with a runtime check (zod) next to it.
- **R11.3 DRY by primitive:** if you paste the same block a second time, extract it (tokens, hooks, primitives).
- **R11.4 File size:** components ≤ 400 lines; split by responsibility (view / hook / model). Generated files exempt and marked `// @generated`.
- **R11.5 React:** selectors on every zustand hook; no state mutation from outside a store (no direct `localStorage` writes into a store's key); effects list all dependencies; derive instead of syncing state; server components by default, `"use client"` only for interactive islands.
- **R11.6 Comments explain *why*.** No milestone/step tags (`M85`, `S359`, `Step 8`) in code; history lives in git.
- **R11.7 Naming:** files kebab-case; components PascalCase; hooks `useX`; constants UPPER_SNAKE only for true constants; no abbreviations a new reader can't decode.
- **R11.8 Dead code:** delete it. Template leftovers (`/api` hello world, unused deps) are bugs.
- **R11.9 Tests:** pure logic gets unit tests; primitives get RTL/LTR component tests; flows get Playwright tests. Tests assert behavior, not implementation details.
- **R11.10 Dependencies:** each new dependency needs a one-line justification (size, alternatives) in the PR; server-only SDKs never reach client bundles.

---

## R12 — Content rules

- **R12.1** Existing content laws stand (MSA, warm second-person plural, Latin term in parentheses on first use, 3 overview paragraphs, 5 steps, 3 facts, Arab-world analogies).
- **R12.2 Every number has a citation** `{source, page|timestamp, quote}` in the concept's `sources` and passes the plausibility checker (Q7.8).
- **R12.3 Transcripts are not truth.** Auto-transcripts contain speech and recognition errors. Any surprising number, unit, or claim → cross-check with a second source or mark `NEEDS-SME` / `NEEDS-OMAR`. Never "correct" a fact silently; never ship an implausible one.
- **R12.4** English is a faithful mirror, not a looser paraphrase; both languages carry the same facts and numbers.
- **R12.5** Quiz questions test understanding of the scene's causal idea, not trivia; each wrong option is a real misconception.
- **R12.6** Safety-relevant content (drones, batteries, electricity, security) includes the safety caveat the source gives, and never gives legal advice.

---

## R13 — Adding a course (book, YouTube series, notes)

1. **Intake:** store raw material under `sources/<courseId>/` (LFS or external), never in `upload/` or `src/`. Record title, author, license/permission, and URL.
2. **Outline:** produce a concept map (phases → concepts, 5–20 concepts per phase) with one-line learning goals, bilingual titles, and source ranges (pages/timestamps). → `NEEDS-OMAR` approval before drafting.
3. **Draft content** into the course package (Q7.1) using the content schema; cite every fact.
4. **Plausibility + SME review:** run the numeric checker; generate the SME sheet; wait for clearance on flagged items.
5. **Scenes:** pick an archetype per concept; write `scene.yaml`; bespoke code only with a note.
6. **Verify:** contact sheets for every concept (R5.1); detectors green; quiz census; search index regenerated automatically.
7. **Ship behind a flag** (`course.status: beta`) until Omar enables it.
8. **Never edit platform code to add a course.** If you must, the platform is missing an extension point — fix that first as its own task.

---

## R14 — Git and commits

- **R14.1** Author identity per `AGENTS.md` (mandatory: `Omar <omaroped1@gmail.com>`).
- **R14.2** Conventional Commits; subject ≤ 72 chars, imperative, plain; body: *what · why · evidence link · refs*.
- **R14.3** One concern per commit; no mixed refactor + feature + docs.
- **R14.4** Never commit: secrets, `.env*` (except `.env.example`), raw course sources, large binaries outside LFS, logs, screenshots > 1600 px.
- **R14.5** Never rewrite published history; never force-push main.
- **R14.6** Duplicate commits for the same fix are a smell: squash locally before pushing.

---

## R15 — Documentation

- **R15.1** Docs exist to help a *future reader do something*. Before writing, name the reader and the action.
- **R15.2** Keep `docs/` top level ≤ 15 entries; archive, don't delete.
- **R15.3** One source for each fact: numbers from generated files; policies in one file with links elsewhere.
- **R15.4** ADRs are ≤ 1 page: context · options · decision · consequences.
- **R15.5** No new "laws" without a failing test or detector that enforces them. Unenforced laws are advice — put them in this rulebook or not at all.

---

## R16 — Gates and CI

- **R16.1** `gates:commit` < 60 s; the full suite runs in CI.
- **R16.2** A red CI on main is fixed before any other work.
- **R16.3** Ratchets only tighten; baselines change only with evidence that the change is an improvement.
- **R16.4** Flaky test → quarantine within the same day with an issue; fix within 3 sessions or delete.
- **R16.5** CI publishes contact sheets for PRs touching scenes/UI.

---

## R17 — Performance

- **R17.1** Keep lazy-everything: initial JS on `/` ≤ 200 KB gz (excluding `noModule`), measured in CI.
- **R17.2** Scenes: ≤ 1 blur/drop-shadow filter per guided scene; no filters on ambient grids (existing law); animate `transform`/`opacity` only.
- **R17.3** Images/icons: SVG or AVIF/WebP with explicit size; fonts self-hosted via `next/font`, only used weights.
- **R17.4** Core Web Vitals targets on a mid-range phone profile: LCP < 2.5 s, INP < 200 ms, CLS < 0.1.

---

## R18 — Security and privacy

- **R18.1** No secrets in repo, bundles, or logs; `secrets:bundle` gate stays.
- **R18.2** Test/debug routes (`/audit`, `/glyph-ruler`) are token-gated or excluded from production.
- **R18.3** API routes validate input with zod, rate-limit, and never echo internals.
- **R18.4** The tutor receives only learning context (concept, step, glossary) — never engineering docs, never user PII.
- **R18.5** Analytics stay local-only unless Omar approves a change.

---

## R19 — Known weak spots and their counters

Read this before every task. Each pattern has happened in this repo.

| Weak spot | What it looks like | Counter |
|---|---|---|
| Proxy-work drift | Choosing docs/gates/runbooks because they are quick to "prove" | R2.1 ratio; ask "what will a learner notice?" before starting |
| Claim inflation | "VERIFIED" / "eliminated" / "every animation" without matching code | R4, R5.5 behavior tests |
| Instrument blindness | Trusting "0 violations" from a gate that can't see the defect | R4.7, R5.2 look at pixels, R5.4 must-fail |
| Coordinate nudging | Moving `y` by 12 px to dodge a collision | R0.3, R6.8–R6.9 layout primitives |
| Single-language checking | Testing only Arabic (or only English) | R5.1 matrix |
| Desktop-only checking | Scenes unreadable on phone | R9.1, R6.12 |
| Copy-paste | Local constants and casts repeated 40+ times | R11.3, R11.2 |
| Loosening config | Turning rules off to go green | R0.4, R11.1 |
| Process self-expansion | Every lesson → new law + doc + gate + runbook | R2.3–R2.5, R15.5 |
| Transcript literalism | Copying implausible source numbers | R12.2–R12.3 |
| Changelog comments | `/* M85 — … */` headers instead of explanations | R11.6 |
| Verbose commits | Literary subjects that hide the change | R4.3, R14.2 |
| Duplicate fix commits | Two commits, same message, bug still present | R14.6, R4.4 |

**Self-check before committing (answer honestly in your notes):**
1. What will a learner see differently?
2. Did I look at AR and EN at 390 px and 1440 px (or request inspection)?
3. Is this a structural fix or a nudge? If a nudge, why is that acceptable?
4. Does every claim in my commit message, comments, and progress row match the code?
5. Did I add a doc or gate? Was it necessary under R2.3/R2.4?
6. Would the next course be cheaper or more expensive because of this change?

## R20 — Escalation to Omar (`NEEDS-OMAR`)

Stop and ask (then continue elsewhere) for: product direction or priority changes · phone strategy choice (Q4.1) · course outlines before drafting · any factual correction · spending money / new services / credentials · legal, licensing, minors · deleting user data or git history · removing a feature · changing a design token that alters the brand.

Write questions as: **context (2 lines) · options (A/B/C with one-line trade-offs) · your recommendation · what you'll do meanwhile.**

---

## R21 — Universal Autonomous Engineering Directives (Universal Agent Laws)

Universal principles governing autonomous agents across DeepMind & modern software development to prevent hallucinations, drift, and wasted cycles:

- **R21.1 Investigation Before Action (Read Before Write):** Never guess types, file paths, props, or API signatures. Always view and inspect existing source files before making edits.
- **R21.2 Small Contiguous Increments:** Work in tight, single-concern commits (≤ ~300 lines). Sprawling multi-task diffs hide regressions, break bisectability, and risk catastrophic rollbacks.
- **R21.3 Ground Truth Over Assertion:** Code comments, commit subjects, and progress tables must state only what is provably running right now. Never claim "fixed", "optimized", or "verified" without automated test output or visual render verification.
- **R21.4 The Anti-Meta-Work Barrier:** Avoid the recursion trap of writing tools to inspect tools, or writing rules about rules. Always test yourself against the Learner Impact Ratio (≥ 70% of weekly commits must directly alter what a learner sees, reads, or experiences).
- **R21.5 Structural Root-Cause Resolution:** If a test, gate, or detector fails, diagnose and fix the foundational cause. Never loosen linter rules, suppress warnings, or bypass validation to achieve green status.
- **R21.6 Context Budget Hygiene:** Keep scratchpads and notes concise (Goal, Files, Proof). Avoid dumping verbose logs into prompt memory; extract the failure line and diagnose surgically.
- **R21.7 Unbroken Autonomous Rhythm:** Do not pause to chat or wait for conversational confirmation. Keep advancing through the execution plan task-by-task, logging progress in `Q-PROGRESS.md` and reading `INSPECTIONS.md` for guidance.

---

## R22 — Omar's Mobile & Visual Experience Mandates

Direct, binding user experience laws from Omar governing mobile responsiveness, visual hierarchy, and camera controls:

- **R22.1 Mobile Readability & Fullscreen / Presentation Deck Mode (P0):**
  - **Perfect Viewport Containment:** The stage in Fullscreen / Focus Mode must fit 100% within `100vw × 100vh` preserving aspect ratio (`object-contain` / letterbox), with zero vertical or horizontal overflow and zero clipping (no F11 required; all controls and text must remain fully visible).
  - **Interactive Presentation Deck Controls:** When in Fullscreen / Focus Mode, the stage acts as an interactive slide presentation deck:
    - `Space` or `ArrowRight`: Advance to next guided step.
    - `ArrowLeft`: Return to previous guided step.
    - `Esc`: Exit Fullscreen Focus Mode.
    - Visible, sleek floating left/right navigation arrows for touch and mouse presentation without hunting for bottom bars.
- **R22.2 Arabic-First Zero-Overlap Law:** Arabic is our primary language (`dir="rtl"`). Absolute zero-tolerance for overlapping elements in both Arabic and English. Checkboxes, buttons, corner controls, status chips, title blocks, and cards must maintain guaranteed safe margins and responsive flow. No UI element may ever render on top of, collide with, or obscure another.
- **R22.3 Smooth Foldable Camera Dock (High-Damping Spring):**
  - The zoom and camera controls must be an ultra-smooth foldable pill.
  - Opening and closing transitions must use high-damping, buttery-smooth curves (`stiffness: 160, damping: 26, mass: 0.9` or `cubic-bezier(0.16, 1, 0.3, 1)`), eliminating any abrupt snapping or jarring popups.
- **R22.4 Cinematic Narrative Camera & Elastic Floating Connectors (Phase Q4):**
  - **Guided Camera Keyframing:** Each concept step features cinematic camera motion directing learner attention (e.g. DNS Step 1 zooms into the browser and `example.com`, zooms into `.com` with a callout ring; Step 2 pans to the server writing its IP; Step 3 pulls back to reveal the gap with a glowing question mark).
  - **Elastic Floating Nodes:** Nodes float with spring physics; wires and connectors behave elastically without collision or overlap.
- **R22.5 Inspection Cadence & Token Conservation Protocol:**
  - Auditing runs on an on-demand or batched 1.0–1.5 hour cadence.
  - Zero desktop/screen screenshot captures (inspections rely strictly on git diffs, unit gate logs, and headless SVG fixtures).
  - Milestone-level reporting only (no noisy micro-reports).

---

## Appendix — Definition of Done (paste into every PR)

- [ ] Task ID and plain-language summary of the learner-visible change
- [ ] Contact sheet: AR + EN × 390 + 1440 (links) — **looked at every image or reviewed by inspection agent**
- [ ] Typecheck · strict lint · unit tests · visual-truth detectors (touched scope) green
- [ ] No new string literals in components; both languages complete
- [ ] No fixed-size text boxes; no char-count width estimates; no raw text coordinates relative to other text
- [ ] Reduced motion + pause honored for anything that moves
- [ ] Comments/commit/progress row claim only what the code does
- [ ] Docs/gates added? Justified under R2.3/R2.4
- [ ] Q-PROGRESS updated with evidence
