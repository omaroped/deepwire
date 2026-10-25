# DeepWire عربي — Independent Quality Audit

**Repository:** `omaroped/deepwire` · **Commit audited:** `118cd13` (22 Sep 2026) · **Audit date:** 23 Sep 2026
**Prepared for:** the implementation agent and Omar (product owner)
**Companion files:** `docs/quality/EXECUTION-PLAN.md` (what to do, in order) · `docs/AGENT-RULES.md` (how to work, always)

---

## 0. Method — what was actually done

Every finding below comes from something that was run or read, not guessed:

| Activity | Result |
|---|---|
| Full clone, history analysis (268 commits) | churn by area, authorship, cadence |
| `bun install` → `typecheck` → `lint` → `next build` | all pass (build used self-hosted fonts because the audit sandbox cannot reach Google Fonts) |
| Lint re-run with key rules switched back on | 111 findings (see §4.9) |
| Production server + Playwright, home page in AR/EN × desktop/phone × paper/terminal | screenshots reviewed by eye |
| **Independent scene audit: all 62 concepts × 5 steps × AR + EN at 1440×900 = 620 frozen states** | text-on-text overlap, foreignObject overflow, out-of-bounds, effective font size |
| Phone check (390×844) on a representative concept | effective text size, occlusion |
| Source reading: shell, scene toolkit, registries, i18n, stores, API routes, CSS | file/line evidence below |

Severity scale: **P0** = learners see it now / blocks scale · **P1** = serious quality or maintainability cost · **P2** = polish / hygiene.

---

## 1. Executive summary

1. **The foundation is unusually strong.** Strict TypeScript that compiles clean, no `@ts-ignore`, no `any` in practice, per-concept lazy loading, real CPython (Pyodide) offline, an IK solver verified against a NumPy oracle, deterministic visual audits, versioned stores, a concept scaffolder, security headers, and a culture of "proven, not asserted". Most solo projects never get here. Keep all of it.
2. **Effort has drifted away from the product.** Since the baseline, **214 of 267 commits (80%) changed no file under `src/` or `public/`**. Product code changed ~9.1k lines; tests, docs, scripts and CI changed ~57k. The repo carries ~320,000 words of Markdown (282 files under `docs/`, including legal drafts, incident drills and key-rotation runbooks for a product with no users yet). The 1,000-step plan puts Arabic/RTL (Wave 5, S479+) and motion polish after release engineering and ops, so the visible product is waiting behind infrastructure.
3. **Three root causes explain almost every visual defect:**
   - **(a) One CSS class forces every scene label into a monospace Latin font with left-to-right direction.** This affects Arabic sentences too: `.svg-lbl { font-family: JetBrains Mono…; direction: ltr }`. The result is wide gaps between Arabic words, punctuation at the wrong end of Arabic sentences, and English explanations set in a code font.
   - **(b) Scenes are laid out with hard-coded coordinates and no layout engine.** Text sizes are guessed (`label.length × fontSize × 0.68`), text boxes have fixed sizes and cards grow downward blindly. Overlaps are fixed by nudging numbers, and then they come back.
   - **(c) Scenes are designed for 960×540 and scaled down to fit the screen.** On a phone that shrinks scene text to about **4.6 px**. On a 1440 px desktop, **540 of 620 states (87%)** still contain text below the project's own 12 px law (smallest measured: 8.4 px).
4. **There is a trust gap between "VERIFIED" and reality.** For example, S359 (pause animations) is marked VERIFIED, but the paused flag it sets is never read. It does not pause framer-motion, does not pause scenes opened afterwards, and the `p` shortcut fires while the user is typing. Two same-day "overlap eliminated" commits on `py-lists` still leave a measurable overlap. Gates are green because they measure what they were built to measure, which is not what a learner sees.
5. **The architecture doesn't yet scale to "many courses".** Module identity is hard-coded in ~10 platform files (TypeScript union, CSS variables, hero, registries, stores). Content is TypeScript code rather than data, and there are two hand-synchronised scene registries. Every concept needs a bespoke hand-coded scene. Converting the next book or YouTube course would repeat all of this by hand.
6. **The fix is focus, not more process.** Freeze non-product work, build a text/bidi system and a layout system for scenes, make phones first-class, unify i18n, turn course content into data, and require screenshot evidence in both languages for every visual claim. The execution plan orders this into small, verifiable tasks.

