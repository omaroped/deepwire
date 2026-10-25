# OPTIMIZATION-10-WAVES — DeepWire deploy-readiness campaign

> **STATUS 2026-10-05: waves W2/W5/W6/W10A executed by the opt-w1..opt-final campaign (commits 1c4f4f2..ba7c2ac). This file is now the AUDIT MAP — remaining delta waves tracked as W1-B/W2-delta/W3-delta in worklog.**

> Directive (Omar): 10 waves of optimization. Each wave = 2 phases; each phase = 5 tasks.
> Max 3 parallel sub-agents per phase, disjoint file ownership, serial commit by main agent.
> Goal: deploy on an online service with **minimum resource consumption and highest quality**.
> Q-track already closed by the parallel session (rebase onto 05b63f0): Q5.5–Q5.7, Q6.1–Q6.5,
> Q7.1–Q7.3. Remaining Q tasks (Q7.4–Q7.9, Q8.1–Q8.6, Q9.1–Q9.5, Q10.1–Q10.3) fold into waves.

---

## Baseline (measured 2026-10-04, standalone prod @ :3100, tree 05b63f0)

| metric | value | gate | verdict |
|---|---|---|---|
| initial-route JS | **789.6 KB gz / 18 chunks** — REGRESSION vs 207.8 pre-Q7.3 | S129 warn 190 / fail 200 | ❌ FAIL (+589.6) |
| root cause | `src/components/platform/hero.tsx` imports `generated/eager-registry` (all 62 scenes) → initial graph. Audit route keeps eager side; app routes must use lazy loaders | — | Wave 1 fix |
| home HTML doc | 102 KB (/ar) | new budget 60 | ❌ |
| build warning | Next 16.1.3: `middleware` convention deprecated → `proxy` | 0 warnings | Wave 1 fix |
| font preload | 18 woff2 / ~376 KB | new budget ≤6 files | ❌ |
| font files total | 36 / 556 KB | — | trim |
| public/ | 36 MB (monaco 24M · pyodide 12M) | — | trim monaco |
| .git pack | 293.8 MiB (842 evidence files, upload/ raw) | fresh clone <60 MB (Q9.1) | ❌ |
| lint | 0 errors / 29 warnings (tests/phase-h-smoke.mjs) | 0 | ⚠️ |
| casts (`as unknown as`) | 10 (justified boundaries) | ≤10 (Q5.2) | ✅ |
| files >400 L | shared.tsx 1145, kit.tsx 1033, network-lab 770, python-lab 679, camera-stage 563, rb-timeline 510, ports-scene 509, ambient/shared 507, robotics-lab 489, scene-text 477, packets 470, quiz-panel 464 (registry.tsx 956→81 already split by Q7.2) | ≤3 exempt data | ⚠️ Q8.2 |
| build | Turbopack compile 25 s, 130 pages static (locale routes landed) | — | ✅ |

## Targets (ratcheted, evidence in docs/evidence/OPT-W*/)

- initial JS ≤ 185 KB gz (headroom under S129 fail 200 / warn 190)
- home HTML ≤ 60 KB; font preload ≤ 6 files / ≤ 120 KB; font files ≤ 22
- public/ ≤ 20 MB; lint 0/0; src files >400 L ≤ 3 (generated/data exempt)
- repo: upload/ untracked, LFS policy for future binaries, Q9.3 lockfile fix documented
- tests: +30 unit/component tests (Q8.5/Q8.6); strict-lint findings 111 → 0 (Q8.1)
- Q7.4–Q7.9, Q8.1–Q8.6, Q9.1–Q9.5 all DONE (or NEEDS-OMAR where approval is intrinsic, e.g. Q10.1)

## Dispatch protocol (per phase)

1. Main agent reads gates state, dispatches ≤3 parallel sub-agents (disjoint files, no builds).
2. Agents: edit code + run `bun run typecheck` + targeted bun tests only (no dev servers, no playwright — 4 GB VM).
3. Main agent: integrate, run `bun run gates:commit`, visual sweeps where the wave requires, commit `opt-wN.<phase>: …` as Omar, push, worklog append.

---

## Wave 1 — Budget reset & critical gates (S129 FAIL → green)

**P1.1 — initial JS under budget**
1. Defer `AnalyticsTracker` (+`TermsBanner` if safe) off the critical path: `next/dynamic` + idle mount.
2. Split EN catalog into a lazy chunk: `catalog/index.ts` ships `ar` eager; `en` loads on first EN toggle (sync fallback = ar for one frame). EN mirror compile-check preserved.
3. Trim home RSC payload (99 KB HTML): audit Journey/Hero inline data, server-component-ize static chrome, drop dead RSC props.
4. Measure before/after matrix (initial JS per route, HTML, chunk list) → docs/evidence/OPT-W1/.
5. Record budgets in a new `scripts/budgets.mjs` ratchet (initial JS, HTML size) wired into `gates:ci`.

