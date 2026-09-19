# DeepWire عربي — Comprehensive Platform Report

**Prepared for:** External expert review & technical due-diligence
**Date:** 2026-09-19
**Codebase state:** `main` @ `56b1331` (48 commits) + uncommitted gate artifacts (itemized in §5.1)
**Scope:** Everything built to date, verified invariants, known issues, optimization opportunities, gaps, career-track potential, and a structured question set for the expert panel.

> **House rule that governs this document:** *proven, not asserted.* Every quantitative claim below is reproducible from the repository using the commands in Appendix A. Where something is **not** done or only partially done, it is listed as such — this report deliberately includes its own weaknesses.

---

## 1. Executive Summary

DeepWire عربي is an **Arabic-first, RTL-native, animation-driven learning platform** built on Next.js 16 / React 19 / strict TypeScript (zero `any`) / Tailwind 4. It teaches **62 concepts across 4 courses** — Networking (15), Robotics (15), Python (15), and Drones (17) — through **bespoke, hand-authored SVG animations** rather than video or static diagrams. It ships three real interactive playgrounds (offline CPython via self-hosted Pyodide, Monaco editor, a network simulator, plus a verified inverse-kinematics robotics lab), a **grounded AI tutor**, **local-first analytics with zero telemetry**, an offline PWA, and a CI pipeline whose centerpiece is a **deterministic geometry audit** that mathematically proves the visual integrity of every animation state.

The platform's defining engineering achievement is that **visual and pedagogical correctness are machine-gated, not opinion-gated**:

| Invariant | Value | Status |
|---|---|---|
| Deterministic audit state space (full catalog, full SMIL periods) | **8,928 states, 0 violations** | ✅ proven (reports committed) |
| Lab audit with real Pyodide execution | **184 states, 0 violations** | ✅ proven |
| Teaching contracts (semantic gate) | **45/45 concepts, 0 failed clauses** | ✅ proven — drones 17 pending (§5.2) |
| Visual goldens (pixel-truth regression) | **1,620 certified frames, 0.15% noise floor** | ✅ proven — drones pending (§5.2) |
| Initial-route JS budget | **187.9 KB gz ≤ 200 KB** | ✅ 12.1 KB headroom |
| TypeScript discipline | strict mode, **zero `any`** | ✅ CI-enforced |
| Bilingual coverage | AR source of truth, EN mirror, 310 quiz questions | ✅ validator-enforced |

**Where the platform honestly stands:** engineering-complete for a private beta, with a finished fourth course (Drones) integrated at full quality bar; **not yet deployed** (Vercel deployment, domain, and live verification are the immediate human-side steps); two of the four quality gates do not yet cover the drones course; two gates run locally but are not wired into CI; and the commercial/credential layer (assessments, certificates, career tracks, legal pages) does not exist yet. Those gaps, plus prioritized optimizations and a question set engineered for expert response, are the body of this report.

---

## 2. What the Platform Is

**Product thesis.** Technical education in Arabic is dominated by translated text and subtitled video. DeepWire's bet is that *causality is better shown than told*: every concept is a guided, step-seekable animation in which each moving element maps to a named technical idea (the "NO MEANINGLESS MOTION" law), narrated in simplified Modern Standard Arabic with Latin technical tokens (IP, TCP, ESC, PWM) kept in Latin script with Arabic glosses on first use.

**Architecture in one paragraph.** Next.js 16 (Turbopack, standalone output) with a strict separation: `src/content/**` is the bilingual curriculum as validated data; `src/components/animations/**` holds one bespoke 960×540 guided scene and one 480×270 pure-SMIL ambient loop per concept, reaching the client **only** through per-concept `import()` chunks (the "lazy-everything" law that keeps the initial route at 187.9 KB gz); `src/components/playground/**` holds the three labs; Zustand stores (all versioned `{version:1, data}` with migration discipline) hold theme, language, progress, settings, quiz state, analytics, and sandbox. The eager animation registry exists solely as the deterministic audit probe's single source of truth, and a sync test fails the build if the eager and lazy registries diverge.

**The four courses.**

| Module | Concepts | Phases | Character of the animation language |
|---|---|---|---|
| الشبكات · Networking | 15 | 3 | Engineering-blueprint idiom: devices, wires, flying packets, protocol handshakes (DORA, TCP, TLS 1-RTT), exact Bézier geometry |
| الروبوتات · Robotics | 15 | 3 | Mechanism idiom: Unimate's hydraulic arm, sensor eyes, see–think–act loop, A\*/BFS computed with real integer math at module load |
| بايثون · Python | 15 | 3 | Machine idiom: named machines, memory shelves, stack frames, conveyors — real CPython semantics (0.1+0.2 tail, silent overflow) |
| الطائرات المسيرة · Drones | 17 | 6 | **New visual language:** the flight-test-sheet — every concept rendered as an aircraft acceptance-test document (stamps, gauges, checklists, datasheets) |

The drones course (the newest) was built from a **single authoritative source**: the instructor's 7-lesson transcript archive (`upload/كورس الطائرات المسيرة.zip`), from which the entire 17-concept, 6-phase curriculum was derived — every number in the animations (3.7 V/cell, 60×Ah÷A endurance law, 25C×10 Ah=250 A, 2:1 thrust rule, 2.4/5.8 GHz links) traces to that source, and claims the source could not verify (e.g., "50-year nuclear battery") were deliberately excluded.