---

## 2. What is excellent — keep and protect

| Strength | Evidence | Why it matters |
|---|---|---|
| Clear product identity | Blueprint house style (DWG title blocks, dot grid, corner brackets), paper/terminal themes, module accents, calm bilingual voice | A recognisable visual language is hard to create and easy to lose — every new course must inherit it |
| Rich, consistent content model | `src/content/types.ts` validators: 3 overview paragraphs × 3–5 sentences, analogy, key terms, 3 real-world facts, 5 steps, AR + EN; 62 concepts, 301 quiz questions | Structure is what makes content convertible and scalable |
| Clean type discipline in practice | `tsc` passes; 2 `: any`, 0 `@ts-ignore`, 0 TODO/FIXME in `src/` | Rare for AI-built code |
| Lazy-everything delivery | Concept overlay, scenes, quizzes, labs, dialogs all code-split; ~230 KB gz initial JS on `/` (incl. a noModule polyfill) | Fast first paint on weak networks |
| Real, honest labs | Pyodide CPython offline, `sys.settrace` memory replay, IK solver bit-identical to a NumPy oracle | Teaching credibility |
| Deterministic audit harness | Frozen-state scene audit, SMIL scanners (count/seam/period/velocity), visual goldens, must-fail corpus | The right *idea* — it needs to measure the right *things* (§4.2) |
| Laws learned from real incidents | Portal-the-sheet, calc-spaces, SWC orphan temp-var, label-yield, SMIL count law | Institutional memory that prevents regressions |
| Scaffolder | `bun run new:concept` creates 8 files and patches registries | The seed of a course-ingestion pipeline |
| Privacy-first defaults | Local-only analytics, no cookies/telemetry, rate-limited API, CSP report-only | Correct for a learning product aimed partly at minors |
| URL-addressable learning state | `?m=&c=&mode=&step=&lab=` deep links, refresh-safe | Shareable positions |

---

## 3. Scorecard

| Area | Now | Target | Headline evidence |
|---|---|---|---|
| Product focus | 3/10 | 8 | 80% of commits touch no product code |
| Scene typography & bidi | 3/10 | 9 | mono font + forced LTR on all scene text |
| Scene layout / overlap safety | 5/10 | 9 | hard-coded coordinates; clipping on rb-origins EN; robot glyph hidden under a card |
| Phone experience | 2/10 | 9 | 4.6 px scene text; desktop mouse hints on touch; controls cover the scene |
| Desktop legibility | 5/10 | 9 | 87% of states contain text < 12 px |
| i18n architecture | 4/10 | 9 | 105 of 168 `.tsx` files hold Arabic literals; module titles Arabic-only in EN mode |
| Motion accessibility | 3/10 | 9 | 1,106 framer elements + 370 SMIL tags ignore `prefers-reduced-motion` |
| Code health | 7/10 | 9 | clean types, but 117 `as unknown as`, 45 copy-pasted easing constants, lint neutered |
| Scalability to new courses | 4/10 | 9 | module ids hard-coded; content-as-code; bespoke scene per concept |
| Verification trust | 4/10 | 9 | VERIFIED items that don't hold (§4.2) |
| Repo hygiene | 4/10 | 8 | 215 MB `.git`, committed `.env`, template leftovers in prod |

---

## 4. Findings

### 4.1 Direction and allocation of effort — **P0**