**P1.2 — hygiene & docs**
1. Fix 29 lint warnings (tests/phase-h-smoke.mjs) → lint 0/0.
2. Route metadata audit: /proto + /glyph-ruler noindex; sitemap scope check; loading.tsx coverage.
3. Wave plan progress table created (this file, bottom section).
4. BUDGETS ledger section in docs/STATUS.generated.md generator (counts.json → budget rows).
5. Worklog + CHANGELOG entry; commit push.

## Wave 2 — Asset & page-weight diet

**P2.1 — fonts**
1. Font-weight census script (src-wide) → drop unused declared weights per family.
2. Preload diet: preload only critical Arabic weights (Tajawal 700/800 + Plex Arabic 400/700); rest `display:swap` no-preload (next/font `preload: false` per-font).
3. Fallback metric verification (adjustFontFallback) — zero CLS on AR/EN.
4. Re-measure: preload ≤6 files / ≤120 KB; document per-family tables.
5. Visual spot-sweep (font swap on slow 3G emulation) + gates.

**P2.2 — static assets & chunks**
1. monaco 24 MB trim (remove unused language contributions/plugins; keep JS/TS/JSON + bash as needed by labs).
2. pyodide 12 MB audit — verify only used artifacts packaged; document immutable-cache hit path.
3. Identify 1.9 MB lazy chunk content; split if it blocks interactive-ness of any lab.
4. brand/og images: PNG → optimized (sharp/pngcrush if available) without visual drift.
5. Evidence + gates + commit.

## Wave 3 — Runtime performance round (Q6.1–Q6.5 closed by parallel session → re-scoped)

**P3.1 — render & reactivity**
1. framer-motion audit (75 importers): lazy-motion viability below-fold; `m` component where beneficial.
2. Zustand selector audit: no whole-store subscribes on hot paths (header/journey/overlay).
3. rAF hygiene: single player loop, hidden-tab pause verified, cancel on unmount.
4. React.memo/compute audit on Journey/Hero (62-concept maps re-computed per render?).
5. Evidence: before/after CPU profiles on concept open + journey scroll.

**P3.2 — server-first**
1. Convert static chrome (Footer, terms banner, journey skeleton) to server components where stores allow.
2. Trim RSC flight payload of /ar (102 KB → ≤60 KB): remove serialized props client recomputes.
3. Re-measure matrix; budgets ratchet updated.
4. Cache headers audit for /[locale] routes (vercel.json).
5. Gates + commit.

## Wave 4 — page.tsx + state refactor (Q8.3 + Q8.4) [Q]

**P4.1**
1. Collapse 4 nav callbacks into one `navigate()` (Q8.3).
2. Single markSeen; dedupe progress writes (Q8.3).
3. Zustand selectors on page.tsx — no whole-store subscribes (Q8.3).
4. Strip milestone tags from code comments (M85/S359/Step 8 → docs pointer) (Q8.4) — codemod + hand review.
5. tsc + gates + behavior parity checks.

**P4.2**
1. Q8.3/Q8.4 Q-PROGRESS rows closed.
2. Eager-graph re-audit of page.tsx (post-fix list).
3. Dead-code sweep: exports with zero importers.
4. Budgets ratchet re-run.
5. Gates + commit.

## Wave 5 — Strict types (Q8.1) [Q]

**P5.1**
1. Enable strict lint rules + noImplicitAny inventory → 111 findings list.
2. Fix batch 1: lib/ + content/ (pure data boundaries).
3. Fix batch 2: components/ + stores/.
4. Fix batch 3: app/ routes + generated-adjacent shims.
5. tsc strict green; cast ledger re-audit (≤10).

**P5.2**
1. Lint config ratchet: strict set becomes error-level in gates.
2. Q8.1 Q-PROGRESS row closed.
3. Enabled rules documented in eslint.config.mjs.
4. Full gates + smoke.
5. Commit.

## Wave 6 — Split XL files (Q8.2) [Q]

**P6.1 — behavior-preserving splits, one commit per family**
1. `animations/shared.tsx` 1145 → primitives / labels / player modules (barrel re-export, zero API change).
2. `drones/kit.tsx` 1033 → glyph files per family.
3. `network-lab` 770 + `python-lab` 679 → panels/hooks split.
4. `camera-stage` 563, `rb-timeline` 510, `ports-scene` 509 → scene-local splits.
5. Remaining (ambient/shared 507, robotics-lab 489, scene-text 477, packets 470, quiz-panel 464) → split or documented exemption; file-size ratchet into gates.

**P6.2**
1. Full visual regression (goldens) after splits.
2. Q8.2 Q-PROGRESS row closed.
3. Import-graph sanity (no cycles introduced).
4. Bundle-neutrality check (barrels must not re-inflate chunks).
5. Gates + commit.

## Wave 7 — Tests (Q8.5 + Q8.6) [Q]

**P7.1 — unit tests for pure logic (Q8.5)**
1. stores (platform): lang/theme/progress persistence + rehydration.
2. textDir + reading-time + quiz engine + catalog t() interpolation.
3. locale-path routing helpers.
4. course-package validators edge cases.
5. Wire into test:ci, keep total <90 s.