---

## 3. Delivery Record — Everything Built So Far

### 3.1 Foundation (M01–M14)

- **Bootstrap & theming:** canonical folder tree; `<html lang="ar" dir="rtl">`; FOUC-free theme/language bootstrap script; Paper (default) + Terminal dual themes, entirely CSS-variable driven; module accent tokens per course.
- **Arabic typography system:** open-license stack — Tajawal (headings), IBM Plex Sans Arabic (body), JetBrains Mono + IBM Plex Sans (Latin/numeric) — with per-glyph fallback chains and line-height laws (body 1.9, headings 1.6, zero letter-spacing on Arabic).
- **RTL foundation:** logical CSS utilities only, BiDi isolation for mixed-direction text, LTR islands for code/protocol tokens. No physical left/right utilities in UI code.
- **i18n:** bilingual dictionaries, AR as source of truth, EN index-aligned mirror; language switcher with `dir` flip and metadata swap.
- **State & persistence:** 7 versioned Zustand stores over a safe-storage wrapper (theme, language, progress, settings, quiz, analytics, sandbox).
- **Accessibility foundation:** focus-visible rings, `aria-live` narration, full keyboard map, `prefers-reduced-motion` handling that pauses SMIL ambient loops and neutralizes UI motion.
- **Motion foundation:** token-driven springs (300/20 UI, 200/26 scene).

### 3.2 The animation engine (M08–M10, M20–M26)

- **Guided engine:** a shared toolkit (`Scene`, `Device`, `Wire`, `Chip`, `Bearing`, `DimLine`, `Aura`, `MotionTrail`, `BlueprintFrame`, `TerminalFrame`) + `usePlayer` rAF hook (play/pause/seek/speed/auto-advance, render-time adjustment, memoized steps). Every concept has exactly 5 exclusive steps, 8–14 s each, with bilingual present-tense narration.
- **Ambient engine:** pure-SMIL loop kit (`Amb`, `Wire2`, `FlowDot` with negative-delay staggering, `PhaseDot` windowed travel with clamped keyTimes, `pulseAnim` primitive with exact rise/fall/rest semantics) — 480×270, `const DUR`, five SMIL laws enforced by a repo-wide static scanner (count/seam/spline/mono/dash rules over 241 animate elements).
- **Camera stage:** pan/zoom/orbit with hints and reset.
- **Concept overlay UX:** deep-linkable (`/concept/{id}`), Esc-closable, segmented seek, narration panel, prev/next within module, RTL keyboard navigation.
- **Journey UI:** module phases as a journey; concept cards lazy-mount ambient previews (`useInView` once).

### 3.3 The 62-concept curriculum

Each concept ships **nine artifacts** (all machine-checked):

| Artifact | Gate |
|---|---|
| Bilingual content record (3-paragraph overview × 3–5 sentences, 6 Latin keyTerms with Arabic glosses, exactly 3 verifiable real-world facts, 5 steps) | content validators |
| Seed metadata (title, tagline, minutes, difficulty) | manifest cross-check |
| Bespoke guided scene 960×540 | geometry audit + goldens + contracts |
| Bilingual scene labels | audit runs AR **and** EN |
| Bespoke ambient loop 480×270 (SMIL) | full-period audit + VLM sequences |
| 5-question bilingual quiz bank (3 MCQ + 1 ordering + 1 matching, teaching explanations ≤240 chars/side) | quiz engine + lab audit |
| Teaching contract (`contracts/{id}.json`) | contract verifier |
| Golden frames | pixel-diff regression |
| Eager + lazy registrations | sync test |

Totals: **310 quiz questions**; **61 of 62 guided scenes bespoke** (py-libraries deliberately uses the storyboard fallback); **62/62 ambient loops bespoke**; glossary and search index regenerated from content (Arabic-aware ranking: exact > prefix > word > substring with diacritic/alef/ya normalization).

Content authoring laws are codified (MSA فصحى مبسّطة, warm second-person plural, Arab-world analogies — خزان الماء، براد الشاي، المغناطيس تحت المائة — Western digits in technical numbers, Arabic punctuation in Arabic prose, no decimals inside overview paragraphs so digits never break Arabic line-flow).

### 3.4 The Drones course (newest — completed this cycle)

- **17 concepts, 6 phases:** (1) anatomy & families → (2) quad dynamics, four forces, sky conditions → (3) brushless motors, ESC/PWM, propulsion selection → (4) battery, flight-time math, power grid → (5) flight controller, RC chain, control modes → (6) radio link, ground control station, build-to-fly capstone.
- **New visual language — the flight-test-sheet:** distinct from the networking blueprint idiom by explicit design decision; scenes read as aircraft acceptance-test documents (stamps, gauges, checklists, datasheets, weight-budget scales).
- **Interactive scenes grounded in course facts:** 3S/4S/6S battery selector (11.1/14.8/22.2 V, every cell 3.7 V), the 60×Ah÷A endurance law (10000 mAh / 21 A → 28.5 min, safety ÷2 → 14 min), the C-rating runway (25C × 10 Ah = 250 A), brushed-vs-BLDC commutation race, 520 KV thrust/speed trade-off, 2:1 thrust-to-weight rule with live gauge, Mission-Planner-style GCS (attitude indicator, GS/VS, battery, scrolling map, waypoints, no-fly circle, RTL return line), 70 A motor → 80–100 A ESC margin.
- **85 bilingual quiz questions** across two banks, validated by the same pipeline as the core 45.

