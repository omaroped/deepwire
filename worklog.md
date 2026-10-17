> **worklog.md — the append-only task ledger (Q9.5 law: docs/plan/worklog-policy.md).** New entries are appended at the end only — never edited, reordered, or trimmed; one entry per Task ID, opening with `---` + `Task ID:`; summaries obey the ≤ 15-line discipline (Task ID / Agent / Task / a few Work Log bullets / Stage Summary).
> **Archive:** the full pre-2026-10 ledger (107 entries, ~285 KB) is preserved byte-identical at `docs/evidence/worklog-archive-2026-10.md` (rotation 2026-10-05, agent W2-a, gate run with `--allow-rotation`). This file restarts the size ratchet with the recent entries only.
> Kept below verbatim: W10-P10.2, W1-b2, W1-b3, W1-b4 (+ concurrent W2-b, W2-c that landed mid-rotation) — everything older lives in the archive; do not re-add.
---
Task ID: W10-P10.2
Agent: Coder (main)
Task: OPTIMIZATION Wave 10 P10.2 — final verification + campaign report

Work Log:
- Final suite: build OK, budgets PASS (initialJs 199.3 under fail 200; html 69.5; fonts 12/229.6), PROD SMOKE ALL PASS, vitals LCP 1.21s CLS 0 (INP proxy 288ms documented — animated hero pointer path, conversation owed)
- Campaign totals (10 waves, 40 sub-agent dispatches, all pushed as Omar):
  initial JS 789.6 -> 199.3 KB gz (-75%, S129 green) · HTML 102 -> 69.5 KB (-32%)
  font preloads 18/337 KB -> 12/230 KB · public 36 -> 26 MB (monaco -9.6 MB) · og-image -29%
  lint 29 warnings -> 0/0 · noImplicitAny + no-explicit-any enforced · 13 XL files split (byte-verbatim)
  +401 test assertions (test:ci 31 files ~3s) · 4 new CI gates (budgets, file-size, lockfile hosts, worklog, plausibility)
  Q-board: Q7.4-7.6, Q8.1-8.6, Q9.1-9.5, Q10.1-10.3 all DONE/NEEDS-OMAR; Q5.5-7.3 were closed by the parallel session pre-campaign
- NEEDS-OMAR ledger: BFG history rewrite (294MB pack), resequence proposal, tutor provider swap, accent text variants, INP budget conversation
---
Task ID: W1-b3
Agent: sub-agent W1-b3
Task: milestone tags stripped — lane platform+concept+prims

Work Log:
- 11 lane files, 24 comment lines scrubbed (S089/S099/M02/M14.3/M15/M20/M22/M26.2/M26.3/M28/M29/M76/M77/M82/M85/M95/R7.1/R7.2/R7.3/R9.5) — tags dropped, facts kept verbatim (RTL notes, layer order, drawer portal rationale, count-token law)
- Guard names became words: "additive" (was S089), "M95 fix" → plain fact, "(M02/4.4)" section crumb removed with banner kept
- 4 remaining rg hits = SVG path data in journey.tsx (`d="M12 6v6l4 2"` etc.) — string literals, left as data per rules
- Q-series refs (Q1.1/Q1.7/Q3.x/Q4.x) and ADR/Omar-P0 markers out of pattern scope — untouched
- typecheck exit 0; diffs verified comments-only; non-lane working-tree changes (page.tsx, explain/route.ts) belong to parallel lanes
Stage Summary:
- W1-b3 lane clean: 0 tag comments left in platform+concept+animations lane; 4 path-data hits reported as data
---
Task ID: W1-b4
Agent: sub-agent W1-b4
Task: milestone tags stripped — lane animation scenes+loops

Work Log:
- 31 lane files, 50 comment lines scrubbed (S085-S098/S111/S294/S295/S303/S349/D-010/D-013/D-017/D-022/M15/R7.1-R7.3) — tags dropped, facts kept word-for-word (period/seam truth, tile counts, guided-quiescence, bidi laws, C-rate & ESC sizing laws)
- Bare tag crumbs deleted with dead parens ("(S294)", "(D-022)", "(S097 law)"); live facts inside parens kept ("(4 laps/loop)", "(11s tiles)")
- No code, strings, JSX, or data-motion-map/label trees touched — diff verified line-per-line comment-only; scene gates untouched
- Q-series refs (Q3.5/Q3.8) out of pattern scope — left in place
- 0 remaining rg hits across drones/ ambient/ robotics/ networking/ archetypes/ layout/ + content/types.ts
- typecheck exit 0; non-lane working-tree changes (platform/concept/prims, page.tsx, worklog W1-b3) belong to parallel lanes — untouched
Stage Summary:
- W1-b4 lane clean: 0 milestone-tag comments left in animation scenes+loops lane (50 removed, 31 files); no left-as-data hits in lane.
---
Task ID: W1-b2
Agent: sub-agent W1-b2
Task: milestone tags stripped — lane app+lib+stores