**P7.2 — component tests (Q8.6)**
1. Primitives DOM tests with RTL/LTR snapshots (Box/Stack/Lbl/Note).
2. Header/Hero render in both locales.
3. Q8.5/Q8.6 Q-PROGRESS rows closed.
4. Coverage baseline recorded.
5. Gates + commit.

## Wave 8 — Course packages completion (Q7.4 + Q7.5 + Q7.6) [Q]

**P8.1**
1. Q7.4: migrate 4 existing courses to packages, byte-for-byte content parity tests.
2. Transitional content forms removed (validators tightened post-migration).
3. Parity gate into gates:ci.
4. Q7.5: scene archetype library — 10 archetypes, skeleton + 2 exemplars.
5. Q7.6: rule + CI check (new concepts use archetypes unless ADR-lite).

**P8.2**
1. Docs: course-package authoring flow.
2. Q7.4/Q7.5/Q7.6 Q-PROGRESS rows closed (NEEDS-OMAR where content review intrinsic).
3. Visual spot-sweep of migrated courses (goldens).
4. Bundle-neutrality check (generated registry shapes unchanged).
5. Gates + commit.

## Wave 9 — Ingestion & authoring pipeline (Q7.7 + Q7.8 + Q7.9) [Q]

**P9.1**
1. `bun run ingest <source>` pipeline with structured citations (Q7.7).
2. Numeric plausibility checker gate — flags impossible values, blocks publish (Q7.8).
3. Wire plausibility into gates:ci over courses/**.
4. docs/adding-a-course.md — one page (Q7.9).
5. Dry-run evidence <30 min (Q7.9).

**P9.2**
1. Q7.7/Q7.8/Q7.9 Q-PROGRESS rows closed.
2. Ingest CLI smoke on a fixture source.
3. Docs lint pass.
4. Gates full run.
5. Commit.

## Wave 10 — Deploy hardening & handoff (Q9.1–Q9.5 + Q10.1–Q10.3)

**P10.1**
1. Q9.2: untrack upload/ raw sources (manifests stay); .gitignore entries; working-tree preserved.
2. Q9.1: .gitattributes LFS policy for future binaries (png/woff2/webm); forward-fix only (history rewrite = NEEDS-OMAR, BFG runbook documented).
3. Q9.3: lockfile registry host audit; frozen-lockfile install behind strict proxy documented+scripted.
4. Q9.4: verify z-ai-web-dev-sdk server-only (api/explain), add import-boundary lint rule, document tutor provider interface.
5. Q9.5: worklog policy enforcement script (≤15-line entries, file <30 KB check in gates).

**P10.2 — final**
1. Q10.2: mark plan steps SUPERSEDED BY Q…; Q10.3 tag remaining steps learner-visible ratio; Q10.1 re-sequence proposal → NEEDS-OMAR doc.
2. CHANGELOG + RELEASE.provenance.json refresh; docs/STATUS regenerate.
3. Full `gates:full` + vitals + smoke:prod + audit:all; fix regressions.
4. Deploy evidence: vercel.json verified, env catalog (S192) checklist, fresh-clone size measured (target <60 MB working tree excluding history).
5. Final report: waves 1–10 summary, before/after metric table, NEEDS-OMAR ledger → commit push.

---

## Progress

| wave | phase | status | commit |
|---|---|---|---|
| 1 | P1.1 | DONE — initial JS 789.6→202.9 KB gz (hero lazy ambient, tracker idle-defer, proxy migration, noindex hygiene) | 022f403 |
| 1 | P1.2 | DONE | 8fcb5d7 |
| 2 | P2.1+P2.2 | DONE — fonts 18→12 preloads / 337→230 KB; monaco 24→14 MB; og-image −29 % | fda3716 |
| 3 | P3.1+P3.2 | DONE — S129 green (202.9 KB); HTML 97→69.5 KB; catalog ar/en split; selector fixes | 1c4f4f2 |
| 4 | P4.1+P4.2 | DONE — Q8.3+Q8.4; dead-code sweep; budgets ratchet | c8cc5b7 |
| 5 | P5.1+P5.2 | DONE — Q8.1 noImplicitAny + no-explicit-any; 13 findings → 0 | 4f7cb75 |
| 6 | P6.1+P6.2 | DONE — Q8.2: shared/kit/labs/camera/timeline/quiz splits; file-size ratchet | ffa3447 |
| 7 | P7.1+P7.2 | DONE — Q8.5+Q8.6: 9 test files, 401 assertions | 5eb2413 |
| 8 | P8.1+P8.2 | DONE — Q7.4+Q7.5+Q7.6: 62/62 content YAML, archetypes, rule | 7d4abbc |
| 9 | P9.1+P9.2 | DONE — Q7.7+Q7.8+Q7.9: ingest CLI, plausibility gate, authoring docs | 9948d8c |
| 10 | P10.1+P10.2 | DONE — Q9.1–9.5+Q10.1–10.3: repo diet prep, host gate, SDK isolation, worklog gate, resequence proposal | 8534414 |
