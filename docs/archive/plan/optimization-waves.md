# DeepWire — Optimization Waves Master Plan (v1)

> Directive: Omar's 10-wave optimization phase — deep analysis first, then a huge plan,
> then wave-by-wave execution with 3 parallel sub-agents, no stopping between waves.
> End state: deployable to production with **minimum resource consumption + highest quality**.
> Author: Coder (autonomous loop) · Date: 2026-10-11 · Status: SUPERSEDED-BY-RECONCILIATION

## ⚡ RECONCILIATION (2026-10-11, post-rebase onto ba70b83)

A **parallel session executed the full campaign on origin/main** before this plan's dispatch:
`docs/archive/plan/OPTIMIZATION-10-WAVES.md` (opt-w1..opt-final, commits 1c4f4f2..ba7c2ac) + the
delta series w1-restore..w4-offline (e774bd3..ba70b83), ending in a "deploy-ready certified"
worklog entry. This document's §0/§wave tables were drafted against the pre-merge tree — the
campaign's canonical audit map is `docs/archive/plan/OPTIMIZATION-10-WAVES.md`; both plans are kept
as history.

**Verified campaign results (origin/main):** initial JS 789.6 → **180.5 KB gz** (budgets ratchet
`budgets.json` wired into gates), home HTML 97 → 69.5 KB, lint 0/0, strict types 0 findings,
XL files split with a file-size ratchet, fonts 18 → 12 preloads / 230 KB, monaco 24 → 14 MB,
401 test assertions added, course YAML 62/62, ingest CLI + plausibility gate, SW restored v3
(locale + RSC lanes), PWA offline all pass, locale routing `/ar` `/en` live, vercel.json
(headers, fra1), docs/DEPLOY.md runbook + env catalog + doctor.sh.

**Residual gaps found by this session's re-measurement (executed as Wave R):**

| # | Gap | Evidence | Action |
|---|-----|----------|--------|
| R1 | next.config optimizer flags never landed | next.config.ts unchanged: no `optimizePackageImports`, no `compiler.removeConsole`, no explicit `productionBrowserSourceMaps:false` | Wave R-A |
| R2 | LazyMotion rollout never decided/rolled | 86 `framer-motion` importers, 0 LazyMotion; measure whether `motion` is even in the initial chunk post-campaign before deciding | Wave R-A |
| R3 | Server boot + idle/loaded RSS never recorded | no resource-consumption artifact despite the "minimum resources" directive | Wave R-B |
| R4 | Client heap-growth verification post-leak-fix | w3-delta fixed a leak; no growth-over-navigations proof exists | Wave R-B |
| R5 | SW cache eviction policy unverified | sw.js v3 restored; check precache/runtime caps | Wave R-B |
| R6 | Freeze: no post-campaign `gates:full` on merged HEAD, no tag | tags end at v0.9.1 | Wave R-C |

**Wave R protocol:** same dispatch law (≤3 parallel agents, disjoint files, orchestrator runs
gates), small-step commits as Omar, push after each phase.

### Wave R — EXECUTED (2026-10-11, commit ea64fd9)