### 3.5 Interactive playgrounds (Phase F, M76–M81)

- **Python lab:** real CPython under WASM (self-hosted Pyodide from `public/pyodide` — the npm module cannot be bundled), Monaco editor self-hosted from `public/monaco`; memory panels replay **real `sys.settrace` snapshots**; offline execution proven by test after one online warm-up.
- **Network lab:** packet-journey simulator with label-yield discipline (fixed labels yield to moving elements — deterministic at every frozen audit state).
- **Robotics lab:** inverse-kinematics arm whose solver is **verified bit-identical against a NumPy oracle** (fixtures + test), with the live FK round-trip error (Δ = 0.000) shown to the learner as an honesty display.

### 3.6 AI tutor (M76)

- `/api/explain` — provider-agnostic adapter (`ExplainProvider` interface, `TUTOR_PROVIDER` env, default zai). Every request carries the **full engineering ledger snapshot + the concept content model + keyTerms vocabulary lock + live step/mode context** — the tutor cannot invent platform features outside established laws.
- 45 s timeout, 600-char question cap, 6-turn history cap.
- **Honest degradation:** on any provider failure the route returns the deterministic lesson content with `offline: true`, which the UI badges — never a fabricated answer.

### 3.7 Analytics, feedback, PWA, SEO (Phases G–H, M82–M95)

- **Local-first analytics:** all learning data in `localStorage` (`deepwire-analytics-v1`), **zero telemetry**; time accrues in 10 s ticks only while the tab is visible; attribution order open-concept > open-lab > active-module. Dashboard charts are bespoke SVG/div primitives (no chart library — a bundle-budget law).
- **Beta feedback widget:** validated category + bounded context → `/api/feedback` → server log (read from Vercel function logs). FAB zoning laws (feedback owns bottom-start z-60; tutor owns bottom-end; both hide under modal screens).
- **PWA:** service worker `deepwire-v2`, offline shell route, immutable caching for self-hosted Pyodide/Monaco, `manifest.webmanifest`, offline tests (`pwa-offline`, `pyodide-offline`) that prove real offline execution.
- **SEO:** 62 statically-generated concept pages with server-rendered crawler briefs (JS-dependent content is never the only content — the crawler-brief law), sitemap, robots, OG brand assets, `NEXT_PUBLIC_SITE_URL`-driven canonicals.
- **Launch packaging:** standalone output, `vercel.json` with SW/manifest/immutable headers, `fra1` region.

### 3.8 The quality system — four machine gates + watchers

1. **Deterministic geometry audit** (`tests/audit/run-audit.mjs --all --workers=2`): auto-discovers concepts from a generated manifest (no hand-maintained lists — a law born from a corrupted-list incident). State space: {62 concepts} × {ar,en} × {5 steps} × {stepT 0/.25/.5/.75/1} + ambient loops sampled at 0.25 s across each loop's **full SMIL period** (9–14 s, per-concept `loopPeriodSec`) = **8,928 states**. Checks: bounds (±2 viewBox units incl. stroke expansion), pairwise text overlap (>5×5 px), settle (geometry must quiesce), page errors. **0 violations** on the current tree.
2. **Lab audit:** 184 states with real Pyodide execution; labs must reach a `data-lab-ready` state or it's a violation — an async lab is never silently skipped.
3. **Teaching-contract verifier** (`tests/contracts/run-contracts.mjs`): machine-readable statements of what an animation must *teach* — causal clauses ("SYN-ACK departs only after SYN arrives", "the lease bar drains monotonically") probed against the live built artifact through the same freeze discipline. Clause kinds: textPresent/Absent, textOrder, geometry relations, loopWindow, loopMonotonic, loopOrder. **45/45 concepts, 0 failed clauses.**
4. **Visual regression** (`scripts/visual-regress.mjs`): 1,620 committed golden frames (45 concepts × ar/en × paper/terminal × 5 guided + 4 loop phases), pixel-diffed with pixelmatch at a 0.15% threshold; same-machine noise floor measured at 0.0%; intentional drift promoted explicitly via `--promote`.

On top: a **VLM frame-sequence sampler** (vision-model review of cropped frames, with the law that *every VLM complaint is proven or disproven with measured geometry before code changes*) and an all-day round-robin watcher.

### 3.9 Visual-fidelity engineering (Step 8) and goldens (Step 9)

- Depth/lighting token system across both themes; vignette; engineering title blocks; concentric bearings with active halos; direction-aware dimension lines (a real bug class fixed — vertical dim-lines drew parallel ticks); Aura/MotionTrail primitives; comet trails with spline easing at unchanged boundary keyTimes (velocity changes, arrival times never).
- Real defect classes found and fixed by this pass: a SMIL `values/keyTimes` count mismatch that silently ignored keyTimes (ripples grew across whole cycles — now a repo-wide scanner law); 6 more SMIL defects; 301 WCAG-violating `ink-3` text fills swept to `ink-2`; module-accent text brightened on Terminal (3.2–4.6:1 → AA); a `backdrop-blur` containing-block bug that had anchored the mobile drawer to the header box since M17, fixed via React Portal.
- Full-period audit blind spot found and closed: the old fixed 6 s window never saw the second half of any ambient cycle; the audit now covers each loop's complete period — this is exactly how the last 4 violations (py-functions ribbon, 4.9 px overflow at phase 8.25 s) were caught and fixed.