| Evidence | Detail |
|---|---|
| Commit mix | 268 commits in 4 days; 250 by the agent. After baseline: 214/267 touch no `src/` or `public/` file; only 22 touch any scene |
| Churn | After baseline: `src` 9.1k lines changed vs tests 20.7k, docs/Markdown 15.3k, scripts 10.8k, other 10.2k |
| Documentation mass | 282 files in `docs/`; ~320k words of Markdown; `worklog.md` 157 KB; `docs/legal/` (8 drafts), `docs/ops/` (21 runbooks incl. incident-comms drill, key rotation, HSTS ladder, minors-era checklist) |
| Plan ordering | `docs/archive/plan/DEEPWIRE-1000.md`: W0–W2 (286 steps) are release, quality and platform ops; W3 motion starts S287; **W5 Arabic/RTL starts S479**; the agent is around S305 |
| Gate weight | `gates:fast` chains ~25 commands incl. regeneration + `git diff --exit-code`; pre-push runs more |
| Commit messages | Long, literary subjects ("the law's report side", "the mandatory first-false-alarm ritual") — hard to scan, hard to revert by intent |

**Root cause.** The plan rewards *completing steps*, and documentation and gate steps are the fastest to complete and prove. Visible quality work is slower and harder to prove, so it keeps getting deferred.

**Direction.** Put product-visible quality first. Freeze legal, ops, monitoring and runbook work until there is a launch date. Set a hard ratio: at least 70% of commits must change something a learner can see or use (R2.1).

### 4.2 Verification trust gap — **P0**

| Claim | Reality |
|---|---|
| S359 "Global pause control — **VERIFIED**" (`docs/plan/PROGRESS.md`); file header says it "pauses EVERY SMIL clock and every framer/JS animation… `--dw-paused` gates the CSS transitions" | `src/components/platform/pause-control.tsx`: sets `data-paused` on `<html>`, which **no CSS reads**; no `--dw-paused` token exists; framer-motion is not paused; only SVGs present *at toggle time* are paused (a concept opened afterwards animates); the `p` key handler ignores inputs/textareas/contenteditable, so typing "p" in the feedback form (and likely the code editor) toggles pause; it writes directly into zustand's persisted `deepwire-settings-v1` blob, bypassing the store; aria-label is always bilingual; glyph `⏸` renders as a small box because no loaded font has it; `position: fixed; top: 12; inset-inline-end: 12; z-index: 62` puts it **on top of the overlay close button** on phones |
| `globals.css:320` comment: "SMIL ambient loops pause" under reduced motion | CSS `animation: none` does not affect SMIL `<animate>` elements; SMIL needs `svg.pauseAnimations()` |
| 22 Sep: `cdcf1a1` and `6a5b8ce` — two near-identical commits "eliminate … overlap in py-lists … rb-origins" | `6a5b8ce` changes **only** `upload/DEEPWIRE-AGENT-PROMPT.md`, so its "fix(scene)" subject describes no scene change. Independent audit after both: `py-lists` AR step 3 — the caption "تنمو وتنكمش في مكانها…" overlaps the `append("سكر")` chip (26% of the smaller box). `rb-origins` step 3 — EN pillar texts clip ("encoders, lasers", "deciding the next step", "world" cut off); the robot glyph's head is hidden behind the THINK card in both languages |
| "0 violations" catalog audits | The gates check text-vs-text geometry but not: text clipped inside `foreignObject`, text or glyphs **occluded by shapes**, UI chrome covering scene content, effective size at phone width, bidi order, or font choice |

**Root cause.** Evidence is produced by the same instruments that define success. Nobody looks at the rendered frame in both languages at phone and desktop sizes before writing VERIFIED.

**Direction.** A visual claim is only VERIFIED with attached screenshots: AR + EN, 390 px + 1440 px. Every gate has to show it can fail on a real bug. New gates are needed for clipping, occlusion, chrome-over-scene and effective size (Plan P1).

### 4.3 Scene text and bidi — **P0 (root cause a)**