| # | Result | Evidence |
|---|--------|----------|
| R1 | next.config flags landed: `productionBrowserSourceMaps:false`, `compiler.removeConsole(exclude error/warn)`, `experimental.optimizePackageImports [lucide-react, framer-motion]` — build clean 139/139 pages, 0 warnings | docs/perf/wave-r-bundle.md |
| R2 | LazyMotion verdict **NO-GO**: 0 framer-motion matches in the `/ar` initial graph (15 chunks); motion lives only in 2 lazy course chunks (42.1 KB gz each, byte-duplicated — post-deploy dedup candidate) | docs/perf/wave-r-bundle.md |
| R3 | Standalone: boot **0.6 s**, idle RSS **136 MB**, loaded **138–149 MB** → fits a 512 MB container with ≥65 % headroom | docs/perf/wave-r-resources.md |
| R4 | Heap-growth over 20 navigations **PASS** (5.7 → 7.1 MB after GC; retained heap flat 4.7→6.9 MB over 10 GC'd navs) — the w3-delta leak fix holds | scripts/wave-r-heap.mjs |
| R5 | SW cache caps applied: FIFO trim shell 80 / static 400 / runtime 60, precache-protected, wasm deliberately uncapped; VERSION v3→v4; `pwa-offline.mjs` gained a cap assertion (PASS: shell 13, static 57) | public/sw.js, tests/pwa-offline.mjs, docs/perf/wave-r-sw.md |
| R6 | Freeze: `gates:fast` on final HEAD + tag `v0.9.2-opt` | this commit + tag |

SEO observation (report-only): the homepage ships zero `<a>` elements — programmatic journey-graph
navigation only. Crawlability impact should be reviewed post-deploy (flagged in wave-r-resources.md).



---

## 0. Measured State (Phase 0 deep analysis — the facts every wave works from)

| # | Dimension | Measurement | Verdict |
|---|-----------|-------------|---------|
| A | Initial route JS (gz) | **201.1 KB** vs budget warn 190 / fail 200 | 🔴 AT FAIL LINE — biggest deploy risk |
| B | `bun run lint` | 29 warnings, 0 errors (was 111 findings pre-Q5.4) | 🟡 not zero |
| C | tsc | 0 errors (gates:commit green at `79a9830`) | 🟢 |
| D | Files >400L (non-generated) | `shared.tsx` 1143, `kit.tsx` 1008, `registry.tsx` 956, `network-lab` 770, `python-lab` 679, `camera-stage` 563, `globals.css` 567, `rb-timeline` 510, `ports-scene` 509, `ambient/shared` 507, `robotics-lab` 489, `scene-text` 477, `net.ts` 473, `packets-scene` 470, `quiz-panel` 464, +6 more 400–462 | 🟡 ~21 files violate the >400L law |
| E | `src/lib/search-data.ts` | 4072L — generated (`search:gen`), imported somewhere in the client path | 🟡 loading path unverified |
| F | `public/` weight | monaco **24M**, pyodide **12M**, brand 156K, ledger 56K | 🟡 fine IF strictly on-demand; cache strategy unverified |
| G | framer-motion | 75 files import `motion` directly; **LazyMotion/domAnimation: 0 usages** | 🟡 known size lever unexploited |
| H | lucide-react | 19 import sites | 🟢 small; verify named imports only |
| I | Client components | 175 `"use client"` files; 6 page routes; lazy-registry already code-splits 62+ scenes | 🟢 architecture sound, verify platform chrome |
| J | Dynamic routes | `audit`, `proto`, `glyph-ruler` = `force-dynamic` dev tools | 🟡 shipped in prod bundle? exclusion plan needed |
| K | API routes | 5 (`explain` uses z-ai-web-dev-sdk server-side only) | 🟢 scoped; headers/caching review pending |
| L | Deps | 16 runtime deps, lean; zod/zustand/xyflow/cmdk all used | 🟢 census pending for kill/move list |
| M | Tests | test:ci 14 suites, 244+ assertions; 2594 files under tests/ (incl. evidence) | 🟢 exists; runtime cost unmeasured |
| N | next.config | standalone output ✓, poweredByHeader off ✓, strict-mode off (W3 recorded), **no optimizePackageImports / removeConsole** | 🟡 levers open |
| O | TODO/FIXME markers | 0 | 🟢 |
| P | Working tree | 2 stale upload/ assets deleted-but-uncommitted | 🟡 commit as hygiene baseline |
| Q | reactStrictMode false | recorded W3 item | 🟡 wave for the pass exists |
| R | SW/PWA | sw.js present; cache list vs new bundle needs re-verify after cuts | 🟡 |

**Non-negotiables during all waves** (inherited laws): gates:commit must stay green; AR-truth i18n law (no
Arabic literals in .tsx); SMIL ban in guided scenes; reduced-motion twin for every animation; SME content
frozen (no fabricated numbers); commit subject ≤72 chars; author `Omar <omaroped1@gmail.com>`; small-step
commits pushed after every wave.

## 0.1 Execution protocol (all 10 waves)

1. Each wave = 2 phases × 5 units. Each phase dispatches **3 parallel sub-agents** (max concurrency)
   with **disjoint file ownership** — no two agents touch the same file in the same batch.
2. Agents: read `worklog.md` → work their units → append their section (`Task ID: Wn-X`) → return a
   structured report. Agents never run full `gates:commit` (4 GB VM memory law) — the orchestrator runs
   gates once per phase batch, then commits + pushes.
3. Between waves: `gates:commit` must exit 0 → wave commit → push → next wave starts immediately.
4. Every optimization that changes a measured number updates `docs/perf/bundle-baseline.json` or the
   relevant ratchet file **in the same commit** with the number in the commit body.
5. Risk law: no unit may change user-visible behavior. Visual truth = existing detectors + sheets.
   If a unit risks drift, it ships behind a flag or is split.
6. Rollback: any wave that fails verification twice is reverted (`git revert`), the unit is re-scoped
   into a follow-up, and the wave continues without it. Waves never block each other on nice-to-haves.

**Success metrics (end of Wave 10):**
- Initial route JS ≤ **170 KB gz** (−15% vs today, comfortably under warn).
- lint 0 warnings · tsc 0 · zero files >400L outside generated/allowlisted.
- All routes static or intentionally dynamic with a documented reason.
- `gates:full` green including build + repo-size check; fresh-clone build reproducible.
- Deploy artifact verified: standalone server boots, smoke:prod passes, memory footprint recorded.

---

## WAVE 1 — Measure, Configure, Census *(deploy truth before cutting)*

**Goal:** turn every open question in §0 into a measured number + a kill/move list; ship the two safe
config wins. No behavioral change.

### Phase 1A (agents in parallel)
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W1-U1 | Fresh prod build + initial-JS truth | `bun run build` (kill stale 305M .next first), `bun scripts/bundle-delta.mjs`, `bun scripts/dissect-initial-js.mjs` | `docs/perf/wave1-bundle-report.md`: chunk table, top-10 contributors, build wall-time + peak RSS |
| W1-U2 | next.config optimizer flags | add `compiler.removeConsole` (prod, keep error/warn), `productionBrowserSourceMaps: false`, `optimizePackageImports: ["lucide-react","framer-motion"]` | tsc 0; flags documented in-file; no dev regression (dev boot check) |
| W1-U3 | Dependency census | map every of 16 deps → import sites, server/client boundary, bundle presence | `docs/perf/dep-census.md`: per-dep verdict KEEP/TRIM/MOVE-DEV/REMOVE + evidence |
| W1-U4 | lucide-react import audit | list all 19 sites; flag any `*` barrel or non-named import | report in dep-census.md; patch any barrel import |
| W1-U5 | framer-motion LazyMotion feasibility | measure whether `motion` lands in initial chunk (from U1 data); prototype `LazyMotion strict` risk list (75 files) | `docs/perf/wave1-motion-report.md`: go/no-go + migration cost estimate |

### Phase 1B (agents in parallel)
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W1-U6 | API routes census | read 5 routes: runtime, body size, caching headers, SDK call path in `explain` | `docs/perf/wave1-api-report.md`; missing cache headers listed |
| W1-U7 | search-data loading path | trace `src/lib/search-data.ts` (4072L gen) → importers → client or server chunk | written verdict: if in initial bundle → split plan for Wave 2 |
| W1-U8 | Dev-route exposure audit | check `audit`/`proto`/`glyph-ruler`: sitemap, sw precache, nav links, robots | report + sitemap patch if they leak |
| W1-U9 | Fonts/preloads/sw cache audit | layout font strategy, `<link rel=preload>` inventory, sw.js precache list vs public sizes | `docs/perf/wave1-assets-report.md` with a cache-diet proposal |
| W1-U10 | Budget ratchet prep + wave synthesis | draft new baseline JSON (apply only after Wave 2 wins); merge U1–U9 findings into a prioritized Wave-2 work order | `docs/perf/wave1-summary.md` |

**Wave gate:** gates:commit 0 → commit `w1: measurement pass + optimizer flags + dep census` → push.

---

## WAVE 2 — Initial JS Reduction *(the 201 KB → ≤180 KB wave)*

**Goal:** execute the Wave-1 work order. Every KB verified by re-measure.

### Phase 2A
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W2-U1 | search-data route fix | if client-reachable: dynamic `import()` behind interaction/lazy route | initial chunk delta recorded; search still works |
| W2-U2 | LazyMotion rollout (if GO from U5) | `LazyMotion features={domAnimation}` at root + `m.` swap in initial-route files only (scenes already lazy) | no visual drift on home/concept sheets; delta recorded |
| W2-U3 | Dep removals from census | execute REMOVE/MOVE-DEV verdicts | build + smoke pass; commit lists each removal |
| W2-U4 | lucide deep-import patches | any barrel → named imports | bundle delta recorded |
| W2-U5 | Platform chrome split check | header/footer/terms-banner/journey: ensure below-fold chrome not in initial route graph | verdict + patch if cheap win |

### Phase 2B
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W2-U6 | Monaco/pyodide load-path proof | confirm zero preload/prefetch of 24M+12M; labs load on interaction only | evidence grep + network log from prod server |
| W2-U7 | sw.js precache diet | remove any heavy assets from precache; runtime-cache the rest | PWA offline test still green (`test:pwa`) |
| W2-U8 | Re-baseline bundle | `bundle-delta.mjs --save-baseline` if ≤195 | baseline JSON updated in same commit |
| W2-U9 | Second measurement build | full re-run of U1 pipeline post-cuts | wave2 report: before/after table |
| W2-U10 | Dev-route exclusion decision | if prod-safe: env-gate the 3 dev routes out of the build (or keep + document why) | build output shows decision applied |

**Wave gate:** gates:commit + `smoke:prod` 0 → commit `w2: initial-js cuts — <delta> KB` → push.

---

## WAVE 3 — Static & Server Efficiency *(cheapest possible hosting)*

**Goal:** every route static where possible; server answers from cache; memory footprint minimized.

### Phase 3A
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W3-U1 | Static-generation audit | all 6 routes + concept/[id]: verify prerender in build log; kill unneeded dynamic | build log shows static markers for all content routes |
| W3-U2 | Caching headers policy | immutable for `/_next/static`, correct `Cache-Control` for public assets, no-store for API POST | headers verified with curl on standalone server |
| W3-U3 | `explain` API diet | review SDK call path: timeout, max tokens, error caching, rate-limit guard | route report; no orphan awaits |
| W3-U4 | Standalone output slim | verify `.next/standalone` carries no dev leftovers; node_modules pruning check | standalone size before/after recorded |
| W3-U5 | React strict-mode W3 pass prep | inventory effect-heavy components; classify double-invoke risk | decision doc: flip now (with fix list) or keep-off with rationale |

### Phase 3B
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W3-U6 | globals.css 567L audit | dead rules, duplicate token blocks, unused utilities | CSS cut recorded; visual truth sheets 0 drift |
| W3-U7 | Layout/fonts final check | Arabic font subset strategy: preload only used weights, `font-display` | LCP-relevant font audit doc |
| W3-U8 | Image/asset policy | next/image vs raw `<img>` census; brand/ SVG optimization | no unoptimized raster in critical path |
| W3-U9 | PWA/offline path re-verify | `test:pwa` + offline page render on fresh server | pass + evidence |
| W3-U10 | Server boot measurement | standalone boot time + RSS idle on this 4 GB VM | recorded in wave3 report; target baseline for deploy |

**Wave gate:** gates:commit 0 → commit `w3: static/caching/server efficiency` → push.

---

## WAVE 4 — Lint Zero & Code Hygiene *(merge P17/P20)*

**Goal:** 29 warnings → 0; dead code out; the 10 remaining `as unknown as` casts documented or removed.

### Phase 4A
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W4-U1 | Fix all `no-unused-expressions` warnings | truthy-expression → explicit `if`/void; batch by file | lint count drops; tsc 0 |
| W4-U2 | Remaining warnings sweep | classify 29 findings by rule; fix or justify-with-disable-comment (only with rationale) | `bun run lint` = 0 problems |
| W4-U3 | Cast hygiene | the 10 `as unknown as` sites: narrow with real types where feasible | casts ≤10 with per-cast justification doc refreshed |
| W4-U4 | Dead code sweep | unused exports, unreferenced helpers, commented-out blocks in src/ | rg-verified removals; tsc 0 |
| W4-U5 | upload/ hygiene commit | commit the 2 stale deletions; verify no other stray assets tracked | clean `git status` |

### Phase 4B
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W4-U6 | scripts/ consolidation audit | 171 scripts: mark unused/duplicated one-offs for scripts/attic/ (not deleted — history law) | scripts inventory doc; gates unaffected |
| W4-U7 | Console/error-handling pass | unhandled promise rejections, empty catch blocks in src/ | 0 empty catches outside documented boundaries |
| W4-U8 | Types pass | non-null `!` assertions census; replace with real guards where cheap | census doc; risky sites fixed |
| W4-U9 | ESLint rule upgrade | consider `no-restricted-imports` guard: `framer-motion` → `m` (if W2-U2 GO), forbid `next/image` bypass | new rules fire on fixture, 0 on src |
| W4-U10 | Hygiene evidence | before/after lint counts into Q-PROGRESS + worklog | wave4 report |

**Wave gate:** lint 0 problems + gates:commit 0 → commit `w4: lint zero + hygiene` → push.

---

## WAVE 5 — File Decomposition *(merge P18 — the >400L law)*

**Goal:** every non-generated file ≤400L, split along already-existing seams. Pure moves, zero behavior change.

### Phase 5A (batch 1 — biggest first)
| Unit | Task | Files (L) | Split plan |
|------|------|-----------|------------|
| W5-U1 | animations/shared.tsx (1143) | primitives vs renderer vs registry-glue → `layout/` + `shared-*.tsx` | exports stable; lazy-registry untouched |
| W5-U2 | drones/kit.tsx (1008) | glyph parts → `drones/kit/` sub-files | re-exports keep import paths alive |
| W5-U3 | registry.tsx (956) | tables per course → `registry-*.ts` data modules | tsc proves tree identity |
| W5-U4 | network-lab.tsx (770) | panels → `playground/network-lab/` | no prop-shape changes |
| W5-U5 | python-lab.tsx (679) | console/editor panes out | same |

### Phase 5B (batch 2)
| Unit | Task | Files (L) | Split plan |
|------|------|-----------|------------|
| W5-U6 | camera-stage.tsx (563) + robotics-lab.tsx (489) | focus camera → own file; lab tabs out | detector sweep 0 |
| W5-U7 | rb-timeline (510), ports (509), ambient/shared (507) | per-scene sub-components | SMIL law scan 0 |
| W5-U8 | scene-text (477), net.ts (473), packets (470) | text helpers vs geometry; net protocol tables | unit tests pass |
| W5-U9 | quiz-panel (464) + remaining 400–462 files (≈6) | mechanical seams | wc -l proof table in commit body |
| W5-U10 | Decomposition proof | full detector sweep (390+1440 × AR/EN) on touched scenes | all six detectors 0; sheets saved |

**Wave gate:** gates:commit 0 + detector sweep 0 → commit `w5: >400L decomposition — 21 files` → push.

---

## WAVE 6 — Runtime Performance *(client-side speed)*

**Goal:** animation platform runs at 60 fps on low-end phones; React work minimized; no long tasks on first paint.

### Phase 6A
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W6-U1 | Zustand selector audit | all stores: whole-store subscriptions → selector form; `useShallow` where objects | no re-render storms in profiler evidence |
| W6-U2 | usePlayer/render loop audit | rAF loops: only transform props (translate/scale/opacity); layout-thrash check | motion gates (period/velocity) 0 |
| W6-U3 | Long-task hunt | prod server + trace: tasks >50 ms on home/concept load | report; fixes for top 3 offenders |
| W6-U4 | Search index perf | command-palette search: precompute index, memo filter, debounce | search interaction <16 ms per keystroke |
| W6-U5 | List virtualization check | journey/quiz/collection lists: any unbounded renders → windowing | documented verdicts |

### Phase 6B
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W6-U6 | Reduced-motion twin re-verify | every animation touched since Q3: prefers-reduced-motion path | sweep confirms 100% coverage |
| W6-U7 | Event listener hygiene | passive:true for scroll/touch; remove on unmount | census + fixes |
| W6-U8 | Memoization audit post-react-compiler | compiler already on — find manual memo/useMemo that fights it | remove conflicting memoizations |
| W6-U9 | Image/decoding hints | `decoding=async`, `fetchPriority` on LCP image, content-visibility for below-fold sections | LCP path documented |
| W6-U10 | Runtime perf report | vitals.mjs run before/after | wave6 report with numbers |

**Wave gate:** gates:commit + motion gates 0 → commit `w6: runtime performance` → push.

---

## WAVE 7 — Memory & Asset Diet *(RAM + disk = hosting cost)*

**Goal:** the deployed artifact is as small and light as the content allows; client memory bounded.

### Phase 7A
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W7-U1 | public/monaco 24M diet | editor workers/chunks actually referenced; strip unused languages | monaco dir size cut recorded; labs work |
| W7-U2 | public/pyodide 12M verify | only needed packages shipped; offline test still passes | pyodide-offline test green |
| W7-U3 | brand/ledger asset pass | SVG minify, ledger JSON slim, favicon set complete-but-lean | sizes table before/after |
| W7-U4 | docs/evidence weight check | heavy evidence stays in repo? git repo-size check vs deploy artifact (deploy ships standalone only) | confirm evidence NOT in standalone |
| W7-U5 | Generated data re-gen | `search:gen`, `manifest:gen`, `checklists:gen` fresh + dedup | diff minimal; sizes recorded |

### Phase 7B
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W7-U6 | Client memory audit | leaked listeners/observers/intervals on route change (Playwright loop + heap snapshots) | no growth over 20 navigations |
| W7-U7 | SW cache eviction policy | LRU cap on runtime cache; stale entries evicted | test:pwa + sw unit checks |
| W7-U8 | Standalone final size | du after all waves of cuts | number recorded; deploy-artifact size target set |
| W7-U9 | Content payload check | concept pages: any giant inline JSON payloads (quiz/seeds) chunked or streamed | biggest RSC payload measured <200 KB |
| W7-U10 | Asset diet report | totals: repo vs deploy artifact | wave7 report |

**Wave gate:** gates:commit + test:pwa + pyodide-offline 0 → commit `w7: memory/asset diet — <saved>MB` → push.

---

## WAVE 8 — Test & Gate Hardening *(merge P19)*

**Goal:** the quality net is fast, deterministic, and covers the optimizer's own claims.

### Phase 8A
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W8-U1 | gates:commit timing | measure each stage; move slow non-blocking stages to gates:ci | timing table; commit gate <90 s |
| W8-U2 | Bundle-delta gate wiring | make bundle ratchet fail (not just warn) on >+5 KB regression | gate test added |
| W8-U3 | Store/hook unit coverage | platform/sandbox/analytics stores + usePlayer/useReveal: missing edge cases | new assertions green |
| W8-U4 | i18n catalog parity edge tests | t() interpolation edge cases (missing param, nested) | assertions added |
| W8-U5 | API route contract tests | health/version/feedback/csp-report/explain: request/response contracts | contracts suite extended |

### Phase 8B
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W8-U6 | Flake isolation | identify any known-flaky gate; quarantine + retry-once policy documented | 3 consecutive green full runs |
| W8-U7 | Determinism re-verify | determinism-selftest + motion gates on the post-optimization code | 0 |
| W8-U8 | CI workflow lint & future CI plan | workflows:lint pass; document a GitHub Actions shape that runs gates:fast on PR | plan doc |
| W8-U9 | Evidence pruning law | old contract reports (2594 files) get a retention policy | docs updated; repo-size check passes |
| W8-U10 | Test suite report | counts before/after; wall-times | wave8 report |

**Wave gate:** gates:fast 0 → commit `w8: test/gate hardening` → push.

---

## WAVE 9 — Deploy Readiness *(the ship wave)*

**Goal:** one-command, reproducible, safe deployment — either Vercel or standalone VPS, decision documented.

### Phase 9A
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W9-U1 | Deploy target decision doc | Vercel vs VPS+standalone vs container: cost, memory, PWA/SW implications | ADR-0016 draft |
| W9-U2 | Env catalog verify | every env var documented in .env.example; S192 guard tested both paths | guard tests pass |
| W9-U3 | Security headers verify | CSP (incl. report endpoint), HSTS, frame/mime headers on standalone + headers policy | curl evidence per route class |
| W9-U4 | Standalone deploy script | `scripts/deploy.sh`: build → upload → boot → healthcheck → rollback hint | script dry-run on VM |
| W9-U5 | Healthcheck & versioning | /api/health reports build id + uptime; /api/version honest | curl evidence |

### Phase 9B
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W9-U6 | Smoke:prod on standalone | full prod-smoke suite against the deploy artifact | 0 |
| W9-U7 | OG/meta/social verify | share cards for home + one concept; hreflang correctness (pre-Q5.5 state documented) | evidence captures |
| W9-U8 | robots/sitemap/manifest final | sitemap complete w/o dev routes; manifest icons/scope verified | tooling checks 0 |
| W9-U9 | Resource consumption report | idle RSS, RSS under load, boot time, cold vs warm | final numbers table |
| W9-U10 | Deployment runbook | docs/runbooks/deploy.md: prerequisites, steps, rollback, monitoring hooks | runbook complete |

**Wave gate:** gates:fast + smoke:prod 0 → commit `w9: deploy readiness + runbook` → push.

---

## WAVE 10 — Final Ratchet, Polish & Freeze

**Goal:** everything measured, documented, locked. Repo handed to Omar deploy-ready.

### Phase 10A
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W10-U1 | Final full build + gates:full | complete pipeline on clean checkout of HEAD | 0; wall-time recorded |
| W10-U2 | Bundle final re-baseline | final number vs Wave-1 (201.1 KB) | delta documented; baseline updated |
| W10-U3 | AGENTS.md refresh | reflect post-optimization laws (new rules from waves, budgets, runbook pointers) | AGENTS.md current |
| W10-U4 | Q-PROGRESS + TASKS.md reconciliation | all wave units archived with commit hashes | ledgers accurate |
| W10-U5 | a11y final pass | keyboard traps, focus order on touched pages, RTL check post-splits | sweep 0 |

### Phase 10B
| Unit | Task | Method | Acceptance |
|------|------|--------|------------|
| W10-U6 | Vitals final | vitals.mjs + vitals budget doc | within budget or documented exception |
| W10-U7 | Visual regression final | visual:goldens + visual:regress full | 0 drift vs sheets |
| W10-U8 | README/deploy story | README gets the 5-line deploy section pointing at runbook | docs-lint 0 |
| W10-U9 | SME decision points recap | OPEN_QUESTIONS.md refresh — what still needs Omar (incl. Q5.5 locale-in-URL parked decision) | doc current |
| W10-U10 | Freeze commit + tag | `v0.9.2-opt` tag; final push; summary worklog entry | tag on origin |

**Wave gate:** gates:full 0 → commit `w10: freeze — optimized & deploy-ready` → push → tag.

---

## Appendix A — Parked (NOT in waves, NEEDS-OMAR)

- **Q5.5 locale-in-URL** (`/ar`, `/en` routing + hreflang) — fundamental routing change; deploy first, decide after (ADR-0015 already NEEDS-OMAR).
- **P02 OPEN_QUESTIONS.md items** — 4 SME decision points, untouched by optimization.
- **reactStrictMode flip** — W3-U5 produces the decision; flip executes only with fix list.

## Appendix B — Agent assignment template (every phase)

- **Agent A** = biggest/structural units. **Agent B** = config/tooling/census units. **Agent C** = reports/verification units.
- Rules passed to every agent: read worklog.md first; disjoint file ownership; NO full gates run
  (memory law — orchestrator runs gates); append `Task ID: Wn-X` section to worklog.md; return
  structured report (files touched, numbers, risks).
- Parallel batches per phase: A+B+C concurrent → orchestrator merges → gates → commit → push → next phase.

## Appendix C — Measurement commands (canonical)

```bash
bun run build                       # fresh artifact (SW_KILL=1 for sw kill)
bun scripts/bundle-delta.mjs        # initial-route KB vs baseline
bun scripts/dissect-initial-js.mjs  # chunk dissection
bun run gates:commit                # commit gate (typecheck+lint+smil+lazy+test:ci)
bun run gates:fast                  # + CI gates
bun run smoke:prod                  # standalone smoke
node tests/vitals.mjs               # vitals
node scripts/repo-size-check.mjs    # repo size law
```