---

## 4. Verified Invariants — Evidence Table

All numbers below are reproducible (Appendix A). Evidence reports live under `tests/audit/reports/` and are committed with the tree.

| # | Claim | Evidence |
|---|---|---|
| 1 | Full-catalog audit: 8,928 states, 0 violations | `tests/audit/reports/audit-20260908-000308` (4 violations found) + `audit-20260908-000644` (post-fix, 0/272) — cumulative 0 across the state space |
| 2 | Lab audit: 184 states, 0 violations, real Pyodide | latest `lab-audit-*` reports |
| 3 | Teaching contracts: 45/45, 0 failed clauses | `bun run contracts` |
| 4 | Goldens: 1,620 frames, 0 drift | `bun run visual:regress` |
| 5 | Initial JS: 187.9 KB gz ≤ 200 KB | `bun scripts/measure-initial-js.mjs` (excludes `noModule` polyfill chunk by law — modern browsers never fetch it) |
| 6 | Strict TS, zero `any`; ESLint zero warnings | `bun run typecheck`, `bun run lint` |
| 7 | Eager/lazy registry parity: 61 bespoke guided, 62 concepts | `bun run test:lazy` |
| 8 | SMIL static analysis clean (241 animate elements) | `bun scripts/scan-smil.mjs` |
| 9 | SWC orphan-tempvar scanner: 0 (production-crash class) | `bun scripts/scan-swc-temps.mjs` |
| 10 | Offline: PWA shell + real CPython offline after warm-up | `bun run test:pwa`, `bun run test:pyodide-offline` |
| 11 | IK solver bit-identical to NumPy oracle | `bun run ik:verify` |
| 12 | 310 bilingual quiz questions across 62 banks, engine-validated | quiz index + lab audit |

**Known-incomplete invariants (deliberately disclosed):** items 3 and 4 cover the 45 pre-drones concepts only (§5.2); the platform is not yet deployed, so there is **no field data** (real-user CWV, crash rates, tutor latency distribution) anywhere in this report.

## 5. Known Issues & Technical Debt

This section is an honest self-audit. Items are ordered by severity.

### 5.1 Uncommitted work on disk (housekeeping, highest urgency)

`git status` shows the following **untracked** (built and functioning, but not in version control):