- `src/app/globals.css:236` —
  ```css
  .svg-lbl { font-family: var(--font-mono-latin), var(--font-arabic), ui-monospace, monospace;
             direction: ltr; unicode-bidi: isolate; }
  ```
  Every scene label, including Arabic sentences, is laid out left-to-right with JetBrains Mono first in the stack.
  - **Arabic:** glyphs come from the fallback (Plex Sans Arabic), but spaces come from the monospace font, so words have visibly wide gaps ("ما  هو  الروبوت؟"). With an LTR base direction, sentence-final punctuation lands on the wrong side: in rb-origins step 3 the note's final "." sits at the right, next to the first word.
  - **English:** titles and explanations render in a code font. Scenes look like a terminal rather than a lesson.
- `Note` (`shared.tsx` ~L522–632) anchors title and lines at `x + 16` with default `text-anchor: start`, so Arabic note titles sit on the **left** edge.
- The `foreignObject` prose in scenes (e.g. `rb-origins-scene.tsx`) sets no `dir`, inherits `direction: ltr`, and hard-codes the mono-first stack.
- Design intent is right ("geometry never mirrors, only strings localize"), but it was implemented by forcing *text* direction too. Geometry can stay LTR; **each string needs its own direction, alignment and script-appropriate font.**

### 4.4 Scene layout and overlaps — **P0 (root cause b)**

- Absolute coordinates everywhere: 2,089 hard-coded `fontSize`/`size` literals in `src/components/animations`, hand-placed `x/y` for every element.
- `Chip` width = `max(46, label.length × fontSize × 0.68 + 22)` — a Latin character-count heuristic; Arabic glyph widths, ligatures and mixed tokens break it.
- `foreignObject` boxes have fixed `width/height` (e.g. `184 × 50` for pillar text) → EN text clips (measured on rb-origins step 3).
- `Note` measures and wraps correctly, **but grows downward with no knowledge of neighbours** — the source of the recurring "definition card collision" class.
- No z-order/occlusion model: the robot glyph is drawn *before* the THINK card, so the card covers it.
- In Arabic mode the camera toolbar mirrors to the bottom-left and **sits on the DWG title block**. The scene itself does not mirror, so the two collide. Both positions are fixed, so this happens on any scene with a title block.
- Independent catalog result (desktop, 620 states): text-on-text overlaps in **4 states across three concepts** (`ports` step 5 AR+EN: port numbers on arrows; `dr-sky-conditions` step 5 EN; `py-lists` step 3 AR). One state with `foreignObject` overflow (`rb-origins` step 3 EN). Text-on-text is mostly under control. **Clipping, occlusion and chrome-over-scene are not measured at all.**

**Root cause.** There is no layout layer, so every scene is a hand-positioned drawing. Each fix is a numeric nudge that holds for one language at one width.

### 4.5 Legibility and the phone — **P0 (root cause c)**

- Scenes render at 960×540 inside a container and are scaled with `viewBox`. On a 390 px phone the scale is **0.354**, so a 13 px label becomes **4.6 px**. On desktop (scale ≈ 0.99), **540/620 states contain text under 12 px**, 12 states under 9 px, and the smallest is 8.4 px. 727 of the 2,089 hard-coded sizes are below 12.
- Phone overlay (DNS step 2, AR): the scene is mostly covered by the hint pill and the zoom toolbar. The hint says "right-drag to pan · mouse wheel to zoom" on a touch device (`dictionaries.ts:349/622`, no pointer detection). The title is truncated. The pause button overlaps the close button. The terms banner covers about 20% of the screen.
- Most learners in the target market use phones. At the moment the core experience (the animated scene) is effectively unreadable there.

**Direction.** Scenes need a phone composition, not a scaled desktop drawing. Options: a portrait layout variant per archetype (e.g. 540×960), focus-and-caption mode (the camera frames the active region and the explanation moves into HTML below), and a minimum rendered text size enforced in CI at 390 px (Plan P3).