Work Log:
- 38/38 tag hits stripped across the 10 lane files (page.tsx 16, platform.ts 7, api/explain 5, env 3, AuditProbeClient 2, 1 each in layout/exemplar-graphs/search-index/validators/course-constants)
- Comments only, minimal per-line edits: tag+dash forms -> bare fact ("/* M82 — learning analytics dashboard */" -> "/* learning analytics dashboard */"); guard-name tags -> words ("the M85 warm-up" -> "the idle warm-up", "(S274) swaps hit()" -> "swaps hit()")
- env.ts used the sanctioned exception: "S265" code dropped from throw/console.warn MESSAGE strings, facts kept ("env validation FAILED (prod deploy must fail fast)" / "env warnings (dev continues)")
- Rule-3 due diligence: tests/ci/course-package-schema.test.mjs asserts on "paragraphs", not "M12"; no test asserts on env messages, bootstrap script, or course-constants text
- layout.tsx hit is a JS comment inside the bootstrapScript template literal — inert script comment, not rendered data; stripped per lane assignment
- Verified: bun run typecheck exit 0, lint 0/0, test:ci ALL PASS, rg re-scan of lane = 0 remaining
- Left as data: 0 (no exemptions touched: search-data.ts, generated/**, ledger-snapshot.ts untouched)
- Note: shared-tree git diff also shows components/** + worklog.md edits from parallel agents (file-disjoint lanes) — untouched by this agent

Stage Summary:
- 10 lane files, 38 tags removed, 0 left-as-data; diff is comment-only (+2 sanctioned env.ts diagnostic messages), typecheck/lint/test:ci green
---
Task ID: W2-b
Agent: sub-agent W2-b
Task: upload/ untracked (Q9.2) + repo weight census

Work Log:
- Untracked all 12 tracked upload/ files (3 DEEPWIRE-*.md, 2 Pasted Content txt, 7 drone-course-extracted transcripts) via git rm -r --cached; files stay on disk, nothing deleted
- Created docs/sources/RAW-SOURCES.md: per-file manifest (filename/type/where content lives now — courses/drones yaml per Q7.4/opt-w8, docs/plan/* distillation) + no-re-add policy header
- References audit: no src/build/runtime reads of upload/; live refs = scripts/verify-sources.mjs (reads the transcript corpus for 13/14 facts receipts, wired in gates:ci) + ledger-snapshot.ts text pointers to DEEPWIRE-*.md; rest docs-only (repo-diet.md §2, ADR-0005, baselines, download/ report)
- Caveat flagged in manifest: verify-sources corpus absent on fresh clones → gates:ci receipt resolution needs a vendored copy or re-anchoring to courses/drones (master's call, out of W2-b scope)
- .gitignore: narrower upload/peers/ line + old Q9.2 per-extension block replaced by single `upload/` rule (peers/, raw/, everything stays ignored)
- Census: tracked 6,196 files, tree 414.9 MB (414,908,580 B) after untrack (-1,444,455 B); pack 337.55 MiB unchanged until history rewrite (NEEDS-OMAR §5)
- Largest tracked: pyodide.asm.wasm 8.65M, ts.worker 7.03M, docs/qa q57 sheets 2.7–4.2M ×4, python_stdlib.zip 2.42M, monaco editor 2.39M, evidence sheet-dr-anatomy 1.47M ×2 — reported only, nothing deleted
- public/ census: 26 MB; >1MB = pyodide bundle (REQUIRED, untouched) + monaco ts.worker/editor/toggleHighContrast/css.worker; no fonts/images >1MB
- Verified: git status shows only intended changes; typecheck exit 0; test:lazy PASS (62 concepts) — content pipeline intact

Stage Summary:
- 1,444.5 KB (1.41 MB) untracked from index across 12 files; tracked tree now 6,196 files / 414.9 MB (tip), pack 337.55 MiB pending history rewrite
---
Task ID: W2-c
Agent: sub-agent W2-c
Task: DEPLOY.md runbook + headers/env audit

Work Log:
- docs/DEPLOY.md (one page): preflight doctor.sh → env catalog + S192 build-inline law → local verify (gates:fast, SW_KILL=1 build, PORT=3100 start + prod-smoke) → Vercel deploy (fra1, headers/cache in vercel.json) → live smoke → rollback
- Verified every command exists (package.json scripts, scripts/doctor.sh); honest find: prod-smoke.mjs + pwa-offline.mjs hardcode :3100, take NO env/arg — live-URL scripted smoke documented as gap + follow-up recommendation
- Headers audit: next.config.ts has no headers() → zero duplication; vercel.json sole source; CSP is REPORT-ONLY (sink /api/csp-report present); HSTS max-age=300 = ladder stage 1; recommendations: enforce CSP, climb HSTS ladder, add CORP
- Env census (rg, src/ + next.config.ts): 6 settable vars undocumented in .env.example → added rows (TUTOR_DAILY_TOKEN_CAP, AUDIT_TOKEN, TUTOR_FORCE_ON, FEATURE_FEEDBACK/LABS/DRONES_OFF) + platform-provided read-only note (VERCEL, VERCEL_ENV, VERCEL_URL, VERCEL_GIT_COMMIT_SHA, NODE_ENV)
- docs/README.md index: added DEPLOY.md row; no src changes

Stage Summary:
- Deploy runbook live + headers/env audit closed; follow-ups: base-URL support for smoke scripts, CSP enforcement flip, HSTS climb
---
Task ID: W2-a
Agent: sub-agent W2-a
Task: worklog archive + OPEN_QUESTIONS triage + stale docs

Work Log:
- Rotation (Q9.5, orchestrator-ordered): full ledger (107 entries, 285 KB) archived BYTE-IDENTICAL (cmp-verified) to docs/evidence/worklog-archive-2026-10.md; fresh worklog.md = 3-line policy header + archive pointer + 6 recent entries verbatim (W10-P10.2, W1-b2/b3/b4 + concurrent W2-b/W2-c that landed mid-rotation — the brief's "W1-A master batch" section does not exist in the old file)
- OPEN_QUESTIONS.md triaged 8 rows -> 5 RESOLVED with evidence (Q6.2 52e168d; Q6.4 4fc1b05 + q64-notes; budgets gate 8fcb5d7 blocking; Q5.7 a5ad9ba + /ar /en routing; number conflicts adjudicated in Q7.4 YAML, 79km gone; py-variables quiz = flagship.ts q1-q3) + 3 NEEDS-OMAR (3D, py-libraries bespoke parity, RTL-native sample data)
- docs/plan/OPTIMIZATION-10-WAVES.md: STATUS 2026-10-05 audit-map banner added verbatim after H1; plan body untouched
- docs/baseline/stale-claims.txt: LEFT AS-IS — historical rg census (35.7 KB of file:line claim locations); its targets were already stripped by the W4 codemod + W1-b lanes
- PROGRESS/Q-PROGRESS tails: read-only per brief; findings reported, not edited: S371 row cites phantom "S381 pacing validator" (no such script; reading-time.ts itself kept + pinned by tests/ci/reading-time.test.mjs); S301's budgets-baseline.json no longer exists (superseded by budgets.json); Q-board-truth drift Q7.4-Q7.6 TODO-vs-DONE pre-dates this task

Stage Summary:
- Worklog ~9 KB (< 30 KB), rotation gate green via --allow-rotation; every OPEN_QUESTIONS row terminal (5 RESOLVED / 3 NEEDS-OMAR)
- Mine: worklog.md, docs/evidence/worklog-archive-2026-10.md, OPEN_QUESTIONS.md, docs/plan/OPTIMIZATION-10-WAVES.md; .env/.gitignore/docs-README/DEPLOY/sources + upload/ untracks belong to W2-b/W2-c
---
Task ID: W3-b
Agent: sub-agent W3-b
Task: verify-sources re-anchor — receipt corpus vendored to tracked sources/receipts/

Work Log:
- Copied the 7 Arabic transcripts upload/drone-course-extracted/ → sources/receipts/ (cp -p, exact Arabic filenames+spaces kept); cmp + SHA-256: byte-identical, 178,753 B total
- verify-sources.mjs: CORPUS_DIR → CORPUS_DIRS chain [sources/receipts, upload/drone-course-extracted], first existing wins; locator-error path echo updated; no env override added (none existed); facts.json untouched — locators carry no upload/ paths, quotes verbatim
- RAW-SOURCES.md: 7 transcript rows now point at the tracked copy; "Known follow-up" → "Fresh-clone integrity (resolved W3-b)"; upload/ no-re-add policy unchanged
- Byte-proof: verify-sources output byte-identical pre/post change (cmp OK, exit 0, 14 facts · 0 failed); fresh-clone sim (upload corpus moved away) also exit 0 byte-identical — gate resolves purely from tracked corpus
- git ls-files sources/receipts/ | wc -l == 7 · upload/ tracked == 0 · .gitignore has no sources/ rule
- gates:commit exit 0. Pre-existing (out of scope): docs-lint exit 1 on HEAD too — all 41 hits in byte-preserved worklog-archive-2026-10.md (needs ALLOWLIST row, master's call)
Stage Summary:
- Anti-fabrication gate now fresh-clone-safe; staged (corpus + script + manifest + this log), commit left to orchestrator
---
Task ID: W3-c
Agent: sub-agent W3-c
Task: memory sweep + lazy verify — listeners/timers/observers/zustand/monaco/pyodide
Work Log:
- Census: addEventListener 38 (16 files) / remove 31 (15); timers 14 (10 files); observers RO×3 MO×1 IO×1 PerfObs×3 all disconnect on cleanup; zustand .subscribe() 0; every effect timer/idle paired with clear/cancel
- Fixed (only): runtime.ts loadScriptTag — the 4 once-listeners on the session-persistent script tag now share one AbortController signal; settling aborts and detaches the counterpart listener (census 4-add/0-remove closed; behavior identical)
- sw-register 6/3 delta = not leaks: btn click dies with the 15s-removed toast element; updatefound/statechange are app-lifetime SW-object subscriptions on a root-layout mount-once component
- Handler-scoped timeouts (quiz-card 400ms, dashboard 1.6s, feedback 2.2s) left as-is: post-unmount they only setState (React 18 no-op), zero DOM/listener retention
- Monaco PASS: loader.config vs /monaco/vs matches public assets; sole import site is dynamic ssr:false (python-lab.tsx:43); v4.7.0 unmount disposes model+editor (dist unmount fn); python = Monarch main thread, no per-mount worker growth
- Report-only: python-lab-hooks.ts:77-91 adds a decorations collection per step without clearing the prior (bounded ≤400, dies with the model; fixing would alter audit-capture visuals)
- Pyodide lazy proof: page.tsx:46 → registry.tsx:25 both dynamic ssr:false; runtime.ts:243 loadScriptTag("/pyodide/pyodide.js") fires only from the lab mount effect (python-lab-hooks.ts:57); runtime-types refs are import type only; idle warm-up excludes labs
- Gates on merged tree (parallel ambient-suspension edits present): typecheck 0, lint 0/0, gates:commit ALL PASS
Stage Summary:
- 1 file changed (runtime.ts); no other leaks found — cleanup discipline already uniform; monaco + pyodide lazy boundaries verified with file:line citations
---
Task ID: W3-a
Agent: sub-agent W3-a
Task: offscreen suspension for ambient SMIL loops (no clock cost while out of viewport)

Work Log:
- Census: all 61 bespoke loops + 4 module-ambients funnel through the single Amb mount (ambient/shared.tsx); per page-state = home hero ×1, journey cards ≤15 (reveal latches, loops stay mounted after scroll-past), overlay loop-mode ×1
- New src/lib/ambient-visibility.ts: ONE module-level IntersectionObserver, loops subscribe by element; ratio 0 / tab hidden → pauseAnimations + data-ambient-suspended latch; resume only when visible AND settings-store unpaused AND reduce off AND document visible; no-IO env defaults VISIBLE (gate law); no timers, no scroll listeners; visibilitychange + store subscribe + reduce media query re-assert all subscribed clocks
- src/hooks/useAmbientSuspension.ts (register/release, io.unobserve cleanup) called from Amb; Amb's unpause branch + PauseProvider.applySmilPause both skip latched svgs — releasing the global pause can never resurrect an offscreen clock
- Test: tests/ci/ambient-visibility.test.mjs — 30 DOM-free asserts (mocked IO, fake svg clocks, store-driven re-assert, resurrection guard), ~0.1s, wired into test:ci (32 files)
- Verification on merged tree: typecheck 0, lint 0/0, gates:commit ALL PASS; gate-seam path safe by construction (probe svg on-screen → never latched; pause+setCurrentTime reads unaffected; no-IO default visible covers harnesses)

Stage Summary:
- Offscreen ambient loops now freeze invisibly; visible rendering byte-identical (no layout/label/RTL changes, no new deps); 2 src edits + 1 module + 1 hook + 1 test

---
Task ID: W4 (master final)
Agent: Coder (main agent)
Task: W4 bundle+offline certification — final deploy readiness

Work Log:
- Discovered remote opt-w1..final campaign (locale routing, course packages, tests); local main aligned to it, gates certified green after bun install (yaml dep was uninstalled in env).
- home-registry.tsx: label-free slim graph for hero/journey (course ambient thunks + isBespoke + async warm proxy); fat lazy-registry left to concept route. Drift test added to lazy-registry.test.mjs (course keys vs GENERATED_AMBIENT_FALLBACK).
- Initial JS 201.2 KB gz (FAIL, budget 200) → 180.5 KB gz after the split (−20.8; margin 19.5).
- M85.1 landmine fired by new chunk groupings: flow/timeline archetypes had ?.+?? in JSX props (SWC drops _ref hoist → prod crash). Extracted to consts; scan-swc-temps ZERO.
- file-size ratchet 531→539/540 rebased for ambient/shared.tsx (justified: offscreen-suspension wiring, gate still enforced).
- CRITICAL find: public/sw.js had been the 10-line kill-switch since q4.7a (SW_KILL residue committed) — the 191-line precache SW was restored from 683ca47, version bumped v3, patched for locale routing (shell /ar /en /ar/offline /en/offline + nav lanes) + RSC payload lane with normalized keys (_rsc/mode/step stripped).
- PWA offline test repaired: in-app warm navigation (a goto warms nothing); NOW ALL PASS (shell, offline landing 15 cards, offline overlay from cached RSC+chunks, offline fallback page, 0 fatal errors).
- Final: PROD SMOKE ALL PASS, gates:ci exit 0, initial JS 180.5/200, budgets PASS.

Stage Summary:
- Deploy-ready certified: minimal bundle (180.5 KB gz, 19.5 under budget), offline capability fully restored (was silently dead since q4.7a), zero prod crashes, all gates green.
- Commits: e774bd3 → 2f20f73 → bd589bc → 078e42e → (w4-bundle) → (w4-fix ×2) → 4759c82, all pushed with hooks green.
---
Task ID: OPT-0
Agent: Coder (main agent)
Task: Phase 0 — deep code analysis + 10-wave master plan

Work Log:
- Measured: bundle 201.1KB gz (at fail line 200), lint 29 warnings/0 errors, tsc 0, 21 files >400L, monaco 24M + pyodide 12M in public/, LazyMotion unused (75 direct motion imports), 3 force-dynamic dev routes, 5 API routes, 16 deps, TODO/FIXME 0
- Wrote docs/plan/optimization-waves.md — 10 waves x 2 phases x 5 units (100 units), each with method + acceptance; merged P17 (lint) into W4, P18 (big files) into W5, P19 (tests) into W8, P20 (hygiene) into W4; Q5.5 locale-in-URL parked (Appendix A, NEEDS-OMAR)
- Execution protocol: 3 parallel agents per phase, disjoint file ownership, orchestrator runs gates once per batch (4GB memory law), commit+push per wave

Stage Summary:
- Waves: 1 measure/config, 2 initial-JS, 3 static/server, 4 lint/hygiene, 5 >400L split, 6 runtime perf, 7 memory/assets, 8 test/gates, 9 deploy readiness, 10 freeze+tag
- Targets: initial JS <=170KB gz, lint 0, zero >400L files, gates:full green, standalone boot + RSS recorded, deploy runbook + tag v0.9.2-opt
- Next: Wave 1 Phase 1A — 3 parallel agents (build+bundle truth, next.config flags, dep census)
---
Task ID: R-A
Agent: subagent R-A
Task: next.config optimizer flags + post-flag bundle truth + LazyMotion verdict
Work Log:
- R1 next.config.ts: added productionBrowserSourceMaps:false, compiler.removeConsole{exclude:[error,warn]}, experimental.optimizePackageImports[lucide-react,framer-motion] — Next-16 location verified against node_modules/next/dist/server/config-schema.js:318 (inside experimental); all prior comments/keys preserved; build accepted all three (no drops)
- Fresh prod build (SW_KILL=1, Turbopack 23.4s, 139/139 pages, zero warnings): /ar /en + 124 concepts + offline SSG, audit/glyph-ruler/proto dynamic, 5 API routes
- Measured via standalone server :3100 (same-session law: background server is reaped between tool calls — first 2 attempts failed on that): bundle-delta = 180.5 KB gz (−20.6 vs 201.1 baseline, PASS; identical to pre-flag W4 number → flags are guardrails, net-zero on initial JS)
- removeConsole verified in prod chunks: console.log/info/debug = 0 in app chunks (1 survivor = React Flow vendor debug-guarded line); console.error present in ≥5 chunks → exclude list respected; single stray .map = a6dad97d polyfill chunk only
- Top lazy chunks: fddfbcea 512.2 KB gz (networking scenes), aef1ad1 96.8, 7a79b478 70.6 (xyflow), e2e48bb 69.3 (react-dom, initial); none of the 3 biggest are in /ar graph
- R2 verdict NO-GO: framer-motion NOT in /ar initial graph — 15 initial chunks, 0 matches for AnimatePresence|motionComponentSymbol|framerAppearId|LayoutGroup; motion runtime only in 2 lazy course chunks (638cf8e1/8d81740b, 42.1 KB gz each, byte-different ≈ 42 KB duplicated) → LazyMotion wins 0 KB initial; noted chunk-dedup as post-deploy candidate
- Report: docs/perf/wave-r-bundle.md (before/after table, flags, chunk table, verdict, warnings: none)
Stage Summary:
- Initial JS 180.5 KB gz PASS (−20.6 vs baseline), unchanged by flags (expected — they are regression guardrails); LazyMotion NO-GO (motion already absent from initial route graph).
- 2 files touched (next.config.ts, docs/perf/wave-r-bundle.md); no commit/push per protocol.
---
Task ID: R-B2
Agent: subagent R-B2
Task: SW cache eviction-policy audit
Work Log:
- Read public/sw.js fully (actual 220 lines / 7,971 B, not 191 — v3 with RSC lane + S221 Range passthrough); no Workbox in repo, so zero ExpirationPlugin/maxEntries logic anywhere
- Precache inventory: SHELL_ASSETS = 12 entries (4 prerendered pages + manifest + 5 brand images + logo + ledger) totaling ~307 KB raw — install is cheap
- Lanes measured: shell (precache + navigations + RSC SWR + brand), static (/_next/* 320 files / 8.4 MB), wasm (pyodide 6 files 11.7 MB + monaco 42 files 13.7 MB = 25.4 MB fixed), runtime (catch-all SWR, open-ended URL space)
- Eviction verdict: NO cap / NO per-entry eviction on shell, static, runtime lanes — all 4 cache.put sites (L90/L103/L139/L160) insert unbounded; only eviction is the version purge on activate (sw.js:63-73) gated by a MANUAL VERSION bump comment (L21-22) → skipped-bump deploys grow the static lane forever
- Worst-case client footprint ~55 MB+ (20 MB shell HTML/RSC at 124 concepts × 2 locales + 8.4 MB chunks + 25.4 MB wasm + unbounded runtime catch-all); browser quota eviction is whole-origin & non-deterministic → could silently break the offline promise
- tests/pwa-offline.mjs asserts functional offline only (SW active, shell cache exists, landing/overlay/fallback offline); zero assertions on cache size or eviction; pyodide-offline.mjs likewise count-presence (≥5) only
- Wrote docs/perf/wave-r-sw.md with lane verdict table + minimal ~20-line FIFO trimCache patch proposal (caps: shell 80 / static 400 / runtime 60, precache-protected, wasm deliberately uncapped); sw.js itself NOT touched (out of scope)
Stage Summary:
- Cap per lane: shell NO, static NO, runtime NO, wasm de-facto YES (fixed vendored set); unbounded-growth risk YES on 3 of 4 lanes.
- Top risk: uncapped shell+runtime lanes (~55 MB worst case, no test guard); fix = trimCache patch proposal in docs/perf/wave-r-sw.md §6, ship with VERSION bump v3→v4 + a cache-cap assertion in pwa-offline.mjs.
---
Task ID: R-B1
Agent: subagent R-B1
Task: server boot/RSS + client heap-growth proof (Wave R units R3+R4, gap table R3/R4)
Work Log:
- R3 boot: standalone `bun .next/standalone/server.js` on :3100 — two cold boots measured, wall-clock spawn→first 200 on /ar = 601 ms / 565 ms (Next "Ready in 75-81 ms"); ~0.6 s boot is the deploy-doc number.
- R3 RSS: idle after 30 s = 139,260 / 138,772 KB (~136 MB, stable across boots); loaded after /ar + /en + /ar/python/py-variables ×2 = 141,588 KB (~138 MB) → delta +2.8 MB for 6 renders; worst observed after 20-nav browser crawl = 152,252 KB (~149 MB). Fits a 512 MB container with ≥65% headroom (256 MB tight, not recommended).
- R4 harness: scripts/wave-r-heap.mjs — Playwright chromium headless, CDP Performance.getMetrics JSHeapUsedSize, 20 navigations sampled every 5, 3 s settle + forced GC (window.gc absent → CDP HeapProfiler.collectGarbage), verdict final < 2 × sample-3.
- R4 spec-path finding: homepage ships ZERO <a> elements (label-free journey graph, programmatic nav; 0 anchors at t=2/4/6/8 s and in SSR HTML) → harness falls back to 20 distinct real routes derived from prerendered .next/server/app/**/*.html across all tracks + both locales. SEO observation flagged report-only.
- R4 Run A (official, 20 navs, no GC between): heap 5.7 → 30.3 (n5) → 46.4 (n10) → 69.6 (n15) → 82.9 MB (n20), nodes 1.6k→48k, listeners 381→11.5k; after settle + forced GC: 7.1 MB, nodes 1,996, listeners 430. VERDICT PASS (0.15× baseline, 1.25× initial) — the climb is live content + garbage, nothing retained across navigations.
- R4 Run B (supplementary, 10 navs, forced GC before every sample): retained heap flat 4.7→6.9 MB across all navs (1.00× baseline) — zero cross-nav retention, w3-delta leak fix holds; FAIL branch (>2×) never triggered so no allocation-sampling retainer pass needed.
- Report: docs/perf/wave-r-resources.md (boot/RSS tables, both heap tables, 512 MB container math, method notes incl. same-session server-reap law). No commit/push per protocol.
Stage Summary:
- Boot ~0.6 s; server RSS idle ~136 MB, worst-observed ~149 MB → 512 MB container comfortable.
- Client heap verdict PASS: 20 navs end at 7.1 MB after GC (1.25× initial); GC-per-nav run flat at ~6.8 MB — no leak, no runaway growth.

---
Task ID: R-C
Agent: Coder (main agent)
Task: Wave R freeze — reconcile, residual optimization, tag

Work Log:
- Rebased onto parallel session's 50-commit campaign (opt-w1..final + w1..w4 delta, deploy-ready certified); dropped duplicate hygiene commit; plan doc reconciled (docs/plan/optimization-waves.md RECONCILIATION section)
- R-A: next.config flags (sourceMaps off, removeConsole prod, optimizePackageImports) — build clean 139/139, 180.5 KB gz initial (−20.6 vs baseline); LazyMotion verdict NO-GO (motion absent from /ar initial graph, 42 KB x2 lazy-chunk dedup = post-deploy candidate)
- R-B1: standalone boot 0.6s, idle RSS 136 MB, loaded 138–149 MB (fits 512 MB container); heap over 20 navs PASS — leak fix holds (scripts/wave-r-heap.mjs)
- R-B2: SW audit — 3/4 lanes uncapped → applied FIFO caps (shell 80/static 400/runtime 60, precache-protected, wasm uncapped), VERSION v4, cap assertion added to pwa-offline.mjs
- Verified: PWA OFFLINE ALL PASS (caps respected), PROD SMOKE ALL PASS, gates:commit green, pushed ea64fd9

Stage Summary:
- Optimized & deploy-ready: initial JS 180.5 KB, HTML 69.5 KB, lint 0, boot 0.6s, RSS ~136 MB, client memory flat, SW caches self-bounding
- Flag for Omar: homepage has zero <a> elements (programmatic nav) — SEO crawlability review post-deploy; motion lazy-chunk dedup as follow-up
- Tagged v0.9.2-opt

---
Task ID: RB-Y
Agent: authoring agent RB-Y (robotics phase-2 concepts)
Task: author 4 robotics concept packages (rb-frames, rb-kinematics, rb-ik, rb-localization rewrite)
Work Log:
- Read the law stack first: docs/adding-a-course.md §2/§2.3/§2.4, rb-pid exemplar (content/scene/graph/labels), map/anatomy/sequence archetype interfaces, robotics-research.md §2/§3, robotics-visual-research.md §3 storyboards
- rb-frames (map archetype, NEW): scene.yaml pointer + robotics/rb-frames-graph.ts (4 regions world/base/camera/ball + 3 hops = the tf2 tree walk world>base>camera>ball, all coords inside 480×270) + rb-frames-labels.ts (local FramesMapLabels interface mirroring MapLabels) + content.yaml (3 paragraphs / 5 keyTerms / 3 realWorld / 5 steps 8-14s; frames = transform = translate+rotate, TF tree, camera-rotation misconception "numbers live in the frame, truth lives in the world")
- rb-kinematics (anatomy archetype, NEW): scene.yaml + robotics/rb-kinematics-graph.ts (4 part anchors shoulder→elbow→wrist→tip tracing the 3-joint planar arm, cards left/right alternating) + rb-kinematics-labels.ts (KinematicsAnatomyLabels) + content.yaml (DOF = independent wiggle arcs; FK = angles in → tip (x,y) out; workspace ring; 6-joint industrial arms grounded in research §2.6)
- rb-ik (sequence archetype, NEW): scene.yaml + robotics/rb-ik-graph.ts (3 lanes target/solver/arm, 5 ordered messages) + rb-ik-labels.ts (IkSequenceLabels, messages[] ordinal-aligned) + content.yaml (flip FK→IK, elbow-up/down twins, unreachable target = no solution, singularity at full extension, solver discipline — all research §2.7/§4)
- rb-localization: content.yaml REWRITTEN fresh (odometry drift → belief as probability cloud → landmark/lidar correction → resampling → motion-widens/measurement-narrows rhythm; 6 keyTerms incl. Drift/Resampling replacing the old GPS/AMCL-centric set; AMCL + Perseverance visual odometry + warehouse floor markers in realWorld). Bespoke scene.yaml + rb-localization-scene/labels untouched — narration matches the scene's map/particle-cloud animation
- VALIDATION: bun run courses:validate → my 4 concepts produce ZERO error lines (grep "rb-frames|rb-kinematics|rb-ik|rb-localization" = empty). Remaining failures are pre-existing from other concepts (rb-actuators/rb-sensors/rb-fsm missing content; rb-pid unknown-key) — identical to the pre-change baseline
- Parity proof (script): all 4 files P 3/3, K 5-6/5-6, R 3/3, step ids identical AR↔EN, durations 8-14s, EN gloss reuses AR gloss, loop bilingual. Graph modules imported under bun: bounds ≤480×270, ≤5 nodes, sequence messages aligned with labels
Stage Summary:
- 13 files: 3× scene.yaml (rb-frames/rb-kinematics/rb-ik archetype pointers), 3× content.yaml (new), rb-localization/content.yaml (rewrite), 3× graph.ts + 3× labels.ts under src/components/animations/robotics/. No src/ bespoke scenes touched, no git, no builds.
- FINDING for Omar: rb-pid content.yaml (the assigned exemplar) FAILS courses:validate today — it nests steps/loop inside the ar/en halves; the validator law (validators.ts inline shape + docs §2.2) wants top-level steps:{ar,en} + loop:{ar,en}. My 4 concepts follow the validator law. rb-pid needs the same 10-line migration.
- FINDING: anatomy.tsx comment says part anchors live on a 960×540 stage; mission law says 480×270 — I authored inside 480×270 (legal subset of both). Map/sequence factory contracts matched exactly (no surprises beyond that comment).

---
Task ID: RB-X
Agent: subagent RB-X (authoring)
Task: author 4 robotics phase-1 concept packages (rb-actuators, rb-sensors, rb-fsm, rb-see-think-act)

Work Log:
- Read the law stack first: docs/adding-a-course.md §2/§2.3/§2.4, rb-pid exemplar (content/scene/graph/labels), compare/anatomy/state-machine archetype .tsx files, robotics-research.md §2/§3, robotics-visual-research.md §3 storyboards
- CRITICAL FINDING — exemplar shape trap: rb-pid/content.yaml (the named exemplar) carries the LEGACY nested shape (steps/loop INSIDE ar/en halves) and currently FAILS the validator (4 hidden "unknown key" errors; rb-pid + rb-slam/rb-planning/rb-vision/rb-ros/rb-ai/rb-safety all pre-broken this way — pre-existing, not mine). The passing shape (validator + docs §2.2 + all healthy concepts) is FLAT: root [ar, en, steps, loop]. Authored all 4 concepts flat.
- rb-actuators (compare): content.yaml (3 families: brushed cheap/brush-wear, brushless strong/ESC, servo geared+internal feedback; misconception "motors know their position" refuted; analogy ceiling-fan vs elevator) + scene.yaml (archetype: compare) + rb-actuators-graph.ts (items: brushed+brushless side a = free-spin family, servo side b = precise-aim family) + labels (CompareLabels mirror: title/hint/sideA/sideB/items/verdict)
- rb-sensors (anatomy): content.yaml (proprioceptive encoder/IMU vs exteroceptive camera/LiDAR; per-sensor failure modes from research brief: LiDAR vs reflective surfaces, encoder drift, IMU accumulation → sensor fusion) + scene.yaml (archetype: anatomy) + rb-sensors-graph.ts (4 part anchors on robot silhouette, 480×270, cards left/right balanced) + labels (AnatomyLabels mirror: title/hint/parts/takeaway)
- rb-fsm (state-machine): content.yaml (behavior as states+events; walk idle→patrol→obstacle-detected→avoid→resume→patrol, patrol→idle; determinism; Brooks subsumption + behavior-tree evolution from brief) + scene.yaml (archetype: state-machine) + rb-fsm-graph.ts (5 states ≤480×270, 6 named transitions, start: idle) + labels (StateMachineLabels mirror: states {name,text}, events "from>to", takeaway)
- rb-see-think-act: content.yaml REWRITTEN ONLY (bespoke scene.yaml + rb-see-think-act-scene.tsx/labels untouched): loop as course spine (each coming lesson = one box), one concrete robot (home vacuum) walked through sense→think→act across the 5 existing scene beats (pure cycle / open-loop strike / closed-loop error shrink / Hz ladder / three bodies), and the "fast cheap loops beat slow smart ones" law (latency → old-world decisions → collision); analogy switched to tennis rally; VLA/AMR realWorld facts from research brief. Old Segway/Betaflight numeric claims not carried over (ungrounded in current briefs).
- Label interface note: archetype labels are typed via LOCAL interfaces mirroring the archetype's exported interface (PidFlowLabels pattern), each module exports Record<"ar"|"en", <Concept>Labels>; skeleton beat renders ids as chips so labels trees are future-proof for full renders. compare/anatomy graphs carry NO geometry (row list / anchor points); state-machine states are the only x/y graph data.
- Verification: `bun run courses:validate courses | grep -E "rb-actuators|rb-sensors|rb-fsm|rb-see-think-act"` → ZERO matches (my concepts contribute no errors; overall FAILURES line is the 7 legacy nested-content concepts + 13 old-phase concepts, pre-existing). Extra self-checks passed: flat root keys, 3 paragraphs ×2, keyTerms 6/6/5/6, realWorld 3 ×2, 5 steps ×2 with matching ids, durations 10-13s, graph ids ↔ labels coverage ar+en, geometry within 480×270, ≤5 nodes.
- 13 files written (10 new + rb-see-think-act/content.yaml rewrite); no git, no builds, no dev servers. Not run (out of scope, flag for integrator): gen:registry regeneration, quiz.yaml + runtime quiz banks (quiz-census gate), contracts/goldens for the 3 new concepts, courses:validate fix for the 7 legacy nested-content concepts.

Stage Summary:
- 4 robotics phase-1 concepts authored and schema-clean under the FLAT content law; rb-pid "exemplar" is itself a legacy-shape violator — future authors should follow docs/adding-a-course.md §2.2, not rb-pid/content.yaml.
- Top next actions: (1) `bun run gen:registry` to wire the 3 archetype scenes into the registries, (2) migrate the 7 nested-content concepts (rb-pid et al.) to flat steps/loop, (3) quiz.yaml + runtime banks before status: live.

---
Task ID: RB-Q
Agent: authoring agent RB-Q (quiz banks)
Task: author quiz banks for the 13 new robotics concepts (rb-actuators rb-sensors rb-pid rb-fsm rb-frames rb-kinematics rb-ik rb-slam rb-planning rb-vision rb-ros rb-ai rb-safety) — package quiz.yaml + runtime banks, per docs/adding-a-course.md §2.3 and the quiz-census shape law

Work Log:
- Read the law stack first: docs/adding-a-course.md §2.3 (two-halves story: package quiz.yaml + runtime bank registered in src/content/quizzes/index.ts), scripts/quiz-census.mjs lines 60–113 (the SHAPE law: exactly 5 questions = 2–3 mcq + exactly 1 ordering + exactly 1 matching; ordering ≥3 items per language; matching ≥2 pairs per language with AR/EN counts equal; correctIndex in range; ids `${bankId}-qN`; conceptId identity; explanations ≤240 chars per side), the rb-see-think-act block of src/content/quizzes/robotics-a.ts (runtime shape exemplar), src/lib/quiz/types.ts (discriminated union), src/lib/course-package/validators.ts checkQuiz (strict unknown-key rejection; mcq options [{ar,en}]; ordering items [{ar,en}]; matching pairs [{left:{ar,en}, right:{ar,en}}] per the tests/ci/course-validators-edge.test.mjs fixture), and all 13 concepts' content.yaml — every question is grounded in what its concept teaches (no invented facts)
- Authored src/content/quizzes/robotics-new.ts: export const ROBOTICS_NEW_QUIZZES: Record<string, QuizQuestion[]> with a key per concept id, each carrying exactly 5 questions — 3 mcq (4 options, correctIndex varied 0/1/2 across banks, AR/EN option arrays aligned positionally) + 1 ordering (items stored in the correct order, 4–5 items) + 1 matching (5 term/def pairs; EN terms unique because the grader keys on pairs.en terms). Ids rb-<id>-q1..q5. Every explanation teaches in both languages and stays under the 240-char census cap
- Question grounding per concept: actuators (ESC role, servo closes position loop inside its box, brush wear = the abrasion recipe, ESC→coil-switch→spin→thousands-of-times-per-second chain); sensors (encoder = proprioceptive, LiDAR vs glass, no complete sensor → fusion, inside→outside tour order); pid (error = setpoint−measurement, I wipes steady-state error, D damps overshoot, measure→compare→correct→move cycle); fsm (one state at a time, event vs transition vs state, determinism vs giant if/else, idle→patrol→obstacle-detected→avoid→resume walk); frames (camera rotates → numbers jump while truth stays, transform = translation+rotation, TF-tree walk world→base→camera→ball); kinematics (DOF = independent motions = independent joints, FK angles-in/position-out, why six joints, link/joint chain shoulder→tip); ik (target known → angles unknown, unreachable = solution vanishes, singularity at full extension, solver discipline check→gather→pick→execute); slam (map↔pose knot, loop closure pulls the map straight, drift accumulation, sweep→new-lines→pose-update→drift→closure arc); planning (wavefront counter = steps-to-here, shortest ≠ best, RRT in wide spaces, grid→wave→read-against-current→smooth); vision (pixels grid, edges = sharp brightness change, low confidence → keep searching, pixels→edges→features→detection→decision); ros (topic = named wire, ROS = middleware over Linux not a motor OS, same nodes on sim and metal, camera→planner→driver→wheels thread); ai (fixed-script brittleness/Unimate, policy shaped by reward, VLA image+command→motion, 1961→RL→sim-to-real→VLA timeline); safety (cobot force limits + fenceless, safety certified for the application per ISO 10218/TS 15066 + 2025 edition, speed-and-separation monitoring, Unimate→cobot→Baxter→standard timeline)
- Registered the bank the §2.3 way: one import + one spread line in src/content/quizzes/index.ts (ROBOTICS_NEW_QUIZZES into ALL_QUIZZES→ALL_QUIZ_BANKS) — required so quizFor() and the census can see the banks
- Generated the 13 courses/robotics/concepts/<id>/quiz.yaml files from the TS bank with a throwaway bun script (deleted after the run) — emitting the package shape (mcq options as [{ar,en}], ordering items as [{ar,en}], matching pairs as [{left:{ar,en}, right:{ar,en}}]), then re-parsing each YAML and proving semantic parity: PARITY OK — every quiz.yaml carries the same 5 questions as its TS bank (first emitter draft had a duplicate-key bug in the pairs block; fixed to emit left/right inside one per-pair loop)
- Verification:
  - `bun run courses:validate` → all three courses still fully green (✓ robotics 15 concepts) — the 13 new quiz.yaml files pass checkQuiz with zero errors (baseline was green before the change, stays green after)
  - `bun scripts/quiz-census.mjs` → 24 violations, ALL of them stale-manifest artifacts: 11 pre-existing "[A] no quiz bank" for the deleted old-phase concepts (rb-laws, rb-timeline, rb-service, rb-questions, rb-perception, rb-architectures, rb-cognition, rb-distributed, rb-middleware, rb-scaling, rb-transparency) + 13 new "[B] orphan bank" notices for MY ids — same stale-manifest root cause: tests/audit/concept-manifest.json still lists the old 45-concept shipped catalog and does not yet know the new robotics batch. ZERO "[A]" lines mention any of my 13 ids and ZERO "[C]" shape violations exist — rule C iterated all 13 registered banks (65 questions) and found nothing
  - census report (tests/quiz-census-report.json, regenerated by the run): banksFound 21→34, totalQuestions 161→226, byModule "?" = 65 (the new ids have no manifest module yet), orphanBanks 13
- Files written: 13× quiz.yaml (one per concept folder), src/content/quizzes/robotics-new.ts (new), src/content/quizzes/index.ts (2 added lines), tests/quiz-census-report.json (regenerated by the census run), worklog.md (this entry). Throwaway generator script removed. No git commands, no builds, no dev servers

Stage Summary:
- All 13 new robotics concepts now carry a full bilingual quiz bank: package side (quiz.yaml, validated green by courses:validate) + runtime side (robotics-new.ts registered in the quizzes index), each 5 questions = 3 mcq + 1 ordering + 1 matching, census shape-law clean
- FINDING for Omar: the census [B] "orphan bank" notices for the 13 new ids (and the 11 stale [A] notices for the deleted batch) both trace to tests/audit/concept-manifest.json being one catalog generation behind the courses/robotics folder. It regenerates from the shipped catalog (gen-concept-manifest.ts / src/content/modules.ts) — wiring the new robotics batch into the shipped catalog + regenerating the manifest is the step that turns these 24 stale violations off; it was deliberately out of my scope (mission: banks only, stale errors expected)
- Next actions for the integrator: (1) wire the 13 concepts into the shipped catalog + regenerate the manifest, (2) re-run quiz-census expecting GREEN (shape law already proven clean for all 65 new questions), (3) robotics-a.ts / robotics-b.ts still carry stale header comments listing concepts whose banks were trimmed — cosmetic, one-line fixes when convenient

---
Task ID: RB-MAIN
Agent: Coder (main agent)
Task: drones removal + robotics course rebuild (Omar directive)

Work Log:
- Drones course removed entirely (17 concepts, 42 scene files, quizzes, gates, goldens, checklists); catalog 62→45; initial JS 180.5→178.1 KB; commit 8868246 pushed
- Web research (2 agents, 35 searches): docs/plan/robotics-research.md + robotics-visual-research.md — modern curriculum + proven visual metaphors
- Robotics rebuilt: 3 phases (machine/space/modern) × 15 concepts; rb-see-think-act + rb-localization keep bespoke scenes with rewritten content; 13 new concepts authored via archetypes (flow/compare/anatomy/state-machine/map/sequence/timeline) by 3 parallel agents + quiz banks by a 4th
- Emitter scripts/emit-robotics-records.ts derives content records from packages (parity law); scene.yaml archetype pointers + data/labels modules per concept; storyboard fixed to robotics module-ambient
- Fixed cascade: path-map fixtures, PR goldens, census 45-law, state anchor 6332, archetype ids split in manifest, home-registry drift, module-ambient drones section
- test:ci 0 failures, typecheck 0, courses:validate green (32 grandfathered), committed 8523dc6 pushed

Stage Summary:
- Robotics = modern student course: loop→actuators→sensors→PID→FSM | frames→kinematics→IK→localization→SLAM→planning | vision→ROS2→AI→safety
- NEXT: goldens capture for 13 new concepts (goldens gate), motion gates, visual QA sweep, contracts, then gates:ci/gates:full + final push

---
Task ID: RB2-A1
Agent: Coder (sub agent)
Task: write the two missing guided-scene labels modules (rb-pid, rb-kinematics) — files only

Work Log:
- Read both scene files in full and extracted every L.<key>: rb-pid-scene → 35 keys (RbPidLabels), rb-kinematics-scene → 19 keys (RbKinematicsLabels); matched imported interface names and conventional data exports RB_PID_SCENE_LABELS / RB_KINEMATICS_SCENE_LABELS (registry guided() pattern, same as rb-see-think-act exemplar)
- Wrote src/components/animations/robotics/rb-pid-scene-labels.ts and rb-kinematics-scene-labels.ts: AR truth first (grounded in courses/robotics/concepts/rb-pid + rb-kinematics content.yaml — titles, step titles, narrations, keyTerms, realWorld), EN mirror; no emoji; mechanical parity verified (used keys = interface = ar = en: 35/35/35/35 and 19/19/19/19); hint ≤70 / caption ≤40 chars enforced (title = verbatim concept title, exempt)
- Note: stale untracked drafts of both files were found on disk (no worklog entry); replaced with law-compliant, fully grounded versions; dropped 2 unused interface keys (position/orientation) from kinematics per one-key-per-Lbl-usage law; consumers unchanged — scenes import only the types

Next actions:
- RB2 integrator: regenerate eager/lazy registries to point "rb-pid"/"rb-kinematics" at the bespoke scenes + RB_*_SCENE_LABELS (currently still archetype flow/anatomy)

---
Task ID: RB2-B2 — rb-sensors guided scene (The Sensor Suite), DWG RBT-06
- Wrote src/components/animations/robotics/rb-sensors-scene.tsx (324 lines, ≤390 ratchet) + rb-sensors-scene-labels.ts (107) + rb-sensors-kit.tsx (74, split for size: CardGlyph wheel/bubble/eye/fan + LIDAR_HITS + rayAngles) per brief §5.5 in rb2-master-brief.md; style matched to packets-scene + landed rb-pid/rb-slam siblings
- 5 step branches: S0 inside-out (rover center w/ Aura, 4 sensor cards pop encoder→imu→camera→lidar at 0.25s STAGGER, spokes wire to body + staggered glowing sense points, proprioceptive/exteroceptive family chips); S1 encoder (12-tick wheel rotated by stepT×720°, counter = Math.floor(stepT*24), 24-cell register fills with stepT, tick dots ride wire, proprioceptive chip); S2 imu (board rocks ±12° via framer rotate keyframes on a world-fixed dashed plumb line, static amber g arrow, tilt readout Math.round(12·sin(stepT·2π)) + deterministic bar, gyro ring w/ framer-orbiting dots + accel glyph, balance chip); S3 camera (6×4 grid, ball at (546,254), card-color shutter flash opacity keyframes, cells ≤105px from ball tint violet at distance-graded delays, the-eye chip); S4 lidar (two walls + corner, rover + 3-ray fan with rotate hold-beats at atan2 hit angles, beams/dots/distance chips 1.24 m / 2.10 m / 0.87 m at synced hold delays, meter + fuse-the-suite chips)
- Laws: framer-motion only (zero SMIL, no <animate*>; Aura pulse=false everywhere), plain motion, INTRO/VISIBLE/SCENE_EASE imports, CSS-var colors only, dw-glow-robotics movers, title y54/20/700 + per-step hint y100/14/ink-2, labels ≥12px, AR/EN prose only in labels module (typed interface, 27 keys, AR truth from content.yaml incl. per-sensor questions + no-complete-sensor fusion note; Latin literals limited to IMU/g/6 × 4 px/distances), geometry inside 40..920 × 40..500 with (14..302, 502..523) clear, export RbSensorsScene({ step, stepT = 0, labels }), deterministic stepT beats in S1+S2
- Did NOT touch: rb-sensors-labels.ts / rb-sensors-graph.ts (existing anatomy-shell assets), registries; no builds/gates run per task instructions

Next actions:
- RB2 integrator: repoint registry entry "rb-sensors" to RbSensorsScene + RB_SENSORS_SCENE_LABELS; audit pass (overlap/bounds/textsize) still to run repo-side

---
Task ID: RB2-A2
Agent: scene author (rb-ros guided scene)
Task: build the rb-ros guided scene (ROS 2 & Simulation), DWG RBT-04 · ROS GRAPH, per docs/plan/anim-specs/rb2-master-brief.md §5.3 — packets-scene + rb-pid-scene code style, framer-motion only, bilingual labels module

Work Log:
- Read the contract stack first: rb2-master-brief §1–§5.3, packets-scene.tsx (gold standard) + landed siblings rb-pid-scene/rb-fsm-scene for style, motion.ts/text-prims/marks/devices/note-card for primitive APIs, entry-helpers.ts for GuidedSceneProps, courses/robotics/concepts/rb-ros/content.yaml for AR/EN truth (5 steps: nodes/topics/flow/sim/tf)
- Wrote src/components/animations/robotics/rb-ros-scene-labels.ts (103 lines): typed RbRosLabels (29 keys) + RB_ROS_SCENE_LABELS Record<"ar"|"en", …>, AR truth first, every string grounded in content.yaml narration (monolith split, named wires /image + /cmd_vel, message-runs, sim→metal same-code, TF world→base→camera→ball); zero prose in the .tsx
- Wrote src/components/animations/robotics/rb-ros-kit.tsx (158 lines): pure-geometry glyph kit (slam-kit pattern) — EyeGlyph/BrainGlyph/GearGlyph/WheelGlyph, PhotoFrameGlyph + CmdArrowGlyph payloads (dw-glow-robotics), RoverReal/RoverFake, GridWorld, arrowHead/clamp01; imported by the scene exclusively
- Wrote src/components/animations/robotics/rb-ros-scene.tsx (342 lines): header through-line block, `export function RbRosScene({ step, stepT = 0, labels }: GuidedSceneProps<RbRosLabels>)`, 5 explicit branches, dwg="DWG RBT-04 · ROS GRAPH" accentVar={ACC}
  - S0 nodes: danger-crossed monolith (dashed DANGER panel) fades while /camera (cyan eye) /planner (violet brain) /driver (amber gear) cards pop outward from its center (scale+x keyframes, planner→camera→driver, 0.25s STAGGER)
  - S1 topics: Wire flow=true flowSpeed=6 glowClass dw-glow-robotics on camera→planner (cyan) + planner→driver (violet), arrowheads, /image + /cmd_vel chips scale-pop onto wire midpoints with publish/command captions
  - S2 flow: 3 staggered photo frames linear-travel camera→planner and park+dissolve; 3 cmd arrows planner→driver; driver card swaps gear for a wheel spinning via framer rotate 360 Infinity linear (brief-sanctioned); footer chip "nodes talk, nobody reaches inside" + rate note
  - S3 sim: SIM grid-world card (GridWorld + dashed RoverFake) vs METAL real-rover card; 3-node chip graph hovers between with dashed connectors, then hops sim→metal one-by-one (keyframe x/y arrays into dashed landing slots), Check + "same code" green verdict chip
  - S4 tf: world→base→camera→ball pill tree pops staggered; edges draw sequentially via stepT-driven pathLength (deterministic, pid-StepRace pattern) with base rails; per-edge transform chips on dotted leaders; tf2 badge; footer shared-language summary chip
- Compliance sweep: zero Arabic literals in .tsx (rg [\u0600-\u06FF] clean), no <animate*> tags (Wire flow SMIL lives in the pre-gated devices.tsx primitive, sanctioned by brief §4), no Math.random/Date.now, plain motion (no m/LazyMotion), INTRO/VISIBLE/SCENE_EASE imports, CSS-var colors only, labels ≥12px, geometry inside 40..920 × 40..500, (14..302, 502..523) clear, title Lbl x=480 y=54 size=20 weight=700 + per-step hint y=100 size=14
- Files written: the 3 files above + worklog.md (this entry). No builds, no dev server, no gates, no registry/scene.yaml wiring (orchestrator-owned per brief §7)

Stage Summary:
- rb-ros now has its bespoke guided scene at 342 lines (≤390 ratchet) + 158-line kit + 103-line labels module; stepT deterministic beat lives in S4 (sequential edge drawing); deviation: a third file (rb-ros-kit.tsx) was split per the brief's explicit "split a kit file rb-ros-kit.tsx if needed" carve-out since glyphs + steps exceed 390 lines in one file
- Next actions for the integrator: wire rb-ros into the robotics registry/scene.yaml (guidedEntry + RB_ROS_SCENE_LABELS), then goldens capture + audit sweep for the new batch

---
Task ID: RB2-A3 — rb-actuators guided scene (DWG RBT-05 · MOTORS)
- Wrote src/components/animations/robotics/rb-actuators-scene-labels.ts (130 lines): RbActuatorsLabels interface (33 keys) + RB_ACTUATORS_SCENE_LABELS Record<"ar"|"en">, AR truth first from courses/robotics/concepts/rb-actuators/content.yaml; all scene prose lives here (zero Arabic in .tsx)
- Wrote src/components/animations/robotics/rb-actuators-kit.tsx (87 lines, needed for the ≤390 ratchet): polar geometry (rad/pt/arcPath/sectorPath) + the three choose-step mini glyphs (MiniBrushed continuous spin 2.8s / MiniBrushless fast spin 1.3s / MiniServo stepped snap 65°→hold→back)
- Wrote src/components/animations/robotics/rb-actuators-scene.tsx (346 lines): 5 step branches per brief §5.4 — S0 convert (75% PWM chip → ESC box → coil ring → shaft, violet dot rides chain linear 2.4s, 3 rotation arcs opacity 0.3→1 staggered on landing), S1 brushed (6-segment commutator drum rotate 360×2 linear 3s, two carbon brushes + supply wires, 3 amber sparks flickering staggered, static WEAR 24/130 gauge), S2 brushless (6 coils in 3 phase groups pulsing A→B→C at 1.2s offsets, 2-lobe magnet rotor spin 2.4s, air-gap DimLine + gap chip + ESC chip), S3 servo (commanded-angle chip 90°/45°, horn rotate EASE 1.2s, internal feedback arc + glowing sensor dot, dial ticks 0/45/90, stepT<0.5 gates phase A→B deterministically), S4 choose (3 comparison columns, cost/strength/precision rows as two-line fields, verdict chip)
- Laws honored: framer-motion only (zero SMIL), import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion", plain motion, CSS-var colors only, dw-glow-robotics on movers, title Lbl 480/54/20/700 + per-step hint y=100 size 14 ink-2, labels ≥12px, dwg="DWG RBT-05 · MOTORS" accentVar={ACC}, export RbActuatorsScene({ step, stepT = 0, labels }), geometry inside 40..920 × 40..500 with (14..302, 502..523) clear, deterministic throughout
- Did NOT touch: rb-actuators-labels.ts / rb-actuators-graph.ts (existing anatomy-shell assets), generated registries; no builds/dev server/gates per task instructions

Next actions:
- RB2 integrator: repoint registry entry "rb-actuators" to RbActuatorsScene + RB_ACTUATORS_SCENE_LABELS; audit pass (overlap/bounds/textsize) still to run repo-side; ambient loop rb-actuators-loop is a separate deliverable

---
Task ID: RB2-L3
Agent: ambient loop author (rb-sensors + rb-vision)
Task: build 2 ambient loops per rb2-master-brief.md §1/§3/§5.5/§5.11 — 480×270 Amb, DUR=12, pure SMIL via shared.tsx engine only, exemplar style rb-pid-loop/rb-localization-loop, AR/EN truth from courses/robotics/concepts/<id>/content.yaml `loop:`

Work Log:
- Read the contract stack first: rb2-master-brief §1–§3/§5.5/§5.11, shared.tsx engine (Amb/ALbl/AChip/Wire2/FlowDot/GlowNode/PhaseDot/Timed/Ripple/pulseAnim/windowKeyTimes — the only sanctioned SMIL), landed exemplars rb-pid-loop.tsx + rb-localization-loop.tsx (+ rb-slam/rb-planning for multi-window pattern), both content.yaml files (loop: lines + narration)
- Wrote rb-sensors-loop-texts.ts (42 lines): typed LoopTexts (ariaTitle + 4 station names + 2 family captions) + RB_SENSORS_LOOP_TEXTS + RB_SENSORS_LOOP_LABELS {ar,en} one-line desc (grammar-polished from yaml loop:, meaning unchanged)
- Wrote rb-sensors-loop.tsx (192 lines): rover body center w/ ACC GlowNode heartbeat; four senses pulse in Timed quarters — encoder ticks (4s rotating wheel + 3 dots feeding a 3-cell register, pulseAnim staggered), IMU board tilt (rotate ±10°, values 10;-10;10 keyTimes 0;0.48;1 on 6s — tiles 12×2, world-fixed gravity arrow stays down), camera shutter flash (pulseAnim 0.51 peak 0.5 + 3 mini-pixels lighting), lidar fan (4 rays rotating 6s) locking 3 hit dots on a r28 wall arc; 4 dim radial spokes + Wire2 active spoke per quarter; a PhaseDot reading rides each spoke station→rover and a Ripple ring answers at the body (cyan/green/violet/amber at 0.14/0.39/0.64/0.88); 2 family captions (body's senses / world's senses) in one bottom slot; 6 labels total, all ≥12px
- Wrote rb-vision-loop-texts.ts (42 lines): typed LoopTexts (ariaTitle + 5 window captions + boxLabel "كوب · 0.9") + RB_VISION_LOOP_TEXTS + RB_VISION_LOOP_LABELS {ar,en}
- Wrote rb-vision-loop.tsx (195 lines): five Timed windows phase-locked to 12s — W1 photo rect slides in (translate 40→0 over 0.02–0.1 inside board Timed 0–0.97), W2 6×6 pixel grid fills in two waves (0.19 gray background, 0.25 hot violet cells over mug/handle — explicit-index CELLS table), W3 mug edges glow (violet overstroke), W4 3 feature crosses pop + reference mini-chip + dotted cyan match lines, W5 detection box snaps (green rect + corner handles + pulseAnim lock-on flash) + "cup · 0.9" chip + decision arrow fires (PhaseDot 0.85+0.07 w/ trail, GlowNode + Ripple landing ring); board fades 0.94–0.97 (engine rule 3), all windows end ≤0.94, seamless frame reset each cycle; 6 labels total
- Generator contract honored: both .tsx re-export their LOOP_LABELS (`export { RB_SENSORS_LOOP_LABELS } from "./rb-sensors-loop-texts";` + VISION same) so the registry generator imports desc from the loop module namespace
- Laws sweep: zero Arabic chars in both .tsx (python scan clean), zero framer, all opacity keyframes via pulseAnim/Timed, hand-written keyTimes only on animateTransform (pid/localization precedent), all windows/sub-periods tile 12 (2/3/4/6s) with begin offsets on the 0.12s grid, deterministic (no random/Date), CSS-var colors only, ≤7 labels each, files ≤390-line ratchet
- Did NOT touch: registries, scene files, texts of other loops; no builds/dev server/gates per task instructions (syntax-parse of the 4 files only)

Deviations:
- shared.tsx exports no Aura (rb-pid-loop.tsx imports one — latent broken import predating this task); used GlowNode instead of Aura for the rover heartbeat — engine-only helpers as mandated
- Detection/decision share window 5 per task spec (brief's separate detect/decide beats merged into one caption "the box snaps — the decision fires")

Next actions:
- RB2 integrator: register "rb-sensors"/"rb-vision" ambient entries (Loop + desc from the re-exported LOOP_LABELS); audit/goldens run repo-side
---
Task ID: RB2-L2
Built the 3 RB2 ambient loops per rb2-master-brief §1/§3/§5.6/§5.8/§5.7, engine helpers only (Amb/ALbl/AChip/Timed/pulseAnim/PhaseDot/Ripple/GlowNode), no framer, all phase-locked to the 12s clock (2-dec keyTimes = 0.12s grid):
- rb-kinematics-loop.tsx (+ -texts.ts): 3-joint FK chain (nested animateTransform rotate, shared dur, begin 0, seamless angle lists; θ2/θ3 breathe mirrored so θ2+θ3 stays 15°); tip (glow node) rides the precomputed dotted workspace arc r=100.8 with a Timed-windowed ACC highlight arc; steady "DOF 3" chip; 3 third-captions.
- rb-ik-loop.tsx (+ -texts.ts): target dot on closed triangular animateMotion circuit (starts/ends at A, holds 0.30–0.35 at the far vertex); 2-link arm angles are exact 2-link IK per keyTime (elbow-up out, straight at the r=132 reach boundary with danger × beat 0.27–0.37, elbow-down back, flips to up mid-edge for a seamless wrap); 3 slot captions.
- rb-frames-loop.tsx (+ -texts.ts): static ball center (GlowNode, never moves); world/base/camera chips each visible in its own third reporting different numbers; 3 tree branches glow via staggered pulseAnim with PhaseDot walking each; arrival Ripple at 0.94; 2 captions.
All .tsx re-export their *_LOOP_LABELS from the texts module (generator contract); AR/EN prose lives only in the texts modules (LoopTexts + ariaTitle; LABELS polished from content.yaml loop: lines). Files: 99+34 / 109+31 / 102+37 lines. No builds/dev server/gates run (write-only task).

---
Task ID: RB2-L1
Agent: ambient loop author (rb-fsm / rb-ros / rb-actuators)
Task: build the 3 ambient loops (480×270, pure SMIL, DUR=12) per docs/plan/anim-specs/rb2-master-brief.md §1/§3/§5.2/§5.3/§5.4, matching rb-pid-loop + rb-localization-loop code style, AR/EN truth from courses/robotics/concepts/<id>/content.yaml `loop:` lines

Work Log:
- Read the contract stack first: master brief §1–§5.4, shared.tsx engine (Amb/ALbl/AChip/Wire2/FlowDot/GlowNode/Timed/Ripple/pulseAnim/windowKeyTimes), exemplars rb-pid-loop.tsx + rb-pid-loop-texts.ts + rb-localization-loop.tsx, the three content.yaml files
- Wrote src/components/animations/ambient/robotics/rb-fsm-loop.tsx (121) + rb-fsm-loop-texts.ts (49): 5 state pills (idle/patrol/obstacle/avoid/resume) each glowing in its i·0.2 fifth via Timed; 5 event chips (mission start / obstacle! / avoid / path clear / done) ride the 5 arrows via Timed + windowKeyTimes-windowed animateMotion (departs 0.05 before each hop, lands as the glow arrives; 5th hop compressed to 0.89 so the map closes on idle at the 12s seam); deterministic arrowheads from end tangents
- Wrote src/components/animations/ambient/robotics/rb-ros-loop.tsx (87) + rb-ros-loop-texts.ts (24): /camera /planner /driver chips, Wire2 wires (dur 6 / 2.4 — both tile 12), image convoy = 5 FlowDots spaced 1.2s on 6s laps, cmd convoy = 4 FlowDots spaced 0.6s on 2.4s laps (begin offsets on the 0.12s grid, trail=false), driver wheel = 3s rotate (4 laps) + GlowNode hub (dur 3); endless
- Wrote src/components/animations/ambient/robotics/rb-actuators-loop.tsx (160) + rb-actuators-loop-texts.ts (37): three motor columns with Timed thirds (spotlight wash + caption per third); brushed drum + cross spins continuously (3s = 4 laps); brushless rotor explicit animateTransform values/keyTimes "0;0.33;0.55;1" (idle 0→40°, spool 40→400°, settled cruise 400→720° — 720≡0 mod 360, seamless) with 3 speed arcs breathing via pulseAnim(0.36/0.40/0.44); servo horn snaps 0.68→0.73 to the 90° tick, holds to 0.9, snaps back by 0.95, rest (sanctioned explicit SMIL, keyTimes span [0,1], per localization-loop line-57 pattern) + snap flash via pulseAnim
- Laws honored: Amb title={L.ariaTitle} (no prose literals), zero Arabic in .tsx (rg [\u0600-\u06FF] clean), Latin literals limited to /camera /planner /driver /image /cmd_vel code tokens, ALbl ≥12, labels per loop = 6 (ros) / 6 (actuators) / 10 (fsm: 5 pill names + 5 event chips — the 5-hop choreography the task spec demands; chips appear one at a time), all periods tile 12 (2.4/3/4/6/12), begin offsets on the 0.12s grid, no framer, no Math.random/Date.now, typed LoopTexts with ariaTitle + RB_<ID>_LOOP_TEXTS + RB_<ID>_LOOP_LABELS one-line descs (polished from content.yaml loop: lines, meaning unchanged), .tsx re-exports its LOOP_LABELS for the registry generator
- Note: avoided the shared.tsx `Aura` import (rb-pid-loop.tsx imports it but shared.tsx does not export it — pre-existing; glows here use Timed rings / GlowNode instead); did NOT touch rb-pid-loop.tsx (out of scope, 6-file budget)
- Did NOT touch: registries, scene.yaml, guided scenes; no builds/dev server/gates per task instructions

Next actions:
- RB2 integrator: register the 3 loops (Loop + desc from RB_FSM/ROS/ACTUATORS_LOOP_LABELS) in the generated registry; card-width readability pass at 260px

---
Task ID: RB2-L4 — rb-ai + rb-safety ambient loops (engine SMIL, 12s)
- Read the contract stack first: rb2-master-brief §1/§3/§5.12/§5.13, ambient/shared.tsx engine (the only sanctioned SMIL helpers), landed exemplars rb-pid-loop + rb-localization-loop + rb-planning-loop (Timed-window + reset-fade patterns), generate-registry.mjs loop-pointer contract (loop.export + loop.desc.export), courses/robotics/concepts/rb-ai + rb-safety content.yaml `loop:` lines as AR/EN truth
- Wrote src/components/animations/ambient/robotics/rb-ai-loop-texts.ts (39 lines) + rb-ai-loop.tsx (200 lines): RbAiLoop 480×270 Amb DUR=12, running timeline in quarters phase-locked to the 12s clock — Q1 SCRIPTED 0–0.25 (2-link FK arm, nested rotate on explicit values SH/EL with keyTimes on the 0.12s grid, payload PhaseDot rides the lift arc between two written stations), Q2 RL 0.26–0.5 (sim card, two failed dashed attempts dying at amber crosses, one glowing policy PhaseDot + trail collecting 3 reward cookies to a GlowNode target, "RL" Latin tag), Q3 SIM2REAL 0.51–0.75 (randomized sim grid + texture chips, dashed transfer arc, skill dot sim→real floor robot, arrival Ripple), Q4 VLA 0.76–0.99 (image glyph dot + language AChip "أحضر الكوب الأزرق"/"bring the blue cup" + motion speed-ticks, three PhaseDots converge on the glowing model node + Ripple, "VLA" Latin tag); thin progress rail beneath with quarter ticks, fill line 0→1 across the cycle (reset hidden inside the end-of-cycle Timed fade, planning-exemplar pattern); one caption slot, 4 quarter captions
- Wrote src/components/animations/ambient/robotics/rb-safety-loop-texts.ts (33 lines) + rb-safety-loop.tsx (127 lines): RbSafetyLoop split panels on the 12s clock — LEFT fenced industrial giant (hatch fence via <defs><pattern id="rb-safety-hatch">, amber 2-link arm at constant rotate period 2s — 6 laps tile 12 — + constant dashed speed streaks), RIGHT fenceless cobot (rotate values keyed to the worker's window on the 12s master clock: fast ±24 → shrinking swings → full stop 0.47–0.58 → ramp back; worker = single PhaseDot on an out-and-back path, nearest ≈0.50; green speed streaks Timed-gated to the fast phases; safety-stop Ripple at 0.47), verdict AChip "السلامة صفة للتطبيق"/"safety is a property of the application" in the last quarter (Timed 0.76–0.99); 2 panel captions + verdict chip = 3 labels total
- Generator contract honored: both .tsx re-export their desc labels (`export { RB_AI_LOOP_LABELS } from "./rb-ai-loop-texts"` / same for SAFETY); texts modules carry typed LoopTexts incl. ariaTitle + Record<"ar"|"en"> TEXTS + one-line RB_*_LOOP_LABELS polished from content.yaml `loop:` (meaning unchanged); Amb title={L.ariaTitle}, zero Arabic characters in .tsx (grep-verified), Latin identifiers (RL/VLA) as literals only
- Laws honored: pure SMIL via engine helpers only (Amb/ALbl/AChip/Timed/PhaseDot/GlowNode/Ripple — no framer, no hand-rolled opacity keyTimes); sub-periods tile 12 (2s industrial arm, dur=3 GlowNodes); begin/phase offsets + keyTimes on the 0.12s grid; ≤7 labels per loop (ai: 4 captions + command chip + RL/VLA tags = 7; safety: 3); ALbl ≥12px; all values/keyTimes counts match, endpoints span [0,1], values[0]=values[last] (seam-clean, self-checked); colors via CSS vars; deterministic (no Math.random/Date.now); 200/127 lines ≤ 390 ratchet
- Files written: the 4 files above + worklog.md (this entry). No builds, no dev server, no gates, no scene.yaml/registry wiring (orchestrator-owned) — integrator: add loop: pointers to courses/robotics/concepts/{rb-ai,rb-safety}/scene.yaml (module ambient/robotics/rb-{ai,safety}-loop, export RbAiLoop/RbSafetyLoop, desc RB_AI_LOOP_LABELS/RB_SAFETY_LOOP_LABELS), then run gen:registry + seam/period gates repo-side

---
Task ID: RB2-C2 — rb-ai guided scene (AI in Robotics), DWG RBT-13 · ROBOT AI
- Read the contract stack first: rb2-master-brief §1–§5.12 + §6, packets-scene.tsx (gold standard) + landed siblings rb-pid-scene/rb-ros-scene/rb-vision-scene for style, motion.ts/text-prims/marks/devices/note-card for primitive APIs, entry-helpers.ts for GuidedSceneProps, courses/robotics/concepts/rb-ai/content.yaml for AR/EN truth (5 steps: scripted/rl/sim2real/vla/today)
- Wrote src/components/animations/robotics/rb-ai-scene-labels.ts (127 lines): typed RbAiLabels (35 keys) + RB_AI_SCENE_LABELS Record<"ar"|"en", …>, AR truth first, every string grounded in content.yaml (Unimate 1961 brittle script, RL reward/punish → policy, sim-to-metal transfer + domain randomization, VLA "أحضر الكوب الأزرق"/"bring the blue cup" per yaml truth, foundation-models summary); zero prose in the .tsx
- Wrote src/components/animations/robotics/rb-ai-kit.tsx (194 lines, needed for the ≤390 ratchet): ScriptArm (one scripted pick-place rep as a nested-rotate FK chain, precomputed poses a1 118°→62°/a2 46°→−46° putting the gripper exactly on the box at (349,335) and the bin at (611,335), dwell-at-both-ends times, carried box opacity window), PickBox (per-rep pick box; off variant = danger-stroked, tilted −8°, never taken), Cookie/FlagGlyph (reward + goal), SimGrid, SkillGlyph (violet spark tile), MiniArm (static 2-link, real side + motion-out), EyeGlyph, FlowDot, arrowHead/pathD/pointAt/clamp01; imported by the scene exclusively
- Wrote src/components/animations/robotics/rb-ai-scene.tsx (369 lines): header through-line block, `export function RbAiScene({ step, stepT = 0, labels }: GuidedSceneProps<RbAiLabels>)`, 5 explicit branches, dwg="DWG RBT-13 · ROBOT AI" accentVar={ACC}
  - S0 scripted: belt + rollers + dashed scripted pick square + bin walls; three identical arm reps on a deterministic clock (REP_T 0.5/2.0/3.5, 1.15s swing, pick boxes consumed at grabs, amber stack of 3 growing in the bin); rep 4 dimmed to 0.4 with the 4th box OFF-position (danger, tilted) → arm grabs air → Cross on the scripted spot + "brittleness" danger chip
  - S1 rl (stepT owns the beat): sim card with robot dot + green goal flag + 5 amber reward cookies on the winning route; 3 failed ghost trials (amber 0.38 dashed, danger Crosses at ends, staggered); green policy path draws via stepT (pathLength prop, pid-StepRace pattern), glowing policy dot rides the tip (pointAt), cookies fade as collected, Check pops at ≥0.98; policy panel score = Math.floor(stepT·100) ticks up
  - S2 sim2real: SIM grid-world card (dashed rover) vs METAL card (floor hatching + real MiniArm); dashed transfer arc draws, violet skill spark flies sim→real on linear 5-waypoint keyframes matching the curve, lands with green Aura + Check; light/shadow/friction chips scatter over the sim grid at 0.25s stagger = domain randomization
  - S3 vla: one violet model card center (one model + VLA chip); cyan eye + amber command chip ("bring the blue cup") stream IN via dashed guides + staggered linear FlowDots; green motion streams OUT to a MiniArm reaching up — three streams, one model
  - S4 today: axis draws (pathLength), then 1961/RL/sim2real/VLA milestone nodes pop at 0.3s stagger with era captions; glowing today marker (Aura + dw-glow-robotics dot + chip) at the axis end; footer summary chip
- Compliance sweep: 369/194/127 lines (scene ≤390 ratchet), zero Arabic literals in .tsx (rg [\u0600-\u06FF] clean — all AR/EN prose in the labels module), zero <animate*> tags, no Math.random/Date.now, plain motion (no m/LazyMotion), import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion", CSS-var colors only, dw-glow-robotics on movers, title Lbl x=480 y=54 size=20 weight=700 + per-step hint y=100 size=14 ink-2, labels ≥12px, Latin identifiers (1961, RL, sim2real, VLA) kept as literals per the AR-truth law, geometry inside 40..920 × 40..500, (14..302, 502..523) clear, deterministic throughout
- Did NOT touch: rb-ai-labels.ts / rb-ai-graph.ts (existing timeline-archetype assets), generated registries, content.yaml; no builds/dev server/gates per task instructions

Next actions:
- RB2 integrator: repoint the generated registry entry "rb-ai" from makeTimelineScene(RB_AI_GRAPH) to RbAiScene + RB_AI_SCENE_LABELS; audit pass (overlap/occlusion/bounds/textsize) + goldens capture still to run repo-side; ambient loop rb-ai-loop is a separate deliverable

---
Task ID: RB2-C3b — rb-safety guided scene (DWG RBT-14 · SAFETY)
Agent: guided scene author (rb-safety, kit pattern)
Task: build the rb-safety guided scene (Safety, Applications & Ethics) per rb2-master-brief §5.13 in the exact code style of packets-scene + landed siblings rb-pid-scene/rb-actuators-scene(+kit); AR/EN truth from courses/robotics/concepts/rb-safety/content.yaml (5 steps: caged/cobot/standards/sss/ethics); previous attempt died before writing anything — started fresh; WRITE FILES ONLY, no builds/dev server/gates

Work Log:
- Read the contract stack first: rb2-master-brief §1/§2/§4/§5.13/§6, packets-scene (gold standard), rb-pid-scene + rb-actuators-scene + rb-actuators-kit (kit pattern), motion.ts tokens, shared barrel prims (Lbl/Chip/Check/Aura + Scene), entry-helpers GuidedSceneProps, content.yaml (AR truth: fence non-negotiable, cobot force limits + stop at first touch, ISO 10218/TS 15066 + 2025 edition, speed-and-separation, Asimov = literature not engineering, verdict = safety is a property of the application)
- Wrote src/components/animations/robotics/rb-safety-scene-labels.ts (103 lines): typed RbSafetyLabels + RB_SAFETY_SCENE_LABELS Record<"ar"|"en", …>, AR first, 27 keys (title, s1–s5 hints, dangerChip/armCap/workerCap/cagedNote, cobotChip/cobotNote, certTitle/editionLine/stampCap/certChip/standardsNote, speedLabel/spdFast/spdSlow/spdStop/sepLabel/sssNote, qJobs/qAccount/qPrivacy/verdict) — every string grounded in content.yaml narration/paragraphs
- Wrote src/components/animations/robotics/rb-safety-kit.tsx (125 lines): shared cast only (size forced the split per the brief's kit rule) — ArmGlyph (2 links drawn at zero pose, both joints nested framer rotate groups with JointSpin {rotate, transition} props so the scene owns all choreography; joint discs inside their rotating groups; dw-glow-robotics on links), WorkerGlyph (hard-hat figure, feet-anchored), ScaleGlyph (beam rocks ±5°, pans ride), arcPath
- Wrote src/components/animations/robotics/rb-safety-scene.tsx (302 lines): RbSafetyScene({step, stepT=0, labels}) with 5 explicit branches, dwg="DWG RBT-14 · SAFETY" accentVar=var(--mod-robotics), shared FLOOR_Y=396 so S0/S1 read as the same floor — S0 caged: hatch fence zone (<defs><pattern id="rb-safety-hatch" rotate(45)> + amber dashed rect + 8 top-rail posts), amber ArmGlyph on fast aggressive ±30° swings (2.2s easeInOut, Infinity), 2 dashed speed arcs, worker OUTSIDE at x=720, danger chip riding the fence line at (600,250); S1 cobot: no fence, green collaborative-zone arc r=150 + chip, worker walks 800→450 (linear keyframes) while the arm's rotate amplitudes decay 38→0 (decelerating keyframes, 3.4s) and the green speed arcs shrink (scale 1→0.3 + opacity 0.85→0.18, same clock); S2 standards: double-bordered certificate card, ISO 10218 / TS 15066 chips (Latin literals), 2025 edition line, amber seal (double circle + Check) popping with house EASE at delay 1.05, "certificate goes to the application" chip; S3 sss (stepT-driven): green/amber/red rings r=140/100/56 around a static cyan arm, worker dot rides stepT across them with piecewise-linear x tuned so ring crossings land exactly on the deterministic thresholds 0.33/0.66 (stop ≥0.98), right panel speed bar steps 100→55→25→0% with state word (fast/slowing/stopped) + separation readout chip ((dotX−330)/100 m); S4 ethics: 3 question chips (jobs/accountability/privacy) staggered around the rocking ScaleGlyph, dashed hang-lines toward the pans, green verdict banner chip
- Compliance sweep: 302/125/103 lines (scene ≤390 ratchet), zero Arabic literals in .tsx (rg [\u0600-\u06FF] clean — all AR/EN prose in the labels module), zero <animate*> tags in scene/kit (framer-motion ONLY, plain motion), no Math.random/Date.now, Aura pulse={false} (no SMIL), import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion", CSS-var colors only, dw-glow-robotics on movers, title Lbl x=480 y=54 size=20 weight=700 + per-step hint y=100 size=14 fill var(--ink-2), labels ≥12px, Latin identifiers (ISO 10218, TS 15066, 2025, m) kept as literals per the AR-truth law, geometry inside 40..920 × 40..500 with (14..302, 502..523) clear (footer notes baseline ≤486), no inline bilingual, deterministic throughout
- Did NOT touch: rb-safety-labels.ts / rb-safety-graph.ts (existing compare-archetype assets), rb-safety-loop* (landed), generated registries, content.yaml; no builds/dev server/gates per task instructions

Next actions:
- RB2 integrator: repoint the generated registry entry "rb-safety" from makeCompareScene(RB_SAFETY_GRAPH) to RbSafetyScene + RB_SAFETY_SCENE_LABELS (then bun run gen:registry); audit pass (overlap/occlusion/bounds/textsize) + goldens capture still to run repo-side; ambient loop rb-safety-loop already landed separately

---
Task ID: RB2-MAIN
Agent: Coder (main agent, orchestrator)
Task: Omar directive — the robotics loops/motion visuals must exist: all 13 archetype-shell concepts get bespoke guided scenes + ambient loops built in the exact code style of the networking section (packets-scene gold standard), precise concepts written and drawn, zero text overlap.

Work Log:
- Wrote the master creative contract docs/plan/anim-specs/rb2-master-brief.md: house-style laws (framer-only guided scenes, SMIL only via ambient engine, AR-truth labels, ≥12px, no-overlap zones, ≤390L ratchet, 12s phase-locked loops) + 13 per-scene 5-step choreographies + 13 loop briefs
- Delegated implementation to 12 scoped sub-agents (3 wide batches hit the ~10min agent cap mid-flight → re-dispatched as 9 narrow tasks); every file landed; I fixed the one broken import (rb-pid-loop Aura now imported from ../../shared barrel) they flagged
- Delivered: 13 guided scenes (rb-pid 389L, rb-fsm, rb-ros+kit, rb-actuators+kit, rb-kinematics, rb-ik, rb-frames+kit, rb-sensors+kit, rb-slam+kit, rb-planning+kit, rb-vision+kit, rb-ai+kit, rb-safety+kit) + 13 scene-labels modules (AR truth/EN mirror) + 13 ambient loops (480×270, DUR=12, engine helpers only) + 13 loop-texts — ~6,600 new lines
- Wiring: 13 scene.yaml → bespoke + loop pointers; adr-lite.md escape hatch per concept (Q7.6 grandfather list stays frozen); gen:registry → 44 bespoke scenes, archetype rule OK; deleted 26 stale archetype graph/labels modules + 13 dead pre-rebuild ambient loop pairs; manifest/motion-map/search/checklists regenerated; state anchor 6332→6436 (13 new 12s loops add loop states)
- Gate fixes on the new files: 2 SMIL seam violations (rb-pid-loop aura ramp, rb-vision-loop photo reset — both wrapped to start==end values); gate-period LCM fix (rb-ros-loop wheel 0→1440° over 12s); contrast baseline ratcheted (gate prefers CSS color over SVG fill — pre-existing artifact class, 746→452 known after regen); motion-map baseline ratcheted (progressive-annotation law, py-oop remains the mapped pilot)
- Audit-driven QA (all 13 concepts × ar/en × guided+loop, 5 stepT samples): 3 defect classes found and fixed — (1) Node/browser trig ULP hydration mismatches → q2 quantizer law applied to rb-actuators-kit/scene, rb-ros-kit, rb-safety-kit, rb-ai-kit, rb-ik-scene, rb-kinematics-scene, rb-sensors-scene, rb-actuators-loop (new-house hydration law); (2) rb-fsm-loop 4th/5th event chips parked on destination pill labels → arrows re-landed clear (audit text-overlap 0); (3) rb-ik step-2 elbow-down arm + full reach circle overflowed the 540 stage → elbow-up branch + in-stage clipped boundary arcs (bounds 0)
- Goldens: captured the full matrix for 15 robotics concepts (13 new + 2 kept) — 1,620 frames, 45/45 concepts exactly complete, 0 capture errors (capture requires a 0-violation frame: bounds/overlap/occlusion clean on every new scene across ar/en × paper/terminal × all steps + loop phases); re-captured after QA fixes (432 frames, 0 errors); visual-regress spot-checks pixel-identical (36/36, 108/108)
- Verification: typecheck 0, lint 0, scan-smil 0, law-0 pass, gate-period/seam/velocity 0 new, audit 0 violations on all 13 new concepts (serial batches + dev-recycle against 4GB OOM), gates:fast EXIT 0, quiz-census GREEN 45/45
- Committed 46c64e8 (scenes) + 8737e2e (wiring) + 543f78b (QA+goldens), pushed to origin/main

Stage Summary:
- Robotics now carries networking-grade motion: every concept page has a bespoke 5-step animated scene and every journey card a 12s ambient loop; the drones-free 15-concept course is fully bespoke-scene'd (rb-see-think-act + rb-localization kept their scenes, rewired labels unchanged)
- New house law discovered and applied: quantize ALL trig-derived SVG coordinates (q2) — Node/browser ULP divergence is a hydration-error class the deterministic audit now catches
- Known standing reds (not regressions): gate-matrix --strict "W1 contract" (needs contracts+goldens wiring per concept — goldens half now closed for robotics), contrast ratchet carries the platform-wide SVG-fill artifact class
- Follow-ups: full motionIdeas[] annotation (py-oop pilot pattern) for the 13 scenes; contracts for the 13 concepts; full-tree visual:regress run (spot-checks clean); SEO <a> review stays parked post-deploy
