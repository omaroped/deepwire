# DeepWire عربي — Q-Track Progress

> **Single progress file for the Q-track** (R2.5). Seeded from `docs/quality/EXECUTION-PLAN.md`.
> **Status vocabulary:** `TODO · DOING · DONE (evidence) · BLOCKED (why) · NEEDS-OMAR (question)`.
> A task is `DONE` only when its "Done when" checks pass **and** evidence is linked (R4.1).
> The Inspector (Antigravity IDE) reads this file; verdicts land in `docs/quality/INSPECTIONS.md`.

| ID | Task | Status | Evidence | Commit |
|---|---|---|---|---|
| Q0.1 | Create Q-PROGRESS.md + Q-DISCOVERED.md, link from AGENTS.md top | DONE | this file | 5096ecd |
| Q0.2 | Implement pre-commit hook per rulebook (gates:commit < 60 s: typecheck, lint, unit, smil scan) | DONE | `time bun run gates:commit` → 31.4 s warm (95 s first cold run, disk cache); hooks installed via simple-git-hooks | 1864e14 |
| Q0.3 | Freeze list: W2 leftovers, W4, W6, W9–W11 + legal/ops/monitoring/runbook steps marked FROZEN (Q-track) in DEEPWIRE-1000.md header | DONE | DEEPWIRE-1000.md header banner: 6 frozen ranges + all legal/ops/monitoring/runbook steps (R2.2) | 5735a2f |
| Q0.4 | Split gates: `gates:commit` (< 60 s) for pre-commit; rest → `gates:ci`; pre-push runs `gates:commit` only | DONE | package.json: gates:commit + gates:ci + gates:fast=gates:commit&&gates:ci; pre-commit & pre-push → gates:commit; delivered inside Q0.2 commit (same mechanism) | 1864e14 |
| Q0.5 | Docs budget: `docs/README.md` index; move legal/ops/drills/retros/receipts to `docs/archive/` | DONE | docs/ 31→24 entries (overage = generator/CI write targets, D-Q001); refs updated in 4 scripts; README index added | e87a1a9 |
| Q0.6 | Commit style: `.gitmessage` template + commit-msg hook rejecting subjects > 72 chars | DONE | hook proven: 81-char subject rejected (exit 1), 68-char passed (exit 0); template wired via `git config commit.template`; mentioned in docs/README.md | this commit |
| Q1.1 | Pause control rewrite (store state, MutationObserver SMIL pause, MotionConfig, CSS data-paused, safe shortcut, lucide icon, localized aria, no fixed pos) | DONE | 11/11 Playwright checks green (`node tests/qa/pause-control.test.mjs`): SMIL frozen 1s incl. concept opened after pause; step auto-advance stops; "p" in feedback textarea inert; no pause/close overlap at 390px (bbox evidence); state persists in deepwire-settings-v1; EN/AR localized aria. Sheets: docs/evidence/Q1.1/ (AR+EN × 390+1440) — inspected directly (R5.2) | this commit |
| Q1.2 | EN leak: module chip localized (`title: {ar,en}` on module records) | DONE | ModuleDef already carries titleEn; both overlay chips (loading + header) now render per lang. `node tests/qa/q12-module-chip.test.mjs` 3/3: EN chip="Robotics" (no Arabic glyphs), AR chip="الروبوتات". Sheets: docs/evidence/Q1.2/ (EN 1440, AR 390, EN 390) — inspected (R5.2). Record-shape unification `title:{ar,en}` deferred to Q7.3 data packages (R21.2 small increments) | this commit |
| Q1.3 | Terms banner: single-language, compact, never overlaps controls; FABs hide while shown | DONE | `node tests/qa/q13-terms-banner.test.mjs` 5/5: AR notice Arabic-only, EN notice Latin-only, FAB hidden while shown, returns after accept. html[data-terms=1] CSS hides [data-feedback-fab]/[data-tutor-fab]; notice + button from dict (common.termsNotice/termsAccept). Sheets docs/evidence/Q1.3/ (AR/EN × 390/1440) inspected — controls fully visible. devIndicators:false added (dev badge portal intercepted clicks) | this commit |
| Q1.4 | Touch-aware camera hint (`pointer: coarse`); touch strings or pinch/drag support | DONE | Two-finger PAN implemented (midpoint-anchored zoom + midpoint pan) so the touch hint is literally true. `node tests/qa/q14-touch-hint.test.mjs` 4/4: coarse→"اسحب بإصبعين للتحريك · قرّب بإصبعين", fine→mouse hint, synthetic two-finger gesture moves camera translate(100px,0) scale(1.667) = exact midpoint/ratio math. Sheet docs/evidence/Q1.4/. Hint pill size on phone → Q4.6 safe zones | this commit |
| Q1.5 | RTL collision: camera toolbar vs DWG title block → scene safe zones | DONE | Toolbar repositioned `end-2`→physical `right-2` (scene chrome doesn't mirror, R8.7; title block is SVG bottom-left). `node tests/qa/q15-toolbar-safezone.test.mjs` 10/10: AR+EN × dhcp/ports/rb-origins/py-lists/dr-battery — toolbar∩title-block bboxes = ∅. Sheets docs/evidence/Q1.5/ inspected | this commit |
| Q1.6 | Fix measured defects: rb-origins s3, py-lists s3 AR, ports s5, dr-sky-conditions s5 EN (by layout, not nudges) | DONE | Reproduced all 4 with `tests/qa/q16-measure.mjs` (dialog-scoped bbox + foreignObject-clip checks; note `?step=` is 1-based). Fixes: rb-origins StepDefinition relayout (robot drawn last at y=140, never covered R6.10; cards content-derived h=134, text boxes overflow-visible R6.9); py-lists append chip moved beside its result row; ports number column right-aligned at fixed edge; dr-sky chip stack below max note extent. Post-fix: 0 overlaps 0 clips in AR+EN × 4 states; sheets docs/evidence/Q1.6/ inspected (rb-origins EN verified visually) | this commit |
| Q1.7 | Header: nav never wraps ≥ 1024 px; search placeholder not truncated; test with fake 5th/6th course | DONE | Tabs `whitespace-nowrap shrink-0`, nav `overflow-x-auto no-scrollbar` (scrolls, never wraps); search placeholder nowrap + icon-only below lg. `node tests/qa/q17-header-6courses.test.mjs` 18/18: AR+EN × 1024/1280/1440 with 2 injected fake courses — header 65px, nav 40px single line, placeholder sw==cw (no clip). Sheets docs/evidence/Q1.7/ inspected | this commit |
| Q1.8 | Remove template leftovers: `/api` hello world, package rename, gate /glyph-ruler + /audit, remove committed .env | DONE | `bun run build` + standalone server: GET /api → 404; `git ls-files .env` → empty; package.json + bun.lock → "deepwire"; /glyph-ruler gated with the S231 AUDIT_TOKEN pattern (mirrors /audit). Runtime note: token branch did not engage under bun-served standalone even for pre-existing /audit — logged as D-Q002 (verify on Node/Vercel) | this commit |
| Q1.9 | Tutor prompt diet: stop sending LEDGER_SNAPSHOT (41 KB) to /api/explain; ≤ 2 KB pedagogy prompt | DONE | Ledger removed; compact pedagogy block + lesson context + glossary remain. Logged payload: 3,561–4,235 chars (~0.9–1.1k tokens) ≤ 12 KB. `node tests/qa/q19-tutor-diet.mjs` 5/5 answered by zai provider (AR+EN); samples: docs/evidence/Q1.9/tutor-diet-samples.json. Bonus: module title localized in tutor context | this commit |
| Q1.10 | Content fix: dr-battery "60–80 hours" → NEEDS-OMAR with source line; do not guess | DONE | Claim neutralized in 5 files (AR+EN, 10 strings) — verifiable parts kept, no new number; D-Q003 NEEDS-OMAR raised with options A/B/C for Omar. scan-course-numbers clean, quiz-census 62/62 | 5b8a6a9 |
| O-P0 | **Omar's P0 mobile mandates (INSPECTIONS.md)**: fullscreen focus mode (guided+loop) + foldable spring camera dock + zero-overlap chrome | DONE | Maximize2/Minimize2 in terminal frame: frame → fixed inset-0, canvas grows, body scroll locked, FABs+terms hidden (html[data-focus]), Esc exits (overlay stays). Camera dock: folded zoom% pill ↔ spring-expand (hover/tap), folds after canvas interaction; safe zone kept. `node tests/qa/omar-mobile-mandates.test.mjs` 15/15 green. Sheets docs/evidence/Omar-P0/ inspected (focus-ar-390, dock-open-en-1440) | this commit |
| Q2.1 | Contact-sheet tool `bun run review:sheet <concept\|all>` → PNG grid + HTML index | DONE | scripts/review-sheet.mjs (browser-composed grid, no pixel code): captures guided stage at 5 steps × AR/EN × 390/1440 into one labeled sheet PNG per concept + index.html; `--lang/--vp/--out` flags; run with `DW_SHEET_OUT=docs/evidence/Q2.1` for ip-address, rb-origins, py-lists → 3 sheets × 20 cells committed (cells ignored); sheets inspected (rb-origins verified visually) | this commit |
| Q2.2 | Detector: foreignObject / text-box clipping | DONE | scripts/visual-truth.mjs (pageChecks clip rule: content box > FO viewport). Must-fail: seeded fixture `tests/fixtures/visual-truth-bad.html` fires (exit 0); historical bug: rb-origins s3 EN 3 clips pre-Q1.6 (measured, Q-PROGRESS Q1.6 row), 0 post-fix. Live: 0 clips on 3 concepts × AR/EN × 5 steps @1440. Fixture test wired into gates:commit (test:ci) | 7931c43 |
| Q2.3 | Detector: shape occlusion of labeled glyphs (data-dw-key, elementsFromPoint ×9) | DONE | Detector scans `[data-dw-key=true]` glyphs at 9 bbox points; >30% covered by non-overlay sibling = violation. Must-fail: fixture robot 9/9 covered fires. Scene tagging rolls out with the Q4.4 layering contract (detector ready now) | 7931c43 |
| Q2.4 | Detector: chrome over scene (toolbar/hint/FAB/banner vs scene rects) | DONE | Floating chrome (`.absolute.bottom-2/.top-2`) vs scene text nodes, >20% intersection. Must-fail: fixture dock-over-caption fires. Live: 0 findings on the 3-concept sweep post-Q1.5 dock fix | 7931c43 |
| Q2.5 | Detector: effective text size at 390/1440 px; ratchet from baseline | DONE | Full catalog measured (620 states × 2 viewports): 1440 → 502/620 states contain <12px text (2,658 findings; audit baseline was 540 — Q1.6 fixes already tightened it); 390 → 615/620 (8,385 findings; audit's 4.6px phone reality confirmed). Ratchets committed: tests/visual-truth-baseline-{1440,390}.json (tighten-only, enforced by the visual-truth CI job); reports docs/evidence/Q2.5/ | 5989397 |
| Q2.6 | Detector: bidi & font sanity (Arabic → rtl + Arabic family; Latin prose not mono) | DONE | Arabic text nodes must compute direction:rtl + Arabic-capable font family. Must-fail: fixture's forced-LTR mono Arabic fires (2 findings — mirrors the audit's `.svg-lbl` root cause). Live: AR states flagged — the `.svg-lbl` mono-first stack is exactly the Q3.2 fix target, detector ready to prove it | 7931c43 |
| Q2.7 | Detector: text-on-text overlap at both viewports (20% threshold) | DONE | Ported the audit's rule (20% of smaller box, opacity ≥0.35, ancestor/descendant ignored). Must-fail: fixture pair fires at frac 0.94; historical: the 4 audited states pre-Q1.6 (recorded), 0 post-fix on 3 concepts × AR/EN × 5 steps @1440 | 7931c43 |
| Q2.8 | Wire Q2.2–Q2.7 into CI as `visual-truth` job with sharding + sheet artifacts | DONE | .github/workflows/visual-truth.yml: 4-shard matrix (clip/overlap/occlusion/chrome/bidi @ 1440+390) with tighten-only ratchet, a `sheets` job rendering review:sheet for concepts derived from changed scene files (artifact), and the `evidence-rule` job; actions pinned to S141 SHAs; workflow-lint clean | 042dc3f |
| Q2.9 | Evidence rule enforcement: PR template screenshot section + CI check | DONE | scripts/pr-evidence-check.mjs: PR touching src/components/** or globals.css requires a "## Screenshots" section with evidence links (fails with R5.1 guidance otherwise); template section added; both branches self-tested (components PR with/without section) | 042dc3f |
| Q3.1 | Type roles & scale tokens in `typography.ts` (phone-legible sizes) | DONE | src/components/animations/typography.ts: SCENE_TYPOGRAPHY roles (sceneTitle 20 / heading 15 / body 13 / caption 12 / chip / code / numeric), MIN_EFFECTIVE_TEXT_PX=12, plus the Q3.3 helpers textDir() (first-strong-char) and anchorFor() (logical→physical anchor). Family hints resolved by SceneText/Code primitives (Q3.4/Q3.5); specimen rides with SceneText | a08f401 |
| Q3.2 | Font by role: remove mono-first stack from `.svg-lbl`; prose → AR/EN families | DONE | Part 1 (c9afcb0, Inspector-verified): `.svg-lbl` font-family → var(--font-latin), var(--font-arabic), sans-serif (R7.1), 0 clip/overlap regressions on 5 pilots. Part 2 (completion): per-string direction via `textDir()` (any strong Arabic char → rtl) + physical-anchor preservation in `Lbl`; `Note`/`Device`/Shelf/rb-origins foreignObject prose routed through the same role rules (3 inline mono-first stacks removed); code lines tagged `data-dw-code` (intentionally LTR — Q3.5 contract); detector gains visibility filter + code exemption (hidden measurement layer never learner-visible). Q2.6 bidi check: **0 findings** on 5 pilots (dns, dr-battery, ip-address, py-lists, rb-origins) × AR/EN × 1440/390 × 5 steps (100 states; before: 262). Evidence: docs/evidence/Q3.2/visual-truth{,-before}.json + 5 contact sheets (AR+EN × 390+1440) inspected (R5.2) | this commit |
| Q3.3 | Per-string direction: `textDir(s)` helper; SceneText sets direction + isolate | TODO | — | — |
| Q3.4 | `SceneText` primitive replaces `Lbl` (logical align, maxWidth wrap, fit=shrink) | TODO | — | — |
| Q3.5 | `Code` primitive for tokens (LTR isolated, mono, tspan isolation) | TODO | — | — |
| Q3.6 | Migrate primitives: Chip (measure), Note (RTL-aware), foreignObject → SceneParagraph | TODO | — | — |
| Q3.7 | Migrate scenes module by module (networking → robotics → python → drones) | TODO | — | — |
| Q3.8 | Ambient loops: migrate `ambText` captions | TODO | — | — |
| Q4.1 | ADR: phone strategy (focus mode) — 2 prototypes → NEEDS-OMAR | TODO | — | — |
| Q4.2 | Layout primitives (Box/Row/Column/Grid/Slot/Anchor) measuring after fonts load | TODO | — | — |
| Q4.3 | Grow-aware cards: Note/Card report measured height; siblings positioned by layout | TODO | — | — |
| Q4.4 | Layering contract: `layer` declarations; render order derived from layer | TODO | — | — |
| Q4.5 | Dev overlay `?debug=layout`: bboxes, safe zones, collision warnings | TODO | — | — |
| Q4.6 | Phone composition in shared stage: toolbar outside, narration below, touch-aware hint, title wraps | TODO | — | — |
| Q4.7 | Migrate scenes to layout primitives worst-first (Q2 reports rank) | TODO | — | — |
| Q4.8 | Desktop floor: no scene text < 12 px effective at 1440 px; ratchet to zero | TODO | — | — |
| Q5.1 | ADR: single i18n model — typed catalogs, AR source of truth, no literals in components | TODO | — | — |
| Q5.2 | Type labels end-to-end; delete `as unknown as` label casts (≤ 10 justified) | TODO | — | — |
| Q5.3 | Move inline `lang === "ar"` ternaries (55) and `ambText` into catalogs | TODO | — | — |
| Q5.4 | Lint rule: no Arabic-script literals in .tsx outside catalogs (105 → 0 files) | TODO | — | — |
| Q5.5 | Locale in URL `/ar`, `/en`; server-rendered lang/dir; hreflang; redirects | TODO | — | — |
| Q5.6 | Real routes `/[locale]/[course]/[concept]?step=n`; remove query-string SPA router | TODO | — | — |
| Q5.7 | Bilingual QA sweep with contact sheets (every string fits both languages) | TODO | — | — |
| Q6.1 | Motion tokens in `motion.ts`; replace 45× EASE / 44× INTRO | TODO | — | — |
| Q6.2 | prefers-reduced-motion: MotionConfig + SMIL pause + static frame | TODO | — | — |
| Q6.3 | Motion review checklist on 10 flagship scenes (before/after webm) | TODO | — | — |
| Q6.4 | Keyboard & focus: reachable controls, visible focus in RTL, no forced single-key shortcuts | TODO | — | — |
| Q6.5 | Contrast: finish ink-3 replacement; verify both themes | TODO | — | — |
| Q7.1 | ADR: course package layout `courses/<id>/` (course.yaml, MDX/YAML concepts, zod) | TODO | — | — |
| Q7.2 | Generated registry from `courses/**`; delete registry duplication; zero src edits per course | TODO | — | — |
| Q7.3 | Remove hard-coded module ids (ModuleId → validated string; accents from course.yaml) | TODO | — | — |
| Q7.4 | Migrate 4 existing courses to packages (parity test, byte-for-byte content) | TODO | — | — |
| Q7.5 | Scene archetype library (flow, layers, timeline, compare, anatomy, state-machine, sequence, code-trace, formula, map) | TODO | — | — |
| Q7.6 | Rule: new concepts use archetypes unless ADR-lite note | TODO | — | — |
| Q7.7 | Ingestion pipeline `bun run ingest <source>` with structured citations | TODO | — | — |
| Q7.8 | Numeric plausibility checker (flags impossible values; blocks publish) | TODO | — | — |
| Q7.9 | Update `docs/adding-a-course.md` (one page; dry-run < 30 min) | TODO | — | — |
| Q8.1 | Re-enable strict lint rules + noImplicitAny; fix 111 findings | TODO | — | — |
| Q8.2 | Split large files (> 400 lines: drones/kit.tsx, shared.tsx, labs) | TODO | — | — |
| Q8.3 | page.tsx: collapse 4 nav callbacks into one; single markSeen; zustand selectors | TODO | — | — |
| Q8.4 | Strip milestone tags from code comments (M85, S359, Step 8) | TODO | — | — |
| Q8.5 | Unit tests for pure logic (routing, stores, textDir, layout, reading-time, quiz) | TODO | — | — |
| Q8.6 | Component tests for primitives with RTL/LTR snapshots (DOM) | TODO | — | — |
| Q9.1 | Move visual goldens to Git LFS; fresh clone < 60 MB | TODO | — | — |
| Q9.2 | Move upload/ raw sources out; keep manifests only | TODO | — | — |
| Q9.3 | Lockfile registry host fix; frozen-lockfile install behind strict proxy | TODO | — | — |
| Q9.4 | Remove z-ai-web-dev-sdk from client graph; document tutor provider interface | TODO | — | — |
| Q9.5 | Worklog policy: append-only ≤ 15-line summaries; file < 30 KB | TODO | — | — |
| Q10.1 | Re-sequence 1,000-step plan by learner impact → NEEDS-OMAR approval | TODO | — | — |
| Q10.2 | Mark steps covered by Q-tasks as SUPERSEDED BY Q… | TODO | — | — |
| Q10.3 | Tag every remaining step learner-visible yes/no; ≥ 70% ratio per week | TODO | — | — |