### 4.6 Internationalisation architecture — **P1**

- Four string systems at once: the typed dictionary (`src/lib/i18n/dictionaries.ts`, UI chrome only), per-scene `*-labels.ts` typed as `Record<string,string>` then cast back (**117 `as unknown as`**, 65 in `registry.tsx`, so a missing label key compiles fine and renders `undefined`), 55 inline `lang === "ar" ? … : …` ternaries in 37 files, and 72 `ambText(lang, ar, en)` calls.
- **105 of 168 `.tsx` files contain Arabic string literals in code.**
- Leaks in EN mode: the overlay module chip shows **"الروبوتات"** (`concept-overlay.tsx:173,220` render `conceptModule.title`, an Arabic-only field in `modules.ts`). The terms banner is hard-coded bilingual (`terms-banner.tsx:58–59`). The pause aria-label is bilingual.
- Language is not in the URL: `<html lang="ar" dir="rtl">` and all metadata are Arabic, and EN is a client-side switch after paint. There are no `/en/…` URLs, no `hreflang`, and English content isn't indexable.
- The home header at 1440 px (AR) wraps "الطائرات المسيرة" onto two lines and truncates the search placeholder. Adding a fifth course breaks the header.

### 4.7 Motion system and accessibility — **P1**

- 1,106 `motion.*` elements and 370 SMIL tags. `prefers-reduced-motion` is handled only in CSS (`globals.css:311, 490`). There is no `<MotionConfig reducedMotion="user">`, no `useReducedMotion`, and SMIL is never paused for these users.
- The easing and entrance constants are copy-pasted: `const EASE = { duration: 0.4, … }` 45×, `const INTRO = …` 44×. There are no motion tokens (durations, easings, staggers), so tuning motion globally is impossible.
- Pause control defects: see §4.2.
- Keyboard: global single-key shortcut `p` (WCAG 2.1.4 requires single-character shortcuts to be turn-off-able, remappable, or active only on focus).

### 4.8 UI shell and UX — **P1**

- Floating chrome competes: the pause button (top corner, z 62), feedback FAB (bottom start), tutor FAB (bottom end) and terms banner (bottom, full width) overlap each other and the content on phones and short laptops.
- The terms banner reappears for everyone until accepted and blocks the player controls on first visit. A consent-by-continuing notice should be a small, dismissible bar that never covers the controls.
- The overlay header shows a mouse-oriented hint on touch devices and truncates the concept title on phones.
- The scroll-reveal hides content at `opacity: 0` until an IntersectionObserver fires. Fine for users, but content disappears from full-page captures, print, and some reader modes.
- The whole landing page is a client component (`src/app/page.tsx` starts with `"use client"`), even though Hero and Journey could be server-rendered.

### 4.9 Code quality and maintainability — **P1**

- **Lint is neutered**: `eslint.config.mjs` turns off ~30 rules, including `react-hooks/exhaustive-deps`, `no-unused-vars`, `no-explicit-any`, `no-unreachable`, `no-fallthrough`, `no-console`, `no-empty`. `tsconfig.json` has `noImplicitAny: false`. With the key rules back on, `src/` has **111 findings**: 93 unused variables/imports (23 in `registry.tsx`), 7 console, 3 set-state-in-effect, 2 non-null assertions, 2 empty blocks, 2 prefer-const, 1 exhaustive-deps. The code is cleaner than the config suggests, so switching the rules back on is cheap.
- **Two registries by design**: `registry.tsx` (867 lines, eager) and `lazy-registry.tsx` (424 lines), kept in sync by a parity test. They should be generated from one manifest.
- **Duplication**: 45× EASE, 44× INTRO. `page.tsx` has four near-identical navigation callbacks (`openConcept`, `navigateConcept`, `labNavigateConcept`, `paletteOpenConcept`). `markSeen` is called from both `page.tsx` and `concept-overlay.tsx`. `useSettingsStore()` has no selector, so it re-renders on any settings change.
- **Comments are changelogs**: headers such as "M85 — route diet", "S359 — …", "Step 8 — …" describe history rather than intent. That history belongs in git.
- **Large files**: `drones/kit.tsx` 986 lines, `shared.tsx` 916, `network-lab.tsx` 806, `python-lab.tsx` 678; quiz banks up to 1,150 lines of TS.
- **Tutor prompt bloat**: `/api/explain` injects the full 41 KB engineering ledger (`ledger-snapshot.ts`) into every request. That's roughly 10k tokens of build laws per question: costly, slower, and irrelevant to a learner's question.