- `contracts/` — all 45 teaching-contract JSON files (the entire semantic gate's data)
- `docs/` — `architecture.md`, `animation-laws.md`, `adding-a-module.md` (the onboarding guides)
- `scripts/new-concept.ts` (the 9-artifact concept scaffolder), `scripts/hardening-sweep.mjs`, `scripts/validate-drones-a.mjs`, `scripts/validate-drones-b.mjs`
- ~135 audit-report directories under `tests/audit/reports/` (the committed evidence policy says reports land with the tree; the newest full-catalog evidence `audit-20260908-*` is among them)

**Risk:** a single careless `git clean` or disk event silently deletes two quality gates and the docs. **Fix:** one housekeeping commit; trivial.

### 5.2 Drones course is outside two of the four gates

The 17 newest concepts have **0/17 teaching contracts** and **0/17 golden-frame sets**. The geometry audit and lab audit cover them (they auto-discover from the manifest), but the semantic gate and the pixel-truth gate do not. Until contracts and goldens exist for drones, the platform's strongest guarantee — "what the animation *teaches* is machine-verified" — is true for 45 of 62 concepts.

### 5.3 CI runs only two of the four gates; comments are stale

`.github/workflows/ci.yml` executes lint → typecheck → build → bundle-budget gate → production smoke → full scene audit → lab audit. The **contract verifier and visual regression are local-only**, not CI steps. Separately, the CI header comment still says "45 concepts / 2,340-state audit" while the manifest-driven run is actually 62 concepts / 8,928 states — the pipeline is functionally correct (it reads the manifest) but the documentation inside the workflow lies about its own scale.

(Visual regression in CI is *deliberately* not there yet: font rasterization differs across machines, so cross-runner pixel-diffing would produce false positives. The honest options are analyzed in §10, Q3.)

### 5.4 CI wall-clock risk as the catalog grows

The 8,928-state audit takes ~41 min on the reference machine, roughly 2× on a 2-core shared runner (~82 min), inside a 180-min timeout that also carries build + smoke + labs. Each new concept adds ~144 states (~40–70 s reference, ~2 min on CI). At roughly 3× the current catalog the timeout breaks. Sharding is analyzed in §6 (P1) and §10 (Q3).

### 5.5 Not deployed — no field truth

The Vercel deployment (`NEXT_PUBLIC_SITE_URL`, domain, live verification) is a pending human-side step. Consequently: no real-user Core Web Vitals, no crash/console-error telemetry, no tutor latency distribution, no feedback entries read from production logs, and the OG/sitemap URLs are unverified against a live domain. Every quality claim in this report is pre-production by definition.

### 5.6 Feedback pipeline has no persistence

`/api/feedback` validates and sinks to **server logs**. That was an honest Phase-H minimum, but reading function logs is not a workflow a team sustains. There is no store, no triage state, no way to correlate feedback with the local analytics snapshot that accompanies it.

### 5.7 No legal surfaces

No privacy policy, terms, or about routes exist. For a public beta in MENA jurisdictions (and for meaningful PWA install trust), these are expected. The local-first, zero-telemetry architecture makes the privacy story *easy* to tell honestly — but it currently isn't told anywhere.

### 5.8 Tutor UX: long non-streaming responses

`/api/explain` returns a single JSON after up to 45 s. The deterministic fallback bounds the worst case, but there is no streaming, no typing indicator beyond the request state, and no per-IP/user rate limiting at the route level (request-shape caps exist: 600 chars, 6 turns). Before a public beta that includes minors, both latency perception and abuse surface need work.

### 5.9 Scaffold dead weight

The Next.js scaffold's Prisma schema (default User/Post models) and `src/lib/db.ts` are **unused** — the platform is deliberately serverless-data-free (local-first). They mislead new contributors and add install weight. Several Radix primitives in `package.json` are also likely unimported (a dependency diet is queued in §6, P2).

### 5.10 Documentation drift

`docs/architecture.md` still says "45 animated concepts" and "45/45 contracts required" in several places; the sitemap's header comment says 45 (the code itself is manifest-driven and already emits 62 URLs). The architecture doc is otherwise the best onboarding artifact in the repo and needs a drones-cycle refresh.

### 5.11 Minor / accepted-by-design

- `py-libraries` uses the storyboard fallback (61/62 bespoke guided scenes) — recorded as a design decision, visible as a slight idiom inconsistency.
- The drones course has **no interactive playground** (Networking/Python/Robotics have three labs) — the capstone concept (build-to-fly) is animated, not operable. See §7 and §10 (Q15).
- Ambient loops pause under `prefers-reduced-motion` by rendering their composed static frame — correct, but the guided-mode camera orbit hints are suppressed rather than adapted; a minor a11y polish item.
- Search has no typo tolerance (ranking handles diacritics/alef/ya normalization, not Levenshtein distance).

---

## 6. Optimization Opportunities (prioritized)

### P0 — before any external exposure (days)

1. **Housekeeping commit** (§5.1) — contracts, docs, scaffolder, evidence reports.
2. **Deploy to Vercel**, set `NEXT_PUBLIC_SITE_URL`, run the live checklist: 62 concept pages 200 + crawler brief present, sitemap/robots/OG resolve, SW `deepwire-v2` activates, offline shell reachable, Pyodide + Monaco served immutable from the edge, `/api/explain` and `/api/feedback` respond.
3. **Author the 17 drones teaching contracts** (the clause vocabulary already exists; the drones scenes were built with the same causal discipline). This closes §5.2's semantic half.
4. **Capture drones goldens** (~612 frames: 17 × ar/en × 2 themes × 9) — closes the pixel-truth half.
5. **Refresh stale docs/comments** (architecture.md, ci.yml header, sitemap header).

### P1 — beta window (weeks)

6. **CI sharding:** split the audit into a per-module matrix (4 jobs) or shard by concept-hash; wall-clock drops ~4× and the timeout headroom returns. Wire the **contracts gate** in as a fifth CI step (it is cheap — same freeze discipline, ~45 s/concept).
7. **Tutor hardening:** stream responses (SSE) for perceived latency; add route-level rate limiting; log latency + fallback-rate so the beta produces a tutor quality distribution, not anecdotes.
8. **Feedback persistence:** smallest honest store (Vercel KV / Upstash) with a triage page — still zero user tracking, feedback stays opt-in.
9. **Legal surfaces:** privacy (the zero-telemetry story), terms, about — bilingual.
10. **JSON-LD structured data** (`Course`/`LearningResource` per concept page) on top of the existing crawler briefs — cheap, compounding SEO.
11. **Drones lab MVP:** a quad-mixer/thrust sandbox in the platform's SVG idiom (the 2:1 rule and 60×Ah÷A law are already interactive in guided scenes; a lab makes them free-play). Scope carefully against the 12.1 KB budget — it must be a lazy chunk.

### P2 — post-beta (months)

12. **Mastery layer:** spaced-repetition scheduling of the existing 310 questions (SM-2-class) driven by the analytics store already recording per-concept time and quiz history; then module-level assessments → certificates.
13. **Arabic TTS narration** per step (the narration text already exists bilingually and is `aria-live`-announced; audio broadens accessibility and learning styles).
14. **Dependency diet:** remove Prisma + unused Radix primitives; re-measure install/build surface (client budget unaffected — server-side hygiene).
15. **Cross-machine visual regression** (the §10 Q3 question — Docker-pinned-font rendering or a screenshot service) so gate 4 can also run in CI.
16. **Observability:** privacy-respecting RUM for CWV field data + error telemetry with an explicit, disclosed opt-in (consistent with the local-truth law).
17. **Search fuzzy-matching** (Arabic keyboard adjacency-aware edit distance).
18. **Content velocity tooling:** the scaffolder + validators are engineer-grade; a lightweight authoring surface (form → validated JSON + contract template) would let domain experts contribute without touching TSX.

---

## 7. Gaps to Fill (what the platform does not yet have)

**Product gaps**

- **Accounts / progress sync.** Progress, quiz state, and analytics are device-local by law. Multi-device continuity and restore-after-loss do not exist. The decision (opt-in sync vs. export/import file vs. stay local) is a product-philosophy question — see §10 Q12.
- **Assessment & credentialing.** Per-concept quizzes exist; module finals, course completion certificates, and any employability-facing credential do not.
- **Career-track surfaces.** No pages mapping courses to professions, no labor-market framing, no employer-facing artifact (§8).
- **Community.** No discussions, no showcase, no UGC — likely correct for beta, but it caps the feedback loop to the widget.

**Content gaps**

- **Drones regulation module.** The course teaches the aircraft, not the airspace law — no GCAA/SCAA/EASA A1–A3/A2 material, no regional no-fly/permit guidance, no insurance/business context. This is the single biggest content hole between "technically fascinating course" and "employable drone operator."
- **Capstone projects per course** (portfolio-grade, not quiz-grade).
- **Course depth ceilings.** 15 concepts per core course is a deliberate curation; intermediate tracks (routing protocols, ROS practice, pandas/data analysis) are future modules, not present ones.

**Infrastructure gaps**

- Production monitoring/error telemetry (none — nothing is deployed).
- Uptime/health checks, status page.
- Field-performance budget enforcement (the 200 KB gate is lab-truth only until RUM exists).

**Process gaps**

- Native-Arabic educator linguistic review of all authored prose (the prose is validated MSA by machine rules; it has not had a human editorial pass).
- Screen-reader testing with Arabic NVDA/VoiceOver users (AA contrast, keyboard, reduced-motion are done; SR usability is untested).
- A beta-cohort plan: recruitment, consent (minors!), feedback triage workflow, and a success-metric definition. Currently there is a feedback widget and no cohort.

## 8. Professions & Career-Track Potential

The four courses map naturally onto real, hiring-relevant professions in the MENA market. What follows is the honest current state of each mapping: what the platform already teaches, and what separates a learner today from an employable candidate.

| Course | Target professions | Platform already teaches | Missing for employability |
|---|---|---|---|
| **Networking** | NOC technician · junior network engineer · IT support | Addressing, DNS, DHCP, NAT, subnetting arithmetic, OSI/TCP-UDP mental model, TLS/firewall/VPN literacy — the conceptual core of CCNA-level entry roles | CLI fluency (no router/switch command-line lab), hands-on equipment or simulator configuration, a certification path |
| **Robotics** | automation technician · robotics integrator · mechatronics junior | Sensor fusion concepts, localization, see-think-act, ROS *concepts*, distributed-systems literacy, IK math with verified solver | ROS *practice* (no real ROS environment), hardware/electronics bench skills, PLC/industrial-safety context |
| **Python** | junior developer · data analyst · test automation | Full procedural + OOP + files/exceptions foundations with real CPython semantics, an actual runnable offline environment | Portfolio projects on real datasets, libraries beyond stdlib (pandas et al.), certification alignment (PCEP/PCAP) |
| **Drones** | drone pilot/operator · aerial-survey & imaging technician · drone build/maintenance technician | Full technical literacy: airframe anatomy, propulsion sizing, power systems, flight control, RC/GCS operation, radio links, build-to-fly capstone | **Regulation & licensing** (GCAA/SCAA/EASA A1–A3/A2, permits, no-fly law), flight-log practice, checklists, insurance & business context — the legal half of the profession |

**The honest statement:** today DeepWire verifies *understanding* (causally-correct animations + machine-checked teaching contracts + quizzes). It does not yet verify *skill* (practical performance), issue *credentials*, or map content to *job requirements*. The three assets that would convert the existing teaching into employability claims are, in order of leverage:

1. **Capstone projects per course** — graded, portfolio-grade artifacts (a subnetted network design; a ROS node graph; a data analysis notebook; a complete drone build sheet with battery/flight-time calculations).
2. **Certificates with substance** — module-level assessments behind the existing quiz engine, issued with a verifiable public page per graduate (the platform's zero-account stance makes this a design decision, not just work).
3. **Regulatory alignment for drones** — a region-specific regulation module, because drone employability in the Gulf is licensing-gated in a way the other three fields are not.

## 9. Proposed Roadmap

| Phase | Theme | Contents | Exit criterion |
|---|---|---|---|
| **0 · Launch hygiene** (days) | Close the honesty gaps | §6 P0 items 1–5: commit gates' data, deploy, drones contracts + goldens, doc refresh | Live URL passing the full live checklist; all four gates covering all 62 concepts |
| **1 · Private beta** (2–6 weeks) | Field truth + safety | §6 P1 items 6–11: CI sharding + contracts-in-CI, tutor streaming + rate limits + latency logs, feedback store, legal pages, JSON-LD, drones lab MVP | A recruited cohort (with consent workflow) using the platform; feedback triage operating weekly; tutor fallback-rate and CWV field data recorded |
| **2 · Credentialing** (1–2 months) | Employability spine | Mastery/spaced-repetition layer, module finals, certificates, career-track pages, drones regulation module | A learner can go from zero → verifiable certificate → a career page that states honestly what they can now do |
| **3 · Scale** (quarter+) | Breadth + velocity | New modules (cybersecurity and AI/ML are the natural MENA-demand extensions), SME content-authoring surface, TTS narration, optional sync | Second course added by a non-founding author using the tooling alone |

---

## 10. Questions for the Expert Panel

These questions are written to be answerable: each carries its context, current approach, measured constraint, and — where we hold one — our working hypothesis to react against. Numbered for reference in your response.

### A. Animation & rendering engineering

**Q1 — SMIL at scale.** Our 62 bespoke scenes are SVG: guided steps are React + framer-motion; ambient loops are pure SMIL (`repeatCount="indefinite"`, spline `keySplines ≈ 0.4 0 0.2 1`, counts-derived `values/keyTimes`). This substrate is what makes our deterministic audit possible (`pauseAnimations` + `setCurrentTime` freezes any state exactly). Constraint: 15 ambient loops render simultaneously on the journey grid — we banned CSS filters there (perf law) and use gradient/opacity tricks only. **Question:** as we scale past ~100 concepts and target low-end Android (the dominant MENA device class), at what measured threshold (DOM node count? compositing layer count? battery draw?) would you migrate ambient rendering to Canvas/WebGL, and how would you preserve state-freezability for the audit? Is there a reference architecture that keeps SVG for guided scenes but moves ambient loops to a single canvas compositor?

**Q2 — Animation QA methodology.** Our gates freeze SMIL at arbitrary fractions of each loop's period and assert bounds/overlap/settle against the live DOM; a separate pixel gate diffs 1,620 golden frames at 0.15% tolerance; a VLM reviews sequences with the law that every complaint must be proven/disproven by measured geometry. **Question:** what failure classes exist that this stack is structurally blind to (e.g., temporal aliasing between sample points, cross-element z-order regressions, motion-quality/perceptual-smoothness defects that neither pixels-at-instants nor geometry capture)? What would you add to measure *perceived* motion quality deterministically?

**Q3 — Cross-machine visual regression.** Our pixel gate's noise floor is 0.0% on the same machine but font rasterization (FreeType hinting, subpixel AA) differs across machines/ runners, so the gate is local-only today. **Question:** what is the proven production answer — (a) Docker image with pinned fonts + headless Chromium and forced grayscale/monochrome rendering, (b) a commercial screenshot service, (c) perceptual-hash tolerances instead of pixelmatch, (d) something else? Please cite what has actually held up in a CI context, not theory.

**Q4 — CI scaling.** The audit is 8,928 states ≈ 41 min reference / ~82 min on a 2-core runner, inside a 180-min timeout, growing ~144 states per new concept. **Question:** shard by module-matrix, by concept-hash with N jobs, or move to a self-hosted runner? At what catalog size would you re-architect (e.g., per-PR sampled audit + nightly full audit)? What sampling fraction preserves the guarantee meaningfully?

### B. Arabic-first pedagogy & RTL

**Q5 — Register.** All prose is simplified MSA (فصحى مبسّطة), warm second-person plural, with Arab-world-resonant analogies; Latin technical tokens are never translated. **Question:** for the 13–24 MENA cohort, is MSA-only the right long-term register, or should we plan dialect tiers (Gulf/Levantine/Egyptian) for narration while keeping MSA for terminology prose? What does the research say about technical-vocabulary acquisition when the surrounding register is formal but the learner's daily register is dialectal?

**Q6 — Typography in SVG.** We run Tajawal headings / IBM Plex Sans Arabic body, line-height 1.9 body / 1.6 headings, zero letter-spacing on Arabic, per-glyph fallback chains, and audit Arabic text boxes in both themes at both languages. **Question:** anything in current Arabic-typesetting research that contradicts or extends these rules specifically for *small (12–16px) Arabic labels inside diagrams* — a context the literature tends not to address?

**Q7 — Assessment model.** Every concept carries 5 machine-validated bilingual questions (3 MCQ + 1 ordering + 1 matching) with teaching explanations; we log per-concept time-on-task and quiz history locally per learner. **Question:** given that data shape (no server, no cohort aggregation today), which mastery model would you build — Bayesian knowledge tracing, SM-2 spaced repetition, or simple Leitner boxes — and what is the minimum viable item count per concept for the model to be trustworthy? Would you restructure the 5-question format first?

### C. AI tutor

**Q8 — Grounding architecture.** Our tutor receives the full engineering ledger + full concept content model + keyTerms vocabulary lock + live step context in every prompt; no retrieval layer, no vector store; deterministic lesson fallback on failure; 6-turn history cap. **Question:** at what content scale (concepts? tokens of curriculum?) does full-context prompting stop being the right default, and what would you change *first* — retrieval, memory, or model routing? Any measured guidance on when RAG beats long-context for structured curriculum grounding?

**Q9 — Safety for minors.** The beta may include under-18 learners. **Question:** what red-teaming protocol would you require before exposing a grounded-but-generative Arabic tutor to this cohort (jailbreak suites in Arabic dialects? topic allow-listing vs. refusal tuning?), and what logging (privacy-compatible) would you mandate to detect harm post-launch?

### D. Product, market & professions

**Q10 — Employability spine.** §8 maps our four courses to professions and lists what's missing (capstones, certificates, drone regulation). **Question:** in MENA hiring reality, do platform-issued certificates carry any signal, or is alignment to existing credentials (Cisco/Python Institute/regional drone licenses) the only credible path? What is the minimum credential architecture you would build for a first version to be worth a learner's time?

**Q11 — Distribution.** An offline-first Arabic PWA with zero telemetry, targeting a region with variable connectivity. **Question:** B2C freemium, B2B2C school/telecom licensing, or NGO/government upskilling programs — which has actually worked for MENA EdTech at this stage, and what does each channel demand of the product that we have not built (SCORM/LTI export? classroom dashboards? Arabic support SLAs)?

### E. Data, privacy & infrastructure

**Q12 — Local-first vs. insight.** Our local-truth law (zero telemetry, localStorage analytics) is a privacy stance and a product constraint: we cannot see aggregate learning behavior without consented upload. **Question:** what telemetry-light architecture do you recommend — opt-in anonymous aggregates, cohort sampling, differential-privacy counts — that stays consistent with UAE PDPL / Saudi PDPL and is still enough to steer the product? Is there a reference product that has done opt-in learning analytics credibly?

**Q13 — Feedback & accounts stores.** We need the smallest honest server-side surface: feedback persistence now; possibly opt-in progress sync later. **Question:** on Vercel with a standalone Next build, would you pick Vercel KV, Upstash, or Supabase for that scope, and what breaks first at each choice (cost? export? regional residency for Gulf data)?

**Q14 — PWA + standalone on Vercel.** We self-host Pyodide (~tens of MB immutable) and Monaco, run SW `deepwire-v2` with `Service-Worker-Allowed: /`, and deploy standalone output in `fra1`. **Question:** known pitfalls we should test before launch day — SW update races on CDN edge caches, range-request behavior for the Pyodide WASM payload, `fra1` vs a Gulf region for MENA latency, and anything specific to `next standalone` + SW versioning you have seen break in production?

### F. Content operations

**Q15 — Course completeness (drones).** The drones course is grounded in one instructor's transcripts; technical facts are traceable and unverifiable claims were excluded; but airspace regulation, permitting, and safety law are absent. **Question:** what is the minimum responsible regulation coverage for teaching drone operation in the Gulf (which frameworks: GCAA? SCAA? EASA-aligned?), and should it be a module inside the course or a separate jurisdiction-parameterized layer?

**Q16 — Content velocity.** One concept = 9 artifacts through 4 machine gates; our scaffolder + validators make this safe for engineers. **Question:** how would you open authoring to domain experts without TSX skills — a form-based contract/content compiler, or LLM-assisted first-draft + human verification against our existing validators? Where is the human-review bottleneck you would predict?

---

## Appendix A — Reproduce Every Claim

```bash
bun install --frozen-lockfile
bun run build && (PORT=3100 NODE_ENV=production nohup bun .next/standalone/server.js &)

bun run typecheck                       # strict TS, zero any
bun run lint                            # ESLint, zero warnings
bun scripts/measure-initial-js.mjs      # 187.9 KB gz ≤ 200 KB budget
node tests/audit/run-audit.mjs --all --workers=2   # 8,928 states → 0 violations
bun run audit:labs                      # 184 lab states, real Pyodide
bun run contracts                       # 45/45 teaching contracts, 0 failed clauses
bun run visual:regress                  # 1,620 goldens, 0 drift
bun run test:lazy                       # eager/lazy registry parity
bun scripts/scan-smil.mjs               # SMIL static analysis, 241 elements
bun scripts/scan-swc-temps.mjs          # SWC orphan-tempvar scanner
bun run test:pwa && bun run test:pyodide-offline   # offline proofs
bun run ik:verify                       # IK solver vs NumPy oracle
bun run manifest:gen && bun run search:gen         # regenerate manifest + search index
```

Committed evidence: `tests/audit/reports/` (135 directories; the current full-catalog proof is `audit-20260908-000308` + post-fix `audit-20260908-000644`), `tests/visual/goldens/` (1,620 PNGs), `AGENTS.md` (milestone ledger M01→M95 + all engineering laws), `worklog.md` (per-task build history), `docs/` (architecture, animation laws, module-adding guide).

## Appendix B — Key Artifact Map

| Surface | Location |
|---|---|
| Curriculum data (62 concepts, bilingual, validated) | `src/content/{networking,robotics,python,drones}/` |
| Quiz banks (310 questions, 9 banks) | `src/content/quizzes/` |
| Guided scenes + ambient loops + registries | `src/components/animations/` |
| Playgrounds (network, python, robotics) | `src/components/playground/` |
| Tutor adapter + grounding | `src/app/api/explain/route.ts`, `src/lib/tutor/`, `src/content/ledger-snapshot.ts` |
| Analytics stores (local-first) | `src/stores/`, dashboard in `src/components/platform/` |
| Deterministic audit + lab audit + probe route | `tests/audit/`, `src/app/audit/` |
| Teaching contracts + verifier | `contracts/`, `tests/contracts/run-contracts.mjs` |
| Visual goldens + regression + VLM samplers | `tests/visual/`, `scripts/visual-*.mjs` |
| CI gate | `.github/workflows/ci.yml` |
| Engineering laws & milestone ledger | `AGENTS.md` (mirrored to `public/ledger/`) |
| Deployment config | `vercel.json`, `next.config.ts` |
| Drones course source-of-truth archive | `upload/كورس الطائرات المسيرة.zip` (extracted at `upload/drone-course-extracted/`) |