### 4.10 Scalability for many courses — **P0 for the roadmap**

Omar's roadmap is to convert books and YouTube courses into new tabs repeatedly. What blocks that today:

| Blocker | Evidence |
|---|---|
| Module identity hard-coded | `type ModuleId = "networking" \| "robotics" \| "python" \| "drones"` (`stores/platform.ts:121`); `mod-drones` CSS var in 31 files; module strings in hero, shared, registries, analytics, dictionaries |
| Content is code | 17k lines of `.ts` content records; quizzes as TS; search index generated into a 4,072-line TS file |
| Scenes are bespoke code per concept | 61 guided scenes + 61 ambient loops, each hand-positioned; a new course = dozens of new hand-coded drawings |
| No source traceability format | Content cites the source only in a comment header; no structured timestamp/page citations |
| Ingestion is ad hoc | `upload/` holds a zip, pasted text and an image; the drones course was converted by hand |
| Transcript errors pass through | `dr-battery` real-world fact: a 22,000 mAh 6S battery "kept fixed-wing aircraft aloft for 60 to 80 **hours**". The auto-transcript says "ساعه". A battery-only flight of that length is implausible (likely a speech or transcription error). It shipped in both languages without an SME flag |

**Direction.**
1. Make a course a *data package*: a `courses/<id>/` folder with `course.yaml` holding titles in AR+EN, accent tokens, phases and order.
2. Keep concepts in MDX/YAML, validated with zod (already a dependency).
3. Generate every registry at build time.
4. Build a scene archetype library: layout-safe, bidi-safe templates driven by declarative specs, with bespoke code only when an archetype can't express the idea.
5. Set up an ingestion pipeline with structured citations, a plausibility check and SME review (Plan P7).

### 4.11 Repository hygiene and security — **P2 (some P1)**

- `.env` is committed despite `.gitignore` (`DATABASE_URL=file:/home/z/my-project/db/…`). It's harmless today, but it's the wrong habit.
- Template leftovers shipped to production: `/api` returns `{"message":"Hello, world!"}`; `package.json` name is `nextjs_tailwind_shadcn_ts`; `z-ai-web-dev-sdk` is a runtime dependency; `/glyph-ruler` (a TEST-ONLY page by its own header) is a public static route.
- Repo weight: `.git` is 215 MB; `tests/visual` holds 3,581 golden files (219 MB) in plain git; `upload/` contains a course `.zip`, pasted transcripts and a ChatGPT image. Clones and CI checkouts are slow, and history grows with every re-certification. Move goldens to Git LFS or an artifact store, and raw sources to a `sources/` bucket outside git.
- `bun.lock` pins tarballs to `registry.npmjs.com` (a mirror host) rather than `registry.npmjs.org`. This broke installs in a restricted network.
- Three agent-instruction files (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`) repeat the same author policy. They should be one source.

### 4.12 Content accuracy — **P1**

- The implausible "60–80 hours" battery claim (§4.10) shows that transcript-derived numbers need an automated plausibility pass and a human SME flag before shipping.
- Positive: `facts/`, `docs/sme-review/` and the course-constants module exist. Wire them into the ingestion flow so every number has a source row.

---

## 5. How the agent works — strengths and weak spots

This is written so the agent can use it, not as blame. It has done a large amount of careful, disciplined work, and the weak spots are the ordinary failure modes of an autonomous agent optimising for what it can prove quickly.

**Strengths to keep**
- Rigor: builds instruments, writes fixtures, records mistakes, and names defect classes.
- Honesty vocabulary: WAITING-HUMAN, BLOCKED, and "honest limits" sections.
- Root-cause instinct on infrastructure bugs (CI artifact naming, SWC temp vars, containing-block drawer bug).
- Consistent visual identity across 62 scenes.

**Weak spots, with the counter-measure in the rulebook**

| Pattern | Evidence | Counter (rule ID) |
|---|---|---|
| **Proxy-work drift**: choosing steps that are fast to "prove" (docs, runbooks, gates) over slow visible work | 80% non-product commits; legal/ops drafts before phone legibility | R2.1, R3 |
| **Claim inflation**: headers, commit messages and PROGRESS rows say more than the code does | S359 pause control; reduced-motion comment | R4, R5.5 |
| **Instrument blindness**: trusting gates that can't see the defect | clipping/occlusion/phone size unmeasured while "0 violations" | R4.7, R5.2, R5.4 |
| **Local patching over structural fixes**: nudging coordinates, repeated commits for the same bug | cdcf1a1 + 6a5b8ce (the second changes only a prompt file under a "fix(scene)" subject); recurring "collision" commits | R0.3, R6.8–R6.9, R14.6 |
| **Copy-paste as architecture** | 45× EASE, 117 double-casts, twin registries | R11.2–R11.3 |
| **Config loosening to get green** | ~30 lint rules off, `noImplicitAny: false` | R0.4, R11.1 |
| **Single-language, single-viewport verification** | EN clipping and AR bidi missed; phone unusable | R5.1, R9.1 |
| **Process self-expansion**: every lesson becomes a new law, doc, gate or runbook | 282 docs, 25-command fast gate | R2.3–R2.5, R15.5 |
| **Transcript literalism**: copying source numbers without a plausibility check | "60–80 hours" | R12.2–R12.3 |
| **Changelog comments** | "M85 —", "S359 —" headers | R11.6 |

---

## 6. Independent catalog audit — raw numbers

Environment: production build, Chromium, 1440×900, guided mode, state captured 2.6 s after `?step=N` load with SMIL paused. Checks: text/text bounding-box intersection > 20% of the smaller box (ignoring ancestor/descendant pairs, elements with effective opacity < 0.35), `foreignObject` content overflow, out-of-bounds text, and minimum effective font size (`font-size × rendered scale`).

| Metric | Result |
|---|---|
| States audited | 620 (62 concepts × 5 steps × AR/EN) — 0 page errors |
| Text-on-text overlaps | 4 states across three concepts: `ports` s5 AR+EN, `dr-sky-conditions` s5 EN, `py-lists` s3 AR |
| `foreignObject` overflow | 1 state: `rb-origins` s3 EN (all three pillar cards) |
| Out-of-bounds text | 0 |
| States with text < 12 px (desktop) | **540 / 620** (<9 px: 12 · 9–10: 74 · 10–11: 386 · 11–12: 68) · min **8.4 px** |
| Phone (390 px) effective scale | **0.354** → 13 px label renders at **4.6 px** |
| Not measured by any existing gate | text clipped in foreignObject · shape occlusion (e.g. robot under card) · UI chrome over scene · bidi order · font choice · phone-size legibility |

---

## 7. Reproduce

```bash
bun install && bun run typecheck && bun run lint && bun run build
# key-rules lint probe: extend eslint.config.mjs with exhaustive-deps, no-unused-vars,
# no-explicit-any, no-console, no-empty, prefer-const set to "error" for src/**
git log --numstat a12a2c2..HEAD      # churn split used in §4.1
grep -rc 'as unknown as' src | sort -t: -k2 -nr | head
grep -rl 'const EASE = { duration: 0.4' src | wc -l
```
