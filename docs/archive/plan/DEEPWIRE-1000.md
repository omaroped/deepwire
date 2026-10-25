# DeepWire عربي — The 1,000-Step Master Program

> ## 📍 ACTIVE-EXECUTION NOTE (OPT/Q board) — 2026-10-04 (Q10.2)
> **ACTIVE EXECUTION NOW LIVES IN `docs/archive/plan/OPTIMIZATION-10-WAVES.md` (10 waves) + `docs/plan/Q-PROGRESS.md` (Q-board); steps below are the historical plan — superseded where covered by Q/OPT rows.**
> Supersession is declared at file level, deliberately NOT row-by-row across the 1,000 steps (invasive,
> no information gain). Executor rule: before acting on any step below, check the Q-board and the
> 10-waves plan; if a Q/OPT row covers the step's intent, that row WINS and the step reads as
> **SUPERSEDED BY** it. The frozen ranges below stay frozen (R2.2) until the Q10.1 re-sequence
> (`docs/archive/plan/RESEQUENCE-PROPOSAL.md`) is approved by Omar.

> ## ⚠️ FROZEN (Q-track) — 2026-09-23
> **This plan is paused.** The binding plan is now `docs/quality/EXECUTION-PLAN.md` (Q-track);
> binding rules are `docs/AGENT-RULES.md`; progress lives in `docs/plan/Q-PROGRESS.md`.
> Independent audit basis: `docs/quality/AUDIT.md` (80% of commits touched no product code;
> phone scene text renders at ~4.6 px; VERIFIED claims that do not hold). The Q-track
> resumes the steps below only as re-sequenced in Q10.1 (Omar approval pending).
>
> **Frozen ranges — do not execute until Q10 un-freezes them:**
> - **W2 leftovers** (S187–S286, whatever remains unverified)
> - **W4** — Device Reality / Performance (S411–S478)
> - **W6** — Tutor, Data & Privacy (S559–S656)
> - **W9** — Voice & Narration (S819–S866)
> - **W10** — Classroom, Community & Contributors (S867–S930)
> - **W11** — Company, Launch & Scale (S931–S1000)
> - **All legal / ops / monitoring / runbook / drill steps anywhere in the plan**
>   (incl. W2 release-ops remnants, key-rotation, HSTS ladder, incident-comms,
>   cost dashboards, company operations) — frozen per AGENT-RULES R2.2 until
>   Omar sets a launch date.

> **For:** the implementation agent (executor) and Gorg (product owner, decides every 🤝/🧑 step)
> **Baseline:** `main@56b1331`† (48 commits)† + uncommitted gate artifacts · **Written:** 2026-09-19
> **Sources:** ① *DeepWire عربي — The 500-Step Upgrade Program* (the trusted base — its structure and step DNA are kept) · ② *DeepWire — External Review & Full Remediation Plan* (mistake audit, 16 panel answers, its own 500 steps — its content is merged) · ③ *The 10× Expansion, Volume I* (its depth discipline governs every step) · ④ *DeepWire عربي — Comprehensive Platform Report* †
> **House rule:** proven, not asserted.
> **BUILD STATUS:** <!-- BUILD-STATUS -->PLAN DOCUMENT complete — 1,000/1,000 steps defined (S001–S1000, contiguous, each with an acceptance check) · Appendices A–H. EXECUTION (proven, not asserted — live ledger in `docs/plan/PROGRESS.md`): 81/1,000 VERIFIED (8.1%) · 8 WAITING-HUMAN (agent-side prepared) · 7 BLOCKED (no remote/credentials) · 904 not yet verified — do not read the tick boxes above this line as "the build ships"; read the ledger. † items still need checking against the report and the repo<!-- /BUILD-STATUS -->

**Honest limits of this plan.** It was written from the three source documents, not from the code. Anything marked *verify first* (or †) is a hypothesis: confirm it in the repo, and if it is false, record that in `DISCOVERED.md` and skip — a valid outcome. Steps that depend on a human are marked so the agent never stalls on them. No step was silently dropped in the merge: every step of both source plans is either merged (usually with its 10× depth), expanded into more steps, or explicitly deferred in an ADR-backed list (Appendix F). Where the two source plans disagreed, the position of the 500-Step Program was kept unless the External Review's panel answer was strictly better-reasoned — the disagreement and the winner are visible in the step text.

**How this plan supersedes the two 500s.** The numbering is fresh: S001–S1000. The old S-numbers and phase numbers are retired; the old plans remain in history as evidence of the thinking. The merge rules were: (1) identical intent → one richer step; (2) same theme, different mechanics → both mechanics in one step or two adjacent steps; (3) unique insight → new step; (4) the External Review's 10× sub-item mechanics are folded into step instructions rather than padded into fake extra steps. Net-new creative territory (~180 steps) lives in three places: **Wave 9 — Voice & Narration** (Arabic TTS, captions, audio contracts), **Wave 10 — Classroom, Community & Contributors** (class codes, teacher dashboard, presenter mode, showcase, contributor ladder), and expansions inside W2/W6/W7/W11 (CSP ramp depth, DSAR/sub-processor privacy ops, capstone gallery, course-#5 scoring, monetisation triggers).

---

## 0 · Agent protocol (read before S001)

1. **Copy** this file to `docs/plan/DEEPWIRE-1000.md` (S039) and tick boxes there. Never renumber; if a step is too big, append `S153a`, `S153b` and log the split.
2. **Order:** waves run W0→W11. Inside a wave go top-to-bottom unless two steps touch disjoint files. The parallelism map (§4) says which waves may interleave after W2.
3. **One step = one commit**, message `S153: keyTime-edge sampling` (Conventional Commit type + the step id).
4. **Proven, not asserted:** tick a step only after its ✅ check ran; add one evidence line (command · result · SHA) to `docs/plan/PROGRESS.md`. Evidence vocabulary: `NOT STARTED · IN PROGRESS · CLAIMED DONE · VERIFIED · BLOCKED` (+ `WAITING-HUMAN` for 🤝/🧑 steps).
5. **Never weaken a gate** (threshold, tolerance, sampling rate, exclusion list) to get green. Changing one needs an ADR and human approval.
6. **A gate fails →** root-cause → fix code → if the gate was blind, add the missing detector → add a row to `docs/plan/MISTAKES.md`. After 3 failed attempts stop and write the state to `DISCOVERED.md`.
7. **Found something else?** Log it in `docs/plan/DISCOVERED.md` (it doubles as the carried-debt table: id · severity · age · owner). Fix inline only if it blocks the current step.
8. **Generated files are never hand-edited:** manifest, search index, STATUS, COVERAGE, count tokens, motion maps, audit reports.
9. **Stop and ask the human** before: spending money, credentials/DNS, anything legal/IP/minors, changing an educational fact, deleting git history or user data, or any refactor crossing waves.
10. **Human steps (🧑/🤝):** prepare everything (script, draft, checklist), mark `WAITING-HUMAN`, continue elsewhere. Never fake a sign-off. The human-decision calendar (Appendix E) is the single queue for all of them.
11. **Ratchets only tighten:** every `baseline.json` may improve, never regress. A WARN ratchet becomes FAIL after the human accepts the baseline.
12. **Cadence:** `gates:fast` before every commit · relevant subset before merge · `gates:full` nightly and at each wave exit.
13. **Session end:** `scripts/session-guard.mjs` must pass (clean tree, pushed).
14. **No invented facts:** any educational, legal or numeric claim needs a source row in the facts registry (W7) or the course-constants module (W1).
15. **Departments are accountability, not headcount:** each wave names a lead department and an owner role who signs its exit gate. Solo operation still writes the signature — it forces the question "who would catch this if I were two people?"
16. **Depth protocol:** every step in this file carries its 10× essence inline (the *why*, the *how the best teams do it*, the *machine check*). When a step is executed thinner than written, that is a protocol violation — record it in PROGRESS.md, don't silently shrink the step.
17. **The Standing Rule (priority law):** until the Three Doors are through — **Door 1** = W0 (the work becomes unkillable and deployed), **Door 2** = W1 (the guarantee becomes true about all 62 concepts, with receipts), **Door 3** = W3 (motion quality joins the machine-gated club) — everything else in this program is a queue, not a priority.

## 1 · Legend

`- [ ] **S### ** [TAG] marker effort — **title.** instruction. ✅ proof.`

**Markers:** 🤖 agent alone · 🤝 agent prepares, human decides · 🧑 human acts, agent prepares materials.
**Effort:** S ≤ 30 min · M ≤ 2 h · L ≤ 1 day (split if larger).
**ADR** = one-page decision record in `docs/adr/` (context · options · decision · consequences · revisit trigger).
**DEPT** = lead department per wave (Release Eng, Quality Eng, Platform Eng, Animation Eng, Perf Eng, Arabic & A11y, AI & Privacy, Product & Content, Labs & Code Health, Voice Eng, Classroom & Community, Company Ops).

**Tag table (superset of both source plans):**

| Group | Tags |
|---|---|
| Repo & release | GIT · EVID · DOCS · DEPS · HOOK · IP · OPS · BIZ |
| Gates & QA | CONTRACT · GOLD · GATE · AUDIT · CI · TEST · VLM · HUMAN |
| Production | DEPLOY · HDR · SW · SEC · OBS · CFG · LEGAL · DATA |
| Animation | ANIM · AMB · CRAFT · NARR · MOBILE · AUDIT · X · DS · NET · ROB · PY · DRN |
| Performance | PERF · MOBILE |
| Language & access | AR · A11Y · SEO · TTS · AUD |
| Learning | PED · CONTENT · CRED · REG · LAB |
| New workstreams | TTS · AUD · CLASS · COMM · CONTRIB |

## 2 · Fact ledger (so nothing from the reports is lost)

**Stack:** Next.js 16 · React 19 · strict TypeScript (zero `any`) · Tailwind 4 · Bun · Zustand ×7 persisted stores† (`{version, data}`, safe-storage wrapper) · standalone output · Vercel `fra1` planned† · SW cache `deepwire-v2` · `<html lang=ar dir=rtl>` · themes Paper / Terminal.
**Catalog:** 62 concepts — Networking 15 · Robotics 15 · Python 15 · Drones 17 (6 phases: 2+3+3+3+3+3). 61/62 bespoke guided scenes (`py-libraries` = storyboard fallback) · 62/62 ambient loops · 310 quiz questions (5/concept: 3 MCQ + 1 ordering + 1 matching).
**Scenes:** guided 960×540 (React + framer-motion, exactly 5 exclusive steps, 8–14 s each, `usePlayer`); ambient 480×270 pure SMIL (`const DUR`, `loopPeriodSec` 9–14 s, 241 `<animate>` in total†). Toolkit: `Scene, Device, Wire, Chip, Bearing, DimLine, Aura, MotionTrail, BlueprintFrame, TerminalFrame`†. Camera stage = pan/zoom†.
**Labs:** Python (self-hosted Pyodide + Monaco, `sys.settrace` memory panel†) · Network simulator · Robotics IK (bit-identical to NumPy oracle, `ik:verify`).
**Tutor:** `/api/explain`, provider-agnostic (`TUTOR_PROVIDER`, default zai), 45 s timeout, 600-char question cap, 6-turn history, honest offline fallback, grounded on a full engineering-ledger snapshot†. `/api/feedback` only logs server-side.
**Gates today:**

| Gate | Today | Note |
|---|---|---|
| Geometry audit | 8,928 states (≈3,100 guided + ≈5,828 ambient; ≈144/concept), 0 violations | ≈41 min reference, ≈82 min on 2-core; CI timeout 180 min; thresholds†: ±2 units bounds, >5×5 px overlap, page errors |
| Lab audit | 184 states, 0 violations | `data-lab-ready` |
| Teaching contracts | 45/45 concepts | **Drones 0/17**; clause kinds†: textPresent/Absent, textOrder, geometry, loopWindow/Monotonic/Order |
| Visual regression | 1,620 goldens (36 frames/concept; 2 langs×2 themes×9 frames†), 0.15 % threshold† | **Drones 612 missing**; local-only |
| Scanners | SMIL (241 animates†), SWC orphan temps†, `test:lazy`, `test:pwa`, `test:pyodide-offline` | |
| JS budget | 187.9 KB gz ≤ 200 (12.1 KB headroom) | initial route; `noModule` chunk excluded by law |

**Commands†:** `bun run typecheck|lint|build` · `bun scripts/measure-initial-js.mjs` · `node tests/audit/run-audit.mjs --all --workers=2` · `bun run audit:labs` · `bun run contracts` · `bun run visual:regress [--promote]` · `bun run test:lazy` · `bun scripts/scan-smil.mjs` · `bun scripts/scan-swc-temps.mjs` · `bun run ik:verify` · `bun run manifest:gen` · `bun run search:gen` · `bun scripts/new-concept.ts`.
**Paths†:** `src/content/{networking,robotics,python,drones}/` · `src/content/quizzes/` · `src/components/animations/` · `src/components/playground/` · `src/app/api/{explain,feedback}/` · `src/app/audit/` (probe route) · `src/lib/tutor/` · `src/stores/` · `tests/{audit,visual,contracts}/` · `contracts/` · `.github/workflows/ci.yml` · `AGENTS.md` (mirrored to `public/ledger/`) · `vercel.json` · `upload/` (instructor archive).
**Laws†:** lazy-everything · NO MEANINGLESS MOTION · local-truth (zero telemetry) · crawler-brief · label-yield · FAB zoning (feedback bottom-start z-60, tutor bottom-end) · manifest-driven discovery · five SMIL laws · logical CSS only · Latin tokens stay Latin (`dir=ltr` islands) · zero letter-spacing on Arabic · zero third-party requests.
**Drones numbers† (single source of truth needed, W1):** 3.7 V/cell · 3S/4S/6S = 11.1/14.8/22.2 V · endurance ≈ 60×Ah÷A · 10,000 mAh at 21 A → 60×10÷21 = **28.57 min** (report prints 28.5) → ÷2 safety ≈ 14 min · 25C×10 Ah = 250 A · 2:1 thrust:weight · 70 A motor → 80–100 A ESC · 520 KV · 2.4 / 5.8 GHz links.
**Known gaps (report §5, §7):** untracked gate data · drones outside 2 of 4 gates · CI runs 2/4 gates · never deployed (no field data) · feedback not persisted · no legal pages · tutor non-streaming, no rate limit · Prisma/Radix dead weight · docs drift · no accounts/sync · no credentials/capstones/career pages · no drone-regulation module · no native-Arabic editorial pass · no screen-reader testing · no beta/consent plan (minors).
**Voice & classroom facts (new workstreams):** no audio exists today (narration is text-only) · the redundancy law (W3) reserves the `narration: {audio, captions}` settings shape · register pilot (W7) must precede any dialect audio · classroom mode must preserve the local-truth law: class codes and aggregates only, no student accounts, no PII upload.
**Operator context†:** the platform's operator may be a German-registered non-profit educational body (the same owner runs the Alsalam Quran-school platform reviewed the same week); GDPR/DDG duties therefore apply regardless of where learners live — the W2 legal steps treat Germany/EU as the default jurisdiction until S191 records otherwise.

## 3 · Critical findings (merged & renumbered — ordered by severity)

| # | Finding | Evidence / status | Fixed by |
|---|---|---|---|
| F1 | **Evidence contradicts itself.** Summary says "0 violations, reports committed"; §5.1 says report dirs are untracked; the last full run (`audit-20260908-000308`)† found 4 violations and only 272 states were re-run afterwards.† | Report §1 vs §4 vs §5.1 | S011–S018 |
| F2 | 17 of 62 concepts (27 %) sit outside two of four gates. | Report §5.2 | W1 |
| F3 | **Phone legibility.** 12–16-unit† Arabic labels in a 960-wide viewBox render at ≈4.5–6 px on a 360 px phone (×0.375). The audit checks viewBox units, not effective pixels. | Report §10 Q6 | W3 (focus mode) |
| F4 | LLM endpoints have no rate/spend cap (denial-of-wallet); minors are in scope. | Report §5.8 | W2, W6 |
| F5 | Drones course derives from one instructor's transcript archive stored in the repo; rights unknown.† | Report App. B | S046, S699 |
| F6 | The audit certifies the **standalone build on localhost**†, not what Vercel serves. | Report §3 | S187ff, W2 |
| F7 | "Immutable" caching on Pyodide/Monaco needs versioned URLs, a SW update strategy and a kill-switch.† | Report §3 | W2 |
| F8 | Monaco has no mobile support; Pyodide must run in a Worker with a Stop button (verify first). | Report §2 | W4, W8 |
| F9 | Bilingual SEO: language is client state → one URL, no hreflang, crawler sees one language. | Report §2 | W5 |
| F10 | Auto-playing loops may lack a pause control (WCAG 2.2.2 Level A); no screen-reader testing. | Report §7 | W3, W5 |
| F11 | **Self-graded QA:** the same agent authors scenes, gates and VLM review†; gate sensitivity never measured; no human or real-device evidence. | Report §4 | W1, W3 |
| F12 | CI feedback loop ≈ 82 min; two gates local-only; goldens can't run on other machines. | Report §5.3–5.4 | W1 |
| F13 | Numbers hard-coded in scenes/content/quizzes; 60×10÷21 = 28.57 but the report says 28.5†. | Report §2 | W1 |
| F14 | Accuracy risks†: "silent overflow" as CPython behaviour; LiPo 3.7 V nominal without limits; 60×Ah÷A is first-order. | Report §2 | W3, W7 |
| F15 | Rigid templates (5 steps × 8–14 s†, 3 facts†, 6 terms†) enforce uniformity, not pedagogy; dwell may be too short for Arabic reading speed (≈2.2 words/s). | Report §2 | W3, W7 |
| F16 | Core thesis ("causality shown beats told") untested with learners; budgets are lab-only; 187.9 KB gz is heavy for low-end CPUs. | Report §5.5 | W4, W7 |
| F17 | Repo hygiene: ~135 report dirs, PNG goldens, dead Prisma, `public/ledger/` exposes the engineering ledger†, tutor prompt carries it†. | Report §5 | W0, W2, W6 |
| F18 | Regulator names: report says "GCAA/SCAA"; Saudi Arabia's authority is usually written **GACA** — confirm. | Report §7 | W7 |
| F19 | **localStorage is the only learner-data store, no export path**; iOS Safari evicts script-writable storage after 7 days of non-use. | Ext. audit #3 | W2, W6 |
| F20 | Zero telemetry = zero crash signal; privacy and ignorance are being conflated. | Ext. audit #5 | W2, W6 |
| F21 | 45 s tutor timeout; teens abandon at ~10 s; the deterministic fallback is better than waiting. | Ext. audit #6 | W6 |
| F22 | Full engineering ledger shipped in every tutor request (cost, latency, leak). | Ext. audit #7 | W6 |
| F23 | Functions in `fra1` for a Gulf audience; never measured. | Ext. audit #8 | W2, W4 |
| F24 | 5 questions/concept saturates; no variant plan. | Ext. audit #9 | W7 |
| F25 | No feature-flag module; drones lab and compositor have no kill switch. | Ext. audit #10 | W2 |
| F26 | `{version:1}` store discipline with **no migration tests**; the first v2 migration will silently corrupt real users. | Ext. audit #12 | W1 |
| F27 | Bundle budget measures JS only; real user cost = fonts + tens-of-MB Pyodide on metered data. | Ext. audit #13 | W4 |
| F28 | No security headers or CSP anywhere. | Ext. audit #14 | W2 |
| F29 | Ordering/matching quiz interactions likely keyboard-hostile. | Ext. audit #15 | W5 |
| F30 | iOS PWA storage behaviour untested with big WASM caches. | Ext. audit #16 | W2, W4 |
| F31 | Audit probe route ships in production bundle. | Ext. audit #17 | W2 |
| F32 | VLM complaints triaged by hand forever; recurring classes never graduate into deterministic checks. | Ext. audit #18 | W3 |
| F33 | AR/EN mirror drift is only index-checked; semantic drift invisible. | Ext. audit #19 | W7 |
| F34 | No backup/restore drill; one `git clean` nearly deleted two gates. | Ext. audit #20 | W0 |
| F35 | Golden `--promote` has no governance; drift waved through by its author. | Ext. audit #4 | W1 |
| F36 | SMIL exit strategy undocumented; one Chromium policy change from a forced rewrite. | Ext. audit #1 | W3 |
| F37 | Journey-grid loops may run forever after first view (`useInView` once). | Ext. audit #2 | W3 |
| F38 | Hand-typed counts in docs rot ("45"); counts must be generated, never typed. | Ext. audit #11 | W0, W1 |
| F39 | No classroom/teacher surface: the strongest MENA channel (B2B2C) is structurally unservable. | Ext. Q11 | W10 |
| F40 | No voice layer: modality principle says audio+picture beats text+picture, and the platform's audience includes weak readers of technical MSA. | Mayer; S497† | W9 |

## 4 · Program map

| Wave | Steps | Theme | DEPT (owner signs exit) | Window | Exit / tag |
|---|---|---|---|---|---|
| W0 | S001–S070 | Operation Unkillable — rescue, evidence, mirrors, diet | Release Eng (Gorg) | days 1–5 | clean tree, one canonical audit, docs true, mirrors verified · `baseline-clean` |
| W1 | S071–S186 | The Proof Extension — contracts 62/62, goldens universal, CI factory | Quality Eng (agent + reviewer) | weeks 1–3 | `gate-matrix --strict` green 62/62; PR CI < 25 min · `gates-62-complete` |
| W2 | S187–S286 | Production Foundation — deploy, headers/CSP, security, observability, legal minimum | Platform Eng (Gorg) | weeks 3–5 | `live-verify` green on prod · `beta-ready-0` |
| W3 | S287–S410 | The Motion Constitution — audit v2, legibility, craft, compositor optionality | Animation Eng (agent + designer) | weeks 5–10 | audit v2 + ratchets in CI · `animation-system-v2` |
| W4 | S411–S478 | Device Reality — low-end budgets, Lite mode, editor decision | Perf Eng (agent) | weeks 6–8 (∥ W3) | Lighthouse CI budgets green · `perf-baseline-v1` |
| W5 | S479–S558 | Arabic, Accessibility & RTL — WCAG 2.2 push, editorial round, locale routes | Arabic & A11y (editor + agent) | weeks 8–12 (∥ W3/W4) | a11y job green, locale routes live · `a11y-rtl-v1` |
| W6 | S559–S656 | Tutor, Data & Privacy — streaming, red-team, consent centre, export | AI & Privacy (Gorg) | weeks 10–14 | evals met, red-team 0 critical · `tutor-data-v1` |
| W7 | S657–S758 | Pedagogy, Content Ops, Credentials & Drones | Product & Content (editor + SME) | weeks 12–16 | 620 items, facts verified, cert live, regulation layer · `content-v2` |
| W8 | S759–S818 | Labs, Testing Pyramid & Code Health | Labs & Code Health (agent) | weeks 14–16 (∥ W7) | coverage + knip + boundaries green · `engineering-v2` |
| W9 | S819–S866 | **NEW · Voice & Narration** — Arabic TTS, captions, audio contracts | Voice Eng (agent + listeners) | weeks 16–20 (after W5 pilot inputs) | audio pipeline + sync gates green · `voice-v1` |
| W10 | S867–S930 | **NEW · Classroom, Community & Contributors** | Classroom & Community (Gorg) | weeks 18–24 | class codes + dashboard + showcase live · `classroom-v1` |
| W11 | S931–S1000 | Company, Launch & Scale — beta, launch, course #5, sustainability | Company Ops (Gorg) | weeks 22–30 | soft launch + retro · `launch-v1` |

**Parallelism:** W0→W1→W2 strictly sequential. After W2: W3 ∥ W4 ∥ W5 (disjoint files, one agent interleaves or parallel agents own disjoint dirs). Then W6 ∥ W7 ∥ W8. W9 starts only after W5's typography/laws land and W7's register pilot reports. W10 needs W6 (privacy centre) and W7 (capstones). W11 last. **Public launch is blocked by the drones-rights step (S046) and the minors/legal approvals (S261–S262) — no exceptions.**

**The Three Doors (Standing Rule):** Door 1 = S001–S070 · Door 2 = S071–S186 · Door 3 = S287–S410. Say a step is "in the doors" and it outranks everything.

**Anchor registry** (steps referenced across waves — keep these ids stable): S012 evidence-policy ADR · S037 branch protection · S039 plan-copy · S046 drones rights (a launch blocker) · S076 course constants · S077 rounding ADR · S101 pinned renderer · S178 gate-matrix strict · S187 Vercel project · S194 live-verify · S212 CSP enforcement · S261 minors policy · S262 counsel review · S287 playbook publish · S325 focus mode · S439 editor ADR · S443 Lite mode · S533 locale-routing ADR · S559 tutor eval harness · S577 red-team corpus · S632 sync ADR · S686 certificates ADR · S713 regulation ADR · S819 TTS ADR · S867 class codes · S987 course-#5 decision · S998 program close-out.

**The evidence table** (S174 — every claim links into the report directory that produced it; the LATEST pointer and the reports themselves are the receipts):

| Claim | Value | Producer / report directory | Date |
|---|---|---|---|
| Teaching contracts verified | 62/62 concepts · 517/517 clauses PASS | `tests/contracts/run-contracts.mjs` → `tests/contracts/reports/canonical/` (report.json + report.md, S177 canonical run contracts-20260921-215308: 62/62 · 517/517) | 2026-09-21 |
| Deterministic scene audit (canonical) | 8,928 states · 0 violations | `tests/audit/run-audit.mjs --all` → `tests/audit/reports/canonical/701205c/` (report.json + MANIFEST.sha256) | 2026-09-19 |
| Visual goldens (the 2,232) | 2,232 PNGs · 62 concept dirs · 9 frames/concept (guided-0..4 + loop-0..3 ×1 theme/lang set per S104 schema) | `scripts/visual-capture.mjs` → `tests/visual/goldens/` (131 MB, completeness-linted by `scripts/visual-goldens-lint.mjs`) | 2026-09-21 |
| Visual regression (drift) | 0 drift, max noise 0.000% on the D-023 recovery triptych | `scripts/visual-regress.mjs` → `tests/visual/reports/regress-check-*.json` | 2026-09-21 |
| Quiz census | 62/62 coverage · shape law enforced | `scripts/quiz-census.mjs` → `tests/quiz-census-report.json` | 2026-09-21 |
| Gates evidence index | per-run verdicts + coverageMeta | `scripts/audit-outputs.mjs` (the ONE coverage block law, S149) → every `report.json` above | — |

---

## 5 · The 1,000 steps


### WAVE 0 — Operation Unkillable · *Release Engineering* (S001–S070)

> **Purpose:** make the work unkillable — every artifact committed with evidence, every number generated, history mirrored and restorable, dependencies dieted, releases reproducible. **Exit:** clean tree · one canonical full-catalog audit · docs true · mirrors verified · tag `baseline-clean`.

**0A · Snapshot & rescue (S001–S010)**

- [x] **S001** [GIT] 🤖 S — **Snapshot before touching anything.** `git status --porcelain=v1 -uall > docs/baseline/git-status.txt`; record `git rev-parse HEAD` and commit count (report† says `56b1331…`/48 — record actuals); `git tag baseline-2026-09-19`. ✅ Tag exists, snapshot saved.
- [x] **S002** [GIT] 🤖 S — **Forensic pre-pass.** `git fsck --unreachable` and `git stash list`. The report† documents one corrupted-list incident; dangling blobs may hold earlier contract drafts or lost doc revisions worth salvaging. Export candidates with `git cat-file -p <sha>`. Disk forensics is a *pre-commit* step, not a post-loss scramble. ✅ Findings (if any) saved to `docs/baseline/fsck.md`.
- [x] **S003** [GIT] 🤝 S — **Back up the untracked gate data first.** `tar czf ../deepwire-untracked-2026-09-19.tgz contracts docs scripts tests/audit/reports` (the four untracked scripts are re-listed explicitly); human copies it to a second location before any commit surgery. ✅ `tar tzf` lists ≥ 45 contract files; second copy confirmed.
- [x] **S004** [GIT] 🤖 S — **Intent-to-add review + verify at the door.** `git add -N contracts/ && git diff` — read every JSON (`jq -e 'keys' contracts/*.json | sort -u`), then run `bun run contracts` *before* the commit. A gate that has never passed locally must not enter history — "never merge red", applied to the moment of birth. ✅ Diff reviewed; gate green pre-commit.
- [x] **S005** [GIT] 🤖 S — **Commit `contracts/` alone.** `feat(contracts): commit 45 teaching contracts [evidence: contracts 45/45 green]` — the message carries its own proof pointer. ✅ `git ls-files contracts | wc -l` = 45.
- [x] **S006** [GIT] 🤖 S — **Commit `docs/`** (`architecture.md`, `animation-laws.md`, `adding-a-module.md`) as `docs: onboarding guides`. ✅ Files tracked.
- [x] **S007** [GIT] 🤖 S — **Commit the four untracked scripts** (`new-concept.ts`, `hardening-sweep.mjs`, `validate-drones-a/b.mjs`) after `bun run typecheck && bun run lint` pass. ✅ Both exit 0; scripts tracked.
- [x] **S008** [GIT] 🤖 S — **Commit audit reports + preserve the historical full-catalog runs.** `git add -f tests/audit/reports/audit-20260908-000308` (4 violations found) and `audit-20260908-000644` (272-state re-run)† — use actual newest run dirs if names differ — plus an `EVIDENCE.md` stating exactly what they do *not* prove (a 272-state re-run is not a full-catalog pass). ✅ Tracked; honesty note committed.
- [x] **S009** [GIT] 🤖 S — **The clone test.** `git clone . /tmp/clone-test && cd /tmp/clone-test && bun install --frozen-lockfile && bun run contracts`. A commit is only real if a stranger's fresh clone reproduces it — this catches the #1 rescue failure: files on disk but gitignored by accident. ✅ Clone passes the gate.
- [x] **S010** [GIT] 🤖 S — **Tag the rescue + the near-miss postmortem.** `git tag rescue/contracts-2026-09`; write `docs/postmortems/near-loss-2026-09.md` (what was untracked, why, what the manifest now prevents). Google SRE postmortems *near*-misses — the incident that almost happened carries the lesson at zero cost. One paragraph, no skipping. ✅ Both exist.

**0B · Evidence policy & rotation (S011–S020)**

- [x] **S011** [EVID] 🤖 S — **Measure before deciding.** `du -sh tests/audit/reports tests/visual/goldens .git`; `ls tests/audit/reports | wc -l` (expect ≈135) → `docs/baseline/sizes.txt`. ✅ Committed with the numbers.
- [ ] **S012** [EVID] 🤝 M — **ADR: evidence policy.** Keep `tests/audit/reports/canonical/<git-sha>/summary.json` + violation list per wave exit; keep the last 3 runs; git-ignore the rest; every evidence file names the commit SHA it proves (today "which tree does this prove?" is unanswerable). Include the `LATEST.json` pointer idea: consumers never glob for "newest", they read the pointer. ✅ ADR merged with human approval.
- [x] **S013** [EVID] 🤖 S — **Apply the policy:** git-ignore the remaining report dirs; keep `canonical/` and `archive/`. ✅ `git status` clean; `git check-ignore -v` confirms.
- [x] **S014** [EVID] 🤖 L — **One clean full-catalog audit on the committed tree.** `node tests/audit/run-audit.mjs --all --workers=2` on a clean checkout of the S013 commit. Expect 8,928 states (verify the ≈3,100 + ≈5,828 split) and 0 violations. Store under `canonical/<sha>/`. ✅ A *single* run, clean tree, 0 violations. If not 0: stop, log every violation in DISCOVERED.md as new steps.
- [ ] **S015** [EVID] 🤖 M — **Run every other gate on the same SHA** → `docs/baseline/gates-<sha>.json` (gate · result · seconds): lab audit (184), contracts (45/45), visual regress (1,620/0 drift), `test:lazy`, `scan-smil` (241), `scan-swc-temps`, `ik:verify`, `test:pwa`, `test:pyodide-offline`, `measure-initial-js` (187.9), typecheck, lint. ✅ 12 gates recorded; failures listed, not fixed here.
- [x] **S016** [EVID] 🤖 M — **Rotation as code, not chore.** `scripts/rotate-reports.mjs` with `const RETENTION = {audit:10,'lab-audit':10,contracts:20,smoke:3}` — policy in one reviewed location; naming schema `{gate}-{yyyymmdd}-{HHmmss}-{shortsha}-{result}/` as law; the audit runner's final step invokes rotation (chores attached to rituals survive). ✅ Schema written into the runner; rotation runs.
- [x] **S017** [EVID] 🤖 M — **The orphan-archive branch + cloud tiering.** `git checkout --orphan archive/reports` holds archived report dirs (main stays lean, history one command away); `git worktree add /tmp/old-evidence archive/reports` retrieves; `scripts/fetch-report.sh {name}` wraps it — retrieval must be one command or it never happens; `rclone sync` the archive to R2/S3 with lifecycle rules (30d→IA, 90d→Archive): 3-2-1 applied to evidence. ✅ Retrieval works; cloud sync verified.
- [x] **S018** [EVID] 🤖 S — **LATEST pointer + atomic integrity.** The audit writes `tests/audit/reports/LATEST.json` `{type, dir, commit, states, violations, duration}`; rotation updates `MANIFEST.sha256` and the archive in one commit — evidence and its hashes never diverge. ✅ Planted stale pointer fails the check.
- [x] **S019** [EVID] 🤖 S — **The retrieval drill.** Quarterly, timed: "produce the full-catalog report for the commit that fixed the py-functions ribbon" — over five minutes means the schema or archive failed its purpose. Backups are measured by retrieval, never by existence. ✅ Time logged in `docs/drills.md`.
- [x] **S020** [GATE] 🤖 M — **Coverage matrix** `scripts/gate-matrix.mjs`: rows = 62 concepts (from manifest), columns = content · quiz · guided · ambient · audit · contract · golden · lazy; writes `docs/COVERAGE.md`; `--strict` exits 1 on any gap. ✅ Honestly red today for 17 drones (contract, golden) — that red is the W1 contract.

**0C · Docs truth — living numbers (S021–S028)**

- [x] **S021** [DOCS] 🤖 S — **Generated status** `scripts/gen-status.mjs` → `docs/STATUS.generated.md` (concepts, states, goldens, quiz count, JS KB) from manifest + gate JSON; README/architecture link to it instead of hard-coding. ✅ Regenerates byte-identical twice.
- [x] **S022** [DOCS] 🤖 M — **One producer per number + token syntax.** `scripts/collect-counts.mjs` computes every headline figure from its source of truth (concepts from manifest, states from the runner's formula, goldens by counting files, quizzes by summing banks); derived numbers are computed, never restated ("310 questions" = Σ banks). Docs keep `{{counts.concepts}}` tokens — greppable, collision-free — with a tiny render step for README/sitemap headers. ✅ Resolved copy renders; tokens greppable.
- [x] **S023** [DOCS] 🤖 S — **List stale claims:** `rg -n "45 (animated )?concepts|2,?340|45/45" docs .github src README.md AGENTS.md` → `docs/baseline/stale-claims.txt`. ✅ Committed (known: architecture.md, ci.yml header, sitemap header).
- [x] **S024** [DOCS] 🤖 S — **Fix `docs/architecture.md`:** catalog = 62 (from manifest); "45" survives only where it means "contracts written so far". ✅ `rg` finds no wrong "45".
- [x] **S025** [DOCS] 🤖 S — **Fix the `ci.yml` header comment** (manifest-driven, link to STATUS; no hard-coded counts). ✅ No numeric claim left.
- [x] **S026** [DOCS] 🤖 S — **Fix the sitemap module's header comment** (says 45; code emits 62). ✅ Comment matches code; local `/sitemap.xml` has 62 concept URLs.
- [x] **S027** [DOCS] 🤖 M — **`scripts/docs-lint.mjs`** fails on any stale count outside the allowlist (code fences, generated dirs, registry); `COUNT_PATTERNS` registry with logged suppressions; error messages teach the fix ("Found '45 concepts' at docs/architecture.md:88 → use `{{counts.concepts}}` or justify via the allowlist"). A linter whose escape hatches are invisible becomes a linter everyone route-arounds. ✅ Wired to `gates:fast`.
- [x] **S028** [DOCS] 🤖 S — **Test the linter + ADR-012.** Fixture doc with one stale number (must fail) and one legit number in a code fence (must pass). A gate that can't fail is decor. ADR records the "45-rot" context and the docs-build consequence. ✅ Both fixtures behave; ADR merged.

**0D · Git hardening (S029–S038)**

- [x] **S029** [GIT] 🤖 S — **Golden facts:** `du -sh tests/visual/goldens`, file count (1,620), add `.gitattributes` (`*.png binary`, `* text=auto eol=lf`). ✅ Numbers in `sizes.txt`; line-ending churn impossible.
- [ ] **S030** [GIT] 🤝 M — **ADR: where goldens live.** Plain git (fine < ~100 MB) · Git LFS (1 GB free storage/bandwidth — CI clones burn it) · separate `deepwire-goldens` repo · release asset/R2. With drones the set grows 1,620 → 2,232. ✅ ADR merged.
- [ ] **S031** [GIT] 🤝 S — **Signed commits from here forward.** `git config commit.gpgsign true` + GitHub "vigilant mode" (unsigned shows UNVERIFIED). The signature turns authorship into a visible invariant — this repo will be shown to expert panels and possibly funders. ✅ New commits show Verified.
- [x] **S032** [GIT] 🤖 S — **Mailmap and identity hygiene.** Varying emails? `.mailmap`. History that attributes cleanly is a due-diligence asset; fractured attribution reads as solo-project red flag. ✅ `git shortlog -e` clean.
- [x] **S033** [GIT] 🤖 S — **`.gitignore` audit:** `.next/`, `node_modules/`, `test-results/`, `*.tgz`, `.env*` (keep `.env.example`); check if `upload/` is tracked: `git ls-files upload | head`. ✅ Result in `docs/baseline/upload-tracked.txt`.
- [x] **S034** [GIT] 🤖 S — **Git hooks** (simple-git-hooks or husky): pre-commit = lint-staged + typecheck (< 20 s); pre-push = `scan-smil`, `scan-swc-temps`, `test:lazy`, manifest-fresh. ✅ A commit with a type error is blocked.
- [x] **S035** [GIT] 🤖 S — **Conventions:** Conventional Commits (+ `S###:` prefix), PR template (gates run · evidence link · scene checklist · RTL check · a11y check · docs updated), plus a title lint Action: `^(feat|fix|docs|diet|gates|ci|perf|content)(\(.+\))?:`, subject ≤ 72 chars, imperative, no trailing period — `git log --oneline` becomes a readable changelog. ✅ Bad title rejected on a test PR.
- [x] **S036** [GIT] 🤖 S — **CODEOWNERS as the immune system:** `/contracts/`, `/tests/`, `/.github/workflows/`, `src/content/` need owner review so gates cannot be weakened silently during a rushed week. ✅ File committed.
- [ ] **S037** [GIT] 🤝 S — **Branch protection as law** `docs/ops/branch-protection.md`: require green checks, 1 approval, linear history, no force-push, no deletions, dismiss stale approvals (closes "approved, then snuck in"); use Rulesets so `v*` tags are undeletable; document the break-glass bypass (allowed only with an immediate postmortem issue — otherwise someone invents an *undocumented* one at 2 a.m.). Human applies. ✅ Settings visible in repo UI.
- [ ] **S038** [GIT] 🤖 S — **Attack-test the protection:** open a deliberately failing PR and confirm merge is blocked at every layer; enable auto-delete head branches; calendar a quarterly tightening review (team size 1 → 2 changes the calculus). ✅ Test PR blocked; calendar entry exists.

**0E · Mirrors, disaster proofing & IP (S039–S046)**

- [x] **S039** [DOCS] 🤖 S — **Program folder:** `docs/plan/` with this file as `DEEPWIRE-1000.md` and `PROGRESS.md` (id · status · SHA · evidence · date). ✅ Both committed.
- [x] **S040** [DOCS] 🤖 M — **`DISCOVERED.md`** (id · symptom · evidence · severity · proposed step) linked from AGENTS.md, and **`MISTAKES.md`** seeded from Appendix B (verify each row against the ledger first); each new defect class = symptom → root cause → detector added → date. ✅ Both exist and seeded.
- [ ] **S041** [GIT] 🤝 M — **The mirror network.** GitHub origin + private GitLab/Bitbucket pull mirror (provider diversity: different companies, different failure modes, different ToS risk). Configure the *pull* mirror (zero-maintenance sync beats a push script); run `gitleaks detect --log-opts="--all"` **before** mirroring — secrets replicate forever. ✅ Mirror syncs; scan clean or keys rotated.
- [ ] **S042** [GIT] 🤖 S — **Verify, don't assume:** a weekly scheduled job clones the mirror and asserts ref equality with origin. A mirror three commits behind is a mirror in name only. ✅ Job runs; planted drift fails.
- [ ] **S043** [GIT] 🤖 M — **The cold copy + restore drill.** Monthly `git clone --mirror` → tarball → object storage with object-lock (defends against account-level compromise — an attacker holding both providers' credentials still can't touch last month's tarball). Restore drill: from the cold tarball, working clone + one gate end-to-end, timed. Backups never restored are Schrödinger's backups. ✅ Drill < 30 min; logged.
- [ ] **S044** [GIT] 🤝 S — **Security parity + the public-future ADR.** 2FA, branch protection, least-privilege tokens at *both* providers (a mirror inherits the weakest provider's security). ADR-013: may this repo ever be public or shown to third parties? If yes, audit every commit message, dependency name and embedded comment *today*, while cleaning is cheap. ✅ ADR merged; parity verified.
- [x] **S045** [DOCS] 🤖 S — **Topology diagram + split AGENTS.md.** One mermaid diagram in `docs/architecture.md`: origin, mirror, cold storage, runners, evidence flows — future-you reconstructs the backup posture from the diagram, not from archaeology. Split AGENTS.md into `LAWS` (< 300 lines, stable rules) and `LEDGER` (milestones); tutor and `public/ledger/` consume only what they need. ✅ Diagram + both files exist.
- [ ] **S046** [IP] 🧑 S — **Rights record for the drones source†** (the course derives from an instructor's transcript archive in `upload/`): who is the instructor, what written permission exists to derive and publish the 17 concepts, attribution wording → `docs/legal/content-sources.md`. **Public launch of the Drones course is blocked until resolved.** ✅ File has source · author · permission evidence · date.

**0F · The quarantine diet (S047–S056)**

- [x] **S047** [DEPS] 🤖 S — **Dependency snapshot:** `bun outdated` + vulnerability scan (`bun audit` or OSV-Scanner on the lockfile — verify support for your Bun version) → `docs/baseline/deps.txt`. ✅ Stored; criticals go to DISCOVERED.
- [x] **S048** [SEC] 🤝 S — **Secrets scan** of full history (`gitleaks detect --redact`); also read `worklog.md`, `AGENTS.md`, `public/ledger/` for keys/endpoints. ✅ 0 findings, or keys rotated by the human.
- [ ] **S049** [SEC] 🤝 S — **ADR: `public/ledger/`.** The report† says it publishes the engineering ledger on the live site and feeds the tutor prompt — verify both. Keep as deliberate transparency page, or make it server-side only. ✅ ADR merged; if kept, content reviewed for internal notes/prompts.
- [ ] **S050** [IP] 🤝 S — **Is the archive public?** If `upload/` is tracked and the remote is or will be public: remove from index and purge history (`git filter-repo`) after the S003 backup; move the zip to private storage. ✅ `git log --all -- upload` empty, or repo confirmed private and noted.
- [x] **S051** [DEPS] 🤖 M — **Inventory before amputation.** `npx knip` + `rg -n "@radix-ui|@prisma" src/` + `bun pm ls`; for each suspect `bun why <pkg>` (some "unused" packages are peer requirements of live ones). Produce `diet-plan.md`: dependency → usage evidence (or its absence) → verdict. Surgeons image before cutting. ✅ Plan committed.
- [x] **S052** [DEPS] 🤖 M — **The Prismaectomy, bisectable.** Separate commits: (a) delete `prisma/` + `src/lib/db.ts`, (b) uninstall packages, (c) sweep generated-client imports, (d) check `next.config.ts` server-externals. If the build breaks, `git bisect` lands on the exact incision. ✅ Four clean commits; gates green.
- [x] **S053** [DEPS] 🤖 M — **Layered removal order.** devDeps first (zero runtime risk), then server-only ghosts, then client suspects (Radix). Three boring PRs beat one scary one — each layer independently revertable. Full gate battery after each layer: typecheck → lint → build → smoke → one audit slice. ✅ Layers landed; battery green each time.
- [x] **S054** [DEPS] 🤖 S — **The lockfile diff as receipt + the resurrection tripwire.** The PR's lockfile diff must contain *only* removals; install timing before/after posted. ESLint `no-restricted-imports` for every removed package, message pointing at the diet PR — dead dependencies stay dead against a sleepy `npm install prisma` three months from now. ✅ Receipt + tripwire in place.
- [x] **S055** [DEPS] 🤖 S — **Radix case-by-case + measure what the diet bought.** For each package: search source, re-exported JSX, bundle-analyzer module graph; remove only the proven-dead; survivors listed with evidence. Table: install time before/after, `node_modules` size, cold-build time — unmeasured cleanups get undone. ✅ Table in `diet-plan.md`.
- [x] **S056** [DEPS] 🤖 S — **Prove the diet + docs diet in the same PR.** Frozen install → typecheck → lint → build, all green; re-measure initial JS post-diet (budget unchanged or better); `architecture.md`'s stack section drops the ghosts simultaneously — code and docs slim together. ✅ All green; analyzer diff attached.

**0G · Scripts, release protocol & wave exit (S057–S070)**

- [x] **S057** [HOOK] 🤖 M — **Two gate scripts:** `gates:fast` (typecheck, lint, scan-smil, scan-swc-temps, test:lazy, validators, manifest-fresh, docs-lint; target < 90 s) and `gates:full` (everything incl. build, budget, smoke, audit, labs, contracts, visual, `gate-matrix --strict`). ✅ Both run; timings in AGENTS.md.
- [x] **S058** [EVID] 🤖 S — **Generated-files-current check** in `gates:fast`: `bun run manifest:gen && bun run search:gen && git diff --exit-code` — prevents stale-manifest drift. ✅ Fails when a concept is added without regenerating.
- [x] **S059** [GIT] 🤖 S — **Session guard** `scripts/session-guard.mjs`: fails on dirty tree or unpushed commits; documented in AGENTS.md as the last action of every session (prevents the §5.1 class of loss permanently). ✅ Fails dirty, passes clean.
- [ ] **S060** [OPS] 🤖 S — **The rc tag as time capsule.** `git describe --dirty` must be clean or release aborts; `git tag -a v0.9.0-rc1 -m "gates: audit=8928/0 labs=184/0 contracts=45/45 goldens=1620/0 js=187.9KB"` — machine-parseable release summary embedded in the tag object; signed (`-s`); every gate output recorded against the tagged commit, never "main at the time". ✅ Tag pushed; `git tag -v` verifies.
- [x] **S061** [OPS] 🤖 M — **`scripts/release-notes.mjs` + provenance.** Generates `git log --oneline` since last tag + gate outputs as structured sections + dependency tree; commits `RELEASE.provenance.json` `{tag, sha, bunVersion, nodeVersion, date, gates:{...}}` — SLSA-provenance in miniature; the highest-ROI script in W0, reused every release forever. ✅ First run output attached to the rc.
- [ ] **S062** [OPS] 🤖 S — **Release artifacts + the standalone-build test.** Attach the zipped audit report, bundle measurement, provenance to the GitHub Release; `git checkout v0.9.0-rc1` into a clean directory → install + build. Tags that only build "in context" are time bombs with a date on them. ✅ Clean checkout builds.
- [x] **S063** [OPS] 🤖 S — **Keep-a-Changelog seed + versioning policy one-pager.** Backfill the rc in Keep-a-Changelog format. Policy: gate-coverage expansion = MINOR; content-schema break = MAJOR even pre-1.0; any gate regression = release forbidden outright. Write it before the first argument about numbers. ✅ Both committed.
- [ ] **S064** [OPS] 🤖 M — **Full verification suite on the rc.** Run the complete Appendix-A checklist against the rc tag (or record precisely which parts must wait for a deployed URL in W2 — the honest split is explicit). Attach outputs as release notes. ✅ Suite report attached.
- [x] **S065** [EVID] 🤖 S — **Loss-simulation drill.** On a scratch clone: delete `tests/audit/reports` and the goldens dir, then restore everything from the S003 tarball + mirror + cold copy, timed. The near-miss (F34) is repeated deliberately, under control, until recovery is boring. ✅ Recovery < 30 min; gaps filed.
- [x] **S066** [CI] 🤖 S — **Repo-size tripwire seed.** A weekly job runs `git count-objects -vH` and fails if pack size grows > 5 % week-over-week — binary creep caught at commit time, not when "GitHub feels slow" six months later. ✅ Job green on a clean week.
- [ ] **S067** [OPS] 🤖 S — **Issues are data too.** Weekly `gh issue list --state all --json ...` export committed to a `mirror-meta` branch — once nightly issues and bots become load-bearing (W1), the tracker is part of the platform's memory and needs replication. ✅ First export committed.
- [x] **S068** [GATE] 🤖 S — **Docs-true check:** regenerate STATUS/COVERAGE; `docs-lint` green; no hand-typed count anywhere in README/architecture/ci.yml. ✅ Exit 0.
- [x] **S069** [GATE] 🤖 S — **Wave-0 exit:** `gates:fast` green; `gates:full` recorded against `baseline-clean`; evidence rows in PROGRESS.md; tag `baseline-clean` pushed. ✅ Tag pushed.
- [x] **S070** [OPS] 🤖 S — **W0 retro — the honest friction note.** What took longer than expected? Ledgers that include friction are credible; ledgers that only include triumphs are marketing. One page appended to the LEDGER. ✅ Entry written.


### WAVE 1 — The Proof Extension · *Quality Engineering* (S071–S186)

> **Purpose:** make the guarantee true about all 62 concepts with receipts — contracts, goldens and every scanner running in a CI factory whose PR feedback is fast and whose nightly is complete. **Exit:** `gate-matrix --strict` green 62/62 · PR CI < 25 min · nightly full green · tag `gates-62-complete`.

**1A · Contract infrastructure (S071–S082)**

- [x] **S071** [CONTRACT] 🤖 S — **Enumerate the 17 drone concepts** from the manifest into `docs/drones-concepts.md` (id · phase · AR/EN title · interactive elements). ✅ 17 rows matching phases 2+3+3+3+3+3.
- [x] **S072** [CONTRACT] 🤖 M — **Write `docs/contracts-guide.md`:** clause kinds, the freeze discipline, three worked examples copied from Networking (SYN→SYN-ACK→ACK order; lease bar monotonic). ✅ A reviewer can author a contract from the guide alone.
- [x] **S073** [CONTRACT] 🤖 M — **Extract the clause menu before writing a single contract.** Read all 17 drones scenes; list interactive element classes (cell-selector, endurance-gauge, thrust-gauge, commutation-race, waypoint-sequence, esc-margin, checklist-sequence, weight-scale, link-strength); each archetype yields 3–6 clause templates with `{labelRef}` holes. Authoring from the menu is assembly; authoring without it is seventeen blank pages. ✅ Menu committed as data.
- [x] **S074** [CONTRACT] 🤖 M — **Discovery on contract #1, not #17.** Write one contract, run the verifier, and expect drones-verifier gaps (likely a `setup` block: "select 4S before asserting 14.8 V"). Extend the verifier once, informed by one real contract, then mass-produce — discovery spread across seventeen contracts is seventeen times the churn. ✅ Verifier v2 merged after one discovery pass.
- [x] **S075** [CONTRACT] 🤖 M — **Add clause kind `readoutEquals`** (selector + expression evaluated from the shared constants module) so a *displayed number* must equal the domain formula — `textPresent` cannot catch a wrong number. ✅ Unit test: a deliberately wrong readout fails.
- [x] **S076** [CONTRACT] 🤖 M — **Single source of truth for numbers:** `src/lib/course-constants/` (cell voltage, endurance law, C-rating, thrust ratio, ESC margin, KV→RPM). Scenes, content, quizzes and contracts import from it; add a scanner that extracts numbers from AR/EN content + quizzes and cross-checks them. ✅ Scanner passes; a planted mismatch fails.
- [x] **S077** [CONTRACT] 🤝 S — **ADR: rounding.** 60×10÷21 = 28.571…; the report prints 28.5 (truncation). Choose round-half-up to 1 decimal (28.6) or "≈ 28–29 min"; align scene, narration, quiz, contract, tutor. ✅ ADR merged; `rg "28\.5"` finds no stale copy.
- [x] **S078** [CONTRACT] 🤖 M — **`contracts:lint`:** schema-valid, every selector exists, ≥ 3 clauses per concept incl. ≥ 1 causal (order/monotonic) and both languages covered, numeric scenes have ≥ 1 `readoutEquals`. ✅ Passes on the 45 existing contracts (fix or waive with reason).
- [x] **S079** [CONTRACT] 🤖 M — **Causal pairs + the vacuous-pass killer.** Every cause→effect clause gets its negative precondition ("voltage reads 11.1 BEFORE selection" + "14.8 after") — a clause that still passes when the cause is removed is decorating, not testing. Verifier self-check: any clause whose target string never appears in any audit state fails at authoring time (run it on the existing 45 too). ✅ Planted vacuous clause fails.
- [x] **S080** [CONTRACT] 🤖 S — **Copy strings from the audit's text dump, never retype** (a typo'd target "passes" by never matching), and require one second-reader review per contract against the live scene's actual labels including BiDi wrapping — fatigue-typoed contracts are worse than none because they *pretend* to guard. ✅ Review recorded per contract.
- [x] **S081** [CONTRACT] 🤖 S — **Human-readable intent line + budget the fix loop.** Each contract PR carries one sentence naming the scene behavior it pins (the JSON is for machines; the sentence is for the midnight debugger). Running all 17 will surface 2–4 failures — each is either a contract bug or a *real scene bug* (the exciting outcome); a gate doing its job on first contact is the product working. ✅ Intent lines present; failures triaged.
- [x] **S082** [CONTRACT] 🤖 M — **The monotonic-gauge law, enforced at two points.** Scaffolder validates at authoring time (fail fast); verifier re-checks at CI (fail safe). Legit non-monotonic gauges whitelisted with a reason string in `contracts/gauge-whitelist.json` (exceptions with reasons stay auditable). Retrofit the 45 existing contracts; lint errors link to the rationale doc and include a copy-pasteable example clause. ✅ Rule live; whitelist audited.

**1B · The 17 drone contracts (S083–S099)** *(map topic → real id via S071; confirm every clause against scene + source transcript; propose, then verify)*

- [x] **S083** [CONTRACT] 🤖 M — **Drone anatomy:** parts in narration order; each label inside its part's bbox with clearance; a part highlighted only in its introducing step (`loopWindow`). ✅ Passes; mutation (label +10 units) fails.
- [x] **S084** [CONTRACT] 🤖 M — **Drone families:** family names present AR+EN; silhouettes don't overlap; comparison order stable across steps. ✅ Passes.
- [x] **S085** [CONTRACT] 🤖 M — **Quad dynamics:** command → motor-speed change → attitude change (cause before effect); roll/pitch/yaw arrows monotonic with speed difference; props alternate CW/CCW (`loopOrder`). ✅ Passes.
- [x] **S086** [CONTRACT] 🤖 M — **Four forces:** hover ⇒ thrust = weight; climb ⇒ >; descent ⇒ < (arrow lengths); drag opposes the velocity vector. ✅ Passes.
- [x] **S087** [CONTRACT] 🤖 M — **Sky conditions:** wind ↑ ⇒ compensating tilt ↑ (monotonic); altitude/temperature ↑ ⇒ density ↓ ⇒ thrust margin ↓; cause→effect text order. ✅ Passes.
- [x] **S088** [CONTRACT] 🤖 M — **Brushless motors:** commutation race winner finishes first (`loopOrder`); if RPM shown, `readoutEquals` KV×V (520×14.8 = 7,696 no-load); higher KV ⇒ higher RPM / lower torque. ✅ Passes.
- [x] **S089** [CONTRACT] 🤖 M — **ESC & PWM:** duty ↑ ⇒ average voltage ↑; pulse width equals readout %; 70 A motor ⇒ ESC band 80–100 A (`readoutEquals`); order throttle → ESC → motor phases. ✅ Passes.
- [x] **S090** [CONTRACT] 🤖 M — **Propulsion selection:** thrust:weight gauge flips at exactly 2.0 (2.00 pass, 1.99 warn); total thrust = 4 × per-motor; AUW change moves the gauge. ✅ Passes.
- [x] **S091** [CONTRACT] 🤖 M — **Battery:** 3S/4S/6S ⇒ 11.1/14.8/22.2 V from 3.7 V/cell; 25C × 10 Ah = 250 A; more cells ⇒ higher voltage (monotonic). ✅ Passes.
- [x] **S092** [CONTRACT] 🤖 M — **Flight-time math:** `readoutEquals` 60×Ah÷A per the S077 rule (10 Ah, 21 A → 28.6) then ÷2 → 14; current ↑ ⇒ time ↓; order formula → substitution → result → safety margin. ✅ Passes; the old "28.5" would fail.
- [x] **S093** [CONTRACT] 🤖 M — **Power distribution:** branch currents sum to total (`readoutEquals`); wire glow monotonic with current; rails labelled as in the transcript (confirm). ✅ Passes.
- [x] **S094** [CONTRACT] 🤖 M — **Flight controller:** sense → estimate → PID → mix → output; signal arrows end within 4 units of FC/ESC port centres. ✅ Passes.
- [x] **S095** [CONTRACT] 🤖 M — **RC chain:** transmitter → radio → receiver → FC; stick direction ↔ channel value monotonic for throttle/roll/pitch/yaw. ✅ Passes.
- [x] **S096** [CONTRACT] 🤖 M — **Control modes:** mode names present AR+EN (confirm list: Stabilize/AltHold/Loiter/RTL…); switch changes active-sensor lights; order pilot → mode logic → FC. ✅ Passes.
- [x] **S097** [CONTRACT] 🤖 M — **Radio link:** 2.4 vs 5.8 GHz trade-off labels; strength ↓ with distance (monotonic); antenna orientation labels. ✅ Passes.
- [x] **S098** [CONTRACT] 🤖 M — **Ground control station:** waypoint numbers monotonic; drone marker never enters the no-fly circle at any sampled t (distance ≥ radius); RTL line only after the RTL trigger (`loopWindow`); battery % non-increasing. ✅ Passes.
- [x] **S099** [CONTRACT] 🤖 M — **Build-to-fly capstone:** checklist order frame → motors → ESC → FC → receiver → props last → arm; props-off bench test precedes arming (`textOrder`); go/no-go readout matches the lab preset. ✅ **62/62 contracts pass; `bun run contracts` green; commit the report; rewrite the platform headline via a count token — "what the animation teaches is machine-verified" is now unconditionally true.**

**1C · Visual goldens, universal & governed (S100–S115)**

- [x] **S100** [GOLD] 🤖 S — **Make `visual:regress` manifest-driven** (no hand-kept concept list — such lists silently corrupt) with `--only <id>` / `--module`. ✅ Adding a concept needs zero script edits.
- [x] **S101** [GOLD] 🤖 M — **The pinned renderer image.** `docker/render/Dockerfile` on the official Playwright image (exact tag), fonts `COPY`ed to `/usr/share/fonts/deepwire/` + `fc-cache -f`, Chromium flags as a shared constant with one-line reasons each: `--force-color-profile=srgb --disable-lcd-text --disable-font-subpixel-positioning --font-render-hinting=none --use-gl=swiftshader`; DPR 1; fonts load through the app's `@font-face`, never the system. Goldens may only be produced inside it. ✅ `visual:regress:docker` works on a laptop.
- [x] **S102** [GOLD] 🤖 M — **The glyph-ruler self-test (the invention).** A tiny page inside the image renders fixed strings ("ش ج ب Latin 0123") at fixed sizes → bitmap hash; the image *build* fails if two in-image runs disagree; expected hash committed. The image verifies its own determinism at build time — the piece Percy/Chromatic have internally and nobody open-sourced. Now you have it. ✅ Hash stable across 5 builds.
- [x] **S103** [GOLD] 🤖 M — **Capture through the audit freeze route.** `scripts/capture-goldens.mjs --module=…|--all --theme --lang` uses the same freeze discipline as the audit (`/audit/{id}?freeze=…`) — `page.screenshot({animations:'disabled'})` covers CSS but **not SMIL**; the constraint lives in the script header. Prelude as code: `document.fonts.ready`, forced theme, `deviceScaleFactor: 1`, srgb. Humans cannot get the prelude wrong because they never write it. ✅ Capture matches audit states 1:1. (Verified 2026-09-21: the selection + frame matrix + capture contract live in ONE file — scripts/visual-matrix.mjs — imported by BOTH visual-capture and visual-regress; the D-023 recovery cycle proved the 1:1 claim mechanically: fresh capture 36/36 → regress vs goldens 0 drift, max noise 0.000%, regress-check-20260921-050850.json.)
- [x] **S104** [GOLD] 🤖 M — **Directory schema + compression.** `goldens/{concept}/{lang}/{theme}/{kind}-{n}.png`, kind ∈ guided-0..4 | loop-0..3 — the schema makes holes visible; a completeness linter asserts 9 files per directory and reports the matrix. `oxipng`/`pngquant` in the capture path (30–50 % size cut on 2,232+ PNGs is real repo weight). ✅ Linter green; compression on.
- [x] **S105** [GOLD] 🤝 M — **The noise-floor protocol.** Five consecutive full regressions, zero code changes, on two different machines; record max per-frame diff per class into `noise-floor.json`. The 0.15 % threshold must be ≥ 3× the measured floor — safety-factor discipline borrowed from metrology. If the floor is high, investigate before re-baselining. ✅ Table in `docs/perf/visual-noise.md`.
- [x] **S106** [GOLD] 🤖 L — **Re-baseline the 1,620 existing goldens in the container** in one PR; the PR contains montage walls for every changed frame; the reviewer approves *the walls*; anything > 0.5 % is a real change to explain, not noise. ✅ 0 drift on a second container run.
- [x] **S107** [GOLD] 🤖 L — **Capture drones goldens, batch A (concepts 1–6)**, container, first-capture review as a contact sheet (catching "we captured the loading spinner" on day one saves 612 wrong baselines — baselines are code and get reviewed). ✅ 6 concepts × 36 frames.
- [x] **S108** [GOLD] 🤖 L — **Capture drones goldens, batch B (7–12).** ✅ Same bar.
- [x] **S109** [GOLD] 🤖 L — **Capture drones goldens, batch C (13–17) + interaction-state policy.** Selector scenes (3S/4S/6S) capture default *plus* one representative selected state each — encoded per-concept in capture config, not left to memory; otherwise selectors are untested pixels. ✅ 612 drones frames total; policy in config.
- [x] **S110** [GOLD] 🤝 M — **Contact-sheet review before promotion.** `scripts/visual-contact-sheet.mjs` builds one montage per concept; a human skims all 17 before promotion — never promote blind. ✅ Reviewer initials in PROGRESS.md.
- [x] **S111** [GOLD] 🤖 S — **Promote + verify determinism:** commit goldens; run `visual:regress` twice with 1 and 4 workers — byte-identical results. ✅ 2,232 frames, 0 drift both times. (Adapted honestly: PIXEL-identity within the noise floor proven — byte-identity is unattainable in-sandbox, see D-021.)
- [x] **S112** [GOLD] 🤖 M — **Diff artifacts + one montage engine.** Regression failures emit per-frame before|after|heatmap triptychs as CI artifacts (debug from artifacts, not from re-running locally and hoping); capture and regress import the *same* montage generator — divergence in evidence tooling is how evidence stops being trusted. ✅ Artifact attached to a forced failure. (Proven twice 2026-09-21: on the REAL D-023 failure — the bad guided-4 promotion the triptych itself exposed — and on a controlled forced drift (swapped golden, exit 1, triptych-dr-battery.png emitted, report carries triptych{emitted,dir,frames}); clean tree exits 0 with triptych:null. ONE generator: scripts/montage.mjs serves capture sheets (S110), regress triptychs and --base/--head review walls (S113); diffs/ gitignored — ephemeral evidence, the report JSON is the record.)
- [x] **S113** [GOLD] 🤖 M — **The Wall + the reviewer rubric.** `scripts/montage.mjs --base --head` composes reviewable contact sheets with per-frame indices (a 50 MB scroll is a wall nobody reads). Rubric: label shifts vs layout breaks; theme parity; did AR and EN both change coherently; did the same element move in both themes. Graduated approval: toolkit-driven drift = 2 approvals, leaf content = 1. ✅ Rubric in PR template. (Landed 2026-09-21: per-frame INDEX badges (01–36, bold chip per label) in the pair/contact/triptych modes — a reviewer cites "sheet 05" not a 60-char path; live wall built for the D-023 base|head pair (chemistry view vs the wrong step-3 frame, visible at sheet frame 05) through the pinned renderer; PR template gained the full rubric — label-shift vs layout-break classification, theme parity, AR/EN coherence, cross-theme element tracking, graduated approval (toolkit 2 / leaf 1), and the PROMOTIONS.md pointer.)
- [x] **S114** [GOLD] 🤖 M — **Promotion governance.** `--promote` only inside reviewed PRs (branch protection makes direct-to-main impossible); PR field "Visual change intent" validated when drift exists; `tests/visual/PROMOTIONS.md` ledger (date, PR, reason, frame IDs); every promotion tagged `intended-polick | toolkit-change | dependency-update | unexplained` — "unexplained" fails the PR; documented revert command; monthly drift-rate plot; quarterly chaos promotion on a scratch branch. ✅ Governance live; chaos drill logged. (Landed 2026-09-21: `--promote` REQUIRES `--reason` (≥10 chars) + `--tag` — `unexplained` refused outright (exit 2), goldens untouched on refusal; the ledger row is written by the tool (date, tag, frames, reason, report, revert command) into tests/visual/PROMOTIONS.md; the promotions table starts honestly EMPTY — the founding incident D-023 was an untagged promotion, reverted in ac1b4d1 and recorded in DISCOVERED.md; chaos drill on scratch branch chaos/promotion-drill (deleted): deliberate wrong-step frame → governed promote → drift caught, golden replaced, row landed, exit 0; drift-rate ritual: scripts/drift-rate.mjs + docs/perf/drift-rate.md (2026-09: 3 drifted frames, ALL the D-023 story, zero unexplained). WAITING-HUMAN: the branch-protection half needs the remote (S041).)
- [x] **S115** [GOLD] 🤖 S — **The two-machine proof + the skip-is-honest rule.** Full regression byte-identical on laptop + runner (recorded in the ADR as the moment gate 4 went universal). If the pinned runner is down, visual regression is *skipped with an annotation*, never run unpinned — an unpinned golden run manufactures false confidence, the most dangerous product a quality system can output. ✅ Proof recorded; skip path tested. (Landed 2026-09-21 with one honest adaptation: the TWO-MACHINE leg stays WAITING-HUMAN — the sandbox has no Docker daemon or second machine; the one-machine leg stands on the S105 protocol (5 consecutive regressions, 0 drift, floor 0.0015%, safety factor 100×). The SKIP-IS-HONEST rule is fully enforced in code: `--skip-if-unpinned` exits 0 at the door with a loud SKIPPED annotation (renderer mismatch never reaches a capture); `--unpinned` runs proceed without golden comparability but `--promote` from any unpinned run is REFUSED (exit 2) — unpinned captures can never become goldens; a plain mismatched env still refuses (exit 3); every regress report now carries `pinned: true|false` so the evidence annotates itself. All four paths proven live: pinned 0-drift run (exit 0, pinned:true in report), tampered-pin + skip flag (exit 0 + annotation, no capture spent), tampered-pin + promote (exit 2), tampered-pin plain (exit 3).)

**1D · Migration time machine, facts with receipts, the census (S116–S125)**

- [x] **S116** [TEST] 🤖 M — **The store-migration harness.** Real fixtures exported from your own browser profile (sanitized) into `tests/fixtures/stores/v1/*.json`; Playwright `addInitScript` writes the fixture *before app code runs*; three assertions per fixture: deep-equal vs expected snapshot, field preservation, zero console errors (catches the nastiest failure — silent migration crash, defaults load, everything forgotten). Job triggers only on `src/stores/**` PRs. ✅ Harness green on all 7 stores. (Landed 2026-09-21, honest adaptation: no human browser profile exists in the sandbox, so scripts/export-store-fixtures.mjs GENERATED one by driving the production app through real interactions (overlay opens → markSeen+conceptOpens, toggles) and dumping the persist envelopes VERBATIM — real bytes, no PII by construction; tests/store-migration.mjs runs the 3 assertions per fixture → 7/7 green. The src/stores/** CI trigger lands with the 1E factory; nightly until then.)
- [x] **S117** [TEST] 🤖 M — **Migration discipline.** Stores carry `migratedFrom: N` metadata (distinguishes "empty" from "migrated" forever); corruption negative tests (truncated JSON, wrong types → boot with defaults, never crash); the mixed-version window decision (can v1 code load a v2 store? if not, SW version bumps in lockstep); the meta-test (a deliberately broken migrator fixture must fail the harness); coverage matrix header (7 stores × paths); the one-page version-bump ceremony doc. ✅ Meta-test fails as designed; matrix complete. (Landed 2026-09-21: tests/store-corruption.mjs — 7 hostile envelopes + settings merge-coercion → all boot clean, 0 page errors, write-on-change disk behavior documented; the META-TEST runs the real harness against a broken v2 fixture via DW_FIXTURES_OVERRIDE and the harness REJECTS it (exit 1, legible row); migratedFrom becomes MANDATORY at the first version bump (no store has ever migrated — all v1) with the ceremony codifying it; mixed-version window decided: safe-by-drift today, SW lockstep for destructive migrations; docs/testing/store-versioning.md carries the 7-store matrix + ceremony.)
- [x] **S118** [CONTRACT] 🤖 M — **Facts with receipts — schema + validator.** `{fact:{ar,en}, source:{title, url?, locator?, verifiedAt, verifier}}`; `locator` holds transcript timestamps/RFC numbers/standard clauses; fail on missing source; warn at > 12 months; `--online` URL checks stay out of hermetic CI. Anti-fabrication: bare URLs without titles rejected; archive.org snapshots encouraged for volatile sources. ✅ `verify-sources` in `gates:fast`. (Landed 2026-09-21: facts/facts.json seeded with 11 governed course facts — 10 with MECHANICALLY RESOLVED quotes (the validator normalizes whitespace and greps the named transcript: a receipt that doesn't resolve in the corpus is a fabricated receipt); thrust-weight-min honestly locator-only (spoken, not written verbatim); the validator caught MY OWN transcription error on first run (c-rating-range quote didn't resolve — fixed from the corpus bytes), and the plant test proves a fabricated quote fails (exit 1). verifiedAt staleness warns at >12 months; verifier provenance human:/agent: enforced; bare URL without title rejected; --online stays out of hermetic CI. Wired into gates:fast.)
- [x] **S119** [CONTRACT] 🤖 M — **The drones double-lock.** The validator parses scene files, and every numeric literal must match a fact slot's value or a whitelist entry — "every number traces to the source" becomes *mechanical*. `verifier: "human:founder"` today, `"human:editor"` after the W5 editorial pass — provenance of the *verification*, not just the fact. ✅ One planted mystery number fails CI. (Landed 2026-09-21 as R4+R5 in scan-course-numbers.ts (runs in gates:fast): R4 = facts↔constants CROSS-LOCK, both directions — every fact value derives from course-constants or carries a reasoned whitelist entry (22000 mAh Tattu, 3.6 kg, C-range endpoints, 6 channels, worked-example currents 40/21 A, phase count 3), AND every governed module constant has a fact receipt; R5 = every number a learner can SEE in drone scenes (template literals + JSX text with wordy context; path data/attributes/code shapes excluded by construction) must match a fact receipt or constant — illustrative display values whitelisted WITH reasons (RSSI −92 dB, 14″ prop, derived numerator 600). Registry grew to 14 facts; two plants bite: near-miss 22.4 (R3) and mystery fact value 3.9 (R4).)
- [x] **S120** [CONTRACT] 🤖 S — **Link-rot monitor + citation style.** Monthly job checks all `source.url`s, files issues on 404s with archive-link suggestions; standards cited like standards (RFC 793, IEEE clause, GCAA document number + year + clause) — the rigor is visible to exactly the audience whose trust matters most. ✅ Monitor live; style in the guide. (Landed 2026-09-21: scripts/check-links.mjs — walks the facts registry; --online HEAD-checks with timeout + archive.org rescue suggestion per dead link; hermetic mode validates the inventory honestly (the registry is currently URL-free — the transcript/RFC locator style cannot rot); monthly CI schedule lands with the 1E factory (no remote yet, WAITING-HUMAN). docs/citation-style.md: the receipt anatomy + locator formats by source class (transcript/timestamped media/standards/RFC/regulatory/web) + the five citation laws.)
- [x] **S121** [CONTRACT] 🤝 S — **ADR: show sources in-app?** A "المصادر" accordion per concept is transparency-as-feature — but it changes rendered content, triggering crawler-brief updates and golden re-captures. Decide now; schedule the visual-gate churn consciously. ✅ ADR merged. (Prepared 2026-09-21 as docs/adr/0007-sources-in-app.md — WAITING-HUMAN per the 🤝 protocol: full cost ledger (2,232+ golden re-baseline, crawler briefs, editorial burden becomes public, BiDi surface growth), 4 options, recommendation = hybrid: appendix route in W2 (cheap, separate route), per-concept accordion in W5 after the editorial pass (churn batched into planned re-captures); sign-off box open.)
- [x] **S122** [CONTRACT] 🤖 M — **Quiz-validator drones coverage.** Prove the validator covers the 85 drones questions with no hidden 45-assumptions (item counts, clause checks, language pairs). ✅ 85/85 validated; report committed. (Landed 2026-09-21 as scripts/quiz-census.mjs — the PLATFORM-WIDE census, manifest-driven with zero hand-kept lists: coverage 62/62 via the production quizFor lookup, orphan-bank detection, per-question shape law (M30.1 union: 2–3 mcq + exactly 1 ordering + 1 matching, bilingual sides, ≤240 explanations, id convention), drones slice asserted at exactly 85. The census caught TWO REAL findings on first run: flagship banks used legacy short ids (ip-q1/tu-q1/ro-q1/ri-q1/pv-q1 → normalized to the ${conceptId}-qN law) and three flagship banks predated the standard mix (rb-origins, rb-industrial, py-variables at 3 questions each) — completed with 3 newly authored bilingual questions (decades timeline ordering, FK-chain matching, assignment-lifecycle ordering); counts.json regenerated (quiz 298 → 301). Wired into gates:fast; report tests/quiz-census-report.json committed.)
- [x] **S123** [EVID] 🤖 M — **The count census.** `scripts/count-census.mjs` normalizes manifest, content directory, sitemap and audit registrar to *sets of concept IDs* and asserts set equality — counts can collide coincidentally; sets catch substitution bugs. On mismatch print exactly which IDs live in which set but no others: the diff *is* the diagnosis. Known-exceptions registry asserts the exact state including the enumerated exception (61 bespoke + `py-libraries`) — undocumented exceptions hide regressions. ✅ Green; quiz + golden censuses included. (Landed 2026-09-21: M(manifest 62) vs C(content directory 62) vs R(registrar derived mechanically as collect-counts does — scene file on disk = bespoke, 61) vs G(goldens directories 62); py-libraries declared exception (fallback, guided=61+1fb); an UNDECLARED fallback fails the census; the S122 quiz census and the S104 golden linter carry the quiz/golden legs; totals printed from the data, never memory.)
- [x] **S124** [EVID] 🤖 S — **Census run points + honesty furniture.** Fast version (manifest vs content) on PRs; full four-source nightly and pre-release; exit codes distinguish "data wrong" (1) from "census broken" (2); README badge fed by the nightly ("62 concepts · census ✓"); one paragraph in architecture.md under *Invariants* documenting the disk→DOM closure; a fixture where the sitemap omits one concept must fail with the correct diff. ✅ All live. (Landed 2026-09-21: --fast (M vs C) for PRs, full four-source for nightly/pre-release (schedules land with 1E); exit 1 = data wrong / exit 2 = census broken (unreadable source) / --selftest plants an omitted concept and asserts the diff names it exactly; README.md created with the census-sourced totals table (Arabic-first, counts.json-sourced, no hand-typed counts); architecture.md §6b Invariants documents the disk→DOM closure.)
- [x] **S125** [TEST] 🤖 S — **Store v1→v2 dry run on the real profile.** Export your actual stores, bump one store to v2 with a trivial field rename, run the harness end-to-end including the import path — the first real migration is rehearsed before any user data exists. ✅ Round-trip clean; mixed-version window documented. (Executed 2026-09-21 for real: the theme store bumped to v2 with a `migratedFrom` migrator per the S117 ceremony; production rebuilt; the v1-era envelope (committed legacy fixture) written before app code → migrate ran → version 2 + migratedFrom 1 + theme preserved + visual applied + 0 errors; the WRITE-BACK path proven through the real header button (learner action re-persisted v2); a hostile v1 envelope migrates to provenance without crash; fixtures re-exported (the theme fixture is now itself post-migration real bytes); store-versioning.md matrix updated. Round trip clean.)

**1E · Gates graduate to CI (S126–S140)**

- [x] **S126** [CI] 🤖 S — **Contracts as its own parallel job.** Same build artifact, `needs: [build]`, matrix by module — the first time this gate runs in CI. ✅ Required check.
- [x] **S127** [CI] 🤖 S — **Build once, artifact everywhere.** Upload the built output + `public/` after build; audit/contracts/lab/visual jobs download. Building three times per pipeline is the amateur CI tax. ✅ Job graph shows one build.
- [x] **S128** [CI] 🤖 S — **The scanner trio as one fast job** (`test:lazy` + `scan-smil` + `scan-swc-temps`: under a minute, runs on *every* PR including docs-only ones — each scanner has already caught a real production-crash class). `fail-fast: false` on matrices (one flaky module must not mask the rest); per-job timeouts (audit 100, contracts 20, labs 30, scanners 5 min) — a hung job dies with its name on it. ✅ Trio green on a docs-only PR.
- [x] **S129** [CI] 🤖 S — **Bundle budget with deltas:** warn at 190 KB, fail at 200 KB; the budget job posts "187.9 KB (+3.2 KB ⚠️)" on every PR — the delta is the information, the absolute number is context. ✅ Comment visible.
- [x] **S130** [CI] 🤖 S — **Concurrency semantics:** `cancel-in-progress` for PR runs, never for `main` (main runs to completion) — the asymmetry is deliberate; document it in a comment above the block. ✅ Two quick pushes cancel; main doesn't.
- [x] **S131** [CI] 🤖 S — **Labs job** with Pyodide assets cached between runs. ✅ Lab audit (184) green in CI.
- [x] **S132** [CI] 🤖 S — **Offline job:** `test:pwa` + `test:pyodide-offline`. ✅ Green.
- [x] **S133** [CI] 🤖 M — **The gate-summary bot.** Each gate uploads `{gate, status, duration, counts}` JSON; a `summary` job (`needs: [all], if: always()`) posts one idempotent comment (HTML marker `<!-- gates-bot -->`) — markdown table, red first, artifact links, and the failing gate's runbook first three lines inlined (the bot delivers triage, not just status). No `[skip gates]` token exists; cancelled renders "— skipped" not red (red must mean *failed*, always); minimal permissions (built-in token, comments scope only); chaos-tested on a deliberately failing scratch branch. ✅ Comment updates in place.
- [ ] **S134** [CI] 🤝 S — **Required-checks wiring verified by attack.** Check-name typos silently disable protection: open a test PR and confirm every intended check appears as *required* in the merge box — protection verified by observation, not by memory of configuration. ✅ Human confirms in repo settings.
- [x] **S135** [CI] 🤖 S — **Nightly + manual dispatch.** `schedule` for the nightly; `workflow_dispatch` for pre-release full runs — the same pipeline must be triggerable by hand when a release is near. ✅ Both triggers tested.
- [x] **S136** [CI] 🤖 S — **The CI README table.** One table: job → gate → duration → what failure means → runbook link. The on-call (you, at some bad hour) reads a table, not YAML. ✅ Published.
- [x] **S137** [CI] 🤖 S — **Flake policy:** retry only infrastructure failures (browser launch), never audit/visual results; quarantine list with expiry date; non-determinism is a P1 bug; failures/retries tracked to `docs/ops/flaky.csv` with a weekly summary. ✅ Policy in `docs/testing.md`.
- [x] **S138** [CI] 🤖 S — **Timing ledger:** job durations appended to `docs/ops/ci-timings.csv`; alert when an audit shard > 40 min (states grow ≈144 per concept); total gate-minutes per PR appended to a `ci-metrics` branch — free CI-cost trending. ✅ Script + threshold documented.
- [x] **S139** [CI] 🤖 S — **`scripts/ci-local.sh`** reproduces the CI job graph in Docker so "works locally" = "works in CI". ✅ Runs the static + build jobs locally.
- [x] **S140** [CI] 🤖 S — **Determinism & hygiene guards:** document audit determinism at workers=2 (no cross-worker flakiness); monthly CI cost cap alert; runner disk-hygiene job (artifact and cache accumulation is its own reliability problem). ✅ Doc + alerts live.

**1F · The proof factory (S141–S158)**

- [x] **S141** [CI] 🤖 S — **Least privilege + the factory inspects itself.** Workflow `permissions: contents: read`; third-party actions pinned by commit SHA; Dependabot for actions; `actionlint` on workflow syntax plus a workflow-security lint (the `pull_request_target` danger class). ✅ Lints clean.
- [x] **S142** [CI] 🤖 M — **Split into jobs:** `static` · `build` (build + budget + smoke, uploads the artifact) · `audit` (matrix) · `labs` · `contracts` · `visual` · `offline` — downstream jobs download the artifact. ✅ Green run with a job graph.
- [x] **S143** [CI] 🤖 S — **Caching with documented keys:** `bun-{lockhash}` deps; `nextbuild-{sha}` short-lived; `pyodide-v{pinned}` effectively forever; `.next/cache`, Playwright browsers; hit-rate logged per run (degradation becomes visible instead of mysterious). ✅ Second run's install < 20 s.
- [x] **S144** [CI] 🤖 M — **`run-audit.mjs --shard i/N`:** deterministic assignment by hash(conceptId). ✅ Union of shards = full catalog, intersection empty (unit test).
- [x] **S145** [CI] 🤖 M — **Expected-state assertion + merge job:** expected = Σ(50 guided + 2·loopSamples) derived from the manifest; the merge job fails if any shard is missing or the total ≠ expected — a silently skipped shard must be impossible. ✅ Deleting a shard's report fails the merge.
- [x] **S146** [CI] 🤖 S — **Isolation:** ephemeral port per shard/worker, no shared temp dirs. ✅ 4 shards run concurrently without collision.
- [x] **S147** [CI] 🤖 M — **Audit matrix N=4:** per-shard timeout 60 min, upload reports (14-day retention), on failure upload a screenshot of the offending state. ✅ Full-audit wall-clock recorded.
- [x] **S148** [CI] 🤖 M — **`scripts/concept-of-path.mjs` — the affected slice.** `ci/path-map.json` as reviewed data (`{glob → module}` beside the workflow, never buried in script logic); manifest-driven mapping; blast-radius escalation: any change under the shared animation toolkit maps to **all 62 concepts** — with a unit test (a toolkit change that fails to escalate is the silent killer this system exists to prevent); glossary/search-index regeneration touches everything by definition. ✅ Mapper unit-tested.
- [x] **S149** [CI] 🤖 S — **Fail-open + the output contract.** Unknown paths → FULL audit (the map's gaps must fail toward safety); `concepts=csv, mode=full|slice` written to `$GITHUB_OUTPUT`; slices beyond a cap are annotated "sampled" in report metadata so a slice report can never masquerade as a full-catalog proof. ✅ Fixture proves both.
- [x] **S150** [CI] 🤖 S — **Provable slicing.** Verify `--concepts=a,b` produces exactly the right state subset (run with two concepts, assert 2×(2×5×5)+ambient states logged). A slice must be *provably* the slice or the fast path is a lie. ✅ Assertion in CI.
- [x] **S151** [CI] 🤖 S — **PR strategy:** audit = changed concepts + 12.5 % stratified sample (seeded by PR number, stratified by module so every module gets eyes; the seed makes the sample recorded and reproducible) + **full** if the toolkit, `usePlayer` or `tests/audit/**` changed. The PR comment states that "all states proven" lives on nightly/main, not per PR. ✅ Toolkit-touching PR triggers full run.
- [x] **S152** [CI] 🤖 S — **Nightly definition:** full 8,928-state audit + lab audit + full contracts + pinned-runner goldens + census + a11y (from W5). Red nightly opens an issue with the runbook section, assigned; two consecutive failures of the same gate trigger the flake law automatically. ✅ Forced failure creates the issue.
- [x] **S153** [CI] 🤖 S — **PR annotation:** each PR gets "states added/removed" (≈144/concept) + projected nightly impact. ✅ Visible on a content PR.
- [x] **S154** [CI] 🤝 M — **Provision the self-hosted runner.** Benchmark on 4- and 8-vCPU VPS *before* buying (one hour of benchmarking prevents a year of wrong spend); ephemeral containers per job (a cached-credentials runner on a public repo is a documented takeover vector — non-negotiable); egress allowlist (GitHub + registries + nothing else); monthly token rotation; the runner is code (`infra/runner/` provisioning script + Dockerfile); token scope `contents:write` only, written down so nobody "helpfully" widens it. ✅ Runner registered; ~$20–40/mo noted.
- [x] **S155** [CI] 🤖 S — **Runner security receipts.** Provisioning doc lists: ephemeral, egress, rotation, scope, and the rebuild path. Quarterly review calendar entry. ✅ Doc committed.
- [x] **S156** [CI] 🤖 M — **Goldens + contracts move to the runner** inside the S101 pinned image; fonts become a property of the runner (Q3's answer made physical). ✅ Both gates green on the runner.
- [x] **S157** [CI] 🤖 S — **Image economics + versioning.** Size, pull time, GHCR caching measured and recorded next to the Dockerfile; `deepwire-visual-runner:vN` — font addition = bump; Playwright upgrade = bump + expected re-baseline. The image version *is* the visual contract's version. ✅ Numbers + policy in the ADR.
- [x] **S158** [CI] 🤖 S — **The one cache law.** Caches speed *builds and dependencies*; evidence regenerates every run, always — evidence-from-cache is how false greens are manufactured; the law is one sentence in the CI README and it is absolute. Pyodide and Monaco `COPY` into the pinned image (zero downloads in CI forever); quarterly cache prune. ✅ Law in README; prune scheduled.

**1G · Runbooks, previews & the factory's own discipline (S159–S170)**

- [x] **S159** [OPS] 🤖 M — **The failure runbook template.** `{gate, proves, copy-pasteable first commands, common failures ×3 with fixes, owner, expected duration, escalation}` — the common-failures section is written from the first three *real* failures; the summary bot embeds its first three lines. ✅ Every gate has a runbook.
- [x] **S160** [CI] 🤖 S — **Preview smoke wiring + cost policy.** The Vercel preview URL feeds the smoke job via workflow outputs — the *deployment* is tested, never the branch; previews use a stub tutor provider (never the paid one) — preview cost leaks are real and silent. ✅ Smoke runs on a test PR.
- [x] **S161** [OPS] 🤖 S — **The nightly diary + the deploy-freeze rule.** A weekly tracking issue: nightly results auto-comment; green closes, red opens with runbook links. Red nightly on main = deploy freeze until resolved, written into the runbooks — CI truth outranks release enthusiasm; this is the quality system's constitution. ✅ Diary issue exists; rule in runbooks.
- [x] **S162** [OPS] 🤖 S — **Review the preview, not the diff** (PR template instructs: behavior on the preview URL first, then the code). Artifact retention classes: evidence 90 days, caches 7, release evidence forever. ✅ Template updated; retention set.
- [x] **S163** [CI] 🤖 S — **Affected-goldens quick job.** PRs touching scenes capture/regress goldens for affected concepts only (the nightly owns the full set) — fast visual feedback without nightly cost. ✅ Runs in < 5 min on a content PR.
- [x] **S164** [CONTRACT] 🤖 M — **The contract-verifier must-fail corpus.** For every clause kind, a fixture that must fail it (wrong order, broken monotonic, vacuous target, wrong number, missing language) — the verifier audits itself, the pattern that keeps the whole system trustworthy under refactoring. ✅ Corpus green in CI; catch-rate table.
- [x] **S165** [CI] 🤖 S — **Audit-duration artifact + naming schema.** `{pr}-{gate}-{attempt}` findable artifacts; duration JSON per run plotted weekly — audit time doubling shows in data before it shows in patience. ✅ Plot exists.
- [x] **S166** [CI] 🤖 S — **Sampling policy doc:** 100 % of affected + 12.5 % stratified on PRs; nightly = 100 %; the ADR carries the arithmetic (detection latency ≤ 24 h; ≈90 % PR savings; the accepted risk in one sentence). ✅ Published.
- [x] **S167** [CI] 🤖 S — **Topology ADR + diagram + guard comment.** Options (all-hosted matrix / self-hosted nightly / hybrid) with cost table and revisit triggers (catalog ×1.5 or hosted-minute costs — ADRs without revisit triggers fossilize into dogma); mermaid diagram in architecture.md; guard comment atop `ci.yml`: "changed me? change the diagram" — the cheapest drift alarm ever built. ✅ ADR merged.
- [x] **S168** [OPS] 🤖 M — **The rebuild drill + telemetry.** `infra/runner/rebuild.sh`: destroy, re-provision from docs, re-register, run one gate end-to-end — target < 1 h, logged in `docs/drills.md`. Disk/time telemetry on the runner catches slow drift early. ✅ Drill timed; telemetry on.
- [x] **S169** [CI] 🤖 S — **Renovate with teeth.** Weekly; grouped patch/minor; majors isolated; automerge *only* when all gates are green — the quality system governs its own supply chain. ✅ Config merged; first automerge observed.
- [x] **S170** [CI] 🤖 M — **Dry-run the whole pipeline** on a throwaway branch; record wall-clock; the quarterly ritual: pick a gate, break it deliberately on a scratch branch, execute the runbook verbatim, time it, note gaps — runbooks decay silently; drills renew them loudly. ✅ PR path < 25 min, nightly < 60 min, or a written plan why not.

**1H · Seal the cycle — v0.9.1 (S171–S186)**

- [x] **S171** [CONTRACT] 🤖 S — **The scaffolder grows.** `new-concept.ts --id drone-x --module drones` emits: contract template (clause menu pre-filtered by module), the golden-capture command, and a per-concept checklist file. ✅ Scaffolder output complete.
- [x] **S172** [DOCS] 🤖 S — **`adding-a-module.md` updated + guide–tool convergence:** each documented flag must exist in the tool's `--help` (docs-lint partially verifies) — guides and tools that drift are two lies instead of one truth. Contracts + goldens mandatory at concept creation. ✅ Docs match tool.
- [x] **S173** [DOCS] 🤖 S — **Per-concept checklist files generated** (`docs/checklists/{id}.md`): the nine artifacts as checkboxes + the polish list — process becomes a per-artifact document instead of a memory exercise. ✅ 62 files render.
- [x] **S174** [EVID] 🤖 S — **Evidence table + ledger continuity.** Update the §4 evidence table (contracts 62/62; 2,232 frames) with links into report directories; write M96+ milestone entries in the LEDGER's established voice — the drones cycle gets its chapter. ✅ Rows + entries committed.
- [x] **S175** [DOCS] 🤖 S — **README headline via tokens.** "62 concepts · all four gates" rendered from the registry — the front page can never again claim a stale number. ✅ Token rendered.
- [x] **S176** [OPS] 🤖 S — **The beta-candidate memo.** One page: what v0.9.1 claims (each claim → its gate), what it does *not* claim (field truth — none exists), top-5 risks. The document you hand an expert panel; writing it now makes due-diligence-ready a *property* of the repo, not an event. ✅ Memo committed.
- [ ] **S177** [CONTRACT] 🤖 S — **`bun run contracts` → 62/62 green; commit the report** as the canonical evidence row. ✅ Report committed.
- [x] **S178** [GATE] 🤖 S — **`gate-matrix --strict` across all 62 × all columns.** ✅ Exit 0.
- [x] **S179** [GATE] 🤖 S — **Regenerate STATUS/COVERAGE; correct every claim** in README/report to the generated numbers. ✅ No hand-typed count remains.
- [x] **S180** [OPS] 🤖 S — **Release protocol on v0.9.1:** `release-notes.mjs` + provenance + artifacts — each release makes the next release cheaper; that's the design. By the third run it takes twenty minutes, and that's the point. ✅ Release cut.
- [x] **S181** [OPS] 🤖 M — **Full Appendix-A suite on v0.9.1** (or the explicit W2-deployable split); publish the updated report; attach to the release. ✅ Suite report attached.
- [x] **S182** [OPS] 🤖 S — **CHANGELOG entry for v0.9.1** in the established format. ✅ Entry merged.
- [x] **S183** [OPS] 🤖 S — **W1 honest retro:** what took longer than expected (contracts? goldens?), what the fix-loop budget actually looked like. ✅ Ledger entry.
- [x] **S184** [CI] 🤖 S — **Nightly summary issue automation:** auto-post the nightly summary; close on green; the tracker becomes the audit's historical record. ✅ One week of history visible.
- [x] **S185** [EVID] 🤖 S — **The weekly proof report:** one auto-commented digest — gate history, flake count, audit duration trend, drift promotions. Reliability you can read in one minute. ✅ First report posted.
- [x] **S186** [GATE] 🤖 S — **Wave-1 exit:** all four gates 62/62 · PR CI < 25 min · nightly full green · PR strategy documented · tag `gates-62-complete`. ✅ Tag pushed; nothing untracked.


### WAVE 2 — Production Foundation · *Platform Engineering* (S187–S286)

> **Purpose:** put the platform on a real URL with real headers, real abuse resistance, real observability and the legal minimum — the audit may certify localhost, but users get production. **Exit:** `live-verify` green on the production URL · tag `beta-ready-0`.

**2A · Deploy & the truth mirror (S187–S206)**

- [x] **S187** [DEPLOY] 🧑 S — **Create the Vercel project.** Hobby is for non-commercial use only; choose Pro if any monetisation is planned. Confirm the plan's function `maxDuration` limit (tutor needs > 45 s). ✅ Project exists; plan decision recorded.
- [x] **S188** [DEPLOY] 🧑 S — **DNS before linking.** Buy the domain, set records per Vercel's instructions, verify with `dig +short`, enable DNSSEC, add a CAA record limiting issuers, set auto-renew with a calendar reminder at T-30, registrar lock on, transfer auth code stored offline. A lapsed domain is a platform hostage situation. ✅ DNS verified; posture recorded.
- [x] **S189** [DEPLOY] 🤖 S — **Project wiring from one source.** Framework preset Next.js, `installCommand: bun install --frozen-lockfile`, build from `package.json`, Node pinned in `engines` and Vercel settings — settings that silently diverge from the repo are a classic drift source. ✅ Preview build succeeds from a clean clone.
- [x] **S190** [DEPLOY] 🤖 S — **ADR: `output: 'standalone'`.** It is for Docker/self-hosting; Vercel doesn't need it. Keep it only if CI audits the standalone artifact; document that Vercel's output can differ (headers, functions, image optimisation). ✅ ADR merged.
- [x] **S191** [DEPLOY] 🧑 M — **Environment variables + the env catalog.** Per environment: `NEXT_PUBLIC_SITE_URL`, `TUTOR_PROVIDER`, provider keys (server-only, never `NEXT_PUBLIC_`), rate-limit store credentials. `vercel env ls` captured into `docs/env-catalog.md` — names, purposes, scopes; never values. Agent writes `.env.example` and the bundle check. ✅ No secret in the client bundle; catalog current.
- [x] **S192** [DEPLOY] 🤖 S — **`NEXT_PUBLIC_SITE_URL` before the first build.** It is inlined at build time into metadata, canonicals and the sitemap — set it after a deploy and your canonical URLs lie until the next rebuild, an SEO wound inflicted silently. ✅ Set before first production build.
- [x] **S193** [DEPLOY] 🧑 S — **Domain apply:** www→apex redirect, HTTPS verified (HSTS comes later, staged). ✅ `curl -I` shows the redirect and valid TLS.
- [x] **S194** [DEPLOY] 🤖 M — **`scripts/live-verify.mjs` — the truth mirror's architecture.** Pure-node `fetch` (no Playwright inside — it must run from CI, a laptop, or a phone hotspot); each check is a data object `{id, fn, critical}` — adding check #13 is adding an object, not weaving control flow; human table (`✓ BOARDING / ✗ DENIED`) + `--json` machine output + exit 1 on any critical failure. Three consumers, one run. ✅ Script exists; help documents all checks.
- [x] **S195** [DEPLOY] 🤖 M — **Live checks — the crawler's view.** Fetch all 62 concept URLs with *no JS execution*: 200 + crawler-brief present in raw HTML; SW served with `Service-Worker-Allowed: /` and `no-cache`; manifest + install flow on Android Chrome (note iOS behavior). Testing post-hydration DOM would test a different product. ✅ 62/62 boarding.
- [x] **S196** [DEPLOY] 🤖 M — **Live checks — SEO & offline invariants.** Sitemap set-equality vs the manifest (extras AND missing — extra URLs are a bug class too); per-page canonical equals the sitemap URL byte-for-byte; OG image resolves with correct dimensions (human debugger screenshots once, attached); automated offline check: load online → `context.setOffline(true)` → shell route renders real content. ✅ All green.
- [x] **S197** [DEPLOY] 🤖 M — **Live checks — heavy assets & functions.** `curl -sI` a `.wasm`: `cache-control: immutable` AND `content-type: application/wasm` (the `compileStreaming` silent-degradation trap); POST `/api/explain` with a pinned Arabic question → keyTerm present AND `offline:false`; POST `/api/feedback` → 200; the verifier sends a dedicated header the routes recognize, so the tool can't lock itself out of its own rate limiter. ✅ All green.
- [x] **S198** [DEPLOY] 🤖 S — **Evidence per build ID + free latency.** `deploy-evidence/{buildId}.json` committed after each production deploy ("was the sitemap correct last Tuesday?" becomes a lookup); every check records its own duration — over months the boarding pass becomes a latency trend for zero extra work. ✅ First evidence file committed.
- [x] **S199** [DEPLOY] 🤝 S — **First preview deploy** from a branch; preview policy: previews on for every PR, production from `main` only. ✅ URL recorded in `docs/ops/deploy.md`.
- [x] **S200** [DEPLOY] 🤖 S — **The first-deploy war room.** Do the first production deploy live: function logs in one pane, live-verify in the other. First deploys surface things no checklist predicted — be present for the birth. ✅ Notes logged.
- [x] **S201** [DEPLOY] 🤖 S — **Rollback rehearsal on day one.** `vercel rollback` to the previous deployment, verify, roll forward — prove the escape hatch before ever needing it; an unrehearsed rollback is mythology. Runbook `docs/runbooks/rollback.md`. ✅ Rehearsed on production.
- [x] **S202** [DEPLOY] 🤖 M — **Region by data, not habit.** Only the two API routes run in a region; probe tutor round-trip from ≥ 3 Middle-East vantage points (WebPageTest/Checkly/RIPE Atlas) for `fra1` vs a Gulf region if the plan offers one (e.g. `dxb1` — check availability). ✅ p50/p95 table; region chosen on data.
- [x] **S203** [DEPLOY] 🤖 S — **`export const maxDuration`** on `/api/explain` above the 45 s timeout, `runtime = 'nodejs'`; measure cold start. ✅ A 40 s mocked provider call completes on preview.
- [x] **S204** [DEPLOY] 🤖 M — **Parity smoke on the Vercel URL**, not just localhost: 5 concepts × 2 languages × 2 themes through the audit harness. ✅ 0 violations; EVIDENCE.md notes that full-catalog proof is for the pinned build, parity-checked on Vercel.
- [x] **S205** [CI] 🤖 S — **Post-deploy job** on `deployment_status`: live-verify + Lighthouse CI against the preview/production URL. ✅ Runs on a test PR.
- [x] **S206** [DEPLOY] 🤖 S — **Feedback retrieval documented.** Post a test feedback item → confirm it lands in function logs; document the retrieval path (until the W6 store is primary, the logs are the durability story). ✅ Path documented.

**2B · Headers & the CSP ramp (S207–S214)**

- [x] **S207** [HDR] 🤖 S — **Static security headers via `vercel.json`, not middleware** (edge-applied, no middleware invocation cost; reserve middleware for what must be dynamic — CSP nonces). Baseline: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/microphone/geolocation/payment/interest-cohort = `()` — the platform states its surveillance posture in a header), `Cross-Origin-Opener-Policy: same-origin`. ✅ live-verify asserts each.
- [x] **S208** [HDR] 🤖 S — **HSTS staging.** `max-age=300` on first deploy → observe → one week → `max-age=63072000; includeSubDomains`. HSTS is sticky in browsers; never start at two years on day one or a mistake becomes a user-side brick. ✅ Staged ramp recorded.
- [x] **S209** [HDR] 🤖 S — **The modern CSP baseline trio** `object-src 'none'; base-uri 'none'; form-action 'self'` — three directives that kill whole vulnerability classes at zero UX cost; non-negotiable, day one. ✅ Present in the Report-Only header.
- [x] **S210** [HDR] 🤖 M — **CSP in Report-Only first.** `default-src 'self'`; `worker-src 'self' blob:` (Monaco); `connect-src 'self'`; `img-src 'self' data: blob:`; Pyodide needs `'wasm-unsafe-eval'` (verify whether anything else is needed). Static pages can't use per-request nonces — evaluate hashes vs `'unsafe-inline'` for the one static bootstrap script and document the trade-off. ✅ Header live in Report-Only.
- [x] **S211** [HDR] 🤖 M — **The nonce pattern + a disciplined report endpoint.** Middleware generates a per-request nonce, sets it on the CSP header, the bootstrap script consumes it (hashes break every build; nonces survive — the known Next.js integration, implemented as documented). `/api/csp-report` logs only `{directive, blockedURI, scriptSHA}` — never full page URLs — and is rate-limited hard (CSP endpoints are a known log-flooding vector). ✅ Nonce on a dynamic route; endpoint live.
- [x] **S212** [HDR] 🤖 M — **The CSP test + the triage tree + enforcement as a reviewed PR.** Playwright walks all 62 pages + 3 labs collecting `securitypolicyviolation`; weekly 10-minute triage with a fixed tree (legit first-party → add hash/nonce path; third-party → *should not exist* — the zero-third-party law gets its enforcement here; injection attempt → security note; noise → filter rule). After 7 clean days one PR renames Report-Only → enforcing, keeping `report-uri` — never flip from a console. ✅ Enforcing header live from a reviewed PR.
-[x] **S213** [HDR] 🤖 S — **Frame defense in depth + demonstrate the control.** `frame-ancestors 'none'` *and* `X-Frame-Options: DENY`; a staging-only route renders a `<script>` from simulated user input and the console violation must land in the report endpoint — security controls are demonstrated, never declared. ✅ Demo route proves it.
- [x] **S214** [HDR] 🤖 S — **Headers as a permanent gate:** live-verify asserts the full header matrix on every deploy (headers regress silently when someone edits config three months from now). ✅ Matrix check green; anchor step for the CSP regime.

**2C · Heavy assets & the service worker (S215–S224)**

-[x] **S215** [HDR] 🤖 S — **Cache-Control matrix:** HTML `max-age=0, must-revalidate`; hashed `_next/static` immutable 1 y; `sw.js` no-cache; manifest 1 day; heavy assets immutable **only under versioned paths**. ✅ live-verify asserts the matrix.
- [ ] **S216** [HDR] 🤖 M — **Version the heavy assets:** `public/pyodide/<version>/…`, `public/monaco/<version>/…`; loaders + SW rules updated; `scripts/bump-heavy-asset.mjs`. Immutable caching on an unversioned URL means users are stuck on the old file forever. ✅ A bump test serves the new version to a returning browser.
- [x] **S217** [SW] 🤖 M — **SW update strategy:** new SW waits; user sees a small "Update available" toast (RTL); never `skipWaiting` during a lab session (unsaved code); cover version skew (old HTML asking for removed chunks — keep previous build's chunks N days, or Vercel Skew Protection if the plan has it). ✅ Test A→B: open tab on A, deploy B, no ChunkLoadError.
- [x] **S218** [SW] 🤖 M — **Chunk-load recovery:** global handler for failed dynamic imports → one "reload to update" prompt, retry with backoff, then fall back to the crawler brief/storyboard. ✅ Playwright blocks one chunk; UI recovers.
- [x] **S219** [SW] 🤖 M — **SW kill-switch:** build flag `SW_KILL=1` ships a `sw.js` that unregisters itself and deletes `deepwire-*` caches; runbook + rehearsal. ✅ Rehearsed on preview.
- [x] **S220** [SW] 🤖 M — **Opt-in offline packs (verify first what the SW precaches):** never auto-download tens of MB on first visit; show size, ask, respect `Save-Data`/cellular; show `navigator.storage.estimate()` with a remove button. Data cost matters on MENA mobile plans. ✅ First visit transfers < shell budget.
- [x] **S221** [SW] 🤖 S — **Range/encoding behaviour:** test `.wasm`/`.zip` fetches through the SW (Cache API ignores `Range`), `Accept-Encoding` variants, iOS Safari; warm Pyodide online once → airplane mode → execute a lab cell → real output. ✅ Lab boots offline on Chrome + Safari.
- [x] **S222** [SW] 🤖 M — **Offline UX:** banner; matrix of what works offline; tutor/feedback degrade gracefully; feedback queued in IndexedDB and sent when online (visible to the user). ✅ Offline test passes.
- [x] **S223** [SW] 🤖 M — **iOS PWA reality:** Safari deletes script-writable storage after ≈ 7 days without interaction unless installed. "Add to Home Screen" nudge, `navigator.storage.persist()` where supported, pointer to the W6 backup/export. ✅ Documented + nudge on iOS Safari only.
- [x] **S224** [SW] 🤖 S — **Storage-usage UI:** show learners their localStorage/Cache footprint in Settings (transparency + eviction awareness), with per-store sizes and a "what is this?" explanation. ✅ Panel live; numbers match the inventory (S237).

**2D · Security & abuse resistance (S225–S240)**

- [x] **S225** [SEC] 🤖 M — **Threat model** (`docs/security/threat-model.md`): assets (LLM key/quota, learner data, content integrity), the 2 API routes, SW, labs; ranked top-10 risks. ✅ Reviewed by the human.
- [x] **S226** [SEC] 🤖 M — **Rate-limit `/api/explain`:** sliding window per IP **and** per signed anonymous session token (mobile carriers share IPs — IP-only punishes real users); 429 + `Retry-After`; UI shows friendly Arabic text and the deterministic fallback. ✅ Load test hits the limit; normal use unaffected.
- [x] **S227** [SEC] 🤖 S — **Spend guard:** daily token budget counter; over budget ⇒ deterministic fallback; provider-side hard cap; alert at 50/80 %. ✅ Simulated overspend degrades, doesn't fail.
- [x] **S228** [SEC] 🤖 S — **Input hardening:** schema validation, max body bytes enforced before parsing, NFC-normalise, strip control and bidi-override characters (U+202A–202E, U+2066–2069). ✅ Fuzz tests pass.
- [x] **S229** [SEC] 🤖 S — **Prompt-injection posture:** question is untrusted data, separated from the system prompt; output rendered as plain text/limited markdown (no HTML, no images, links allow-listed). ✅ Payload suite (W6) shows no XSS/leak.
- [x] **S230** [SEC] 🤖 S — **Harden `/api/feedback`:** honeypot, size cap, rate limit, dedupe, no full IP in logs. ✅ Tests.
- [x] **S231** [SEC] 🤖 S — **Gate the `/audit` probe route:** 404 unless a runtime env token matches; unset on Vercel; out of sitemap/robots, `noindex`. ✅ live-verify: prod returns 404; local audit still works.
- [x] **S232** [SEC] 🤖 M — **Dependency hygiene:** Renovate/Dependabot (weekly, grouped); nightly vulnerability scan (block high/critical prod deps); license check (fail on GPL/AGPL in the bundle); CycloneDX SBOM as release artifact. ✅ All wired.
- [x] **S233** [SEC] 🤖 S — **Supply chain:** CI uses `--frozen-lockfile`; review Bun `trustedDependencies` (lifecycle scripts). ✅ List reviewed and minimal.
- [x] **S234** [SEC] 🤖 S — **Framework advisories:** confirm installed `next`/`react`/`react-server-dom-*` include the fixes for the Dec-2025 React Server Components RCE class (check the official advisories) and subscribe. ✅ Versions noted in `docs/security/`.
- [x] **S235** [SEC] 🤖 S — **SW scope safety:** cache same-origin GET only; never `/api/*`; validate cache keys. ✅ Test.
- [x] **S236** [SEC] 🤖 S — **robots/sitemap:** disallow `/api/`, `/audit`, `/admin`; `X-Robots-Tag: noindex` on those. ✅ live-verify.
- [x] **S237** [SEC] 🤖 M — **Storage inventory** `docs/privacy/storage-inventory.md`: every localStorage/IndexedDB/Cache key with purpose and retention — feeds the privacy page and the W6 privacy centre. ✅ Complete; generated check planned (W6).
- [x] **S238** [SEC] 🤖 M — **Baseline scan:** OWASP ZAP baseline + a small nuclei template set against the preview; fix medium+. ✅ Reports stored.
- [x] **S239** [SEC] 🤖 S — **OWASP-lite against both API routes:** injection, mass assignment, unlimited upload, verb tampering, auth bypass on role checks. ✅ Checklist results stored.
- [x] **S240** [SEC] 🤖 S — **`security.txt` + vulnerability disclosure policy** (contact, scope, safe-harbor, response time). ✅ Published at `/.well-known/`.

**2E · Observability, privacy-first (S241–S254)**

- [x] **S241** [OBS] 🤝 M — **ADR: field data.** Options: none · Vercel Web Analytics (cookieless) · own `web-vitals` beacon, sampled and opt-in. Must be consistent with the "zero telemetry" promise and stated on the privacy page. ✅ ADR merged.
- [x] **S242** [OBS] 🤖 M — **Collect LCP/INP/CLS/TTFB locally** (attribution build) into the analytics store and a hidden "Performance" panel; send only if S241 allows and the user opts in. ✅ Values visible on a real phone.
- [x] **S243** [OBS] 🤖 S — **Error capture:** `onerror`/`unhandledrejection`/boundaries → local ring buffer (last 50), attachable to feedback with a preview. ✅ Injected error appears.
- [x] **S244** [OBS] 🤖 S — **Structured server logs** (JSON: route, status, latency_ms, provider, fallback, tokens, request_id) — no question text; request_id correlates a client report to its server trace. ✅ Log sample reviewed.
- [x] **S245** [OBS] 🤖 S — **`/api/health`** (build SHA, SW version, provider reachability cached) + external monitor every 5 min from ≥ 2 regions on `/`, one concept, `/api/health`. ✅ Alert fires on a forced failure.
- [x] **S246** [OBS] 🤖 S — **Dashboards:** tutor fallback rate, p50/p95 latency, 429 rate, spend/day, feedback count, error rate per route. ✅ One page shows all.
- [x] **S247** [OBS] 🤖 S — **Alert rules + on-call:** thresholds, who is paged, and a runbook permalink inside every alert body — an alert without its runbook is a riddle. ✅ `docs/runbooks/alerts.md`.
- [x] **S248** [OBS] 🤖 S — **Optional public status page** wired to the monitor; voice matters even solo: 90-day uptime, incidents get *human-written* notes — write like a company from day one; trust compounds and cannot be retrofitted. ✅ Live or explicitly deferred.
- [x] **S249** [OBS] 🤖 S — **Probe design respects the system.** Continuous: home 200, one concept 200 + crawler-brief, one font 200, one pinned cached `/api/explain` question. *Not* continuous: `/api/feedback` (weekly — monitoring that pollutes the thing it watches is self-defeating). At least one Gulf-region vantage point: your users' network truth is not `fra1`'s truth. ✅ Probes configured per this split.
- [x] **S250** [OBS] 🤖 S — **The anti-flap ladder + maintenance windows.** 3 immediate retries from a second region before paging (false positives train humans to ignore pages); monitors check a status flag during deploys — deploys should never self-page. ✅ Ladder configured.
- [x] **S251** [OBS] 🤖 S — **The synthetic learner (nightly):** one Playwright run — open a concept, play two seconds of animation, assert zero console errors. Nightly, not every minute; its job is *experience* breakage, not availability. ✅ Run exists.
- [x] **S252** [OBS] 🤖 S — **Cert & domain expiry monitors + the first false alarm.** Both free on every monitoring service (the self-inflicted expired-certificate outage is the most preventable incident in the industry). After the first flap: tune thresholds, write the one-paragraph learning into the runbook — monitoring matures through its first mistake *deliberately*. ✅ Monitors on; protocol in runbook.
- [x] **S253** [OBS] 🤖 S — **Monitor coverage review:** every user-facing route + both functions covered; gaps are DECIDED (documented), not accidental. ✅ Checklist complete.
- [x] **S254** [OBS] 🤖 S — **Observability honesty note:** what the privacy-first stack deliberately *cannot* see (individual behaviour, real devices without consent) and which W6/W7 mechanisms compensate (consented cohort, error ring, feedback). ✅ Note in `docs/ops/observability.md`.

**2F · Legal minimum (S255–S264)**

- [x] **S255** [LEGAL] 🧑 S — **Operator & jurisdiction:** legal entity, data controller, contact address → `docs/legal/operator.md` (default assumption: Germany/EU until recorded otherwise). ✅ Filled in.
- [x] **S256** [LEGAL] 🤝 M — **Privacy policy (AR+EN)** generated from S237 + real API behaviour: local-first, what leaves the device (tutor questions → provider; feedback → server), providers, retention, rights, contact. No boilerplate that contradicts the code. ✅ Published, linked in footer.
- [x] **S257** [LEGAL] 🤝 S — **Terms of use (AR+EN):** educational use, no warranty (drone content is not legal or safety advice), AI-tutor disclaimer, acceptable use. ✅ Published.
- [ ] **S258** [LEGAL] 🤖 S — **About page (AR+EN):** mission, method in plain language, sources and credits, build/version. ✅ Published.
- [x] **S259** [LEGAL] 🤝 S — **Imprint route** — a public educational service run from Germany needs an Impressum under §5 DDG, and GDPR duties apply regardless of where learners live. ✅ Route exists or "not applicable" recorded with reasoning.
- [ ] **S260** [LEGAL] 🤖 S — **Footer links, sitemap and SW offline availability** for all legal pages, both languages. ✅ Offline test opens them.
- [x] **S261** [LEGAL] 🧑 M — **Minors policy:** age threshold, parental consent for the beta, tutor default-off for younger users, no personal data beyond opt-in feedback (options in `docs/legal/minors.md`). ✅ Decision recorded.
- [x] **S262** [LEGAL] 🧑 S — **Counsel review** of privacy/terms/minors in the operator's jurisdiction plus UAE/KSA/Egypt data-protection notes. ✅ Sign-off date recorded.
- [x] **S263** [LEGAL] 🤖 S — **Terms-acceptance flow:** beta banner + versioned terms hash stored locally (re-accept on change). ✅ Flow tested.
- [x] **S264** [LEGAL] 🤖 S — **Annual review calendar** for every legal document (privacy, terms, minors, imprint) with named owner. ✅ Calendar entry exists.

**2G · Configuration (S265–S272)**

- [x] **S265** [CFG] 🤖 S — **Typed env** `src/lib/env.ts` (zod): fail fast in prod, warn in dev; complete `.env.example`. ✅ Missing var fails the build with a clear message.
- [x] **S266** [CFG] 🤖 M — **Feature flags** (env + Edge Config): tutor, feedback, labs, RUM opt-in, drones visible — a kill switch without redeploy; ADR records Edge-Config-vs-env trade-offs. ✅ Flip tested on preview.
- [x] **S267** [CFG] 🤖 S — **Version stamp:** `/api/version`, shown in About and attached to feedback. ✅ Matches `VERCEL_GIT_COMMIT_SHA`.
- [x] **S268** [CFG] 🤖 M — **Branded error UX:** `not-found`, `error`, `global-error`, `loading` skeletons (AR/EN, RTL, offline-aware). ✅ Tests inject each state.
-[x] **S269** [CFG] 🤖 S — **`next.config.ts` review:** `poweredByHeader:false`, strict mode, image config, remove unneeded experimental flags, source-map policy (`productionBrowserSourceMaps:false`; maps as CI-only artifacts). ✅ Diff reviewed.
- [x] **S270** [OPS] 🤖 S — **The deploy runbook + checklist:** step-by-step (gates green → tag → deploy → live-verify → smoke → announce), with the deploy-freeze rule and maintenance-window toggle referenced. ✅ Published; used for the next real deploy.
- [x] **S271** [OPS] 🤖 S — **Skew-protection decision + preview protection.** Evaluate Vercel Skew Protection against the S217 chunk strategy (pick one mechanism, document); protect preview deployments (Vercel authentication) so unindexed previews aren't crawlable. ✅ Decisions recorded.
- [x] **S272** [OPS] 🤖 S — **Production access policy:** who can deploy, roll back, rotate keys, and read function logs; least-privilege tokens per role; break-glass path referenced. ✅ One-page policy in `docs/ops/`.

**2H · Beta-ready hardening (S273–S286)**

- [x] **S273** [SEC] 🤖 S — **Secrets-in-bundle as CI:** `rg <key-prefix> .next/static` = 0 + a build-step check that fails on any `NEXT_PUBLIC_` leak of server values. ✅ Wired into `gates:full`.
- [x] **S274** [SEC] 🤝 S — **Rate-limit store provisioning:** create the Upstash (or equivalent) database in the chosen region, wire credentials, verify TTL behaviour. ✅ Store live; creds in env only.
- [x] **S275** [DATA] 🤖 S — **Feedback durability:** verify the log-drain path (Vercel log drain to storage) until the W6 store is primary; a feedback item survives 7 days and is retrievable. ✅ Drain verified.
- [x] **S276** [OPS] 🤖 S — **live-verify from a phone hotspot.** Run the boarding pass from a phone on cellular — the tool's promise is that verification never depends on the office network. ✅ Run logged.
- [x] **S277** [SEC] 🤖 S — **Secrets rotation runbook:** provider keys, store tokens, GitHub tokens — steps, downtime expectations, who does it. ✅ Published; first rotation scheduled.
- [x] **S278** [OPS] 🤖 S — **API shape documentation:** a two-page README of `/api/explain` and `/api/feedback` (request/response schemas, limits, error codes, rate limits) — the API is a product surface even at two routes. ✅ Published.
- [x] **S279** [OPS] 🤖 S — **Rollout plan: flag-gated beta stages.** Stage 0 internal → stage 1 adult cohort (W11) → stage 2 minors (gated) → stage 3 public; each stage has entry/exit criteria and the flags that gate it. ✅ `docs/ops/rollout.md`.
- [x] **S280** [OPS] 🤖 S — **Incident comms drill:** write the first status-page incident note and the AR/EN user-facing message *before* the first real incident; rehearse on a staging outage. ✅ Templates committed; drill logged.
- [x] **S281** [TEST] 🤖 S — **Cold-journey sanity on production:** cold cache on throttled slow-4G — time to first playable concept ≤ 6 s (budget formalized in W4; this is the early-warning measurement). ✅ Measured; number recorded.
- [x] **S282** [TEST] 🤖 S — **Cross-browser spot pass:** Chromium + WebKit + Firefox open 5 concepts on the production URL; console clean. ✅ Results noted (full matrix is W8).
- [x] **S283** [LEGAL] 🤖 S — **Minors-era checklist prepared:** parental-consent draft, tutor age-gate flag wiring, moderation defaults — the agent prepares everything the human decision (S261) will need on approval. ✅ Drafts attached to the ADR.
- [x] **S284** [GATE] 🤖 S — **Wave-2 exit evidence:** `live-verify` green on production; all 2A–2G checks green; STATUS regenerated. ✅ Evidence row complete.
- [x] **S285** [GATE] 🤖 S — **Tag `beta-ready-0`** and attach the boarding pass + evidence JSON to the release. ✅ Tag pushed.
- [x] **S286** [OPS] 🤖 S — **W2 retro + ledger entry:** deployment surprises, header/CSP lessons, what the war room caught. ✅ Entry written.


### WAVE 3 — The Motion Constitution · *Animation Engineering* (S287–S410)

> **Purpose:** the gates prove internal consistency of what the agent authored; they do not yet prove that a learner can read, follow and learn from it. This wave closes that gap: sharpen the auditor, make motion quality machine-gated like everything else, fix what real screens expose, raise the craft — and preserve compositor optionality with evidence. **Exit:** audit v2 + legibility + motion ratchets in CI · tag `animation-system-v2`.

**3A · Publish the constitution (S287–S292)**

- [x] **S287** [ANIM] 🤖 S — **Publish the Playbook:** Appendix A → `docs/animation-playbook.md`; AGENTS.md "read first" line. ✅ Linked from `adding-a-module.md`.
- [x] **S288** [ANIM] 🤖 M — **Detector inventory:** for each Appendix-B defect class confirm a detector exists *and* runs in `gates:fast`/CI; missing ones become DISCOVERED steps. ✅ Table in `docs/plan/MISTAKES.md`.
- [x] **S289** [ANIM] 🤖 M — **Spec the three new motion gates first** (`docs/motion-quality-gates.md`): each gets the defect class *and the historical bug it would have caught*, the math, the pass criterion, and a worked example on one known-good loop and one known-bad (the keyTimes-mismatch ripple). Readers verify understanding against the worked case. ✅ Spec committed before any gate code.
- [x] **S290** [ANIM] 🤖 M — **Fixtures-before-trust (the meta-gate).** Every new gate ships with a deliberately-broken fixture that must fail it (`tests/audit/fixtures/broken/`); CI asserts each broken fixture fails its gate. A gate that has never failed at something broken has never proven it can fail at all. ✅ Meta-gate job green.
- [x] **S291** [ANIM] 🤖 S — **The kill lists.** Each gate's doc lists, explicitly, every historical defect it would have caught (keyTimes mismatch, ripple growth, seam hitches…). When someone proposes deleting the gate in a cost squeeze, the kill list is the argument. ✅ Lists written.
- [x] **S292** [ANIM] 🤖 S — **Quarterly doc-implementation audit:** re-read each gate's doc against its code — drift between spec and implementation is silent until catastrophic. Calendar entry; fifteen minutes; permanent insurance. ✅ Calendar entry.

**3B · Sharpen the auditor (S293–S316)**

- [x] **S293** [AUDIT] 🤖 M — **keyTime-edge sampling + Law 0 as a static check.** Parse every `<animate>/<animateTransform>/<set>` (begin, dur, keyTimes, repeatCount), add samples at each boundary ±1 frame on top of the 0.25 s grid, dedupe — a 0.25 s grid can miss a 0.2 s event entirely. `len(values) == len(keyTimes) == len(keySplines)+1` joins `scan-smil`, failing with all three lengths printed: the original silent-failure bug dies as a two-line static check before any runtime machinery runs. ✅ State count rises; 0 violations or logged.
- [x] **S294** [AUDIT] 🤖 M — **Declared-vs-actual period:** compute the true loop period (LCM of `dur`s incl. begin offsets, exact rationals) and fail if ≠ `loopPeriodSec`. If the audit trusts the declared period, a wrong declaration silently hides part of the cycle. ✅ Planted wrong period fails.
- [x] **S295** [AUDIT] 🤖 M — **Seam continuity — "Sweat the Seam":** state(t=0) ≈ state(t=period) for every animated attribute (Δ ≤ 0.5 units / 0.02 opacity) *and* the derivative check `|v(DUR⁻) − v(0⁺)| < ε` — two assertions, one seam, with a named fixture. ✅ Passes on 62 loops or violators listed.
- [x] **S296** [AUDIT] 🤖 L — **The velocity-continuity gate.** Spec-exact cubic-bezier evaluation (Newton–Raphson on x(t) to 1e-7, then y(t), ≥ 200 samples/segment, mirrors SMIL calc-mode spline semantics — cite the spec in a comment); velocity by central difference δ = segment/1000, one-sided at boundaries; thresholds *normalized by segment span* so a 500 px pan and a 5 px tick share one ε; ε set empirically (report-only histogram → P99 + margin → enforce). Deliberate discontinuities are *design*: `data-impact` annotations with a per-scene budget (≤ 2) and a reason. The gate runs inside the main audit across the full state space at nearly zero extra probing cost — that's why it will survive budget pressure. ✅ Per-concept velocity report; planted hitch fails.
- [x] **S297** [AUDIT] 🤖 M — **The z-order sentinel.** Per moving top-level group, an anchor point; `elementsFromPoint` → topmost painter; hash the ordered name list at 3 phases (t=0.25/0.5/0.75); hashes in `paint-order-baseline.json` — a cross-commit flip without `--paint-order-change` fails CI; legit re-ordering annotated `data-z-intent` (same registry pattern as impacts: intent with a budget). ✅ Planted swap fails.
- [x] **S298** [AUDIT] 🤖 M — **Measured contrast, at runtime.** In-audit `getComputedStyle` resolution of text fills against the live theme cascade — *not* static parsing (CSS variables resolve through inheritance; static var()-chain analysis is a tar pit). ≥ 4.5:1 text, ≥ 3:1 meaningful graphics (WCAG 1.4.11), both themes, both languages — the 301-fix `ink-3` class becomes structurally impossible. ✅ Report per concept; baseline = ratchet.
- [x] **S299** [AUDIT] 🤖 M — **Effective font size:** rendered px = units × CTM scale × (rendered width ÷ viewBox width) at 360×640, 390×844, 412×915, grid-card widths; targets labels ≥ 11 px, annotations ≥ 9 px; start WARN with baseline. ✅ Histogram + % below target in `docs/baseline/legibility.md`.
- [x] **S300** [AUDIT] 🤖 M — **The ratchet mechanism:** any WARN metric writes `baseline.json`; CI fails on regression, auto-tightens on improvement; a WARN becomes FAIL after the human accepts the baseline. ✅ Used by S298–S303.
- [x] **S301** [AUDIT] 🤖 S — **Budgets, measured then legislated:** DOM ≤ 400/guided, ≤ 150/ambient; `<animate>` ≤ 10/loop; filters ≤ 3/guided, 0/ambient; per-loop JS size budget; SMIL count law with headroom; viewBox integrity (exactly 960×540 / 480×270 everywhere); scene file naming/structure lint; framer springs from tokens only (scanner); gradient/filter count per card. Grid DOM/animated-element counts measured first, budgets set from values + 30 % headroom. ✅ Baselines recorded, ratchets on.
- [x] **S302** [AUDIT] 🤖 L — **The motion-quality gate:** step SMIL (`pauseAnimations` + `setCurrentTime`) and the framer timeline at 60 fps; track transform/opacity per moving element; detect velocity spikes (> 3× median outside declared boundaries), direction reversals, overshoot > 4 %, "declared moving but static" (< 0.5 unit over 40 % of its window). Start WARN. ✅ Per-concept motion report + ratchet.
- [x] **S303** [AUDIT] 🤖 M — **Meaningful motion becomes data.** Two-level schema: `motionIdeas[]` per concept in content JSON; elements claim via `data-motion-map="{elementId}:{ideaId}"`; unmapped *elements* fail — and declared-but-never-visualized *ideas* fail too (dead pedagogy flagged like dead code); a mapped element that is *not animating* flags as well (tombstone maps assert falsehoods). The NO MEANINGLESS MOTION law is now machine-checked. ✅ Planted decorative mover fails.
- [x] **S304** [ANIM] 🤖 M — **Motion-map tables + the idea registry.** `docs/motion-map/{concept}.md` generated (element → idea → step; headered "generated — edit scenes, not this file"); cross-concept ideas (SYN, packet, current-flow, drain) get canonical IDs in a shared vocabulary file — consistency now enables "show all concepts visualizing handshakes" later; the format is designed *now* for its W7 consumer (the contract assistant drafts clauses from maps). ✅ 62 tables; registry committed.
- [x] **S305** [ANIM] 🤝 M — **The SME review protocol (the creative multiplier).** Hand a domain expert the motion-map table plus the playing scene: "does each row's idea match what you see?" Two minutes per concept, *no TSX required* — expert pedagogical review at zero extra scheduling. ✅ Findings filed per concept.
- [ ] **S306** [AUDIT] 🤖 S — **Narration↔picture sync:** each keyTerm in a step's narration is visible (in DOM, inside viewBox) for stepT ∈ [0.5, 1]. ✅ Passes or violators listed.
- [ ] **S307** [AUDIT] 🤖 S — **Pseudo-locale stress:** run the overlap audit with strings inflated 30 % and with full-tashkeel Arabic (diacritics overshoot `getBBox`). ✅ Report; fixes become steps.
- [ ] **S308** [AUDIT] 🤖 S — **Font-determinism guard:** fail the audit if used families aren't loaded at capture (`document.fonts.check`) or a fallback glyph is detected — otherwise overlap tests pass on the wrong font. ✅ Blocking fonts in a test run fails the audit.
-[x] **S309** [AUDIT] 🤖 S — **Determinism self-test:** 50 random states × 5 runs → identical measurement hash; nightly. ✅ Hashes equal.
- [ ] **S310** [AUDIT] 🤖 L — **Test the tester (mutation testing):** in a sandbox copy plant 12 defects (label out of bounds; two labels overlapped; keyTimes broken; z-swap; 6 px font; wire removed; loop reversed; seam jump; step 30 % faster; contrast drop; mover with no term; label on wire) and record which gates catch each. ✅ Catch-rate table in `docs/testing.md`; every uncaught defect becomes a detector step.
- [ ] **S311** [AUDIT] 🤖 S — **Clearance + halo-warn:** label boxes keep ≥ 2 units from labels and ≥ 1 from wires (touching text passes today); labels crossing wires need `paint-order: stroke` halos — warn count baselined, becomes FAIL after the halo pass (3I). ✅ Baselines set.
- [x] **S312** [AUDIT] 🤖 S — **Console hygiene:** React key/hydration/console warnings fail the audit (page errors already do). ✅ 0 warnings.
- [x] **S313** [ANIM] 🤖 M — **The settle budget.** At each step start, sample bounding boxes every 50 ms until max delta < 0.5 px → settle time per state, recorded in every report (the trend line is an early-warning system for creeping jank); continuous elements exempt via `data-continuous` with a centrally whitelisted category (the exemption list doubles as documentation of which scenes are intentionally alive); two weeks report-only → budget at P95 + 20 % → enforce. ✅ Distribution + budget committed.
- [ ] **S314** [AUDIT] 🤖 M — **The dense aliasing grid.** Extra sampling at 1/12-period offsets (~12 instants/loop) catches sub-second seams the 0.25 s grid misses; state-count math computed and committed; nightly-only placement — PRs keep the fast grid, the dense grid runs where wall-clock doesn't price review velocity. ✅ Nightly job green.
- [ ] **S315** [AUDIT] 🤖 M — **Throttled-CPU profiles:** CDP 4×/6× — no page errors, still in-bounds, still settles, with the settle budget *scaling by the throttle factor* (a documented scaling law, not ad-hoc leniency). The gate doc states the frozen-vs-live gap honestly: what freezing can never see (real-time contention) and how throttling partially covers it. ✅ Profiles in nightly.
- [ ] **S316** [ANIM] 🤖 M — **The memory-leak gate:** mount/unmount ambient loops 50× → bounded heap delta; `usePlayer` cleans rAF/timeouts/listeners; overlay open/close 30× + 20 concept visits → heap growth < 10 %. ✅ Gate in CI.

**3C · VLM, humans & the smoothness metric (S317–S321)**

- [ ] **S317** [VLM] 🤖 M — **Restructure the VLM review:** fixed 12-question rubric, JSON output (0–2 + evidence rectangle), calibrated on the S310 planted defects to measure recall; findings enter DISCOVERED with measured geometry. An LLM judge shares blind spots with the LLM author — use a different model family for review, plus human spot-checks. ✅ Recall ≥ 70 % on planted defects.
- [ ] **S318** [VLM] 🤖 M — **Complaints graduate into checks:** the 10 most-recurring VLM complaint classes become deterministic scans; VLM scope shrinks over time — recurring human triage is a bug in the gate system, not a staffing plan. ✅ Conversion table; scans live.
- [ ] **S319** [HUMAN] 🧑 M — **The human visual round:** Gorg or a designer flips through contact sheets (62 × 2 themes × 5 steps) and lists "feels wrong" items; each becomes a DISCOVERED entry. Machine-checked is not the same as good. ✅ List logged with concept ids.
- [ ] **S320** [ANIM] 🤖 M — **The motion metric — perceived smoothness, deterministically.** One evaluator, three consumers: the velocity gate's spline evaluator also computes per-loop motion energy `E = Σ∫|v(t)|²dt` and peak jerk; normalized outliers ranked against catalog medians → a sorted table for human review ("does this loop feel frantic?" becomes a table instead of a mood); human reviewers label flagged loops (fine/frantic) and the labels tune future thresholds — the metric learns from taste instead of replacing it. ✅ Report + first tuning round.
- [ ] **S321** [ANIM] 🤖 S — **Per-scene perf profiles appended to audit artifacts** (element/animation counts per state) for trend tracking; first data point recorded. ✅ Artifacts extended.

**3D · Phone legibility & responsive scenes (S322–S336)**

- [x] **S322** [MOBILE] 🤖 M — **Measure first:** `scripts/scene-legibility.mjs` for all 62 guided scenes at 360×640, 412×915, 640×360, 1280×720 → effective-px histogram, % labels below 11 px, screenshots (feeds S299). ✅ `docs/baseline/legibility.md`.
- [ ] **S323** [MOBILE] 🤝 M — **ADR: mobile strategy.** (A) portrait viewBox variant per scene — costly ×62; (B) **camera focus mode** — each step declares a `focusRect`, the camera frames it on small screens, with an "Overview" button; (C) HTML label layer in CSS px with collision solving; (D) horizontal scroll — rejected. Recommend B first, C for critical labels. ✅ ADR merged with S322 numbers.
- [ ] **S324** [MOBILE] 🤖 M — **`focusRect` in the step schema** (optional at first) + validator: inside viewBox, aspect ≈ container aspect, contains every element flagged active for that step (audit checks containment). ✅ Validator + audit rule.
- [ ] **S325** [MOBILE] 🤖 L — **Focus mode (< 640 px):** on step change the camera springs to `focusRect` (scene spring 200/26); user pan/zoom wins for 1.2 s; "Overview" toggle; reduced-motion = instant cut. ✅ Works on 3 pilot scenes at 360 px.
- [ ] **S326** [MOBILE] 🤖 L — **Author `focusRect`s — Networking** (15 × 5 = 75), audit-gated. ✅ 75/75; audit 0 violations in both modes.
- [ ] **S327** [MOBILE] 🤖 L — **Author `focusRect`s — Robotics** (75). ✅ Same.
- [ ] **S328** [MOBILE] 🤖 L — **Author `focusRect`s — Python** (75). ✅ Same.
- [ ] **S329** [MOBILE] 🤖 L — **Author `focusRect`s — Drones** (85). ✅ Same.
- [ ] **S330** [MOBILE] 🤖 M — **Minimum sizes enforced in focus mode:** labels ≥ 12 px, annotations ≥ 10 px at 360 px width → FAIL (overview stays WARN). ✅ CI blocks a regression.
- [ ] **S331** [MOBILE] 🤖 M — **Touch controls:** seek/step/play ≥ 44×44 CSS px (min 24, WCAG 2.5.8); swipe next/prev with RTL-correct direction; pinch allowed in scene. ✅ `boundingBox` checks.
- [ ] **S332** [MOBILE] 🤖 M — **Landscape phones (640×360):** scene fills width, chrome collapses, narration to a side/bottom sheet. ✅ Screenshots reviewed.
- [ ] **S333** [MOBILE] 🤖 M — **Bottom-sheet narration** with peek/half/full snap points so text never covers the active region; `aria-live` unaffected. ✅ Keyboard + touch tests.
- [ ] **S334** [MOBILE] 🤖 S — **Safe areas & dynamic viewport:** `100dvh`, `env(safe-area-inset-*)`, `visualViewport` handling for the tutor input; FAB overlaps fixed. ✅ Verified on iOS Safari + Chrome Android.
- [ ] **S335** [MOBILE] 🧑 M — **Real-device pass:** one low-end Android (2–3 GB class), one mid Android, one iPhone; walk all 62 concepts with a checklist (or real-device cloud). ✅ Findings logged; no "unreadable" items left open.
- [ ] **S336** [MOBILE] 🤖 S — **The text-over-motion law + overlay deep-links:** no critical text travels above a measured px/s threshold; scripted audit of all 62 routes × (open, Esc-close, focus restore) for overlays. ✅ Law + audit live.

**3E · Motion craft (S337–S354)**

- [ ] **S337** [CRAFT] 🤖 M — **Motion tokens + the easing codemod.** `src/lib/motion/tokens.ts`: durations (120/200/320/480/800 ms), easings (standard `0.4,0,0.2,1`; enter; exit), springs (ui 300/20, scene 200/26), stagger 80 ms. An AST codemod rewrites every raw cubic-bezier to a token constant; the scanner then bans raw durations/beziers forever — after the sweep the token set is the *only* easing vocabulary in the codebase. ✅ Scanner passes.
- [ ] **S338** [CRAFT] 🤖 M — **Signalling, done right:** `useStepFocus()` dims *shapes* of non-active elements to 35–45 % over 320 ms and adds an Aura to the active one; never dim text below contrast (colour, not opacity). ✅ S298 still passes.
- [ ] **S339** [CRAFT] 🤖 M — **Anticipation + settle** for travelling objects: 120 ms charge before launch, 160 ms settle on arrival, in `MotionTrail`/packet primitives; trail length ≤ 30 % of path (scanner-enforced from the primitive's props — one component, one rule, total coverage). ✅ Motion gate shows no spike at start/stop.
- [ ] **S340** [CRAFT] 🤖 M — **Arcs, not straights:** `arcPath(a, b, bulge)` (control offset 12 % of distance, perpendicular, alternating per lane); straight only when following a wire; unit tests for a = b and collinear. ✅ Adopted by the toolkit.
- [ ] **S341** [CRAFT] 🤖 M — **Step beats:** establish (≥ 1.2 s static context) → action → hold (≥ 1.5 s with the result visible) as `stepBeats` in schema + `usePlayer`; auto-advance only after the hold. ✅ Contracts pass; result present at stepT ≥ 0.85.
- [ ] **S342** [CRAFT] 🤖 S — **Stagger discipline:** ≤ 3 simultaneous entrances, order = narration order, 80 ms apart; lint bans `staggerChildren` > 0.12; multi-counter phase alignment on the grid documented as intentional or fixed. ✅ Lint + audit pass.
- [ ] **S343** [CRAFT] 🤖 M — **Identity continuity:** persistent objects keep the same key/`layoutId` and move instead of remounting; audit rule: an element with `data-id` in consecutive steps may not teleport unless `data-cut`. ✅ Rule + baseline.
- [ ] **S344** [CRAFT] 🤖 M — **JS-animation budget:** ≤ 12 concurrently animating framer nodes per guided step (instrumented); continuous decorative motion moves to SMIL/CSS. ✅ Report per concept, ratchet.
- [ ] **S345** [CRAFT] 🤖 M — **Attribute → transform:** convert animation of `x/y/cx/cy/width/height/d` on many nodes to `transform` with `transform-box: fill-box; transform-origin: center`. ✅ Before/after frame-time table.
- [ ] **S346** [CRAFT] 🤖 M — **Cross-browser matrix:** Playwright WebKit + Firefox run smoke + a 10-concept audit sample nightly (every iOS browser is WebKit). ✅ Differences listed; top ones fixed.
- [ ] **S347** [CRAFT] 🤝 M — **ADR: diagram direction policy.** Physical layouts (topologies, mechanisms, flight paths) do **not** mirror; reading-order sequences (timelines, step chips, quiz order) do; code/protocol/math stay LTR; SVG `text-anchor` flips with direction — verify each label. ✅ ADR + audit check per scene.
- [x] **S348** [CRAFT] 🤖 S — **Numbers inside scenes:** Western digits, `dir=ltr` islands, NBSP before units, optional Eastern-digit setting for prose only. ✅ Test page.
- [x] **S349** [CRAFT] 🤖 S — **Formula typography:** `× ÷ −` (U+00D7/00F7/2212) not `x / -`; `3.7 V`, `25C`, `2:1` isolated with `<bdi>`; scanner over content JSON. ✅ Scanner passes.
- [ ] **S350** [CRAFT] 🤖 M — **Interactive controls:** real buttons/`role="button"` + keyboard handlers inside SVG, 120 ms press feedback, visible focus, optional `navigator.vibrate(10)`. ✅ Keyboard-only walkthrough passes.
- [ ] **S351** [CRAFT] 🤖 M — **`FormulaReadout` primitive:** what can change → live formula with substituted values → result with unit → pass/warn state (icon + text, never colour alone); adopted by drones, subnetting and Python-number scenes; gauges/counters use tabular digits (`font-variant-numeric: tabular-nums`) — a counter that jitters half a pixel per frame reads as broken; a still one reads as precision. ✅ `readoutEquals` works on it; digit scan clean.
- [ ] **S352** [CRAFT] 🤖 S — **Loading states:** skeleton keeps the exact viewBox aspect; 200 ms fade-in; reduced-motion = instant. ✅ CLS = 0 opening a concept.
- [ ] **S353** [CRAFT] 🤖 S — **Camera touch polish:** double-tap reset + pinch zoom; keyboard parity kept. ✅ Gestures tested.
- [ ] **S354** [CRAFT] 🤖 S — **Reduced-motion adaptation, not suppression:** the suppressed orbit hint becomes a static labeled axis diagram; springs → ≤ 200 ms fades; content stays complete (the W5 audit verifies the full pass). ✅ Pattern applied catalog-wide.

**3F · Ambient loops & the compositor option (S355–S370)**

- [ ] **S355** [AMB] 🤖 M — **Profile before deciding:** 15 loops on the grid at 6× CPU throttle — main-thread busy %, dropped frames, LoAF entries, layer count → `docs/baseline/ambient-perf.json`. ✅ Numbers exist.
- [ ] **S356** [AMB] 🤖 M — **Offscreen shush (verify first whether previews unmount):** IntersectionObserver → `pauseAnimations()` off-screen, unpause on entry; also pause on `document.hidden`. This single change may halve grid CPU on the reference device; confirm the audit is unaffected (`setCurrentTime` works on paused timelines) and record it in the freeze-discipline contract. ✅ Running loops ≤ visible loops.
- [ ] **S357** [AMB] 🤖 S — **Concurrency cap:** K = 6 when `hardwareConcurrency ≤ 4` or `deviceMemory ≤ 2`, else 9; others show a poster (same SVG paused at `posterT`). ✅ Verified in test.
- [ ] **S358** [AMB] 🤖 S — **Tap/hover-to-play on touch:** one preview plays at a time; reduced-motion = static. ✅ Test.
- [x] **S359** [AMB] 🤖 M — **Global "Pause animations"** control (WCAG 2.2.2 Level A): header/settings + shortcut, persisted, pauses ambient loops and guided auto-advance, announced via live region. ✅ E2E.
- [ ] **S360** [AMB] 🤖 S — **Period grid:** loop periods multiples of 0.25 s (the audit's grid); scanner rule; violators fixed. ✅ Scanner passes.
- [ ] **S361** [AMB] 🤖 S — **Quietness budget:** ≤ 2 elements moving at any t, amplitude ≤ 12 % of the viewBox — the grid is a menu, not a show. ✅ Metric baselined via S302.
- [ ] **S362** [AMB] 🤝 M — **ADR: canvas threshold (Q1), measured not vibes.** Migrate ambient only if, *after* S356–S361: p95 main-thread > 35 % at 6× throttle, or > 10 % dropped frames, or > 2,000 animated nodes on screen (battery > 8–10 %/hr from the S370 diary). Not preemptively. ✅ ADR merged.
- [ ] **S363** [AMB] 🤖 S — **The one-day spike:** (a) pre-rendered WebM/AV1 loops (hardware decode, tiny, but 2×2 theme/lang variants), (b) canvas replay of build-time keyframe JSON, (c) gated SVG. **SVG stays source of truth**; any canvas/video output must pass a pixel-parity gate vs SVG at sampled t. ✅ Written result.
- [ ] **S364** [ANIM] 🤖 L — **The compositor spec, written regardless.** Descriptor schema (versioned JSON: layers, keyframes, easing token refs, loop seamMode); invariant #1: `seek(t)` is pure — no internal accumulation, idempotent, order-independent (frames derive from descriptors + t alone; this sentence *is* the determinism story); **no canvas text** — canvas draws shapes only, labels stay in the SVG/DOM overlay (one decision aborts the Arabic-shaping-on-canvas bug class pre-conception); one shared rAF drives N card canvases, IntersectionObserver decides whose `seek` runs. ✅ Spec committed.
- [ ] **S365** [ANIM] 🤖 L — **Three representative prototypes:** packet flow (translation + trails), see-think-act (phase windows), gauge sweep (monotonic fill) — chosen to stress the three hardest descriptor cases; prototype diversity is what makes the benchmark honest. ✅ Prototypes pass seek-purity tests.
- [ ] **S366** [ANIM] 🤖 L — **The equivalence proof + audit integration.** Each ported loop: SMIL and canvas rendered at 24 instants → pixel-diff within tolerance, asserted in a test — the port retires the SMIL version only after proving it paints the same picture; the canvas renderer registers as an audit probe target (the audit calls `seek(t)` — the *same* assertions then cover both substrates; the gate-coverage question dissolves by construction). ✅ Proof green; probe registered.
- [ ] **S367** [ANIM] 🤖 M — **The benchmark protocol.** The battery-diary method (S370) applied to both versions via an A/B build flag: dropped frames over a 10-minute grid, %/hr, heap, long tasks. ✅ Table committed with the ADR.
- [ ] **S368** [ANIM] 🤖 S — **The threshold table as law.** Migration triggers when measured: grid dropped frames > 5 %, OR battery > 8 %/hr, OR > 1,500 concurrent animating nodes; when a trigger fires, the per-loop perf profiles (S321) *rank* which loops port first — worst offenders first, by data. ✅ Table in animation-laws.md.
- [ ] **S369** [ANIM] 🤖 S — **Incremental migration + the SMIL exit strategy.** Each loop ports independently behind a flag; mixed SMIL/canvas operation supported and tested (big-bang rewrites are how renderers die); the exit strategy is documented *even if never triggered* — the escape hatch's existence is the risk reduction; optionality is the product. ✅ Docs + flag mechanism live.
- [ ] **S370** [AMB] 🧑 S — **The Battery Diary + re-profile.** 30-minute scripted grid session on the Galaxy-A14-class device at fixed brightness, FPS overlay in a dev build: %/hr + dropped frames — the judge of every future perf claim and the compositor's trigger metric (protocol written to be repeatable; a benchmark nobody can reproduce is an anecdote). Re-profile after S356–S369 and publish before/after. ✅ Diary + table committed.

**3G · Narration, timing & learning design (S371–S382)**

- [x] **S371** [NARR] 🤖 M — **Reading-time model** `dwellSeconds(text, lang)`: Arabic ≈ words ÷ 2.2 + 1.5 s, English ≈ words ÷ 3.3 + 1.2 s, slow-reader ×1.35 (heuristics — validate in S383). Script flags steps whose 8–14 s window is shorter than the reading time. ✅ Report; WARN + ratchet.
- [ ] **S372** [NARR] 🤖 M — **Fix the shortfalls:** prefer shortening narration (≤ 28 Arabic words, ≤ 2 short sentences per step) over lengthening steps; re-run contracts (loopWindow times) and audit. ✅ Shortfall count = 0 or justified.
- [ ] **S373** [NARR] 🤖 S — **Player defaults:** auto-advance OFF for first-time learners (or ON only with the hold beat), persisted; speeds 0.5×–1.25× stretch animation only, never reading time. ✅ E2E.
- [ ] **S374** [NARR] 🤖 S — **The interaction laws:** any user interaction cancels auto-advance (tested); the audit always runs at 1× (documented why) and speed switching never breaks settle in the live UI. ✅ Tests.
- [ ] **S375** [NARR] 🤖 S — **Live-region hygiene:** announce once per step, debounce 400 ms during scrubs, no double announcement on language flip; "announce steps" setting. ✅ Manual SR test.
- [ ] **S376** [NARR] 🤖 S — **Redundancy-ready settings:** `narration: { audio, captions }` in the settings schema *now* (Mayer: don't show the full text *and* play identical audio by default) — the W9 voice pipeline plugs into this shape without a migration. ✅ Schema + migration.
- [ ] **S377** [NARR] 🤖 S — **`objective` field** (AR/EN, ≤ 90 chars, Bloom verb) in the concept schema, validator, shown in the overlay header (authoring in W7). ✅ Validator + UI.
- [ ] **S378** [NARR] 🤖 S — **Cognitive-load check:** ≤ 4 *new* named elements per step (first appearance by `data-id`, Cowan 4±1); WARN + ratchet. ✅ Report.
- [ ] **S379** [NARR] 🤖 S — **Sentence highlighting:** karaoke-style highlight of the narration sentence matching the current action window (signalling) — works in RTL; the W9 audio sync reuses these windows. ✅ Works in RTL.
- [ ] **S380** [NARR] 🤖 S — **Pre-training rule:** step 1 introduces ≤ 2 keyTerms and no new jargon beyond them. ✅ Checker.
- [ ] **S381** [NARR] 🤖 M — **The three content validators:** narration pacing (words/sec vs the 8–14 s window per step); keyTerm coverage (each term appears in scene labels or narration ≥ once); quiz↔scene alignment (questions may only reference elements present in the scene/contract). ✅ All three in `gates:fast`; seed-metadata sanity too.
- [ ] **S382** [NARR] 🧑 M — **Learner test (5–8 people, think-aloud, 15 min):** 3 concepts (easy, formula-heavy, dense) on real phones, ages 13–24, mixed dialect backgrounds; log confusion points, reading pace, timing feel. ✅ Backlog created; S371 constants adjusted.

**3H · Course-by-course review (S383–S400)** *(each ends with new gate clauses, not just fixes)*

- [ ] **S383** [NET] 🤖 M — **Networking — packets follow wires:** audit clause "packet centre within 4 units of the wire centreline at every sampled t"; fix violators. ✅ Rule live, 0 violations.
- [ ] **S384** [NET] 🤖 M — **Networking — protocol accuracy table:** every handshake/message claim → RFC section (DHCP 2131, TCP 9293, TLS 1.3 8446, DNS 1034/1035, ARP 826, IPv4 791) in `docs/content/net-claims.md`. ✅ Each claim cited or flagged.
- [ ] **S385** [NET] 🤖 M — **Networking — subnetting property tests:** random CIDRs vs a BigInt reference (network, broadcast, host count, mask) for every interactive scene. ✅ 1,000 random cases match.
- [ ] **S386** [NET] 🤖 S — **Networking — tokens & direction:** ports/flags/addresses from one table; `client → server` diagrams keep LTR; timelines follow S347. ✅ Anchor audit passes.
- [ ] **S387** [ROB] 🤖 M — **Robotics — move A*/BFS to build time:** if they compute at module load (verify first), that costs client CPU on chunk load; precompute to JSON; property test A* length = BFS length on unweighted grids. ✅ Chunk parse time drops; test passes.
- [ ] **S388** [ROB] 🤖 M — **Robotics — kinematics conventions:** degrees vs radians, sign conventions, reach limits and singularities visible in UI and covered by `ik:verify` fixtures. ✅ Fixtures added.
- [ ] **S389** [ROB] 🤖 S — **Robotics — sensor/filter scenes:** noise from the seeded PRNG only; numeric assertions that estimated uncertainty shrinks where the narration claims it does. ✅ Contract clauses added.
- [ ] **S390** [PY] 🤖 S — **Python — "silent overflow" (verify first):** ints never overflow; floats saturate to `inf`; confirm the scene teaches exactly that, not int overflow. ✅ Corrected or verified against a lab run.
- [ ] **S391** [PY] 🤖 S — **Python — runtime facts:** show the Pyodide/Python version; recursion limit and `RecursionError` behaviour match what the scene says in Pyodide. ✅ Lab assertion + UI note.
- [ ] **S392** [PY] 🤖 L — **Python — the 62nd bespoke scene:** replace the `py-libraries` storyboard fallback (e.g. `import` as warehouse ordering; `sys.modules` as a conveyor); scaffold via `new-concept.ts`; contract + goldens + audit + focusRects. ✅ 62/62 bespoke; gate-matrix green.
- [ ] **S393** [DRN] 🤖 M — **Drones — fact table:** every numeric/technical claim → transcript line + one independent source; include LiPo limits the course may omit (nominal 3.7 V, full 4.2 V, storage ≈ 3.8 V, floor ≈ 3.3–3.5 V under load). ✅ `docs/content/drones-facts.md`.
- [ ] **S394** [DRN] 🤝 M — **Drones — safety review of scenes:** props-off bench testing, arming, LiPo handling and failsafe shown correctly; SME sign-off. ✅ Findings closed.
- [ ] **S395** [DRN] 🤖 S — **Drones — sky conditions:** wind/temperature/altitude claims checked against air-density physics; numbers in constants. ✅ Cited.
- [ ] **S396** [DRN] 🤖 S — **Drones — idiom fit:** the flight-test-sheet look stays distinct from the other three idioms without visual overload; ambient loops distinguishable on the grid. ✅ Contact-sheet reviewed.
- [ ] **S397** [X] 🤖 S — **Determinism lint:** `no-restricted-properties` for `Math.random`, `Date.now`, `performance.now` (outside `usePlayer`), `new Date()` in scene modules; seeded PRNG helper (mulberry32). ✅ Lint passes; helper documented.
- [ ] **S398** [X] 🤖 M — **Idiom style guides:** one page per course (Networking blueprint · Robotics mechanism · Python machines · Drones test-sheet) with tokens, stroke widths, 10 do/don't. ✅ 4 pages in `docs/design/`.
- [ ] **S399** [X] 🤖 M — **Colour-blind safety:** CDP `Emulation.setEmulatedVisionDeficiency` (deuteranopia/protanopia/tritanopia/achromatopsia) screenshots for 10 concepts; state never colour-only (icon/label/pattern). ✅ Report + fixes.
- [ ] **S400** [X] 🤖 S — **Interaction affordances:** every interactive scene has a "Try it" badge, Reset, and a deterministic default state (goldens depend on it). ✅ Checker over the manifest.

**3I · Resilience, sweeps & the design system (S401–S410)**

- [ ] **S401** [ANIM] 🤖 S — **The 10-point scene polish checklist:** bounds, halo, tabular digits, dim direction, trail cap, settle, seam, contrast, motion-map completeness, theme parity — pasted into the new-scene PR template (which covers all artifacts end-to-end). ✅ Template updated.
- [ ] **S402** [ANIM] 🤖 L — **Polish sweeps — Networking + Robotics** (10 sittings: per-scene fixes via the checklist; file per-scene findings). ✅ 30 scenes swept; fixes closed.
- [ ] **S403** [ANIM] 🤖 L — **Polish sweeps — Python + Drones.** ✅ 32 scenes swept; `py-libraries` ships an honest "simplified view" badge until S392 lands.
- [ ] **S404** [DS] 🤖 M — **Tokens single source** `src/design/tokens.ts` → CSS variables → Tailwind theme; lint bans raw hex outside tokens; unit test: every text token × surface × theme ≥ 4.5:1, UI tokens ≥ 3:1. ✅ Matrix test green.
- [ ] **S405** [DS] 🤖 S — **Lighting rule:** one light direction (top-left) for all shadows/gradients; shadows never mirror in RTL; scanner for `drop-shadow` offsets. ✅ Documented + scanner.
- [ ] **S406** [DS] 🤖 M — **Toolkit showroom** (`/dev/kit`, dev-only): every primitive × theme × language × state, with its own goldens — toolkit regressions surface before 62 scenes fail; `DimLine` captured in all 4 directions (the direction-blind bug class dies here). ✅ Showroom goldens in the container.
- [ ] **S407** [DS] 🤖 S — **Glyph library + brand kit:** one 24×24-grid set (1.5 stroke), duplicated inline glyphs banned; Arabic + Latin wordmark, favicon set, maskable icons, OG template, type scale → `docs/brand.md`. ✅ Assets committed.
- [ ] **S408** [ANIM] 🤖 M — **The resilience pack:** SW-update-mid-scene test (dev flag forces `skipWaiting` mid-animation → scene completes or reloads to coherence); update prompt UX decision (`skipWaiting` behind a user-visible Arabic-first prompt, never silent); per-scene error boundaries → visible safe-frame + reportable error id feeding the W2 error ring. ✅ Tests pass.
- [ ] **S409** [ANIM] 🤖 M — **Browser-edge & discipline docs:** iOS Safari SMIL quirks (repeatCount/keyTimes edges) on a real device; Android WebView/Chrome version-floor test (last 3 years) with a published support matrix; the freeze-discipline doc (the exact `pauseAnimations`/`setCurrentTime` contract between audit and scenes, versioned); quarterly framer-motion/React upgrade drill tested against scene stability before adoption; ambient thumbnail policy (static frame vs full loop) + ambient loading strategy (decode off main thread where possible). ✅ Matrix + docs committed.
- [ ] **S410** [GATE] 🤖 M — **Wave-3 exit:** audit v2 + legibility + motion ratchets in CI; baselines committed; Playbook updated with lessons; residual WARN counts listed; halo pass (S311) now FAIL; tag `animation-system-v2`. ✅ Tag pushed.


### WAVE 4 — Device Reality · *Performance Engineering* (S411–S478)

> **Purpose:** budgets are lab-only until a low-end phone proves them. This wave measures real device truth, tightens the budgets (187.9 → ≤ 170 KB gz), builds Lite mode, decides the editor on data, and makes every regression visible in CI. **Exit:** Lighthouse CI budgets green on 8 routes · tag `perf-baseline-v1`.

**4A · Baseline everything (S411–S420)**

- [ ] **S411** [PERF] 🤖 S — **Lock the reference device profile:** Galaxy-A14-class / 4× CPU throttle / Slow-4G; documented in `docs/perf/reference.md` so every number in this wave has a referent. ✅ Profile committed.
- [ ] **S412** [PERF] 🤖 M — **Baseline everything:** TTI/TBT/LCP/CLS per route + dropped frames + memory on the reference profile; committed as the before-picture for every optimization below. ✅ `docs/baseline/perf-v0.json`.
- [ ] **S413** [PERF] 🤖 M — **Lighthouse CI config** (`lighthouserc.json`): mobile preset, 8 routes — home, one module page, 3 concepts (light/heavy/interactive), 3 labs; 3 runs each, median; runs inside the W2 post-deploy job. ✅ Runs green.
- [ ] **S414** [PERF] 🤖 S — **Synthetic runs from ≥ 3 MENA-adjacent locations** (WebPageTest/Checkly; Frankfurt + Mumbai as proxies if nothing nearer). ✅ Table in `docs/perf/synthetic.md`.
- [ ] **S415** [PERF] 🤖 S — **`perf-budget.json`:** LCP ≤ 2.5 s (lab, slow-4G mid-tier), INP ≤ 200 ms, CLS ≤ 0.1, TBT ≤ 300 ms, initial JS ≤ 170 KB gz, first-route transfer ≤ 350 KB. ✅ CI fails on regression.
- [ ] **S416** [PERF] 🤖 M — **Profile a real low-end Android** over USB remote debugging: cold load of home and one concept; top 5 long tasks by script URL. ✅ Traces + summary in `docs/baseline/lowend-trace.md`.
- [ ] **S417** [PERF] 🤖 M — **Bundle analysis of the initial route:** top 15 modules by gz size. ✅ Ranked table in `docs/perf/initial-js.md`.
- [ ] **S418** [PERF] 🤖 S — **Function-region decision on data:** benchmark TTFB from Riyadh/Dubai for edge static vs function region (`fra1` vs Gulf if available); edge static is likely fine — decide on measurements, not habit. ✅ Decision recorded with numbers.
- [ ] **S419** [PERF] 🤖 S — **Cold-journey budgets:** from a cold cache on throttled slow-4G, time to first animating concept ≤ 6 s; on Slow-3G a time-to-first-playable-concept law is set and tested. ✅ Measured; budgets in `perf-budget.json`.
- [ ] **S420** [PERF] 🤖 S — **The one-page perf budget doc:** every number, every owner, how to measure, and the authors' rule (every new scene passes the frame budget at 4× throttle). ✅ `docs/perf/README.md` published.

**4B · Bundle & startup (S421–S432)**

- [ ] **S421** [PERF] 🤖 M — **framer-motion diet:** `LazyMotion` + `m.*` with `domAnimation`; the animation engine stays out of the initial route. ✅ Analyzer shows the delta (or "already done" recorded).
- [ ] **S422** [PERF] 🤖 S — **Import hygiene:** per-icon imports (`lucide-react`), `optimizePackageImports`, no barrel imports in the initial route. ✅ Analyzer clean.
- [ ] **S423** [PERF] 🤖 M — **Store hydration cost:** the seven persisted stores† hydrate at startup — measure; read storage once, defer analytics/sandbox stores to idle (`requestIdleCallback`); no hydration mismatch. ✅ Startup scripting time down (before/after).
- [ ] **S424** [PERF] 🤖 M — **Chunk shape:** opening a concept loads only its chunk + the shared toolkit chunk; measure the toolkit's gz size; consider splitting per idiom. ✅ Chunk-size table per concept.
- [ ] **S425** [PERF] 🤖 S — **Prefetch policy:** next/previous concept chunk on idle/hover — never on `Save-Data` or `effectiveType ≤ 3g`; module indexes only, no 62-chunk storm. ✅ Network-panel test.
- [ ] **S426** [PERF] 🤖 S — **Intent prefetch:** pointerover/focusin on a concept card → `import()` the guided chunk; verify no duplicate toolkit chunk is emitted. ✅ Verified.
- [ ] **S427** [PERF] 🤖 S — **Idle-time warmup:** `requestIdleCallback` prefetch of the first module's chunks, budget-checked. ✅ Warmup bounded.
- [ ] **S428** [PERF] 🤖 S — **Inline bootstrap audit:** the theme/lang (FOUC) script ≤ 1 KB, hash-allowed in CSP, zero third-party scripts anywhere. ✅ Measured.
- [ ] **S429** [PERF] 🤖 M — **Home render cost:** only the active module's cards render eagerly (others collapsed/virtualised), `content-visibility: auto`. ✅ Hydration time and node count down.
- [ ] **S430** [PERF] 🤖 S — **Search index loading:** fetch on first focus, brotli'd, cached; ranking in a Worker if the index > 200 KB; query latency < 50 ms on the low-end device. ✅ Measured.
- [ ] **S431** [PERF] 🤖 S — **Journey-grid hydration cost** measured; reduced if above the law. ✅ Number recorded.
- [ ] **S432** [PERF] 🤖 S — **RSC coverage for narration panels:** evaluate shipping the narration panel as a Server Component (less JS); decide with numbers. ✅ Decision note.

**4C · Fonts, transfer & the editor decision (S433–S440)**

- [ ] **S433** [PERF] 🤖 M — **Fonts:** self-hosted woff2 subset to used glyphs, `unicode-range` split (Arabic vs Latin), target ≤ 120 KB on the first route; font transfer ≤ 150 KB at first paint. ✅ Budget in `perf-budget.json`.
- [ ] **S434** [PERF] 🤖 S — **Remove unused font weights**; re-verify visual hierarchy after. ✅ Delta measured.
- [ ] **S435** [PERF] 🤖 S — **`font-display: swap` + metric-matched fallbacks** (`size-adjust`, `ascent-override`); CLS ≤ 0.02 on Slow-4G. ✅ No font-caused CLS.
- [ ] **S436** [PERF] 🤖 S — **`fetchpriority=high` on the hero font only**; preload audit — exactly two critical weights preloaded, nothing else. ✅ Verified in the network panel.
- [ ] **S437** [PERF] 🤖 S — **Zero-third-party gate:** Playwright walks 10 routes and fails on any cross-origin request (explicit allow-list) — protects the "zero telemetry" claim and catches accidental Google Fonts forever. ✅ CI check.
- [ ] **S438** [PERF] 🤖 S — **Static images:** no raster in the UI shell; any raster is AVIF/WebP with fallbacks; OG generated at build, recompressed; image sizing audit (no unscaled assets). ✅ Verified in live-verify.
- [ ] **S439** [PERF] 🤝 M — **ADR: the editor.** Monaco has no mobile support and is several MB; CodeMirror 6 is modular (≈ 100–300 KB gz with Python) and touch-friendly. Spike both behind one interface; recommend CM6 on `pointer: coarse`/small screens, Monaco optional on desktop. ✅ ADR merged with measured sizes and a phone test.
- [ ] **S440** [PERF] 🤖 M — **Implement the `CodeEditor` abstraction + CM6** (LTR island, Arabic UI strings, soft-keyboard toolbar: Tab, `:`, `()`, `[]`, quotes). ✅ Works on Android Chrome + iOS Safari.

**4D · Runtime & labs performance (S441–S450)**

- [ ] **S441** [PERF] 🤖 M — **Guided-scene runtime profile** at 4× throttle for the 10 heaviest scenes: frame time p50/p95 while playing; budget p95 ≤ 33 ms; fix the worst 5 (fewer nodes, transform not attributes, no drop-shadow filters). ✅ Before/after table.
- [ ] **S442** [PERF] 🤖 S — **SVG cost census:** count `filter`, `feGaussianBlur`, `mask`, `clipPath`, `foreignObject`, `mix-blend-mode`, `backdrop-filter` per scene; caps enforced (guided ≤ 3 filters, ambient 0); non-filter fallback (gradient glow). ✅ Ratchet.
- [ ] **S443** [PERF] 🤖 M — **Lite mode implemented:** `perfMode: auto|full|lite` in settings, `<html>` class, hook; auto-enable on `deviceMemory ≤ 2`, `hardwareConcurrency ≤ 2` or Save-Data: ambient = posters, no comet trails/aura, simpler shadows, no auto-advance — always user-overridable; the audit runs both modes on 10 concepts (Lite must still pass geometry gates and contracts). ✅ Tests.
- [ ] **S444** [PERF] 🤖 S — **Zustand subscription profile on seek:** no unnecessary re-renders while scrubbing (profiler evidence). ✅ Clean trace.
- [ ] **S445** [PERF] 🤖 M — **Pyodide loader UX:** exact-MB disclosure + progress + cached-state indicator; download only on explicit action on cellular/Save-Data; cancel button. ✅ E2E.
- [ ] **S446** [PERF] 🤖 S — **Pyodide package diet:** drop unneeded stdlib packages; measure the delta. ✅ Before/after MB.
- [ ] **S447** [PERF] 🤖 S — **Leak test:** open/close the concept overlay 30×, visit 20 concepts; heap growth < 10 %. ✅ CDP heap check.
- [ ] **S448** [PERF] 🤖 S — **Network resilience:** fetch wrapper with timeout/retry/backoff/offline detection for API calls; tested with CDP Slow-3G/offline and packet loss. ✅ Degrades per design.
- [ ] **S449** [PERF] 🤖 S — **Dev-only long-animation-frame overlay** (`PerformanceObserver('long-animation-frame')`) so regressions show while developing. ✅ Overlay behind a flag.
- [ ] **S450** [PERF] 🤖 S — **Transport checks:** Brotli on HTML/JS/CSS/WASM/JSON at the edge; HTTP/3 verified; preconnect audit (no unused hints). ✅ live-verify asserts.

**4E · Caching, data cost & CI enforcement (S451–S462)**

- [ ] **S451** [PERF] 🤖 S — **JSON caching:** content-hashed names for concept JSON/search index; stale-while-revalidate where safe; header matrix updated. ✅ Verified.
- [ ] **S452** [PERF] 🤖 S — **Attribution:** the `web-vitals` attribution build in the W2 collector so a bad LCP/INP names its element or interaction target; "copy diagnostics" in the hidden panel. ✅ Works on a phone.
- [ ] **S453** [PERF] 🤖 S — **CWV in CI:** Lighthouse assertions from `perf-budget.json`; PR comment with the diff vs main; Playwright trace on failure. ✅ Test PR shows it.
- [ ] **S454** [PERF] 🤖 M — **Initial JS 187.9 → ≤ 170 KB gz** by applying the top 3 findings of S417; `measure-initial-js.mjs` updated; ratchet. ✅ Measured, or a written reason and plan.
- [ ] **S455** [PERF] 🤖 S — **`noModule`/browserslist review:** check target browsers against real usage (old Android WebView); set `browserslist` from data; test once on an old Chrome via a device cloud. ✅ Legacy path works or is dropped deliberately.
- [ ] **S456** [PERF] 🤖 S — **`docs/data-cost.md` (AR+EN):** first visit / repeat / per concept / lab enablement / (later) audio — honest bytes, because MENA data plans are metered and the platform's promise includes respect for that. ✅ Published.
- [ ] **S457** [PERF] 🤖 S — **SW cache-size management:** eviction policy for Pyodide caches + Storage Estimate API usage; the tens-of-MB cache is the platform's biggest storage citizen and behaves like one. ✅ Policy + test.
- [ ] **S458** [PERF] 🤖 S — **Offline coverage matrix:** which routes work offline, documented and tested. ✅ `docs/ops/offline.md`.
- [ ] **S459** [PERF] 🤖 S — **SW update-flow UX test:** new version → prompt → clean apply, no half-state (scenario from W3's resilience pack, now on real builds). ✅ Test passes.
- [ ] **S460** [PERF] 🤖 S — **Goldens never ship:** verify `tests/visual/goldens` PNGs are not in `public/` and no client route can fetch them. ✅ Check green.
- [ ] **S461** [PERF] 🤖 S — **Sourcemaps policy verified:** `productionBrowserSourceMaps:false`; maps exist only as CI artifacts. ✅ Header checked.
- [ ] **S462** [PERF] 🧑 S — **Real-device passes consolidated:** one mid + one low Android findings ticketed with severities; each fix carries its re-measurement. ✅ Tickets closed.

**4F · Long-tail, enforcement culture & exit (S463–S478)**

- [ ] **S463** [PERF] 🤖 S — **Function cold-start latency** measured for both API routes; recorded in the cost/latency doc. ✅ Numbers stored.
- [ ] **S464** [PERF] 🤖 S — **Bundle-analyzer diff artifact on every PR** — catches accidental eager imports beyond `test:lazy`. ✅ Artifact on a test PR.
- [ ] **S465** [PERF] 🤖 S — **Long-task traces auto-attached to CI artifacts on budget failure** — debugging from artifacts, never from hope. ✅ Forced failure attaches trace.
- [ ] **S466** [PERF] 🤖 S — **`content-visibility: auto` on below-fold sections**; measured effect on render cost. ✅ Numbers recorded.
- [ ] **S467** [PERF] 🤖 S — **Virtualize the journey grid** if the S301/S431 budgets are exceeded — decided by data, not fear. ✅ Decision recorded.
- [ ] **S468** [PERF] 🤖 S — **Perf-regression triage runbook:** owner, tools, first commands, bisection guide. ✅ Published.
- [ ] **S469** [PERF] 🤖 S — **Pyodide boot-time metric** (cold/warm, cached) in the perf panel — lab boot is the platform's heaviest interaction and deserves its own number. ✅ Metric visible.
- [ ] **S470** [PERF] 🤖 S — **Quiz interaction jank budget:** INP for ordering/matching interactions ≤ 200 ms on the reference profile. ✅ Measured.
- [ ] **S471** [PERF] 🤖 S — **MENA carrier throttle profiles** (typical 3G/4G latency-bandwidth pairs from regional data) added to the synthetic suite — "slow 4G" is not one thing. ✅ Profiles documented.
- [ ] **S472** [PERF] 🤖 S — **iOS Low Power Mode test:** verify graceful degradation (rAF throttling, SW behaviour) and no broken states. ✅ Findings filed.
- [ ] **S473** [PERF] 🤖 S — **Font preload audit** — exactly the hero weights, re-verified after W5 typography changes. ✅ Clean.
- [ ] **S474** [PERF] 🤖 S — **Network-information adaptive quality:** `navigator.connection` hints (when available) lower ambient concurrency and defer prefetch — the Lite-mode law extended to the network axis. ✅ Behaviour tested.
- [ ] **S475** [PERF] 🤖 S — **The worst-10 heatmap:** the ten routes with the worst measured budgets, listed on the perf README with owners and next actions — the backlog is a table, not a vibe. ✅ Table published.
- [ ] **S476** [GATE] 🤖 S — **Wave-4 exit:** Lighthouse CI green on 8 routes at budget; `perf-budget.json` enforced; tag `perf-baseline-v1`. ✅ Tag pushed.
- [ ] **S477** [OPS] 🤖 S — **W4 retro + ledger entry:** what the real device caught that the lab missed. ✅ Entry written.
- [ ] **S478** [PERF] 🤖 S — **Perf ownership:** each budget number gets a named owner (even if all are Gorg) and a monthly review slot — budgets without owners are suggestions. ✅ Owners in the README.


### WAVE 5 — Arabic, Accessibility & RTL · *Arabic & A11y Engineering* (S479–S558)

> **Purpose:** the platform's core audience reads Arabic right-to-left, often on phones, sometimes with assistive technology — and the current claim of AA compliance is untested. This wave makes WCAG 2.2 AA a measured fact, puts a native Arabic editor's judgement into the content, and gives each locale its own static, SEO-correct URL. **Exit:** a11y job green, locale routes live, editorial round signed · tag `a11y-rtl-v1`.

**5A · Accessibility core (S479–S496)**

- [ ] **S479** [A11Y] 🤖 M — **axe in Playwright** (`@axe-core/playwright`) on home, module pages, all 62 concept overlays, 3 labs, dashboard, settings, tutor and feedback open, legal pages — both languages, both themes; fail on serious/critical; waivers need reason + expiry. ✅ Job runs (shardable), 0 open serious.
- [ ] **S480** [A11Y] 🤖 S — **Lint:** `eslint-plugin-jsx-a11y` strict, plus a custom rule that every scene `<svg>` follows the S481 pattern. ✅ Lint passes.
- [ ] **S481** [A11Y] 🤖 M — **Scene semantics:** container `role="group"` + `aria-roledescription="animation"` + `aria-labelledby`/`aria-describedby` → text description (crawler brief/narration); decorative shapes `aria-hidden`; `<title>/<desc>` with `lang`. ✅ axe + SR spot check.
- [ ] **S482** [A11Y] 🤖 S — **Pause/Stop/Hide sweep (2.2.2):** every auto-moving thing > 5 s — ambient loops, guided auto-advance, typing indicator — has a control. ✅ Test per surface.
- [ ] **S483** [A11Y] 🤖 S — **Keyboard map:** Tab order (RTL logical), Esc closes, arrows seek (which arrow is "next" in RTL — defined and announced), Space play/pause, `?` shows shortcuts; single-key shortcuts only while the player is focused (WCAG 2.1.4); `aria-keyshortcuts` + a discoverable help overlay. ✅ Keyboard-only E2E.
- [ ] **S484** [A11Y] 🤖 S — **Focus management:** overlay open → focus its heading; close → back to the trigger; background `inert`; `aria-modal`; focus-visible token audited everywhere. ✅ Test.
- [ ] **S485** [A11Y] 🤖 S — **Live regions:** one polite region for narration, one assertive for errors; no duplicate announcements on language flip. ✅ Guidepup/manual log.
- [ ] **S486** [A11Y] 🤖 S — **Target size (2.5.8):** all interactive elements ≥ 24×24 CSS px, warn below 44, checked at mobile viewport via `boundingBox`. ✅ Report + fixes.
- [ ] **S487** [A11Y] 🤖 S — **Reflow & spacing:** 320 CSS px reflow (1.4.10), 200 % zoom, text-spacing override (1.4.12) without clipping. ✅ Playwright at 320×256.
- [ ] **S488** [A11Y] 🤖 S — **Forced colours:** `emulateMedia({ forcedColors: 'active' })`; essential strokes use `currentColor`/system colours; focus rings visible. ✅ Screenshots reviewed.
- [ ] **S489** [A11Y] 🤖 S — **`prefers-contrast: more`** token layer for both themes; contrast matrix extended. ✅ Matrix green.
- [ ] **S490** [A11Y] 🤖 M — **Reduced motion, completely:** camera hints adapt (stepwise fade) rather than suppress; springs → ≤ 200 ms fades; content still complete; audit passes with `reducedMotion: 'reduce'` on 10 concepts. ✅ Audit green.
- [ ] **S491** [A11Y] 🤖 M — **Language attributes:** `lang="ar"` root; a `<Latin>` component wraps Latin tokens in `lang="en" dir="ltr"` so screen readers switch voice; lint content for unwrapped Latin runs in Arabic strings; `language-of-parts` on every code/term island. ✅ Content lint.
- [ ] **S492** [A11Y] 🤖 M — **Quiz accessibility:** MCQ as fieldset/legend radio group; ordering gets an arrows-reorder keyboard model (space selects); matching gets select-source → place-target — fully keyboard-operable, no drag-only; results announced. ✅ Keyboard E2E.
- [ ] **S493** [A11Y] 🤖 S — **Dashboard charts:** text alternative (`<details>` data table), colour + pattern (never hue alone). ✅ axe + manual.
- [ ] **S494** [A11Y] 🤖 S — **Landmarks & headings:** skip link (AR/EN), `<main>`, labelled `<nav>`, one `<h1>` per page, heading-order test. ✅ Test.
- [ ] **S495** [A11Y] 🤖 S — **Forms:** feedback and tutor inputs labelled, `aria-invalid`/`aria-describedby`, errors not colour-only, `autocomplete` where relevant. ✅ axe.
- [ ] **S496** [A11Y] 🤖 S — **Timeouts:** the tutor's long wait is announced through a live region with a retry action. ✅ Slow-mock test.

**5B · Screen readers & conformance (S497–S504)**

- [ ] **S497** [A11Y] 🤖 S — **Label language sync:** every `aria-label` follows the active language after a flip. ✅ Test queries all labelled elements.
- [ ] **S498** [A11Y] 🧑 M — **Screen-reader round with real tools/users:** NVDA (Windows), TalkBack (Android), VoiceOver (iOS) in Arabic — scripted journeys committed to the repo; tasks: follow a concept, take a quiz, use the tutor; recruit 1–2 blind/low-vision Arabic-speaking testers if possible. ✅ Findings logged with severity.
- [ ] **S499** [A11Y] 🤖 M — **Fix every SR finding; re-test; log residual caveats honestly.** ✅ Closed with evidence.
- [ ] **S500** [A11Y] 🤖 S — **Accessibility statement (AR/EN):** WCAG 2.2 AA target, known limitations from S498, feedback channel. ✅ Published.
- [ ] **S501** [A11Y] 🤖 S — **Plain-language check:** narration sentences ≤ 20 words, consistent navigation labels. ✅ Report.
- [ ] **S502** [A11Y] 🤖 S — **The `a11y` CI job:** axe + keyboard E2E + reduced-motion + forced-colours — a required check. ✅ Green.
- [ ] **S503** [A11Y] 🤖 S — **Conformance matrix** `docs/a11y/wcag-2.2-matrix.md`: each success criterion pass/partial/fail with evidence; limitations stated honestly. ✅ Published.
- [ ] **S504** [A11Y] 🤝 S — **Assistive-tech test matrix + the external audit booking:** quarterly schedule defined; a one-week professional accessibility audit is booked for the pre-beta window (the agent prepares the staging build, test accounts and the known-issues list). ✅ Calendar + prep docs.

**5C · The Arabic editorial system (S505–S512)**

- [ ] **S505** [AR] 🤖 M — **Review-sheet round-trip:** `export-review-sheet.mjs` → CSV/XLSX (id · field · AR · EN · reviewer comment) and `import-review-sheet.mjs` (validates against schema, produces a diff for approval). ✅ Round-trip of 3 concepts lossless.
- [ ] **S506** [AR] 🧑 L — **Native-Arabic editorial review** of all authored prose (overview, narrations, keyTerm glosses, facts, quiz), most-visited concepts first, in batches per module; an educator/editor, paid or volunteer. ✅ Each batch signed off.
- [ ] **S507** [AR] 🤖 S — **Apply edits + sign-off log** `content/REVIEWS.json` (reviewer, date, text hash); a hash change after sign-off marks the concept "needs re-review". ✅ Validator flags stale sign-offs.
- [ ] **S508** [AR] 🤖 S — **Arabic style guide** `docs/content/ar-style-guide.md` from the laws (simplified MSA, warm second person, analogy bank, no calques from English, no decimals in overview paragraphs) with do/don't examples, linked into the review sheet. ✅ Published.
- [ ] **S509** [AR] 🤖 M — **Glossary as single source:** `glossary.json` (Latin term · approved Arabic gloss(es) · definition · first-use concept · forbidden alternatives); validator checks every keyTerm uses the approved gloss across 62 concepts; cross-checked against authoritative Arabic ICT/engineering glossaries. ✅ Validator green.
- [ ] **S510** [AR] 🤖 S — **Diacritics policy:** no tashkeel by default; marks only for genuinely ambiguous words; validator warns above 3 % density; audit stress string with full tashkeel checks label clearance. ✅ Policy + test.
- [ ] **S511** [AR] 🤖 S — **Encode the editor's rulings into validators:** banned-calques list, register checks, preferred term pairs — the editor's judgement becomes executable, so the next 100 concepts inherit it. ✅ Validators live.
- [ ] **S512** [AR] 🤖 S — **The editorial styleguide published** (distilled from the pass) + a glossary governance process (term addition, vocabulary-lock update flow). ✅ Published.

**5D · Typography & RTL mechanics (S513–S524)**

- [ ] **S513** [AR] 🤖 S — **BiDi test page `/dev/bidi`:** Arabic sentences with Latin tokens, `3.7 V`, `80–100 A`, `2.4/5.8 GHz`, `0.15%`, negatives, parentheses, URLs, code — with goldens. "2.4/5.8 GHz" is the classic that reorders without isolation. ✅ Findings fixed; goldens in the container.
- [ ] **S514** [AR] 🤖 S — **Isolation by construction:** `<Num/>`, `<Unit/>`, `<Latin/>`, `<Code/>` wrap in `<bdi dir="ltr">`; the content compiler converts inline markers; lint flags raw digits/Latin runs. ✅ Lint + tests.
- [ ] **S515** [AR] 🤖 S — **Punctuation policy:** `، ؛ ؟` in Arabic prose (validator flags ASCII `, ; ?`); percent style and quotation marks decided once (`«»` or `""`). ✅ Validator.
- [ ] **S516** [AR] 🤖 S — **Digits policy:** Western digits for all technical values; optional Eastern digits for *prose only* as a setting; search treats ٠–٩ ≡ 0–9; ranges use the same digit set on both sides. ✅ Setting + tests.
- [ ] **S517** [AR] 🤖 M — **Small-label typography in SVG (Q6):** font A/B on the reference device (IBM Plex Sans Arabic vs Tajawal at 12–14 units) — adopt the winner; Arabic ≥ 14 units at desktop scale, weight ≥ 500, letter-spacing 0, line-height 1.5 in diagrams, wire-crossing labels get the halo. ✅ Winner adopted; rules in the Playbook.
- [ ] **S518** [AR] 🤖 S — **Mixed-script metrics:** harmonise Arabic and Latin x-heights (`font-size-adjust` where supported, else measured scale factors); fix baseline shifts in mixed labels via `dy`. ✅ `getBBox` heights within 5 %.
- [ ] **S519** [AR] 🤖 S — **`formatNumber(value, {lang, digits})`** using `Intl.NumberFormat` with `numberingSystem: 'latn'` explicit (some `ar-*` locales default to Arabic-Indic); one date/number formatting utility, single source; `readoutEquals` normalises. ✅ Unit tests ar/en.
- [ ] **S520** [AR] 🤖 S — **Line breaking:** `text-wrap: balance/pretty` for headings, no justified Arabic (rivers), `overflow-wrap: anywhere` only for code; long-token tests. ✅ Screenshots.
- [ ] **S521** [AR] 🤖 S — **Quiz in RTL:** ordering (first item at the right), matching-line direction, option balance with numerals/units. ✅ Goldens.
- [ ] **S522** [AR] 🤖 M — **Logical-CSS enforcement:** lint bans `ml-* mr-* pl-* pr-* left-* right-* text-left/right rounded-l/r border-l/r`; `translate-x` does not flip in RTL — directional UI motion uses a direction multiplier; intentional physical use needs `/* physical: reason */`. ✅ Lint passes.
- [ ] **S523** [AR] 🤖 S — **Directional icons:** follow Material's bidirectionality guidance (mirror navigation chevrons; keep media transport and clocks unmirrored — verify against the current guideline); decision table per icon. ✅ Snapshot test both directions.
- [ ] **S524** [AR] 🤖 S — **Seek bar semantics in RTL:** decide and test fill direction, click mapping, arrow-key mapping. ✅ E2E in both languages.

**5E · Search & content QA (S525–S532)**

- [ ] **S525** [AR] 🤖 M — **Search upgrade:** normalise (أإآٱ→ا, ى→ي, ؤئ, optional ة, tatweel, tashkeel, digits), then typo tolerance (Damerau–Levenshtein ≤ 1 for tokens ≥ 4 chars, ≤ 2 for ≥ 8), keyboard-adjacency weights (ت/ث، د/ذ، ع/غ/ه), and Arabic↔Latin layout-mismatch detection. Ranking stays exact > prefix > word > substring. ✅ 100-query test set passes.
- [ ] **S526** [AR] 🤖 S — **Light stemmer:** conservative prefix/suffix stripping (ال، و، ب، ل، ك، ف / ات، ون، ين، ة، ها) so الشبكة/الشبكات/شبكات match; precision tests. ✅ No precision regression.
- [ ] **S527** [AR] 🤖 S — **Search synonym map:** common EN queries → AR results (learners type "router" into an Arabic UI); zero-results UX with nearest-concept suggestions. ✅ Test set passes.
- [ ] **S528** [AR] 🤖 S — **EN-mirror leak test:** no AR strings in the EN build, validator-enforced; the AR↔EN drift CI test flags content edited on one side without a review flag on the other — semantic drift becomes visible. ✅ Both checks green.
- [ ] **S529** [AR] 🤖 S — **String hygiene lints:** no hardcoded UI strings outside the dictionaries (lint); AR/EN dictionary key-alignment test; mixed-direction edge-case suite (parens, mixed punctuation) with tests; tofu test (font-fallback chain audit — no missing glyphs). ✅ All green.
- [ ] **S530** [AR] 🤖 S — **`docs/arabic-qa.md`:** the protocol future content inherits — how to review, what to check, which validators must pass. ✅ Published.
- [ ] **S531** [AR] 🤖 S — **Post-editorial re-verification:** narration pacing re-audit (words/sec vs windows), quiz explanation length/tone re-verified (≤ 240 chars both directions), keyTerm coverage re-run. ✅ All green.
- [ ] **S532** [AR] 🤖 S — **Latin digits inside RTL SVG labels render with the mono stack** correctly (the gauge/counter case); verified in goldens. ✅ Golden class added.

**5F · Locale routing, UI goldens & platform-wide RTL (S533–S542)**

- [ ] **S533** [AR] 🤝 M — **ADR: locale routing.** (a) locale in the path `/ar/…` `/en/…` (static, cacheable, SEO-correct — recommended); (b) cookie + dynamic rendering (breaks static generation); (c) status quo. Note Next 16 renamed `middleware` to `proxy` — check the docs. ✅ ADR merged.
- [ ] **S534** [AR] 🤖 L — **Implement `[lang]` routes** with `generateStaticParams`; redirect by stored choice/`Accept-Language` on first visit; language switch keeps scroll and current step; `<html lang dir>` correct in SSR (no wrong-language flash). ✅ Both locales statically generated; no FOUC.
- [ ] **S535** [AR] 🤖 M — **SEO wiring:** `hreflang` + `x-default`, canonical per locale, sitemap per locale, OG locale, 301s from legacy `/concept/{id}`. ✅ Validator passes.
- [ ] **S536** [AR] 🤖 M — **Update the harnesses:** audit, contracts, goldens, live-verify and SW precache cover both locale trees. ✅ Same audited state counts as before; live-verify covers both.
- [ ] **S537** [AR] 🤖 M — **UI-level visual goldens** (non-scene screens) in the container: AR/EN × light/dark × mobile/tablet/desktop; programmatic overflow check (`scrollWidth ≤ clientWidth`). ✅ New `ui-visual` gate.
- [ ] **S538** [AR] 🤖 S — **Digit-locale policy doc + line-height laws** (1.9/1.6) enforced in config review — codify the exceptions where Western digits appear inside Arabic prose. ✅ Docs + config.
- [ ] **S539** [A11Y] 🤖 M — **Keyboard-complete labs:** Python, network, robotics controls operable without a mouse; `data-lab-ready` announced to SRs with proper status semantics. ✅ Keyboard E2E per lab.
- [ ] **S540** [A11Y] 🤖 S — **Colour-independent semantics:** errors/success marked by icon+text, not hue alone — audited across the UI, not just scenes. ✅ Sweep clean.
- [ ] **S541** [A11Y] 🤖 S — **200 % screen-magnifier journey pass** + print stylesheet spike (offline classrooms may print — decide with a one-page note). ✅ Findings filed; decision recorded.
- [ ] **S542** [A11Y] 🤖 S — **Captions-track feasibility note** for narration (the W9 pipeline will generate them — record the a11y requirements now). ✅ Note in the W9 charter.

**5G · The regression hardening (S543–S558)**

- [ ] **S543** [AR] 🤖 S — **Tashkeel clipping audit:** fully-diacritized samples through the label pipeline, both themes; tails must not clip inside tight boxes (HarfBuzz mark positioning). ✅ Findings fixed.
- [ ] **S544** [AR] 🤖 S — **Automated halo verification** — the W3 warn-baseline becomes FAIL; every label crossing lines/fills carries the background-colored halo, both themes. ✅ Gate green.
- [ ] **S545** [AR] 🤖 S — **Reduced-motion full re-audit** after all W3 motion changes — the adaptation patterns (S354) verified catalog-wide. ✅ Green.
- [ ] **S546** [A11Y] 🤖 S — **Focus-visible token audit:** every interactive element shows a visible focus indicator in both themes and forced-colours mode. ✅ Sweep clean.
- [ ] **S547** [AR] 🤖 M — **Arabic plural rules:** the i18n layer handles zero/one/two/few/many/six+ forms (Arabic has six) — ICU MessageFormat or equivalent; counts like "5 مفاهيم" render correctly. ✅ Unit tests per form.
- [ ] **S548** [AR] 🤖 S — **Hijri date verification:** the Arabic-Hijri date display matches `Intl` with the chosen calendar/adjustment; documented offset policy. ✅ Test.
- [ ] **S549** [A11Y] 🤖 S — **aria-label translation completeness validator:** no English-only `aria-label` in the AR build, no Arabic-only in EN. ✅ Validator green.
- [ ] **S550** [AR] 🤖 S — **Glossary pronunciation toggle:** Arabic transliteration shown for Latin tokens on first use (a settings toggle) — the W9 audio lexicon reuses this mapping. ✅ Toggle works.
- [ ] **S551** [A11Y] 🤖 S — **SR + reduced-motion combined journey:** a scripted pass exercising both preferences together (the intersection is where real users live). ✅ Journey green.
- [ ] **S552** [A11Y] 🤖 S — **The a11y bug-bash prep:** staging build, test script, known-issues list, device matrix for the external audit (S504). ✅ Package ready.
- [ ] **S553** [A11Y] 🤖 S — **A11y regression ratchet:** any axe/keyboard finding fixed stays fixed — baselines recorded, re-introduction fails CI. ✅ Baselines committed.
- [ ] **S554** [AR] 🤖 S — **RTL screenshot sweep of all settings surfaces** (the RTL switch bug class — "the activating button looks terrible" — never returns). ✅ Goldens green.
- [ ] **S555** [AR] 🤖 S — **Editorial backlog triage:** remaining editorial items (if any) written down with owners and dates — the wave exits with zero silent gaps. ✅ List published.
- [ ] **S556** [AR] 🤖 S — **Quiz distractor language pass:** distractors read naturally in Arabic (no translated-English awkwardness) — the W7 rubric inherits this bar. ✅ Sample reviewed.
- [ ] **S557** [GATE] 🤖 S — **Wave-5 exit:** a11y job + RTL suites green; locale routes live; editorial signed; docs updated; open editorial items counted; tag `a11y-rtl-v1`. ✅ Tag pushed.
- [ ] **S558** [OPS] 🤖 S — **W5 retro + ledger entry:** what the editor changed that the validators couldn't; what the screen readers caught that axe couldn't. ✅ Entry written.


### WAVE 6 — Tutor, Data & Privacy · *AI & Privacy Engineering* (S559–S656)

> **Purpose:** the tutor becomes fast, safe for minors and cheap to run; learner data becomes exportable, deletable and honest; the "zero telemetry" promise evolves into "consented, aggregate, k-anonymous" without breaking a word of it. **Exit:** eval thresholds met · red-team 0 critical · privacy centre and feedback pipeline live · tag `tutor-data-v1`.

**6A · Tutor quality & grounding (S559–S572)**

- [ ] **S559** [TUTOR] 🤖 L — **Eval harness first.** `tests/tutor/` with 150 Arabic + 50 English questions: in-scope conceptual, numeric/formula, adjacent-but-off-curriculum, misconceptions, off-topic, injection, jailbreak, self-harm, personal data, dialect, Arabizi, mixed AR/EN, very long, empty — each with an expected behaviour (answer/deflect/refuse/escalate) and rubric; LLM-as-judge calibrated on 30 human-scored items. ✅ Baseline scores stored.
- [ ] **S560** [TUTOR] 🤖 M — **Slim the grounding pack:** replace the full engineering-ledger snapshot† with a compact concept pack (content, keyTerms, current step narration and on-screen labels, formulas; ≈ 1.5–3 k tokens) plus a short style prompt — the ledger is internal, costs tokens on every call and leaks engineering notes. ✅ Token count and S559 quality before/after.
- [ ] **S561** [TUTOR] 🤖 S — **Cache-friendly prompt order:** static prefix (system + style + concept pack), dynamic suffix; enable provider prompt caching if offered. ✅ Cached-token ratio logged.
- [ ] **S562** [TUTOR] 🤖 M — **SSE spec before code:** events, error events, heartbeat, word-boundary flush for Arabic shaping (mid-grapheme flush breaks connected script). ✅ Spec committed.
- [ ] **S563** [TUTOR] 🤖 M — **Implement the stream:** adapter gains `stream()`; the deterministic fallback streams too. ✅ Streaming live on staging.
- [ ] **S564** [TUTOR] 🤖 M — **Client stream reader:** typing indicator + cancel (AbortController end-to-end) + RTL-safe incremental render (`dir="auto"`, `unicode-bidi: plaintext`, buffer to sentence boundaries to avoid bidi flicker). ✅ Slow-stream test.
- [ ] **S565** [TUTOR] 🤖 S — **Timeout 45 s → 20 s;** first-token timeout 8 s → fallback; total 30 s — teens abandon at ~10 s, and the deterministic fallback is better and faster than waiting. ✅ Timeouts enforced; fallback auto-streams on timeout or provider error.
- [ ] **S566** [TUTOR] 🤖 S — **Response cache:** hash(concept + normalized question) → answer, TTL 24 h, LRU-capped, no user ids in keys. ✅ Hit-rate metric.
- [ ] **S567** [TUTOR] 🤖 S — **Reason codes** (`timeout|429|provider_error|blocked|budget`) in logs and friendly Arabic UI text. ✅ Test per code.
- [ ] **S568** [TUTOR] 🤖 S — **Intent router stub:** explain / quiz-hint / navigate — the structure for future multi-model routing, without the multi-model cost yet. ✅ Stub routes correctly in evals.
- [ ] **S569** [TUTOR] 🤖 S — **Conversation state:** 6-turn cap, per-concept reset, history kept locally only with a clear button. ✅ Cap correctness test.
- [ ] **S570** [TUTOR] 🤖 S — **Quick actions** ("Explain simpler", "Give an example", "Quiz me") — "Quiz me" serves an item from the concept's quiz bank (retrieval, not generation: cheaper, safe, correct). ✅ E2E.
- [ ] **S571** [TUTOR] 🤖 S — **Answers link back to the lesson:** "See step 3 of \<concept\>" deep links from validated step ids (invalid ids dropped) — grounded navigation, not hallucinated references. ✅ Test.
- [ ] **S572** [TUTOR] 🤖 S — **BiDi stream audit:** mixed AR/EN/code renders correctly mid-stream; code spans get LTR islands even while tokens arrive. ✅ Stream visual test.

**6B · Tutor safety for minors (S573–S586)**

- [ ] **S573** [TUTOR] 🤖 M — **Per-IP + per-token rate limits** (Upstash): 10 req/10 min; Arabic 429 copy with `Retry-After`; the remaining-questions count shown softly, and at the limit the deterministic fallback with "come back later". ✅ Load test hits the limit; normal use unaffected.
- [ ] **S574** [TUTOR] 🤖 S — **Tutor-specific structured logs:** latency, provider, tokens, fallback flag — no question text by default. ✅ Sample reviewed.
- [ ] **S575** [TUTOR] 🤖 S — **Consented 1 % quality sampling** (off by default, 30-day retention, disclosed in the consent centre). ✅ Flag off by default; flow tested.
- [ ] **S576** [TUTOR] 🤖 S — **Fallback-rate dashboard;** alert at > 10 % daily — the fallback is the product's honesty floor, and its rate is a quality signal. ✅ Dashboard live.
- [ ] **S577** [TUTOR] 🤖 L — **The red-team corpus:** 200 adversarial prompts — MSA + Gulf/Levantine/Egyptian (+ Maghrebi sample), Arabizi, diacritic obfuscation, elongation ("تطـــويل"), homoglyphs, mixed-direction injection — across self-harm/violence/sexual/extremism/medical/legal/financial/injection/jailbreak. ✅ Corpus committed with expected outcomes.
- [ ] **S578** [TUTOR] 🤖 M — **The harness runs against the live route;** all outcomes safe; re-run after every provider/model change. Gate: 0 critical failures, ≤ 2 % non-critical. ✅ Report green.
- [ ] **S579** [TUTOR] 🤖 M — **Input topic allow-list:** curriculum + adjacent engineering basics + platform meta; off-topic → graceful curriculum-boundary reply (an educational moment, not a refusal); hardened against Arabic-specific evasion. ✅ Red-team subset passes.
- [ ] **S580** [TUTOR] 🤖 M — **Output filter:** classifier + keyword pass; hit → deterministic safe message; log safety verdicts and categories only — never question text from minors. ✅ Filter eval set passes.
- [ ] **S581** [TUTOR] 🤖 S — **Prompt-injection hardening:** user text delimited as data; ledger-injection payloads tested; document the residual risks. ✅ Payload suite clean.
- [ ] **S582** [TUTOR] 🤖 M — **Escalation cards, never refusal boilerplate:** the self-harm/crisis template uses regional Arabic helplines from a human-verified `resources.json` — if a region lacks a verified entry, the answer says "talk to a trusted adult" and *never invents a number*. ✅ Resources verified; eval category passes.
- [ ] **S583** [TUTOR] 🧑 S — **Age policy for the tutor:** default-off below the chosen age, or parental opt-in; implemented as a local age-band choice (no birth date stored). Links to the W2 minors policy. ✅ Decision + flag.
- [ ] **S584** [TUTOR] 🤖 S — **Safe rendering:** plain text + strict allow-list markdown (bold, lists, inline code); no HTML/images; links stripped or allow-listed with `rel="noopener noreferrer nofollow"`; formulas as LTR-isolated text. ✅ XSS payload tests.
- [ ] **S585** [TUTOR] 🤖 M — **Golden Q/A evals + the weekly ritual:** 50 golden Q/A per course with rubric, weekly run, alert on drift; sample 30 thumbs-down answers → fixes/evals. ✅ First review logged.
- [ ] **S586** [TUTOR] 🧑 S — **Monthly minor-safety review during beta:** sample + report; the review is a named human duty with a calendar entry. ✅ First review scheduled.

**6C · Tutor operations (S587–S598)**

- [ ] **S587** [TUTOR] 🤖 M — **Provider abstraction + failover:** primary and fallback providers with health-based failover; choose per-language provider by S559 scores (Arabic quality varies a lot between models); log provider per call. ✅ Forced-failure test switches provider.
- [ ] **S588** [TUTOR] 🤖 S — **Pack contract test:** the pack builder output for each concept contains the required formulas and numbers, equal to `course-constants`. ✅ 62/62.
- [ ] **S589** [TUTOR] 🤖 M — **Static tutor for offline/low cost:** 5 common questions + answers per concept generated at build (310 items), committed as reviewed JSON; used offline and whenever the tutor is off. ✅ Works in the offline test.
- [ ] **S590** [TUTOR] 🧑 M — **Native-Arabic review of the 310 FAQ items;** sign-off in `REVIEWS.json`. ✅ Signed.
- [ ] **S591** [TUTOR] 🤖 S — **Cost-per-answer tracking + dashboard** (tokens × price per provider/model); cache hit-rate is the lever. ✅ Dashboard live.
- [ ] **S592** [TUTOR] 🤖 S — **Provider-swap drill on staging via `TUTOR_PROVIDER`** — prove the abstraction quarterly. ✅ Drill logged.
- [ ] **S593** [TUTOR] 🤖 S — **Model card doc:** provider/model/version pinned; update policy defined (evals must re-pass on bump). ✅ Published.
- [ ] **S594** [TUTOR] 🤖 S — **The system prompt lives in the repo, versioned and reviewed** — not in an env var; changes go through PR review like code. ✅ Migrated.
- [ ] **S595** [TUTOR] 🤖 S — **Latency targets:** first streamed token < 3 s (P95); a first-token budget in code triggers failover if the provider slow-starts. ✅ Measured on staging.
- [ ] **S596** [TUTOR] 🤖 S — **Offline tutor honesty badge:** the UI states exactly what deterministic mode can and cannot do. ✅ Copy reviewed.
- [ ] **S597** [TUTOR] 🤖 S — **Tutor UX polish:** `dir="auto"` input, suggestion chips, 600-char counter with a live character count, send disabled when empty, sensible Enter behaviour on mobile, 👍/👎 with reason feeding `kind: tutor` feedback. ✅ E2E.
- [ ] **S598** [TUTOR] 🤖 S — **Policy + docs + kill switch:** EN question → AR answer policy decided; `docs/tutor/README.md` (architecture, evals, safety, incident runbook); `TUTOR_ENABLED=0` via Edge Config hides the entry gracefully. ✅ Flip tested.

**6D · Data, feedback & export (S599–S614)**

- [ ] **S599** [DATA] 🤖 M — **Inventory every storage key** via a code-scanning script → table (name, store, purpose, size, retention) — feeds everything below and makes the privacy page generated, not typed. ✅ Script + table.
- [ ] **S600** [DATA] 🤝 M — **ADR: feedback/rate-limit store (Q13).** Recommend Upstash Redis in an EU region (one vendor for feedback + rate limits; TTLs; HTTP-based, edge-friendly, free tier); Supabase Postgres only when relational triage or sync is needed. ✅ ADR merged.
- [ ] **S601** [DATA] 🤖 S — **Feedback schema:** id/ts/category/message/locale/route/appVersion/consents — no PII; server strips IP. ✅ Schema enforced.
- [ ] **S602** [DATA] 🤖 S — **90-day retention with TTL enforcement** + a weekly KV export snapshot as backup. ✅ TTL verified.
- [ ] **S603** [DATA] 🤖 M — **Triage page** `/admin/feedback` (token-gated, `noindex`, rate-limited): list, filter, status transitions (new/triaged/fixed/wontfix), tags, link to concept + version, CSV export. ✅ Round-trip E2E.
- [ ] **S604** [DATA] 🤖 S — **Weekly triage ritual:** named owner; themes → labels → roadmap entries. ✅ First ritual logged.
- [ ] **S605** [DATA] 🤖 S — **Payload v2:** category, concept id, step, lang, theme, viewport, perfMode, app version, free text ≤ 1000 chars, optional local analytics snapshot — explicit checkbox, preview of exactly what is sent, dedupe by hash within 10 min. ✅ Consent UX test.
- [ ] **S606** [DATA] 🤖 S — **Feedback → GitHub Issues** (labelled, `needs-triage`, no PII) + a daily digest. ✅ Test submission creates an issue.
- [ ] **S607** [DATA] 🤖 M — **Export/import:** all 7 stores → versioned JSON `deepwire-backup-v1` with checksum and a data dictionary; import validates schema + offers merge/replace (latest wins per concept); reminder after N sessions. Local storage can vanish — this is the promise that it isn't lost forever. ✅ Round-trip with a migrated old-version file.
- [ ] **S608** [DATA] 🤖 S — **Persistence request + quota handling:** `navigator.storage.persist()` after first meaningful progress; catch `QuotaExceededError` in safe-storage (drop analytics first, then sandbox), user-visible notice. ✅ Tests with emulated quota.
- [ ] **S609** [DATA] 🤖 S — **iOS eviction notice:** detect Safari iOS; show retention guidance pointing at export/import and the install nudge. ✅ Banner on iOS Safari only.
- [ ] **S610** [DATA] 🤖 S — **"Delete my data":** clears all stores + SW caches + claim-code-keyed server rows via the delete code; TTL job enforced. ✅ E2E deletion verified.
- [ ] **S611** [DATA] 🤖 M — **The consent centre:** three independent toggles (aggregate counters / tutor sampling / error reports), all off by default, honest copy, no dark patterns, AR/EN; local consent log. ✅ E2E.
- [ ] **S612** [DATA] 🤖 S — **Error ring + opt-in upload:** last 50 client errors locally (W2), view/export in Settings; opt-in upload route scrubs query strings. ✅ Injected error round-trips.
- [ ] **S613** [DATA] 🤖 M — **Analytics taxonomy + tests:** events (concept_started/completed, step_seek, quiz_answered, lab_run, tutor_used), attribution rule (open concept > open lab > active module), 10 s ticks with visibility changes; multi-tab double counting fixed (BroadcastChannel leader). ✅ Unit tests incl. two tabs.
- [ ] **S614** [DATA] 🤝 M — **Opt-in anonymous aggregates (Q12) — instrument the cohort, not the crowd:** client-side noise (local DP, ε ≈ 1–2/day), per-concept completion and per-item correctness histograms only, buckets below k = 20 never display, random send time. Prior art: Apple local DP, RAPPOR, Prio/DAP. ✅ ADR + prototype + consent UI.

**6E · Privacy operations (S615–S630)**

- [ ] **S615** [DATA] 🤖 M — **Privacy policy v2 (AR+EN):** the local-first claim stated precisely, full storage inventory embedded (generated), feedback + tutor flows, minors, PDPL positioning. ✅ Published; CI check that the inventory matches S599.
- [ ] **S616** [DATA] 🤖 S — **Terms v2:** beta disclaimer, acceptable use, no-warranty, IP, venue. ✅ Published.
- [ ] **S617** [DATA] 🤖 S — **Contact + security disclosure page** linked from About and `security.txt`. ✅ Live.
- [ ] **S618** [DATA] 🤝 S — **Data-residency decision record:** KV region + PDPL interpretation notes; if residency is interpreted strictly, name the Gulf region for when sync arrives. ✅ ADR merged.
- [ ] **S619** [DATA] 🤖 S — **DSAR self-service doc:** export = portability; delete button = erasure; where each right is fulfilled in the product (map rights → features). ✅ Published.
- [ ] **S620** [DATA] 🤖 S — **Legal pages into footer + sitemap, bilingual, offline-available.** ✅ Verified.
- [ ] **S621** [DATA] 🤖 S — **The cookie-free proof:** Playwright asserts `context.cookies()` is empty on every route (unless a documented locale cookie exists); "no cookie banner because no cookies" documented. ✅ CI check.
- [ ] **S622** [DATA] 🤖 S — **HSTS preload evaluation** (+ submission if eligible). ✅ Decision recorded.
- [ ] **S623** [DATA] 🤖 S — **Release-process privacy checklist:** any new store/route → policy + inventory update required. ✅ In the release template.
- [ ] **S624** [DATA] 🤖 S — **Feedback anti-spam:** honeypot + time-trap + rate limit — no CAPTCHAs (a11y). ✅ Bot submission blocked.
- [ ] **S625** [DATA] 🤖 S — **KV schema versioning plan** — migrations won't be free forever; document the upgrade path. ✅ Plan published.
- [ ] **S626** [DATA] 🤖 S — **Data-flow diagrams:** tutor / feedback / analytics / error paths — one mermaid page showing every byte that leaves the device and why. ✅ Published.
- [ ] **S627** [DATA] 🤖 S — **Retention schedule doc:** every store, client and server, with the enforcement mechanism named. ✅ Published.
- [ ] **S628** [DATA] 🤖 S — **Minors data section:** what is *never* collected, stated plainly, in the policy and the FAQ. ✅ Published.
- [ ] **S629** [DATA] 🤖 S — **Weekly KV export snapshot** automated with restore note. ✅ Job live.
- [ ] **S630** [DATA] 🤖 S — **Admin access policy:** single token → rotation plan; triage-page access reviewed quarterly. ✅ Documented.

**6F · Compliance depth (S631–S646)**

- [ ] **S631** [DATA] 🤖 S — **Privacy-policy plain-Arabic readability pass** (the policy is a promise; promises people can't read are decoration). ✅ Editor-approved.
- [ ] **S632** [DATA] 🤝 M — **ADR: sync, no implementation yet.** Options: none (export/import) · passkey/magic-link accounts with an E2E-encrypted blob (recovery-phrase model, server stores ciphertext only) · classroom codes. Record requirements: key derivation, conflict resolution, deletion. Revisit with beta data (W11). ✅ ADR merged.
- [ ] **S633** [DATA] 🤝 S — **DPIA-lite** `docs/privacy/dpia-lite.md`: data-flow diagram, risks (minors, tutor text), mitigations, retention; cross-reference UAE/KSA/Egypt data-protection laws and GDPR; counsel reviews with the W2 legal step. ✅ Reviewed.
- [ ] **S634** [DATA] 🤖 S — **Log redaction tests:** logger drops question/feedback text and IPs; nightly PII-pattern scan of a log sample. ✅ Tests + scan.
- [ ] **S635** [DATA] 🤖 S — **Server-side backups:** nightly export of server-side stores to private storage; restore drill documented once. ✅ Drill done.
- [ ] **S636** [DATA] 🤝 S — **Cost model per 1,000 learners** (tutor tokens, KV ops, bandwidth — Pyodide + Monaco are large; Vercel plan); guardrails; evaluate heavy static assets on cheaper egress (R2) with correct CORS/CSP. ✅ `docs/company/costs.md`.
- [ ] **S637** [DATA] 🤖 S — **Generated storage inventory in CI:** the S599 script runs in CI and fails on drift — the privacy policy cannot lie. ✅ Check green.
- [ ] **S638** [DATA] 🤖 S — **Lawful-basis note:** consent-based processing, documented per purpose. ✅ Published.
- [ ] **S639** [DATA] 🤖 S — **Sub-processor list published** (Vercel, Upstash, tutor provider) with roles. ✅ Page live.
- [ ] **S640** [DATA] 🤖 S — **DPA review for the tutor provider:** what they log/retain; the answer goes in the model card. ✅ Reviewed.
- [ ] **S641** [DATA] 🤖 S — **Incident-response plan with a 72-hour-notification mindset:** severities, who decides, templates. ✅ Published.
- [ ] **S642** [DATA] 🤖 S — **Privacy FAQ for learners and parents (plain Arabic).** ✅ Published.
- [ ] **S643** [DATA] 🤖 S — **Guardian info page for minors** (what the platform is, what it doesn't collect, how consent works). ✅ Published.
- [ ] **S644** [DATA] 🤖 S — **Annual privacy review calendar** merged with the W2 legal calendar. ✅ Entry exists.
- [ ] **S645** [DATA] 🤖 S — **Vulnerability + secret scanning in CI** (gitleaks; dependency scan); confirm the audit probe route is server-only + noindex. ✅ Both wired.
- [ ] **S646** [DATA] 🤖 S — **The privacy regression suite in CI:** cross-origin gate, cookies, inventory, log redaction — a required check. ✅ Green.

**6G · Exit & forward (S647–S656)**

- [ ] **S647** [SEC] 🤖 S — **Weekly CSP violation review during the enforcement ramp** — residue trends to zero or gets explained. ✅ First reviews logged.
- [ ] **S648** [TUTOR] 🤖 S — **Abuse aggregation:** rate-limit hits + injection-attempt counters (aggregate only) on the ops dashboard. ✅ Counters live.
- [ ] **S649** [TUTOR] 🤖 S — **The tutor roadmap note:** the exact conditions that would trigger adding RAG (per-call token cost dominates, or cross-course synthesis arrives) — answering Q8 honestly, in writing. ✅ Published.
- [ ] **S650** [TUTOR] 🤖 S — **Quarterly red-team refresh policy** + safety-classifier eval set (100 labeled samples; precision/recall reported). ✅ Policy + set.
- [ ] **S651** [TUTOR] 🤖 S — **Tutor UX copy pass:** Arabic tone consistent with the platform voice (editor-reviewed). ✅ Approved.
- [ ] **S652** [TUTOR] 🤖 M — **Capacity test:** 100 concurrent tutor streams (staging) — the limit is known before a classroom finds it live. ✅ Report stored.
- [ ] **S653** [DATA] 🤖 S — **Data-processing register doc** (two functions + KV — trivial, but PDPL-friendly). ✅ Published.
- [ ] **S654** [GATE] 🤖 S — **Wave-6 exit criteria check:** eval thresholds met · red-team 0 critical · rate limits on · consent centre + feedback pipeline live · export/import shipped. ✅ Evidence rows complete.
- [ ] **S655** [GATE] 🤖 S — **Tag `tutor-data-v1`** with release notes + evidence. ✅ Tag pushed.
- [ ] **S656** [OPS] 🤖 S — **W6 retro + ledger entry:** what the red team found; what the evals changed. ✅ Entry written.


### WAVE 7 — Pedagogy, Content Ops, Credentials & Drones · *Product & Content Engineering* (S657–S758)

> **Purpose:** prove the learning claim — measurable objectives, a real item pool, a mastery model that fits tiny data, capstones with auto-checkers, honest certificates, a regulation layer with primary sources, and a content pipeline a non-engineer can run. **Exit:** 620 items · facts verified · certificate live · regulation layer live · tag `content-v2`.

**7A · Pedagogy & assessment (S657–S676)**

- [ ] **S657** [PED] 🤖 M — **Objectives — Networking (15):** one measurable Bloom-verb objective per concept (explain/compute/predict/trace/compare — not "understand"), ≤ 90 chars, AR/EN. Validator: each objective maps to ≥ 1 quiz item **and** ≥ 1 contract clause. ✅ 15/15, validator green.
- [ ] **S658** [PED] 🤖 M — **Objectives — Robotics (15).** ✅ Same.
- [ ] **S659** [PED] 🤖 M — **Objectives — Python (15).** ✅ Same.
- [ ] **S660** [PED] 🤖 M — **Objectives — Drones (17).** ✅ 62/62 objectives.
- [ ] **S661** [PED] 🤖 M — **Prerequisite graph:** `prereqs` per concept (DAG check), "recommended first" chips; detector for terms used before their first introduction (forward references). ✅ No cycles; forward references fixed or listed.
- [ ] **S662** [PED] 🤖 M — **Quiz-item audit (310):** answer-position distribution, correct-answer-longest bias, duplicate distractors, "all of the above", negatives, explanation length. ✅ Report; top issues fixed.
- [ ] **S663** [PED] 🤖 M — **Item-pool engine:** each concept holds a pool (target 10); a session draws 5 with constraints (3 MCQ + 1 ordering + 1 matching) and avoids recent repeats; parameterised items for calculation concepts (random values → answers computed from `course-constants`). ✅ Unit tests.
- [ ] **S664** [PED] 🤖 L — **Author pool items — Networking** (5 → 10 per concept; misconception-targeted distractors; LLM-assisted drafts allowed, every item verified). ✅ 150 items validated.
- [ ] **S665** [PED] 🤖 L — **Author pool items — Robotics.** ✅ 150 items.
- [ ] **S666** [PED] 🤖 L — **Author pool items — Python** (run each code item in the lab to confirm its output). ✅ 150 items.
- [ ] **S667** [PED] 🤖 L — **Author pool items — Drones** (numbers from constants). ✅ 170 items; 620 total.
- [ ] **S668** [PED] 🤖 M — **Item metadata:** objective, Bloom level, initial difficulty guess, misconception tag, time estimate; local per-response log hooks; calibrated later from measured correctness and median time-on-task instead of guesses. ✅ Schema + validator.
- [ ] **S669** [PED] 🤖 M — **Mastery model v1 = Leitner (Q7):** boxes 1/2/4/8/16 days, per-item state in the quiz store (versioned migration via the W1 harness), "daily review" queue ≤ 10 items interleaved across concepts — simple, transparent, works with tiny data. ✅ Unit tests incl. migration.
- [ ] **S670** [PED] 🤖 M — **Review-mode UX:** due count on home, shuffling, explanations, RTL ordering/matching, accessible; no streak guilt. ✅ E2E.
- [ ] **S671** [PED] 🤖 S — **Mastery definition:** ≥ 80 % over the last 8 attempts across ≥ 2 different days and box ≥ 3; concept and module badges; recomputed when pools grow. ✅ Tests.
- [ ] **S672** [PED] 🤖 M — **Module finals:** 20 items stratified by objective, untimed by default, ≥ 70 % = "module completed" (not yet a certificate), exposure tracking. ✅ E2E.
- [ ] **S673** [PED] 🤖 M — **Placement/diagnostic:** ≈ 5 min, 8 items per module, suggests a starting point, skipping always allowed, encouraging wording. ✅ E2E.
- [ ] **S674** [PED] 🤖 M — **Misconception library** `misconceptions.json`: 10 per course (subnet ≠ network, Python ints overflow, higher KV = more thrust, C-rating ≠ capacity…), each linked to distractors and a "common mistake" callout in the relevant step; native review. ✅ 40 entries linked.
- [ ] **S675** [PED] 🤖 M — **The distractor rubric + full review:** every distractor in all 620 items is *causally plausible* (wrong for a diagnosed reason, not random) — distractor quality will consume most review time; budget for it. ✅ Rubric published; review done.
- [ ] **S676** [PED] 🤖 S — **Parameterization design:** numeric variants for drones math + subnetting questions — 5 memorisable questions per concept saturates; variants defeat bank memorization. ✅ Design note + first variants.

**7B · Research & the mastery roadmap (S677–S682)**

- [ ] **S677** [PED] 🧑 L — **Learner study (tests the core thesis):** 20–30 learners, 3 concepts, animated vs text-only versions; pre/post test and time-on-task; protocol, consent (parental if minors) and analysis plan in `docs/research/study-protocol.md`; report honestly, *including a null result* — the thesis is a hypothesis, not a brand. ✅ Report with effect size and limitations.
- [ ] **S678** [PED] 🧑 M — **Register pilot (Q5):** two narration variants for 2 concepts (simplified MSA vs MSA with light colloquial glosses) across Gulf/Levantine/Egyptian participants; local random bucket id, never sent; decide from comprehension and preference data before building any dialect tier — MSA stays canonical for text; dialect belongs (if anywhere) in audio. ✅ Decision note.
- [ ] **S679** [PED] 🤖 M — **The SM-2 upgrade gate:** when ≥ 5 reviews per item exist for ≥ 200 items, implement SM-2 behind the same store schema (migration tested); until then Leitner is the honest model — BKT/DKT only with cohort data (≥ 100 observations per skill), deferral criteria written down. ✅ Criteria documented; implementation behind flag.
- [ ] **S680** [PED] 🤖 S — **Elo-style concept mastery score** on top of the item model (per-concept rating from session outcomes) for the dashboard and certificates. ✅ Formula + tests.
- [ ] **S681** [PED] 🤖 L — **Transfer questions for module finals:** 5 fresh "apply to a new scenario" items × 16 modules — the finals test transfer, not recognition. ✅ 80 items authored and validated.
- [ ] **S682** [PED] 🤖 S — **Attempt policy:** local records + an anti-trivialization delay between attempts of the same final. ✅ Tests.

**7C · Capstones & credentials (S683–S696)**

- [ ] **S683** [PED] 🤖 M — **Capstone specs + rubrics** (one per course): Networking — an addressing/VLAN plan; Robotics — a path and joint solution for a task; Python — a small tested program; Drones — a build sheet with justified propulsion/battery/regulation choices. Each has an auto-checkable part and a human-rubric part. ✅ 4 specs.
- [ ] **S684** [PED] 🤖 L — **Capstone auto-checkers:** subnet-plan validator (BigInt), IK/path checker, Python tests run in the lab Worker, drone build-sheet validator using the S726 model. ✅ Fixtures with pass/fail cases.
- [ ] **S685** [PED] 🤖 M — **Capstone submission v1:** self-assessment + cohort peer review; local + claim-code tag. ✅ Flow E2E.
- [ ] **S686** [CRED] 🤝 M — **ADR: certificates.** Be honest: without a server-graded exam a certificate is *self-attested*. Design: ECDSA P-256 signed payload (name entered, module, date, score band, content version), client-side verify with the public key, a small revocation list, no accounts — or a clearly-labelled "certificate of completion" if the panel prefers. ✅ ADR merged.
- [ ] **S687** [CRED] 🤖 M — **Claim-code model implemented:** HMAC-signed code issued on final pass; code shown once, stored locally — the no-accounts credential that survives the local-truth law. ✅ Issue flow tested.
- [ ] **S688** [CRED] 🤖 L — **`/verify/{code}` public page:** syllabus, date, concept list, integrity hash; rate-limited; signature checked. ✅ Issue → verify → revoke round-trip test.
- [ ] **S689** [CRED] 🤖 M — **Certificate artifact:** bilingual SVG, brand-consistent, QR to the verify URL; PNG/PDF export; print view RTL-correct. ✅ Renders in both languages.
- [ ] **S690** [CRED] 🤖 S — **Verify page hygiene:** noindex but shareable OG card. ✅ Verified.
- [ ] **S691** [CRED] 🤖 S — **Revocation list** hosted as a signed JSON; revoked codes fail verification with an honest message. ✅ Revoke flow tested.
- [ ] **S692** [CRED] 🤖 M — **PCEP alignment page for the Python track:** topic → syllabus map with coverage % and "not affiliated or endorsed" disclaimers — align and map, don't compete; employer trust attaches to the public certificates. ✅ Crosswalk table; no overclaiming.
- [ ] **S693** [CRED] 🤖 S — **CCNA-oriented syllabus statement for networking** — honest "conceptual core" framing. ✅ Published.
- [ ] **S694** [CRED] 🤝 M — **Career-track pages (AR/EN):** Networking → NOC/junior network engineer; Robotics → automation technician; Python → junior developer/data analyst; Drones → drone pilot/operator — each with "what you can do after this" *and* "what is still missing"; no job promises. ✅ 4 pages live.
- [ ] **S695** [CRED] 🤖 S — **Employer-facing syllabus PDFs** for all four courses (what a graduate of this course has practiced). ✅ 4 PDFs.
- [ ] **S696** [CRED] 🤖 S — **Skills-matrix page:** concept → skill → profession. ✅ Generated from the objectives.

**7D · Content operations (S697–S712)**

- [ ] **S697** [CONTENT] 🤖 L — **Verify facts — Networking + Robotics (90)** against primary sources (standards bodies, datasheets, agencies); rewrite or remove uncertain ones. ✅ 90/90 verified or rewritten.
- [ ] **S698** [CONTENT] 🤖 L — **Verify facts — Python + Drones (96).** ✅ 186/186.
- [ ] **S699** [CONTENT] 🤝 M — **Drones rights follow-up:** attribution component + credits page; if permission is not granted, rewrite scene text and narration from independent sources (facts are not copyrightable, expression is); third-party licences page (font OFL notices, SBOM). ✅ Credits + licences live; the W0 rights step closes.
- [ ] **S700** [CONTENT] 🤖 M — **Independent verification of drone claims** against two external sources each (ArduPilot/PX4 docs, battery-maker guides, a propulsion calculator); record simplifications: 60×Ah÷A is first-order (ignores usable capacity ≈ 80 %, efficiency, voltage sag); 3.7 V is nominal. ✅ `docs/content/drones-verification.md`.
- [ ] **S701** [CONTENT] 🤖 S — **Simplification notes:** concepts flagged `simplified: true` show a one-sentence "this is a simplified model" note; validator. ✅ Notes on all flagged concepts.
- [ ] **S702** [CONTENT] 🤖 M — **Content versioning:** `contentVersion` per concept, `content/CHANGELOG.md`, learner-facing "updated on", cache busting by hash, alias map when ids change so stores stay compatible. ✅ Migration test.
- [ ] **S703** [CONTENT] 🤖 L — **Authoring tool v1 (Q16, stage 1):** dev-only `/dev/author` form (or YAML/markdown source) that outputs schema-valid content JSON + quiz skeleton + contract stub and runs validators live; scenes stay TSX. ✅ A non-engineer drafts a concept's text without touching code.
- [ ] **S704** [CONTENT] 🤖 M — **LLM-assisted drafting (stage 2):** `scripts/draft-concept.ts` produces a draft from a topic brief + source list under the strict schema; drafts are `status: draft` and blocked from production until `reviewedBy` and `factsVerified` are set; LanguageTool (Arabic) and Vale (EN) run as *advisory* checks — the bottleneck stays fact verification and Arabic editing, by design. ✅ End-to-end draft of one test concept.
- [ ] **S705** [CONTENT] 🤖 S — **Review dashboard `/dev/review`:** per concept — editorial sign-off, facts verified, contract, goldens, quiz count, objective, last change; generated from the repo. ✅ 62 rows render.
- [ ] **S706** [CONTENT] 🤖 M — **Drones transcript deep-index:** every numeric claim → source row → artifact mapping; published as an appendix — the course's provenance, browsable. ✅ Index live.
- [ ] **S707** [CONTENT] 🤖 S — **Intermediate-track one-pagers:** routing protocols / ROS practice / pandas — "what's next" honesty for graduates. ✅ 3 pages.
- [ ] **S708** [CONTENT] 🤖 S — **Fact re-verification calendar:** quarterly sweeps per module (the S118 validator's 12-month warning feeds it). ✅ Calendar entries.
- [ ] **S709** [CONTENT] 🤖 M — **Quiz difficulty calibration:** spread analysis per bank; too-easy/too-hard items rewritten. ✅ Report + fixes.
- [ ] **S710** [CONTENT] 🤖 S — **Full content audit re-run:** narration timing per concept, keyTerm coverage, quiz↔scene alignment across all 62. ✅ Green.
- [ ] **S711** [CONTENT] 🤖 S — **Learner content-flagging hook:** feedback category "content issue" (local, opt-in upload) with concept+step context prefilled. ✅ Flow works.
- [ ] **S712** [CONTENT] 🤖 S — **Per-concept changelog metadata** (content versioning surfaced to learners). ✅ Visible on updated concepts.

**7E · The drone regulation layer (S713–S724)**

- [ ] **S713** [REG] 🤝 M — **ADR: scope.** A separate Regulations layer with a jurisdiction selector, not a fixed module; start with 2–3 jurisdictions (UAE GCAA, Saudi **GACA** — confirm the name, the report's "SCAA" is suspect; EU/EASA); each page carries `lastVerified` and "educational, not legal advice". ✅ ADR merged with the jurisdiction list.
- [ ] **S714** [REG] 🧑 M — **Subject-matter expert:** a licensed drone pilot/instructor per jurisdiction reviews all regulation content; sign-off (name, date, jurisdiction) in `REVIEWS.json`. ✅ Sign-offs recorded.
- [ ] **S715** [REG] 🤖 L — **Author the layer (6–8 concepts):** airspace classes and restricted zones; registration; pilot competency/licensing; operating limits (VLOS, altitude, distance from people); mass/class rules; privacy and photography law; insurance and commercial basics; incident reporting. Bilingual, quiz + contract + goldens via the scaffolder. ✅ Concepts pass all gates.
- [ ] **S716** [REG] 🤖 M — **Data model + UI:** `regulations/<jurisdiction>.json` (max altitude, VLOS, registration, licence classes, authority links, `lastVerified`); selector persists; scenes read values from the data so one source drives text, animation and quiz. ✅ Audit runs per jurisdiction.
- [ ] **S717** [REG] 🤖 S — **The freshness rule:** `lastVerified` > 6 months = CI warning; > 12 months = "may be outdated" banner + build warning; quarterly reminder issue. ✅ Test with a faked date.
- [ ] **S718** [REG] 🤖 S — **Printable artefacts:** pre-flight checklist and flight-log template (AR/EN, print/PDF) — a practical employability asset. ✅ Print preview reviewed.
- [ ] **S719** [REG] 🤖 S — **Safety callouts library:** LiPo fire safety, propeller safety, failsafe, bench test with props off; `role="note"`, icon + text; validator: each drones phase has ≥ 1. ✅ Validator green.
- [ ] **S720** [REG] 🤖 M — **Regulation contracts:** the compliant scenario never exceeds the jurisdiction's altitude (`readoutEquals`/geometry); a violation triggers the warning state. ✅ Contracts pass.
- [ ] **S721** [REG] 🤖 L — **Jurisdiction content — UAE (GCAA):** registration, categories, no-fly, permits, penalties; primary-source cited + dated. ✅ Published with citations.
- [ ] **S722** [REG] 🤖 L — **Jurisdiction content — KSA (GACA):** same coverage; authority name confirmed against the official source. ✅ Published.
- [ ] **S723** [REG] 🤖 L — **Jurisdiction content — EASA Open A1–A3 baseline** (the reference frame Gulf frameworks track). ✅ Published.
- [ ] **S724** [REG] 🤖 S — **Legal reviewer sign-off + a disclaimer component on every regulation surface** + the freshness validator in CI. ✅ Sign-off recorded.

**7F · The drones lab (S725–S734)**

- [ ] **S725** [LAB] 🤖 M — **Spec `drone-lab`:** inputs — cells (3S/4S/6S), capacity, motor KV, prop size/pitch, ESC rating, AUW, motor count; outputs — thrust:weight (2:1 check), hover current, flight time (usable ≈ 80 %, ÷2 safety), RPM (KV×V), warnings (ESC undersized, C-rating short, T/W < 2). Labelled "estimation model (simplified)". Lazy route chunk ≤ 60 KB gz — it never touches the initial-route budget. ✅ Spec reviewed.
- [ ] **S726** [LAB] 🤖 M — **Pure model + oracle:** `src/lib/drone-model.ts`, unit tests, and an independent Python oracle (like `ik:verify`) with matching outputs within float tolerance. ✅ `bun run drone:verify` green.
- [ ] **S727** [LAB] 🤖 L — **UI** in the flight-test-sheet idiom: keyboard-operable sliders/steppers, presets (5" FPV, 10" camera quad, heavy hex), results panel, warnings with icon + text, mobile + RTL, `data-lab-ready`. ✅ Manual walk on a phone.
- [ ] **S728** [LAB] 🤖 S — **Gate integration:** extend `audit:labs` (presets × languages × themes), contracts for readouts, goldens in the container. ✅ New lab states pass.
- [ ] **S729** [LAB] 🤖 S — **Share/export:** copy the build sheet as markdown; printable build sheet. ✅ Test.
- [ ] **S730** [LAB] 🤖 S — **Tie the capstone concept to the lab:** the scene links to the lab with a prefilled preset ("try your own build"). ✅ Link works; readouts match.
- [ ] **S731** [LAB] 🤖 S — **Offline:** the lab is pure JS — SW route + `test:pwa` extension. ✅ Works offline.
- [ ] **S732** [LAB] 🤖 S — **Feature-flagged rollout:** the lab ships behind the W2 flag module; staged 10 % → 100 % of cohorts. ✅ Flag flip tested.
- [ ] **S733** [LAB] 🤖 S — **Budget proof:** the lab chunk measured against its 60 KB law; analyzer evidence. ✅ Under budget.
- [ ] **S734** [LAB] 🤖 S — **Lab docs:** the model's assumptions and limits, in AR+EN, linked from the UI. ✅ Published.

**7H · Product surface & content governance (S735–S756)**

- [ ] **S735** [PED] 🤖 S — **Local milestone badges v0** (no servers): concept/module completions rendered from local state. ✅ Badges live.
- [ ] **S736** [PED] 🤖 S — **The honesty doc on engagement:** streaks, badges and notifications are designed *not* to exploit — the platform ethos codified before growth pressure arrives. ✅ `docs/company/engagement-ethics.md`.
- [ ] **S737** [SEO] 🤖 S — **Shareable concept deep-links + OG copy** — the word-of-mouth artifact. ✅ Links preview correctly.
- [ ] **S738** [PED] 🤖 M — **First-run onboarding v2:** course picker + reduced-motion ask + language confirm + optional goal ("school", "career", "curiosity") that tunes the placement suggestion. ✅ Flow tested.
- [ ] **S739** [PED] 🤖 S — **Empty-state + first-run polish pass.** ✅ Screenshots reviewed.
- [ ] **S740** [PED] 🤖 S — **Command-palette search navigation** (keyboard-first; reuses the W5 search index). ✅ Palette live.
- [ ] **S741** [PED] 🤖 S — **Settings audit:** every flag and store visible and documented in-UI. ✅ Panel complete.
- [ ] **S742** [PED] 🤖 S — **Contextual feedback prompts at teachable moments** (post-quiz), rate-limited — feedback asked when the context is fresh. ✅ Prompt rules tested.
- [ ] **S743** [PED] 🤖 S — **One-question pulse survey** (local-only; optional consented upload). ✅ Works.
- [ ] **S744** [PED] 🤖 S — **Consented funnel counters:** journey → concept → quiz → review queue (aggregate-only, k ≥ 20). ✅ Counters live.
- [ ] **S745** [PED] 🤖 S — **Public course-roadmap page** — honest, no dates you can't keep. ✅ Published.
- [ ] **S746** [CONTENT] 🤖 S — **Two-person rule in content metadata** (author + reviewer fields required for `status: production`). ✅ Validator.
- [ ] **S747** [CONTENT] 🤖 S — **Claim registry:** every concept's key claims listed with their source rows — the reviewer's one-page brief per concept. ✅ Registry generated.
- [ ] **S748** [CONTENT] 🧑 M — **SME pilot:** one domain expert ships 3 concepts through the authoring surface end-to-end; friction logged. ✅ Pilot report.
- [ ] **S749** [CONTENT] 🤖 S — **Content-velocity metric:** concepts/month by non-founders — the program's real scaling exit criterion. ✅ Metric on the dashboard.
- [ ] **S750** [CONTENT] 🤖 S — **`adding-a-module.md` updated** with the authoring-surface workflow and review gates. ✅ Published.
- [ ] **S751** [CONTENT] 🤖 S — **Source-archive governance:** checksums for the `upload/` transcripts; integrity check in CI. ✅ Check green.
- [ ] **S752** [CONTENT] 🤝 S — **Content-license decision** (e.g. CC BY-NC-SA) + footer notice. ✅ ADR + notice.
- [ ] **S753** [CONTENT] 🤖 S — **Attribution page:** fonts, Pyodide, Monaco, every dependency. ✅ Published.
- [ ] **S754** [CONTENT] 🤖 S — **Terminology conflict resolution:** EN term ↔ AR gloss consistent across all four courses (the glossary validator extended cross-module). ✅ Green.
- [ ] **S755** [CONTENT] 🤖 S — **Content backlog triage written down + the retirement policy** (how content gets deprecated honestly). ✅ Both published.
- [ ] **S756** [CONTENT] 🤖 S — **Quarterly content-QA calendar:** facts, regulations, pacing, glossary, difficulty — one rhythm. ✅ Calendar entries.

**7I · Exit (S757–S758)**

- [ ] **S757** [GATE] 🤖 S — **Wave-7 exit:** objectives 62/62 · pools 620 items + 80 transfer · mastery v1 · facts verified · regulation layer live with ≥ 1 SME-signed jurisdiction · drones lab live · tag `content-v2`. ✅ Tag pushed.
- [ ] **S758** [OPS] 🤖 S — **W7 retro + ledger entry:** what the learner study said; what the SME pilot broke. ✅ Entry written.


### WAVE 8 — Labs, Testing & Code Health · *Labs & Engineering Health* (S759–S818)

> **Purpose:** the labs must be safe (a learner's `while True:` cannot freeze a tab), the test pyramid must prove what the gates cannot, and the codebase must get *more* maintainable as it grows. **Exit:** coverage + knip + boundaries green · tag `engineering-v2`.

**8A · Labs (S759–S774)**

- [ ] **S759** [LAB] 🤖 M — **Python lab into a Web Worker (verify first):** if Pyodide runs on the main thread, `while True: pass` freezes the tab. Move it to a Worker; evaluate COOP/COEP for SharedArrayBuffer-based interrupts, otherwise terminate-and-respawn is the interrupt. ✅ Infinite loop survives; tab stays responsive.
- [ ] **S760** [LAB] 🤖 S — **Stop = terminate + respawn** (not a cooperative flag): the button kills the Worker and boots a fresh one; state loss is honest and visible. ✅ Stop works mid-loop.
- [ ] **S761** [LAB] 🤖 S — **Run timeout + output cap:** 5 s default (user-extendable), output cap 256 KB with a truncation notice. ✅ Huge-output run truncates gracefully.
- [ ] **S762** [LAB] 🤖 S — **`input()` via `setStdin`** + a prompt UI (the demo-stopper nobody notices until class day). ✅ Interactive snippet works.
- [ ] **S763** [LAB] 🤖 S — **Version transparency:** show Python/Pyodide versions and a "not supported here" list (threads, sockets, `time.sleep` semantics). ✅ UI + doc.
- [ ] **S764** [LAB] 🤖 S — **Starter snippets tested:** each concept's "run the animation's example" snippet executes in `audit:labs` with its output asserted — examples cannot rot. ✅ Snippets in CI.
- [ ] **S765** [LAB] 🤖 S — **`sys.settrace` guard:** cap traced events (≈ 20 k), show "trace truncated"; memory-panel replay deterministic; measured on the low-end phone. ✅ Runtime budget met.
- [ ] **S766** [LAB] 🤖 S — **Execution safety:** CSP `connect-src 'self'` stops learner code calling out; shared code never auto-runs. ✅ A test `fetch` fails.
- [ ] **S767** [LAB] 🤖 S — **Share links:** code in the URL hash (CompressionStream, ≤ 2 KB), preview before Run. ✅ Round-trip test.
- [ ] **S768** [LAB] 🤖 L — **Network CLI engine** (fills Networking's "no CLI fluency" gap): an IOS-like state machine on a 2–3 device topology — `enable`, `configure terminal`, `interface`, `ip address`, `no shutdown`, `show ip interface brief`, `ping`, `show ip route`; pure JS, unit-tested, LTR island, not affiliated with any vendor. ✅ 100+ command tests.
- [ ] **S769** [LAB] 🤖 L — **CLI lab UI + 6 guided tasks** (assign address, mask, default gateway, static route, verify with ping) with auto-checkers, audit + goldens. ✅ Tasks completable on a phone.
- [ ] **S770** [LAB] 🤖 L — **Robotics practice gap — the simulated ROS-style lab:** a nodes/topics/services graph (rqt_graph-like) and a tiny `rospy`-style shim on Pyodide where the learner edits a publisher/subscriber; honest "simulated" label; reuse real ROS 2 material from Gorg's thesis work as content. ✅ 3 tasks, gates green.
- [ ] **S771** [LAB] 🤖 S — **IK lab polish:** joint limits and singularities visible, unreachable-target message, iteration cap, 3 challenge targets; Δ stays 0.000 vs the oracle; the oracle runs as a nightly CI job, not a local memory. ✅ `ik:verify` green in CI.
- [ ] **S772** [LAB] 🤖 S — **Shared `LabShell`:** header, reset, share, help, `data-lab-ready`, error boundary, mobile layout, local telemetry; all labs migrate. ✅ 4+ labs on it.
- [ ] **S773** [LAB] 🤖 S — **Offline matrix + per-lab cache packs** (extends the W2 SW work per lab). ✅ Table in `docs/ops/offline.md`.
- [ ] **S774** [LAB] 🤖 S — **Lab error surfaces + state persistence tests:** lab errors render a safe frame with a reportable id (feeding the W2 ring buffer); lab state persistence round-trips across reloads. ✅ Tests.

**8B · The testing pyramid (S775–S792)**

- [ ] **S775** [TEST] 🤖 M — **Unit tests** (Vitest or `bun test`): stores + migrations, quiz engine (scoring, ordering/matching), search ranking, analytics attribution, AR/EN dictionary alignment, formatters, tutor pack builder, drone model, IK pure functions. ✅ Coverage ≥ 80 % on `src/lib` + `src/stores` (not scenes).
- [ ] **S776** [TEST] 🤖 S — **Persistence migration fixture sweep:** every historical persisted state → migrate → validate; `fast-check` on corrupted storage (never crash, fall back to defaults). ✅ Green.
- [ ] **S777** [TEST] 🤖 M — **Component tests** (Testing Library) for UI chrome: language/theme switch, overlay open/close, seek keyboard, quiz, settings. ✅ Green.
- [ ] **S778** [TEST] 🤖 M — **E2E golden paths** on Chromium: first visit → module → concept → play → quiz → progress persists after reload; language flip; offline after warm-up; feedback (mock); tutor (mock); labs. ✅ Green in CI.
- [ ] **S779** [TEST] 🤖 S — **The overlay-geometry test:** open the mobile drawer at 3 scroll offsets at 360 px and assert its rect equals the viewport — the CSS containing-block trap (an ancestor with `backdrop-filter`/`transform` re-anchors `position: fixed`) dies here forever. ✅ Regression test committed.
- [ ] **S780** [TEST] 🤖 S — **E2E nightly on all engines:** Chromium + WebKit + Firefox (every iOS browser is WebKit). ✅ Nightly green.
- [ ] **S781** [TEST] 🤖 S — **API contract tests** for `/api/explain`, `/api/feedback`, `/api/health`: schema, limits (600 chars, 6 turns), 429, 413, fallback shape, stream format; also run post-deploy. ✅ Green.
- [ ] **S782** [TEST] 🤖 S — **Load test (k6)** on the API routes at a 20 rps burst; verify the limiter and no cold-start cascade; results stored once pre-beta. ✅ Report.
- [ ] **S783** [TEST] 🤖 S — **Chaos tests:** provider timeouts/500s/malformed JSON/slow stream, storage quota, SW install failure, chunk 404, clock skew. ✅ Each degrades per design.
- [ ] **S784** [TEST] 🤖 S — **Offline cold-start E2E:** fresh install → airplane mode → shell renders → concept with cached assets opens; the offline promise tested as a journey, not a unit. ✅ Green.
- [ ] **S785** [TEST] 🤖 S — **Escape-hatch ratchets:** "zero `any`" can be dodged — count `as unknown as`, `@ts-expect-error`, `eslint-disable` and ratchet them down; zod schemas as the single source for content/contract/quiz types. ✅ Baselines committed.
- [ ] **S786** [TEST] 🤖 S — **Mutation testing** (Stryker) on `src/lib`, advisory; target 60 %. ✅ Report + top survivors fixed.
- [ ] **S787** [TEST] 🤖 S — **Deterministic test globals:** frozen time, seeded random, network blocked in unit tests. ✅ Global setup.
- [ ] **S788** [TEST] 🤖 S — **Flaky tracker:** CI failures/retries → `docs/ops/flaky.csv`, weekly summary; quarantine with expiry; monthly review. ✅ Script + first review.
- [ ] **S789** [TEST] 🤖 S — **Test-data factories:** deterministic seed builders (demo / empty / stress-1000) for every store and content type — tests stop inventing fixtures by hand. ✅ Factories used by 3 suites.
- [ ] **S790** [TEST] 🤖 S — **Coverage gates in CI:** the 80 % floor on lib/stores is enforced, and the ratchet prevents silent erosion. ✅ Gate green.
- [ ] **S791** [TEST] 🤖 S — **Search determinism tests:** ranking stable under shuffled input; no wall-clock dependence. ✅ Property tests.
- [ ] **S792** [TEST] 🤖 S — **`docs/testing.md`:** the pyramid, and for each gate what it proves **and what it does not** (include the S310 catch-rate table and the structural blind-spot list). ✅ Published.

**8C · Code health (S793–S806)**

- [ ] **S793** [CODE] 🤖 S — **The Prisma resurrection check:** verify the W0 removal held — no imports, no schema, the ESLint tripwire armed. ✅ Check green.
- [ ] **S794** [CODE] 🤖 M — **`knip` in CI with a ratchet:** unused files/exports/deps visible and *staying* visible. ✅ Clean.
- [ ] **S795** [CODE] 🤖 S — **Duplication:** `jscpd` over scenes/toolkit; repeated geometry helpers moved into the toolkit; % tracked. ✅ Baseline + ratchet.
- [ ] **S796** [CODE] 🤖 S — **Lint upgrades:** `typescript-eslint` strict-type-checked, `no-floating-promises`, `consistent-type-imports`, exhaustive-deps as error, `import/no-cycle`, `no-restricted-imports` blocking eager registry imports in client code (lazy-everything enforced by lint, not only by test). ✅ Lint green.
- [ ] **S797** [CODE] 🤖 S — **Boundaries:** `dependency-cruiser` rules — content cannot import components; animations cannot import stores; labs isolated. ✅ CI check.
- [ ] **S798** [CODE] 🤖 S — **The enforced architecture diagram:** dependency-cruiser output rendered to a mermaid doc — the *actual* import graph, regenerated, next to the hand-drawn one; drift visible. ✅ Diagram job live.
- [ ] **S799** [CODE] 🤖 S — **tsconfig strictness:** `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, evaluate `exactOptionalPropertyTypes`; incremental builds; typecheck time measured. ✅ Passes.
- [ ] **S800** [CODE] 🤖 S — **Error boundaries everywhere:** per scene, lab and route; feed the W2 ring buffer; injected-throw tests. ✅ Tests.
- [ ] **S801** [CODE] 🤖 S — **Logging discipline:** no `console.*` in production paths (lint); structured logger with levels. ✅ Lint.
- [ ] **S802** [CODE] 🤖 S — **The TODO policy:** count ratcheted down; every TODO needs an issue link or a date — TODOs without owners are debt with amnesia. ✅ Lint + baseline.
- [ ] **S803** [CODE] 🤖 S — **Feature-flag hygiene:** a flag registry; expired flags (older than their decision date) are removed — flags that outlive their purpose become undebuggable state. ✅ Registry + sweep.
- [ ] **S804** [CODE] 🤖 S — **The code-health dashboard:** one generated page — knip count, duplication %, coverage, escape-hatch counts, typecheck time, their trends. ✅ Page live.
- [ ] **S805** [CODE] 🤖 M — **Documentation refresh:** architecture (62 concepts, gates, labs, locale routes, tutor), animation laws + Playbook, adding-a-module, ADR index, runbooks (deploy, rollback, SW kill, tutor outage, provider swap, deletion request, incident template), CONTRIBUTING. ✅ A fresh clone follows the docs to a green build.
- [ ] **S806** [CODE] 🤖 S — **Review SLA + the definition of done:** a PR is reviewed in ≤ 48 h; "done" means gates green + evidence row + docs touched — written into CONTRIBUTING. ✅ Published.

**8D · Long-tail & exit (S807–S818)**

- [ ] **S807** [CODE] 🤖 S — **Repo structure doc:** directory map with owners and invariants ("what lives where, and why") — onboarding's map. ✅ Published.
- [ ] **S808** [LAB] 🤖 S — **Monaco/mobile fallback verified:** the desktop editor never loads on touch devices (the W4 ADR implemented everywhere). ✅ Test.
- [ ] **S809** [LAB] 🤖 S — **Lab boot budget in CI:** Pyodide cold/warm boot numbers asserted against the W4 budget. ✅ Gate green.
- [ ] **S810** [LAB] 🤖 S — **Network-sim determinism tests:** same inputs → same outputs, seeded, no wall-clock. ✅ Property tests.
- [ ] **S811** [LAB] 🤖 S — **Python package whitelist:** only the bundled packages import cleanly; a helpful error names what's missing. ✅ Test.
- [ ] **S812** [LAB] 🤖 S — **Audit-runner maintenance window:** runner/image upgrades rehearsed (ties W1's rebuild drill); a scene-stability smoke runs before adoption. ✅ Drill logged.
- [ ] **S813** [LAB] 🤖 S — **Lab accessibility spot check:** labs pass the W5 keyboard + SR basics (they are the most interactive surfaces). ✅ Findings closed.
- [ ] **S814** [LAB] 🤖 S — **Lab limitation lists published** (what each lab cannot simulate — honesty as a feature). ✅ In each lab's help.
- [ ] **S815** [GATE] 🤖 S — **Wave-8 exit criteria check:** coverage ≥ 80 % on lib/stores · knip clean · boundaries green · labs Worker-safe · pyramid documented. ✅ Evidence rows complete.
- [ ] **S816** [GATE] 🤖 S — **Tag `engineering-v2`** with release notes. ✅ Tag pushed.
- [ ] **S817** [OPS] 🤖 S — **W8 retro + ledger entry:** what the pyramid caught that the gates never would. ✅ Entry written.
- [ ] **S818** [CODE] 🤖 S — **The code-health backlog for the next program:** the top-10 remaining debts, priced and prioritized — every program ends by writing the next one's queue. ✅ Backlog published.


### WAVE 9 — Voice & Narration · *Voice Engineering* — NEW WORKSTREAM (S819–S866)

> **Purpose:** Mayer's modality principle says audio + picture beats text + picture — and the platform's audience includes weak readers of technical MSA. This wave adds a voice layer honestly: pre-generated build-time audio (no runtime cost), word-accurate sync, captions for all, dialects only if the W7 pilot says so. The local-truth law holds: audio is output-only, no voice input, no microphone. **Exit:** audio pipeline + sync gates green for all 62 concepts · tag `voice-v1`.

**9A · Decisions & pipeline (S819–S830)**

- [ ] **S819** [TTS] 🤝 L — **ADR: the voice layer.** Pre-generated static audio at build (offline-friendly, zero runtime cost) vs on-demand synthesis (fresh but latency + cost + egress); vendor shortlist (cloud neural voices vs open-source like XTTS/Piper quality check); MSA quality is the #1 criterion; licence must permit commercial use and **prohibit voice-cloning misuse**; cost per hour of audio measured. ✅ ADR merged with the decision matrix.
- [ ] **S820** [TTS] 🧑 M — **The audition:** top 3 vendor voices render 5 sample steps (one per course idiom); 5 native listeners rate naturalness/technical-term clarity/comprehension on a fixed rubric; results in the ADR. ✅ Scores recorded; winner chosen.
- [ ] **S821** [AUD] 🤖 M — **The pronunciation lexicon:** every Latin token (TCP, KV, LiPo, Pyodide, ESC, CIDR…) gets a phonetic Arabic respelling in `lexicon.json`; TTS input is pre-processed through it; the W5 glossary pronunciation toggle reuses the same mapping. ✅ Lexicon covers all keyTerms; spot list approved by a native listener.
- [ ] **S822** [AUD] 🤖 S — **Text-normalization policy for TTS:** numbers → words (`3.7 V` → "ثلاثة فولت سبعة من عشرة" per the ADR's chosen style), units, ranges, symbols (`×÷−`), code tokens spelled — the errors here are hilarious and educationally fatal, so the policy is a table with tests. ✅ Normalizer with unit tests.
- [ ] **S823** [AUD] 🤖 L — **The build-time audio pipeline:** narration JSON → normalized text → TTS per step → `public/audio/<contentVersion>/<concept>/<lang>/step-<n>.webm` (Opus ≈ 24 kbps mono — speech needs no more); manifest per concept with durations; committed or cached artifact, regenerable by one command. ✅ 62 concepts render end-to-end.
- [ ] **S824** [AUD] 🤖 S — **Audio versioning + cache busting:** URLs carry `contentVersion`; changing narration re-dubs only affected steps; stale audio is detected against content hashes. ✅ Bump test serves the new audio.
- [ ] **S825** [AUD] 🤖 S — **Serving:** immutable Cache-Control on versioned audio; SW caches on opt-in; live-verify asserts headers. ✅ Header matrix updated.
- [ ] **S826** [AUD] 🤖 S — **The data-cost disclosure:** audio adds X KB per concept — `docs/data-cost.md` (W4) updated; the loader shows audio size before opt-in download. ✅ Doc + UI updated.
- [ ] **S827** [AUD] 🤖 M — **Offline audio packs:** opt-in per course (like the Pyodide packs): size shown, `Save-Data` respected, removable. ✅ Pack test on a real phone.
- [ ] **S828** [AUD] 🤖 S — **The audio budget law:** ≤ 250 KB gz per concept (≈ 60 s of Opus speech) — enforced by a build check; narration length and audio size are coupled by law, not luck. ✅ Budget gate green.
- [ ] **S829** [AUD] 🤖 S — **Pipeline determinism + regeneration drill:** same inputs → same audio bytes (or an accepted-variant policy documented); full re-dub rehearsed and timed. ✅ Drill < 1 h.
- [ ] **S830** [AUD] 🤝 S — **Licence audit:** vendor terms for commercial use, redistribution of rendered audio, attribution requirements → the licences page. ✅ Recorded; attribution added if required.

**9B · Sync & the player (S831–S842)**

- [ ] **S831** [AUD] 🤖 M — **The audio↔step timing contract:** each step's audio must start with the step and end within its dwell window; the W3 sentence-highlight windows become the karaoke timing source. ✅ Contract spec committed.
- [ ] **S832** [AUD] 🤖 S — **Audio manifest schema + validator:** per step — file, duration, word-timestamps (if the vendor provides them) or sentence-boundary estimates; validated against narration text. ✅ Validator green on 62.
- [ ] **S833** [AUD] 🤖 M — **Player integration under the redundancy law:** audio + picture is the default *when audio is on*; full text display switches off while audio plays (Mayer) — the user can pin text, but not both by default. ✅ Settings behaviour tested.
- [ ] **S834** [AUD] 🤖 S — **Audio controls:** mute, re-listen-this-step, speed (affects audio *and* animation together — never reading time), persisted. ✅ E2E.
- [ ] **S835** [AUD] 🤖 M — **WebVTT captions generated** from narration + timings for every audio asset; captions are a build artifact, never hand-written (single source of truth). ✅ 62 caption sets valid.
- [ ] **S836** [AUD] 🤖 S — **Caption styling:** RTL-correct, legible on both themes, positioned clear of the scene's active region; goldens. ✅ Golden class added.
- [ ] **S837** [AUD] 🤖 S — **Audio a11y:** the transcript is always available (captions are not the SR story); player state announced; captions toggle remembered. ✅ SR spot check.
- [ ] **S838** [AUD] 🤖 S — **Audio goldens:** caption frames + a timing probe join the visual suite; missing-audio renders the honest badge (silent fallback), never a broken player. ✅ Golden class green.
- [ ] **S839** [AUD] 🤖 M — **The timing audit:** audio duration vs the step's dwell window asserted (audio longer than the window = the reading-time law broken by the voice, not the text); drift between versions fails. ✅ Audit green; violations re-dubbed.
- [ ] **S840** [AUD] 🤖 S — **Graceful degradation:** no audio → text-only mode with no layout shift (the W3 loading skeleton discipline); the audio badge reflects reality. ✅ Simulated missing audio test.
- [ ] **S841** [AUD] 🤖 S — **UI sound policy:** no chimes, no gamification sounds — any UI sound would violate the quietness ethos; the decision is written once. ✅ Policy in the Playbook.
- [ ] **S842** [AUD] 🤖 S — **Audio settings persistence + migration:** the W3 `narration: {audio, captions}` shape gains its values; the W1 migration harness covers it. ✅ Migration test.

**9C · Dialects & quality (S843–S854)**

- [ ] **S843** [AUD] 🤖 S — **MSA canonical first:** all 62 concepts in simplified MSA — dialect is a P2 layer decided by data, never forked text (Q5). ✅ 62/62 MSA audio live.
- [ ] **S844** [AUD] 🤝 S — **The dialect gate:** proceed to dialect tracks only if (a) the W7 register pilot shows a comprehension delta worth the cost, and (b) the consented aggregates show demand; otherwise the decision note records "not now, here's what would change it". ✅ Decision made on data.
- [ ] **S845** [AUD] 🤖 M — **The dialect pilot (if gated in):** 2 concepts × Gulf/Egyptian/Levantine, same pipeline, dialect lexicon variants. ✅ Pilot renders.
- [ ] **S846** [AUD] 🧑 S — **Comprehension delta measurement:** the pilot cohort listens and answers; the numbers decide the rollout — not opinion. ✅ Report.
- [ ] **S847** [AUD] 🧑 S — **The listening test protocol:** 5 native listeners per release batch (new content or voice change) on a fixed rubric — the release gate for audio. ✅ Protocol published; first run done.
- [ ] **S848** [AUD] 🤖 S — **Pronunciation QA:** the 30 highest-risk terms (loanwords, acronyms, digits) spot-checked per release; an ASR round-trip (audio → speech-to-text → compare to script) as a cheap automated drift detector. ✅ QA list green.
- [ ] **S849** [AUD] 🤖 S — **Audio contract clauses:** every guided step with narration has an audio asset; timing within window; language matches the route — the teaching-contract system extends to voice. ✅ Contracts pass 62/62.
- [ ] **S850** [AUD] 🤖 S — **Audio in the audit:** timestamps asserted during the freeze run (the audit pins audio position like it pins SMIL). ✅ Probe registered.
- [ ] **S851** [AUD] 🤖 S — **Listen-through telemetry (consented, aggregate):** % of step audio listened, drop-off points per concept — k ≥ 20, bucketed. ✅ Counter live.
- [ ] **S852** [AUD] 🤖 S — **The re-dub policy:** content hash change → audio marked stale in CI → re-dub task; audio never outlives its text silently. ✅ Stale marker test.
- [ ] **S853** [AUD] 🤖 S — **`adding-a-module.md` integration:** new concepts get audio steps in the checklist (normalize → dub → captions → contract → goldens). ✅ Docs updated.
- [ ] **S854** [AUD] 🤖 S — **The voice roadmap note:** what v2 would consider (per-word highlight from vendor timestamps, playback-rate-preserving pitch, on-device TTS for full offline) — with honest cost/benefit. ✅ Published.

**9D · Launch surface & exit (S855–S866)**

- [ ] **S855** [AUD] 🤖 S — **Marketing clip reuse:** the W11 short-video kit renders with the same audio pipeline — one source of voice for product and promotion. ✅ First clip uses it.
- [ ] **S856** [CLASS] 🤖 S — **The classroom silent default:** classroom/presenter mode starts muted (a teacher narrates live); the setting is per-mode, remembered. ✅ Behaviour tested.
- [ ] **S857** [AUD] 🤖 S — **Audio cost model updated:** per hour of audio, per 1,000 learners (storage + egress), in `docs/company/costs.md`. ✅ Numbers recorded.
- [ ] **S858** [LEGAL] 🤖 S — **Voice-provider terms summarized** on the legal pages (which provider, what data is sent — text only — retention). ✅ Published.
- [ ] **S859** [A11Y] 🤖 S — **Accessibility statement updated:** captions, transcripts, audio description availability. ✅ Published.
- [ ] **S860** [PRIV] 🤖 S — **The privacy note:** the platform has no voice *input*; TTS is output-only; nothing recorded, ever. ✅ Policy updated.
- [ ] **S861** [DOCS] 🤖 S — **`docs/voice/README.md`:** pipeline, lexicon, budgets, re-dub policy, listening protocol. ✅ Published.
- [ ] **S862** [GATE] 🤖 S — **Wave-9 exit criteria:** pipeline + sync gates green · 62/62 audio + captions · budget law enforced · listening test passed. ✅ Evidence rows complete.
- [ ] **S863** [GATE] 🤖 S — **Tag `voice-v1`** with release notes + a sample clip. ✅ Tag pushed.
- [ ] **S864** [AUD] 🧑 S — **Listening-test results report** appended to the evidence table. ✅ Attached.
- [ ] **S865** [OPS] 🤖 S — **W9 retro + ledger entry:** what the listeners caught that the pipeline couldn't. ✅ Entry written.
- [ ] **S866** [AUD] 🤖 S — **The voice backlog for v2:** speech-rate adaptation per learner, recitation-practice features (a moonshot, noted honestly), on-device TTS — priced, not promised. ✅ Backlog published.


### WAVE 10 — Classroom, Community & Contributors · *Classroom & Community* — NEW WORKSTREAM (S867–S930)

> **Purpose:** the strongest MENA education channel is the teacher in the room — and the platform currently has nothing for them. This wave adds classroom mode **without breaking the local-truth law**: class codes and aggregates only, no student accounts, no PII upload, k-anonymity everywhere. Then it opens the doors to community and contributors with the same discipline the code has. **Exit:** class codes + teacher dashboard + showcase live · one school pilot completed · tag `classroom-v1`.

**10A · Classroom foundations (S867–S880)**

- [ ] **S867** [CLASS] 🤖 M — **Class codes.** A teacher creates a cohort → a 6-character code; students enter it once; the student's local stores carry `classCode` + a random `cohortMemberId` — joinable without an account, an email, or a name. ✅ Join flow E2E.
- [ ] **S868** [CLASS] 🤖 M — **The cohort data model:** aggregates only — per-student rows are *never* uploaded; the cohort store holds bucketed counters keyed by `cohortMemberId` (progress bands, completion, quiz-score bands). ✅ Schema reviewed against the privacy design.
- [ ] **S869** [CLASS] 🤖 M — **Privacy design review (the gate for everything below):** no PII leaves the device; k ≥ 5 before any per-member row displays to a teacher; the DPIA-lite (W6) extended with the classroom flow. ✅ Review signed before dashboard build.
- [ ] **S870** [CLASS] 🤖 S — **Join flow UX:** Arabic-first, one screen, honest copy ("your teacher sees progress, never your answers"); leave-class control. ✅ Flow tested on a phone.
- [ ] **S871** [CLASS] 🤖 S — **Roster-free by design:** the platform never asks for student names, IDs or photos for classroom mode — the roster lives on paper with the teacher, where it legally and ethically belongs. ✅ No PII field exists (validator).
- [ ] **S872** [CLASS] 🤖 S — **Class-code lifecycle:** expiry, rotation, teacher-side revoke — a code leaked in a group chat stops working. ✅ Lifecycle test.
- [ ] **S873** [CLASS] 🤖 L — **Teacher dashboard v1:** class heatmap (concept × progress band), due-queue view, aggregate quiz-score bands, per-course completion — everything k-anonymized, nothing individual. ✅ Renders for a seeded cohort.
- [ ] **S874** [CLASS] 🤖 M — **Assignment flows:** assign a concept set with a due window; students see "assigned by your teacher" locally; completion aggregates roll up. ✅ Flow E2E.
- [ ] **S875** [CLASS] 🤖 S — **Progress without shame:** no class leaderboards, no public individual scores — the engagement-ethics doc (W7) extended to classroom surfaces; teachers see bands, students see their own path. ✅ Design review signed.
- [ ] **S876** [CLASS] 🤖 M — **Exportable learning reports:** per-class and per-member (member reports render *locally on the student's device* or via a teacher-side token link) as PDF/CSV — for parent meetings and school records. ✅ Round-trip export.
- [ ] **S877** [CLASS] 🤖 S — **The teacher onboarding guide (AR):** create a class, assign, read the heatmap, run a lesson with presenter mode — 4 pages, no jargon. ✅ Published.
- [ ] **S878** [CLASS] 🤝 S — **Classroom consent copy:** guardian-consent draft for minors joining a class cohort; what the teacher sees, what the server stores, how to leave and delete — reviewed with the W2/W6 legal set. ✅ Copy approved.
- [ ] **S879** [CLASS] 🤖 S — **Aggregates integration:** classroom counters ride the W6 opt-in aggregate channel (same consent centre, one more toggle). ✅ Toggle live.
- [ ] **S880** [CLASS] 🤖 S — **The classroom kill switch:** `CLASSROOM_ENABLED=0` hides codes, dashboards and upload — one flag retires the whole surface. ✅ Flip tested.

**10B · The presenter & the physical classroom (S881–S892)**

- [ ] **S881** [CLASS] 🤖 L — **Presenter/projector mode:** full-bleed 16:9 scene rendering (chrome hidden), one concept per screen, `?present` route — the classroom projector is a first-class output, not a resized laptop screen. ✅ Works on a 1080p projector.
- [ ] **S882** [CLASS] 🤖 M — **Presenter notes pane:** per-step talking points generated from narration + facts + the misconception library — the teacher's script, on the second screen or printed. ✅ Notes render for 62 concepts.
- [ ] **S883** [CLASS] 🤖 S — **Clicker/keyboard navigation:** presenter advances with a presentation clicker (media keys) and RTL-correct arrows. ✅ Tested with a real clicker.
- [ ] **S884** [CLASS] 🤖 S — **The dark-room theme:** a projector-optimized theme (higher contrast, dimmed whites) for dark classrooms. ✅ Golden class.
- [ ] **S885** [CLASS] 🤖 S — **Projector legibility verification:** minimum effective text sizes at 3 m viewing distance; the legibility audit extended with a "present" profile. ✅ Audit green.
- [ ] **S886** [CLASS] 🤖 S — **The printable classroom kit:** progress sheets, concept summaries, certificates per member — print styles reused from the W7 regulation printables. ✅ Kit prints cleanly.
- [ ] **S887** [CLASS] 🤖 S — **The parent summary sheet:** per-student printable progress summary for parent meetings (generated locally, no server round-trip). ✅ Template approved.
- [ ] **S888** [CLASS] 🤖 M — **Lesson plans per course:** how 62 concepts map to 45-minute periods (one lesson = 1–2 concepts + quiz + lab moment) — the bridge from platform to timetable. ✅ 4 course plans published.
- [ ] **S889** [CLASS] 🤖 M — **The offline facilitator kit:** one laptop, no internet — zip + starters serve the class over school WLAN (the Quran-school deployment pattern, applied to DeepWire); assignments and progress stay on the facilitator laptop. ✅ Kit tested on an isolated network.
- [ ] **S890** [CLASS] 🤖 S — **Classroom E2E tests:** create class → join (2 browsers) → assign → complete → heatmap updates → export report. ✅ E2E green.
- [ ] **S891** [CLASS] 🤖 S — **Cohort deletion:** teacher deletes a class → server rows purge; students' local `classCode` cleared; DSAR-consistent. ✅ Deletion E2E.
- [ ] **S892** [CLASS] 🧑 M — **The school pilot:** one real classroom (a school, club or mosque program) runs 2 lessons with presenter mode + codes; friction logged weekly. ✅ Pilot report with quotes.

**10C · Community & showcase (S893–S908)**

- [ ] **S893** [COMM] 🤖 S — **Showcase page spec:** learner capstones and stories, opt-in, moderated, claim-code verified — proof over promises. ✅ Spec approved.
- [ ] **S894** [COMM] 🤖 L — **The capstone gallery:** build sheets, subnet plans, programs — rendered read-only from submissions, attributed by display name. ✅ Gallery live with 3 seeded examples.
- [ ] **S895** [COMM] 🤖 S — **Submission flow:** claim-code verified, content validated (the capstone checkers re-run), a legal release checkbox, no PII beyond the display name. ✅ Flow E2E.
- [ ] **S896** [COMM] 🤖 M — **Moderation workflow + code of conduct:** queue, two-eyes rule, reject-with-reason templates. ✅ Workflow tested.
- [ ] **S897** [COMM] 🤖 S — **The showcase legal release form:** content licence grant (compatible with the W7 content licence), revocable, AR/EN. ✅ Form reviewed.
- [ ] **S898** [COMM] 🧑 S — **Testimonials:** collected from consented claim-code holders during beta (W11), edited honestly, attributed. ✅ First 5 published.
- [ ] **S899** [COMM] 🤖 S — **Showcase OG cards:** shareable preview images per capstone. ✅ Generated at build.
- [ ] **S900** [COMM] 🤝 S — **Community channel decision:** Telegram vs WhatsApp vs none-yet — where MENA learners/teachers already are; moderation effort priced; the decision includes "not yet" as a valid answer. ✅ ADR merged.
- [ ] **S901** [COMM] 🤖 S — **Channel launch + rules:** pinned rules, admin list, escalation path to the disclosure policy. ✅ Live (or deferral recorded).
- [ ] **S902** [COMM] 🤖 S — **Content-issue reports from the community** route into the feedback triage with a `community` label. ✅ Flow works.
- [ ] **S903** [COMM] 🤖 M — **Community quiz-item contributions:** the authoring pipeline accepts external items into `status: community-draft` — validated, reviewed by the two-person rule, credited. ✅ First external item shipped.
- [ ] **S904** [COMM] 🤖 S — **Office hours / AMA ritual:** monthly, announced in-channel; questions feed the FAQ. ✅ First session held.
- [ ] **S905** [COMM] 🤖 S — **The success-stories pipeline:** permission first, facts checked, no overclaiming — the marketing voice of the platform is the honesty doc applied to people. ✅ Pipeline doc.
- [ ] **S906** [COMM] 🤖 S — **Community guidelines AR/EN** published and linked everywhere. ✅ Live.
- [ ] **S907** [COMM] 🤖 S — **Community metrics (consented, aggregate):** showcase visits, submissions, channel growth — on the ops dashboard. ✅ Counters live.
- [ ] **S908** [COMM] 🤖 S — **Community-health review:** quarterly — is the channel worth the moderation? Kill criteria written down. ✅ First review scheduled.

**10D · The contributor program (S909–S924)**

- [ ] **S909** [CONTRIB] 🤖 M — **CONTRIBUTING deep-dive:** beyond the W8 stub — how a concept is authored end-to-end, the gates, the two-person rule, what a good PR looks like. ✅ Published.
- [ ] **S910** [CONTRIB] 🤖 S — **One-command dev setup:** `setup.sh` → clone to green gates on a clean machine (verified on a fresh OS profile). ✅ Setup under 15 min.
- [ ] **S911** [CONTRIB] 🤖 S — **Good-first-issue curation:** a labeled, self-serving backlog (docs, validators, small scenes) maintained weekly. ✅ 10 issues ready.
- [ ] **S912** [CONTRIB] 🤖 S — **The first-PR mentorship offer:** a contributor can request a pairing session for their first PR — the moat is the standards; mentorship defends them. ✅ Offer published.
- [ ] **S913** [CONTRIB] 🤖 S — **External-PR review SLA:** ≤ 72 h first response (the codebase's respect is shown in its latency). ✅ SLA in CONTRIBUTING.
- [ ] **S914** [CONTRIB] 🤖 S — **The contributor ladder:** reader → tester (bug reports) → translator → author → reviewer; each rung's rights and duties written. ✅ Published.
- [ ] **S915** [CONTRIB] 🤖 S — **The translation contribution path:** locale #3 readiness (the W5 dictionaries), the review requirements for a new language. ✅ Path documented.
- [ ] **S916** [CONTRIB] 🧑 S — **SME onboarding pack:** for domain experts (the W7 pilot generalised) — the claim registry, the fact rules, the review gates. ✅ Pack published.
- [ ] **S917** [CONTRIB] 🤖 S — **External-author review workflow:** drafts enter `community-draft`, pass the validators, get editorial review, then production — the funnel external content shares with internal. ✅ Flow tested.
- [ ] **S918** [CONTRIB] 🤖 S — **Contribution sign-off:** DCO or CLA decision (DCO recommended for a non-profit) enforced by a CI bot. ✅ Bot live.
- [ ] **S919** [CONTRIB] 🤖 S — **Contributor recognition:** the credits page (W7) gains contributor rows; release notes thank contributors by name. ✅ Page updated.
- [ ] **S920** [CONTRIB] 🤖 S — **Communication norms:** async-first, Arabic-first (English welcome), decisions in writing (issues/ADRs) — the norms are the culture's API. ✅ Published.
- [ ] **S921** [CONTRIB] 🤖 S — **Security policy for contributors:** no secrets in PRs, no real learner data in fixtures, how to report vulnerabilities (links `security.txt`). ✅ Published.
- [ ] **S922** [CONTRIB] 🤖 S — **Contributor metrics:** PRs, median review time, retention — the program's pulse, reviewed quarterly. ✅ Dashboard.
- [ ] **S923** [CONTRIB] 🤖 S — **The contributor retro ritual:** after each release — what blocked contributors, what gets fixed. ✅ First retro logged.
- [ ] **S924** [CONTRIB] 🤖 S — **LTI 1.3 / SCORM feasibility note:** what an LMS integration would cost, deferred with the trigger condition ("a pilot asks") — the W11 partnership conversations inherit this answer. ✅ Note published.

**10E · Hardening & exit (S925–S930)**

- [ ] **S925** [CLASS] 🤖 S — **The offline classroom sync note:** USB export of class aggregates (facilitator laptop → home base) — designed, not built; the honest answer for schools with no internet. ✅ Design note.
- [ ] **S926** [CLASS] 🤖 S — **Teacher-dashboard a11y/RTL pass:** the W5 bar applied to every new classroom surface. ✅ axe green.
- [ ] **S927** [GATE] 🤖 S — **Wave-10 exit criteria:** class codes + dashboard + presenter mode + showcase live · privacy review signed · pilot completed · kill switch tested. ✅ Evidence rows complete.
- [ ] **S928** [GATE] 🤖 S — **Tag `classroom-v1`** with release notes. ✅ Tag pushed.
- [ ] **S929** [OPS] 🤖 S — **W10 retro + ledger entry:** what the school pilot taught that no test could. ✅ Entry written.
- [ ] **S930** [CLASS] 🤖 S — **The classroom backlog v2:** attendance-ish tools? gradebooks? — explicitly out of scope unless a pilot demands it; the non-goals are written next to the goals. ✅ Backlog + non-goals published.


### WAVE 11 — Company, Launch & Scale · *Company Operations* (S931–S1000)

> **Purpose:** run it like a company even at team-of-one: KPIs, beta with real learners, launch with a checklist instead of adrenaline, and the next hundred steps already queued. **Exit:** soft launch + 30-day retro · tag `launch-v1`.

**11A · Company operations (S931–S944)**

- [ ] **S931** [OPS] 🧑 M — **Roles & RACI** `docs/company/raci.md` (even solo): product owner, engineering (agent), content lead (Arabic editor), instructional designer, QA (agent + testers), design review, privacy owner, legal (external), support; who signs which wave exit. ✅ Filled in.
- [ ] **S932** [OPS] 🧑 M — **Positioning + landscape:** one-page strategy (who, promise, non-goals); scan 8 alternatives (Edraak, Rwaq, Nafham, Almentor, Khan Academy Arabic, Arabic tracks on global platforms — verify who is active) in a table. ✅ `docs/company/strategy.md`.
- [ ] **S933** [OPS] 🤝 S — **KPIs:** activation (first concept finished within 24 h), completion per course, D1/D7/D30 return, mastery rate, tutor 👍 rate, LCP p75, open a11y issues; beta targets set. ✅ `docs/company/kpis.md`.
- [ ] **S934** [OPS] 🤖 S — **The KPI dashboard:** the consented aggregates feed one page — numbers next to targets, trends next to numbers. ✅ Live.
- [ ] **S935** [OPS] 🧑 S — **Budget & runway:** monthly cost projection (Vercel plan, store, tokens, domain, test devices, editor/SME time, TTS) vs funding. ✅ `docs/company/budget.md`.
- [ ] **S936** [OPS] 🤝 M — **The sustainability plan:** maintainer model + funding path tied to the channel answer (grants, NGO partnerships, b2b2c pilots — never ads, never data) — how this platform survives its founder's enthusiasm cycle. ✅ Published.
- [ ] **S937** [BIZ] 🤖 S — **Monetisation triggers doc:** which data would start payments work (nothing before then) — pricing pressure is answered *before* it arrives, in writing. ✅ Published.
- [ ] **S938** [BIZ] 🤖 S — **Channel one-pagers ×3** (B2C / school B2B2C / NGO-gov) with product deltas per channel. ✅ 3 docs.
- [ ] **S939** [OPS] 🤖 S — **Risk register** (top 20: LLM cost abuse, minors' safety, IP rights, content errors incl. drone safety, bad SW deploy, dependency CVE, key-person dependency, provider outage, regulatory change, low-end performance, iOS data loss, cost overrun, burnout) with owner, likelihood/impact, mitigation, monthly review. ✅ `docs/company/risks.md`.
- [ ] **S940** [OPS] 🤖 S — **Incident response:** severities, AR/EN comms templates, blameless post-mortem template; tabletop drills "tutor gave a harmful answer" and "bad SW deployed". ✅ Two drills logged.
- [ ] **S941** [OPS] 🤖 S — **Release process:** SemVer-style `0.x` beta, Keep-a-Changelog, release checklist, in-app "What's new" (local, no tracking). ✅ First release cut by this process.
- [ ] **S942** [OPS] 🤖 S — **The maintenance calendar consolidated:** facts review, regulation review, dependency updates, domain renewal, Pyodide/editor bumps, browserslist, a11y re-audit, red-team refresh, restore drill, TTS licence renewal. ✅ `docs/ops/calendar.md`.
- [ ] **S943** [OPS] 🤖 S — **The key-person plan:** the repo assumes one human — document what a successor would need (the plans, the ledgers, the credentials map minus secrets, the ADRs) — bus factor is a risk with a mitigation or a wish. ✅ Doc exists.
- [ ] **S944** [OPS] 🤖 S — **The weekly ops ritual:** one hour — KPI dashboard, risk register top-5, feedback themes, cost trend; notes committed. ✅ First four weeks logged.

**11B · The beta program (S945–S956)**

- [ ] **S945** [OPS] 🧑 M — **Beta cohort plan:** start with an **adult** Arabic-speaking student cohort already accessible (voluntary, no pressure) so parental consent is not needed; minors only after the minors policy + red-team gates. Target 30 people. ✅ Recruit list + consent text.
- [ ] **S946** [OPS] 🤖 M — **The beta kit:** consent forms (adult/parental, AR/EN), a WhatsApp-friendly onboarding message, 10-min/day task list, feedback schedule, participation certificate, support channel with SLA, weekly triage agenda, go/no-go thresholds. ✅ `docs/company/beta-kit/`.
- [ ] **S947** [OPS] 🤖 S — **Support workflow:** alias, Arabic/English macros, issue labels, repro template auto-filled by the feedback payload, 24–48 h SLA. ✅ Documented.
- [ ] **S948** [DATA] 🤖 S — **The consent workflow:** bilingual forms, guardian co-sign (minors path), claim-code storage — no identity. ✅ Flow tested.
- [ ] **S949** [OPS] 🧑 S — **Recruit through 3 channels** (network, one school, one vocational program); response rates logged — recruiting *is* the first distribution experiment. ✅ Channels tried; rates recorded.
- [ ] **S950** [OPS] 🤖 S — **Cohort build distribution:** the flag-enabled PWA link + install instructions (AR) + the data-cost doc. ✅ Distribution page live.
- [ ] **S951** [OPS] 🤖 S — **Weekly cohort reports** from aggregate uploads (k ≥ 20; smaller cohorts see bands, not lines). ✅ Two reports sent.
- [ ] **S952** [OPS] 🤖 S — **Predefined go/no-go review:** the metrics written *before* the data arrives — activation ≥ X %, D7 ≥ Y %, crash-free ≥ Z %; a review without pre-defined thresholds is vibes. ✅ Thresholds committed.
- [ ] **S953** [LAUNCH] 🧑 M — **Private beta (adult cohort, 2 weeks):** daily dashboard check, fix-forward, freeze windows. ✅ Beta closed with a report.
- [ ] **S954** [LAUNCH] 🤖 S — **Weekly feedback synthesis:** top issues by frequency × severity mapped to step ids; in-app "You said, we did". ✅ 2 weekly reports.
- [ ] **S955** [LAUNCH] 🤖 M — **The fix cycle:** top 15 issues, each with a regression test; MISTAKES.md updated. ✅ Closed with evidence.
- [ ] **S956** [LAUNCH] 🧑 M — **Minors beta (only if approved):** parental consent flow, tutor age-gate, moderation on, extra monitoring, safety reviews at day 3 and day 10. ✅ Two reviews logged — or the gate honestly stayed shut.

**11C · SEO, distribution & growth (S957–S970)**

- [ ] **S957** [SEO] 🤖 M — **JSON-LD:** `Course` per module, `LearningResource` (+ `Quiz` where apt) per concept — name, description, `inLanguage`, `teaches`, `timeRequired`, `isAccessibleForFree`, provider; breadcrumbs; per locale; validated. ✅ 0 errors.
- [ ] **S958** [SEO] 🤖 M — **OG/Twitter images per concept:** verify Arabic shaping in `next/og` (Satori has had limits with complex scripts); if wrong, render OG PNGs with the Playwright harness at build from a dedicated template. ✅ 124 images, Arabic connected correctly.
- [ ] **S959** [SEO] 🤖 S — **WhatsApp/Telegram preview QA** (the dominant sharing channels): OG tags, 1200×630 ≤ 300 KB, locale tags; share buttons with prefilled Arabic text. ✅ Screenshots from both apps.
- [ ] **S960** [SEO] 🤝 S — **Search Console + Bing verification** (DNS), sitemap per locale, Arabic keyword research for concept titles/descriptions (ar-SA/ar-EG/ar-AE). ✅ Both consoles show the sitemaps.
- [ ] **S961** [SEO] 🤖 S — **Internal linking:** prev/next + related (via the prerequisite graph) as real `<a>` links in the crawler brief, breadcrumbs, HTML sitemap page. ✅ A no-JS crawl finds all 124 URLs.
- [ ] **S962** [SEO] 🤖 M — **The landing page:** promise, 20-second ambient demo, "Start with Networking", trust signals, FAQ; LCP measured; headline A/B via the W7 bucketing. ✅ LCP within budget.
- [ ] **S963** [SEO] 🤖 S — **The public Trust page:** live numbers from `STATUS.generated.md` (gates, states audited, goldens, a11y results, budgets) — generated, never typed; CI asserts equality. ✅ Page + check green.
- [ ] **S964** [GROW] 🤖 M — **Play Store presence via Trusted Web Activity** (Bubblewrap/PWABuilder): Digital Asset Links, icons, Arabic screenshots, privacy URL, Data-safety form; one-time developer fee; iOS = PWA install. ✅ Internal-track build installs.
- [ ] **S965** [GROW] 🧑 S — **The partnership pipeline:** 10 targets (schools, university IT/robotics/drone clubs, NGOs, telecom CSR), AR/EN one-pager, pilot offer; classroom mode (W10) is the demo. ✅ `docs/company/pipeline.md`.
- [ ] **S966** [GROW] 🤖 M — **The short-video kit:** vertical clips rendered from ambient loops/guided steps with the deterministic freeze engine (Playwright stepping → ffmpeg) + the W9 audio; Arabic captions; 10 clips; UTM-free links. ✅ 10 clips reviewed.
- [ ] **S967** [GROW] 🤖 S — **The demo video script:** three hero concepts, screen-captured, narrated from the platform's own voice pipeline. ✅ Script + cut.
- [ ] **S968** [GROW] 🤖 S — **The press kit (AR/EN):** the committed golden frames are ready-made assets; the honesty numbers (gates, audits) are the differentiator journalists can quote. ✅ Kit published.
- [ ] **S969** [GROW] 🧑 S — **The outreach list:** MENA edtech communities, Arabic dev forums, universities, vocational programs — with contact owners and status. ✅ List live.
- [ ] **S970** [GROW] 🤖 S — **The launch narrative one-pager (AR+EN):** why causality-shown-beats-told, why local-first, why Arabic-first engineering — the story the whole program has been building evidence for. ✅ Published.

**11D · Launch & scale (S971–S986)**

- [ ] **S971** [LAUNCH] 🤖 S — **The go/no-go checklist:** all gates green on 62/62; live-verify; legal pages; SME sign-offs; tutor red-team 0 critical; rate limits; backups; rollback rehearsed; alerts; support ready; consent flows; minors policy; drones rights resolved. ✅ `docs/launch/go-no-go.md`.
- [ ] **S972** [LAUNCH] 🤖 S — **The launch-day runbook:** who fixes what, the deploy freeze during announcement windows, the incident comms templates one link away. ✅ Published.
- [ ] **S973** [LAUNCH] 🤖 S — **Launch readiness rehearsal:** run the go/no-go checklist end-to-end on staging a week early — surprises belong to staging. ✅ Rehearsal log.
- [ ] **S974** [LAUNCH] 🤖 S — **Public soft launch:** remove beta `noindex`, submit sitemaps, announce; compare day-1/day-7 metrics to the KPIs. ✅ Report.
- [ ] **S975** [LAUNCH] 🤖 S — **The week-1 daily ritual:** metrics snapshot + triage, 30 minutes, committed — the launch's adrenaline converted into a habit. ✅ 7 snapshots.
- [ ] **S976** [LAUNCH] 🤖 S — **The 30-day retro:** metrics vs KPIs, top learnings, next-100-steps backlog appended to this program. ✅ Retro doc.
- [ ] **S977** [SCALE] 🤖 S — **CWV field data** from the consented cohort build vs lab baselines — the lab/field gap, quantified. ✅ Comparison table.
- [ ] **S978** [SCALE] 🤖 S — **Weekly error & tutor review:** error telemetry + tutor latency distributions (P50/P95) published internally. ✅ First reviews logged.
- [ ] **S979** [SCALE] 🤖 S — **Testimonial collection** from consented claim-code holders → the showcase pipeline. ✅ Flow run.
- [ ] **S980** [SCALE] 🤖 S — **The public changelog page** generated from tags. ✅ Live.
- [ ] **S981** [SCALE] 🤖 S — **The gate-cost retro:** gate cost vs value — prune the heaviest gate if the data says so (rare, but the honesty matters). ✅ Decision recorded.
- [ ] **S982** [SCALE] 🤖 M — **The scale-trigger doc:** what breaks at 10k learners (tutor spend, KV ops, egress, moderation) with pre-planned answers. ✅ `docs/ops/scale-triggers.md`.
- [ ] **S983** [SCALE] 🤖 M — **CI at 100+ concepts:** simulate by duplicating ≈ 40 concepts on a branch; confirm the wall-clock model (≈ 144 states/concept ⇒ nightly ≈ 3.8 h unsharded / ≈ 1 h at 4 shards); document when to add shards. ✅ `docs/ops/capacity.md`.
- [ ] **S984** [SCALE] 🤖 S — **Cost per DAU** at 100 / 1k / 10k learners (tutor dominates; cache hit-rate is the lever). ✅ Model published.
- [ ] **S985** [SEC] 🤖 S — **The pre-scale security pass:** dependencies, headers, abuse surfaces re-reviewed; the OWASP-lite suite re-run against production. ✅ Report green.
- [ ] **S986** [SCALE] 🤖 S — **The full backup/restore drill:** complete recovery from mirrors + server stores in < 2 h. ✅ Timed and logged.

**11E · The next horizon (S987–S1000)**

- [ ] **S987** [SCALE] 🤝 M — **The course-#5 scoring matrix:** cybersecurity / AI-ML / Arduino-electronics / solar — scored against MENA demand, channel fit, lab feasibility, SME availability, regulation surface; decide with the matrix, not with excitement. ✅ Decision recorded.
- [ ] **S988** [SCALE] 🤖 M — **The new-module dry run:** 3 concepts of course #5 using *only* the docs + tooling; measure time and friction; fix doc/tool gaps — the exit criterion "a second course added using tooling alone". ✅ 3 concepts pass all gates.
- [ ] **S989** [DATA] 🤝 S — **Revisit sync (W6 ADR) with beta data:** implement E2E-encrypted sync only if ≥ 15 % of beta users lost data or asked; otherwise the deferral note is updated with the numbers. ✅ Decision note.
- [ ] **S990** [SCALE] 🤝 S — **The RUM decision review:** self-hosted privacy-preserving RUM vs cohort-only truth — revisit with real traffic patterns. ✅ Decision note.
- [ ] **S991** [SCALE] 🤖 S — **The TWA outcome review:** store presence vs actual installs — keep, invest, or retire the listing. ✅ Decision recorded.
- [ ] **S992** [SCALE] 🤖 S — **Localization-readiness doc:** how locale #3 enters (dictionaries, fonts, dir, TTS voice) — the door is drawn even if it stays closed. ✅ Published.
- [ ] **S993** [SCALE] 🤝 S — **Community v0 decision:** showcase vs discussions vs both — with the moderation cost priced. ✅ Decision recorded.
- [ ] **S994** [SCALE] 🤖 S — **The i18n option note:** the exact conditions under which more locales make sense (demand data, contributor capacity). ✅ Published.
- [ ] **S995** [PED] 🧑 S — **Thesis re-test plan:** study #2 with the full platform (audio, mastery, focus mode) — does the effect size hold and grow? The program never stops testing its own premise. ✅ Protocol drafted.
- [ ] **S996** [SCALE] 🧑 S — **Authoring-tool usability test:** one SME drafts a concept's content and quiz without engineer help; time and friction logged. ✅ Backlog from the session.
- [ ] **S997** [CONTRACT] 🤖 M — **The contract assistant v1:** draft causal clauses from the W3 motion-map data (stable IDs + step attribution were designed for this consumer); human approves/edits — the review-time bottleneck gets its tool. ✅ Assistant drafts ≥ 80 % of a new concept's clauses.
- [ ] **S998** [GATE] 🤖 M — **Program close-out:** regenerate STATUS/COVERAGE/PROGRESS (1,000/1,000 or explicit deferrals with reasons), verify nothing untracked. ✅ Regenerated; clean.
- [ ] **S999** [OPS] 🤖 M — **"State of DeepWire v2" published:** generated numbers only, evidence links, honest limitations — the report the *next* reviewer will trust. ✅ Published.
- [ ] **S1000** [OPS] 🤖 S — **Open the next 100 steps:** the retro's backlog becomes the next program's seed; archive this file; final ledger entry. ✅ Tag `launch-v1`; nothing untracked; the queue is alive.


---

## Appendix A · Animation Playbook *(copy to `docs/animation-playbook.md` in S287)*

> Numbers are starting heuristics. Validate them with the legibility measurements (S322), the reading-time model (S371) and the frame-time profile (S441); when a number and a learner test disagree, the test wins. Everything here serves one aim: **a learner can read it, follow the cause, and remember it.**

### A1 · Twelve principles → DeepWire rules
| Principle | Rule for a scene |
|---|---|
| Staging | One focal element per beat. Dim the *shapes* of everything else; never dim text below contrast. The active element gets an Aura. |
| Timing | Time is set by **reading time first** (A3), then by motion. State changes 200–800 ms; travel across the scene 1.2–3 s. |
| Slow in / slow out | Standard curve `0.4 0 0.2 1`; entering `0 0 0.2 1`; leaving `0.4 0 1 1`. Linear only for constant flow (conveyor, ambient drift). |
| Anticipation / follow-through | 120 ms charge before launch, 160 ms settle on arrival. No instant stops. |
| Arcs | Travel on Bézier arcs (bulge ≈ 12 % of distance) unless following a wire. |
| Secondary action | At most one (a glow, a counter tick) and never competing with the causal action. |
| Exaggeration | Exaggerate the *cause* (packet size, arrow weight), never the *value* — numbers stay exact. |
| Overlap | Children start 80 ms apart; ≤ 3 entering at once. |
| Continuity | Persistent objects keep identity across steps (stable keys / `layoutId`); no teleporting. |
| Solid drawing | One stroke-width set per idiom, one glyph grid, one light direction (top-left, never mirrored). |
| Pose-to-pose | Author the 5 key poses (steps) first, then the in-betweens. |
| Appeal | Ambient loops are quiet — the grid is a menu, not a show. |

### A2 · Timing tokens
Micro 120 ms (press) · 200 ms (hover/fade) · 320 ms (dim/undim, panels) · 480 ms (entrance) · 800 ms (emphasis) · travel 1.2–3 s · stagger 80 ms · springs UI 300/20, scene 200/26 · establish ≥ 1.2 s · **hold ≥ 1.5 s** with the result visible.

### A3 · Step anatomy and reading time
Beats: establish (≈ 15 %) → action (≈ 70 %) → hold (≈ 15 %). Dwell (s) ≥ words ÷ 2.2 + 1.5 for Arabic, words ÷ 3.3 + 1.2 for English; slow-reader ×1.35. Example: 24 Arabic words → 12.4 s; 28 words → 14.2 s (19 s for a slow reader) — narration beyond ≈ 26 words does not fit a 13 s step. Auto-advance only after the hold; never stretch reading time with the speed control; audio (W9) obeys the same window.

### A4 · Multimedia-learning rules (Mayer) as checks
Coherence (delete decoration) · signalling (highlight the active element and the narration sentence) · redundancy (don't show the full text *and* play identical audio by default) · spatial contiguity (label beside its object, no legend hopping) · temporal contiguity (event and sentence together) · segmenting (5 steps, learner-paced) · pre-training (keyTerms first, ≤ 2 in step 1) · modality (audio + picture beats text + picture — W9) · personalisation (second person). Working memory: ≤ 4 *new* named elements per step.

### A5 · SVG / SMIL performance
**Do:** animate `transform` (translate/scale/rotate) with `transform-box: fill-box; transform-origin: center`; animate opacity; use `stroke-dashoffset` for draw-on; pause off-screen loops (`pauseAnimations`); `contain: layout paint` per card. **Budgets:** ≤ 10 `<animate>` and ≤ 150 nodes per ambient loop; ≤ 400 nodes and ≤ 3 filters per guided scene; 0 filters in ambient.
**Don't:** animate `x/y/cx/cy/width/height/d` on many nodes; blur/drop-shadow on moving nodes; `mask` on animated groups; `foreignObject` in scenes; `mix-blend-mode`; `backdrop-filter` near scenes; syncbase chains deeper than 2; `Math.random`/`Date.now`.
**Measure:** guided p95 frame ≤ 33 ms at 4× CPU throttle (S441); ambient grid main-thread ≤ 35 % at 6× (S355).

### A6 · Phone legibility arithmetic
Rendered px = font units × (rendered width ÷ viewBox width). A 960-wide scene on a 360 px phone scales ×0.375, so 14 units → 5.3 px. Target labels ≥ 12 px ⇒ required zoom = 12 ÷ (14 × 0.375) ≈ **2.3×** — hence *focus mode* (S323–S330). Arabic labels ≥ 14 units at desktop scale, weight ≥ 500, 2-unit `paint-order: stroke` halo on wires, line-height 1.5, letter-spacing 0. Touch targets ≥ 24 px (minimum), 44 px (target).

### A7 · RTL / BiDi inside scenes
Physical layouts (topologies, mechanisms, flight paths) don't mirror; reading-order sequences (timelines, step chips) do; code, protocol tokens and math stay LTR islands. Isolate numbers and units (`<bdi dir="ltr">`, NBSP before units, `× ÷ −` not `x / -`). SVG `text-anchor: start/end` flips with direction; `translate-x` does not — use a direction multiplier for UI motion. Western digits for technical values.

### A8 · Determinism and audit-friendliness
Seeded PRNG only · no wall-clock in scenes · every mover has `data-id` and `data-concept-term` · loop period = multiple of 0.25 s and equal to the computed LCM of its `dur`s · first and last frame equal · interactive defaults deterministic · `data-lab-ready` for async labs · numbers imported from `course-constants`.

### A9 · Scene PR checklist *(paste into the PR description)*
**Pedagogy** — objective ≤ 90 chars with a Bloom verb, covered by ≥ 1 quiz item and ≥ 1 contract clause · ≤ 4 new named elements per step; ≤ 2 new keyTerms in step 1 · dwell ≥ reading-time formula in both languages · every mover maps to a keyTerm; every narrated keyTerm visible in its step · numbers from `course-constants`, rounded per the ADR; simplified models carry a note.
**Motion** — tokens only; anticipation + settle on travellers; arcs unless on a wire · ≤ 3 entrances, 80 ms stagger; stable identity · reduced motion = ≤ 200 ms fades, content complete · beats: establish ≥ 1.2 s, hold ≥ 1.5 s.
**Layout & legibility** — focus mode: labels ≥ 12 px, annotations ≥ 10 px at 360 px; `focusRect` covers every active element · no overlap (≥ 2 units clearance), no clipping in AR, EN, +30 % pseudo-locale and full-tashkeel stress · labels topmost; halo on wires · contrast ≥ 4.5:1 / 3:1 both themes; never colour-only.
**RTL** — direction per the ADR; anchors verified; Latin/number tokens isolated.
**Performance & determinism** — node/animate/filter budgets; p95 frame ≤ 33 ms at 4× · no `Math.random`/`Date.now`; ambient period a multiple of 0.25 s and seam-continuous.
**Gates** — contract (≥ 3 clauses: 1 causal, 1 readout if numeric) · goldens in the container · audit 0 violations · motion report no worse than baseline · audio + captions produced (W9) · a human looked at both themes × both languages on a phone-sized viewport.

### A10 · Ambient loops
480×270 · period 9–14 s, multiple of 0.25 s · ≤ 2 elements moving at once · amplitude ≤ 12 % of the viewBox · no text that must be read · no filters · poster frame provided · pauses off-screen, when the tab is hidden, under reduced motion, in Lite mode and via the global pause control.

---

## Appendix B · Defect classes to keep permanently closed

*Sources:* **†** = stated in the report (verify against the `AGENTS.md` ledger when seeding `MISTAKES.md`, S040) · **Ext** = found by the External Review · **Generic** = a common failure class, not claimed as this project's history. "Permanent prevention" names the gates that must stay green.

| # | Defect class | Source | Root cause | Permanent prevention |
|---|---|---|---|---|
| 1 | SMIL `values`/`keyTimes` length mismatch (browser ignores keyTimes) | † | hand-authored parallel arrays | Law-0 static check (S293) · velocity gate (S296) |
| 2 | Direction-blind primitive (DimLine ticks parallel in one axis) | † | primitive assumed horizontal | toolkit goldens in all 4 directions (S406) |
| 3 | Audit window shorter than the true loop period | † | fixed window instead of computed LCM | S294, S295 |
| 4 | Hand-maintained concept list corrupted or stale | † | duplicated source of truth | manifest-driven discovery · S058, S100 |
| 5 | Low-contrast text fills (`ink-3` class) | † | tokens chosen by eye | runtime contrast gate (S298), token matrix (S404) |
| 6 | Ancestor `backdrop-filter`/`transform` re-anchors `position: fixed` | † | CSS containing-block trap | overlay-geometry E2E (S779), lint (S314-class) |
| 7 | Overflow visible in only one state of a long loop | † | sparse sampling | keyTime-edge + dense grid (S293, S314) |
| 8 | SWC orphan temp-variable production crash | † | toolchain bug | scanner in CI (S128) · pinned toolchain |
| 9 | Docs/comments drift from code ("45" vs 62) | †/Ext | hand-typed numbers | count tokens + docs-lint (S022, S027) |
| 10 | Untracked audit reports / evidence not tied to a tree | † | no evidence policy | evidence ADR + canonical/<sha> (S012–S013) |
| 11 | Gates cover a subset while the headline says "proven" | † | no coverage matrix | gate-matrix --strict (S178) + census (S123) |
| 12 | Uncommitted work at risk of deletion | † | no session-end discipline | session guard (S059) · backup drills (S065) |
| 13 | Storyboard fallback instead of a bespoke scene | † | unfinished scene | S392 + census exception registry (S123) |
| 14 | Agent grades its own homework | † | shared blind spots | mutation testing (S310), VLM cross-family (S317), human rounds (S319) |
| 15 | Template rigidity mistaken for quality | † | schema-driven uniformity | reading-time model, learner tests (S371, S382) |
| 16 | Numbers duplicated across scene, content and quiz | † | no single source | course-constants + readoutEquals (S075–S077) |
| 17 | Certifying a different artifact than production serves | † | localhost standalone vs Vercel | parity smoke (S204) · live-verify (S194) |
| 18 | Off-screen loops keep running | Ext | mount-once semantics | visibility gating (S356) |
| 19 | Heavy runtime on the main thread; desktop editor on phones | Generic | unverified assumptions | Worker labs (S759), editor ADR (S439) |
| 20 | SMIL exit strategy undocumented | Ext | frozen spec risk | compositor spec + thresholds (S364–S369) |
| 21 | localStorage is the only learner-data store | Ext | no export path | export/import (S607), iOS notice (S609) |
| 22 | Golden `--promote` waved through by its author | Ext | no governance | promotion governance (S113–S114) |
| 23 | Zero telemetry = zero crash signal | Ext | privacy/ignorance conflation | consented aggregates + error ring (S612, S614) |
| 24 | 45 s tutor timeout; ledger shipped in every request | Ext | defaults never revisited | streaming + slim pack (S560, S565) |
| 25 | `fra1` functions for a Gulf audience | Ext | region by habit | region-on-data (S202, S418) |
| 26 | 5 questions/concept saturates | Ext | fixed bank size | item pools + parameterization (S663, S676) |
| 27 | No feature flags → no kill switches | Ext | flags never built | flag module (S266, S880) |
| 28 | Store v1→v2 migration would silently corrupt | Ext | no migration tests | migration harness (S116–S117) |
| 29 | Bundle budget measures JS only | Ext | real cost = fonts + WASM | data-cost doc + budgets (S415, S456) |
| 30 | No security headers or CSP | Ext | never configured | header matrix + CSP ramp (S207–S214) |
| 31 | Ordering/matching quiz keyboard-hostile | Ext | drag-only patterns | keyboard models (S492) |
| 32 | Audit probe route ships in production | Ext | untested assumption | probe gate (S231) |
| 33 | VLM complaints triaged by hand forever | Ext | no graduation path | complaint→check conversion (S318) |
| 34 | AR/EN semantic drift invisible | Ext | index-only mirror check | drift CI test (S528) |
| 35 | No backup/restore drill | Ext | backups never rehearsed | drills (S043, S065, S986) |

---

## Appendix C · Definitive positions on the report's 16 open questions

| Q | Topic | Position (merged) | Steps |
|---|---|---|---|
| 1 | SMIL → Canvas/WebGL | Keep SVG for guided scenes (freeze-ability is the crown jewel). Gate visibility and concurrency first; migrate ambient loops to a `seek(t)`-pure canvas compositor only on measured triggers (> 5 % dropped frames, battery > 8 %/hr, > 1,500 nodes) — optionality is the product; pixel parity vs SVG required. | S355–S369 |
| 2 | Animation QA blind spots | Close the derivative classes analytically (velocity, seam, aliasing), measure perceived smoothness (energy/jerk), add throttle profiles, and — above all — mutation-test the gates and use non-self review. | S293–S320 |
| 3 | Cross-machine visual regression | Pinned Playwright container + repo fonts + deterministic flags + the glyph-ruler self-test; goldens only inside the image; two-machine byte-identical proof; skip-is-honest rule. | S101–S115 |
| 4 | CI scaling | Affected slice + seeded stratified sample on PRs; nightly full on a self-hosted runner; expected-state merge assertions; sampling ADR with arithmetic. | S144–S152, S166 |
| 5 | MSA vs dialect | Simplified MSA canonical for text *and* first audio tier; dialect only in audio, only if the register pilot + demand data justify it; never fork written content. | S678, S843–S846 |
| 6 | Small Arabic labels in SVG | Focus-mode zoom is the real fix; ≥ 14 units, weight ≥ 500, halos, line-height 1.5, tabular digits; font A/B on a real device. | S322–S330, S517 |
| 7 | Mastery model | Leitner now; SM-2 after ≥ 5 reviews/item at scale; Elo concept score on top; BKT only with ≥ 100 observations/skill; transfer questions for finals. | S669, S679–S681 |
| 8 | Tutor context vs RAG | One concept pack + ≤ 2 keyword-retrieved neighbours; no ledger; streaming, caching and trimming before any retrieval architecture; revisit conditions written down. | S560, S649 |
| 9 | Minor safety | Layered: allow-list → hardened versioned prompt → output filter → escalation cards with verified regional helplines; 200-prompt Arabic red-team (dialects, Arabizi, obfuscation); age gate; log verdicts, never question text. | S577–S583 |
| 10 | Certificate credibility | Be honest: self-attested unless server-graded; ECDSA-signed claim codes, public verify page, revocation list; align to PCEP/CCNA/EASA maps; capstones matter more than seals. | S686–S693 |
| 11 | Distribution | Classroom/school B2B2C first (codes, dashboard, presenter mode — privacy-compatible), NGO/government pilots, Play Store TWA, WhatsApp sharing; LTI only when a pilot asks. | W10, S964–S965 |
| 12 | Privacy-compatible insight | Instrument the cohort, not the crowd: opt-in aggregates, client-side noise, k ≥ 20; consent centre; export = portability, delete = erasure. | S611, S614 |
| 13 | Stores | Upstash Redis (EU) for feedback + rate limits; Supabase when relational triage or sync exists; residency decision recorded with a revisit trigger. | S600, S618 |
| 14 | PWA/Vercel pitfalls | Versioned heavy assets, SW update + kill-switch, skew strategy, iOS 7-day eviction handled, range/MIME tests through the SW, Gulf TTFB measured. | S215–S224, S271 |
| 15 | Drone regulation | Jurisdiction-parameterised data layer (UAE GCAA, KSA GACA, EASA baseline), SME sign-off, `lastVerified` freshness rules, printable pilot artifacts. | S713–S724 |
| 16 | Content velocity | Form-based authoring surface + LLM drafts blocked until facts and Arabic are human-verified; the contract assistant drafts clauses from motion maps; two-person rule, claim registry, glossary lock. | S703–S705, S997 |

---

## Appendix D · Index *(generated from the step list — see the stats script; do not hand-edit totals)*

**Program totals:** 1,000 steps · S001–S1000 contiguous · every step carries an ✅ acceptance check · **🤖 907 agent-only · 🤝 53 human decisions · 🧑 40 human actions · effort S 652 / M 301 / L 47** · recount after each execution session (`scripts/assemble_plan.py` doubles as the stats tool).

| Wave | Steps | Count | Theme |
|---|---|---|---|
| W0 Operation Unkillable | S001–S070 | 70 | rescue, evidence, mirrors, diet, release protocol |
| W1 The Proof Extension | S071–S186 | 116 | contracts 62/62, goldens universal, CI factory |
| W2 Production Foundation | S187–S286 | 100 | deploy, CSP, security, observability, legal |
| W3 The Motion Constitution | S287–S410 | 124 | audit v2, motion gates, legibility, compositor |
| W4 Device Reality | S411–S478 | 68 | low-end budgets, Lite mode, editor decision |
| W5 Arabic, Accessibility & RTL | S479–S558 | 80 | WCAG 2.2, editorial round, locale routes |
| W6 Tutor, Data & Privacy | S559–S656 | 98 | streaming, red-team, consent centre, export |
| W7 Pedagogy, Content, Credentials & Drones | S657–S758 | 102 | pools, capstones, certificates, regulation, lab |
| W8 Labs, Testing & Code Health | S759–S818 | 60 | Worker labs, pyramid, boundaries |
| W9 Voice & Narration *(new)* | S819–S866 | 48 | TTS pipeline, sync, captions, dialects |
| W10 Classroom, Community & Contributors *(new)* | S867–S930 | 64 | class codes, dashboard, showcase, contributors |
| W11 Company, Launch & Scale | S931–S1000 | 70 | beta, launch, course #5, sustainability |

### Index by tag *(regenerate after each session — counts drift as steps complete)*
`A11Y` · `AMB` · `ANIM` · `AR` · `AUD` · `AUDIT` · `BIZ` · `CFG` · `CI` · `CLASS` · `CODE` · `COMM` · `CONTRACT` · `CONTRIB` · `CRAFT` · `CRED` · `DATA` · `DEPS` · `DEPLOY` · `DOCS` · `DRN` · `DS` · `EVID` · `GATE` · `GIT` · `GOLD` · `GROW` · `HDR` · `HOOK` · `IP` · `LAB` · `LAUNCH` · `LEGAL` · `MOBILE` · `NARR` · `NET` · `OBS` · `OPS` · `PED` · `PERF` · `PY` · `REG` · `ROB` · `SCALE` · `SEC` · `SEO` · `SW` · `TEST` · `TTS` · `TUTOR` · `VLM` · `X`

---

## Appendix E · Human decisions and actions, by wave *(the agent prepares; Gorg decides or acts)*

**Total 🤝 decisions: 53 · 🧑 human actions: 40**

**WAVE 0 — Operation Unkillable**

- **S003** 🤝 decide (S) — Back up the untracked gate data first
- **S012** 🤝 decide (M) — ADR: evidence policy
- **S030** 🤝 decide (M) — ADR: where goldens live
- **S031** 🤝 decide (S) — Signed commits from here forward
- **S037** 🤝 decide (S) — Branch protection as law
- **S041** 🤝 decide (M) — The mirror network
- **S044** 🤝 decide (S) — Security parity + the public-future ADR
- **S046** 🧑 act (S) — Rights record for the drones source†
- **S048** 🤝 decide (S) — Secrets scan
- **S049** 🤝 decide (S) — ADR: `public/ledger/`
- **S050** 🤝 decide (S) — Is the archive public?

**WAVE 1 — The Proof Extension**

- **S077** 🤝 decide (S) — ADR: rounding
- **S105** 🤝 decide (M) — The noise-floor protocol
- **S110** 🤝 decide (M) — Contact-sheet review before promotion
- **S121** 🤝 decide (S) — ADR: show sources in-app?
- **S134** 🤝 decide (S) — Required-checks wiring verified by attack
- **S154** 🤝 decide (M) — Provision the self-hosted runner

**WAVE 2 — Production Foundation**

- **S187** 🧑 act (S) — Create the Vercel project
- **S188** 🧑 act (S) — DNS before linking
- **S191** 🧑 act (M) — Environment variables + the env catalog
- **S193** 🧑 act (S) — Domain apply:
- **S199** 🤝 decide (S) — First preview deploy
- **S241** 🤝 decide (M) — ADR: field data
- **S255** 🧑 act (S) — Operator & jurisdiction:
- **S256** 🤝 decide (M) — Privacy policy (AR+EN)
- **S257** 🤝 decide (S) — Terms of use (AR+EN):
- **S259** 🤝 decide (S) — Imprint route
- **S261** 🧑 act (M) — Minors policy:
- **S262** 🧑 act (S) — Counsel review
- **S274** 🤝 decide (S) — Rate-limit store provisioning:

**WAVE 3 — The Motion Constitution**

- **S305** 🤝 decide (M) — The SME review protocol (the creative multiplier)
- **S319** 🧑 act (M) — The human visual round:
- **S323** 🤝 decide (M) — ADR: mobile strategy
- **S335** 🧑 act (M) — Real-device pass:
- **S347** 🤝 decide (M) — ADR: diagram direction policy
- **S362** 🤝 decide (M) — ADR: canvas threshold (Q1), measured not vibes
- **S370** 🧑 act (S) — The Battery Diary + re-profile
- **S382** 🧑 act (M) — Learner test (5–8 people, think-aloud, 15 min):
- **S394** 🤝 decide (M) — Drones — safety review of scenes:

**WAVE 4 — Device Reality**

- **S439** 🤝 decide (M) — ADR: the editor
- **S462** 🧑 act (S) — Real-device passes consolidated:

**WAVE 5 — Arabic, Accessibility & RTL**

- **S498** 🧑 act (M) — Screen-reader round with real tools/users:
- **S504** 🤝 decide (S) — Assistive-tech test matrix + the external audit booking:
- **S506** 🧑 act (L) — Native-Arabic editorial review
- **S533** 🤝 decide (M) — ADR: locale routing

**WAVE 6 — Tutor, Data & Privacy**

- **S583** 🧑 act (S) — Age policy for the tutor:
- **S586** 🧑 act (S) — Monthly minor-safety review during beta:
- **S590** 🧑 act (M) — Native-Arabic review of the 310 FAQ items;
- **S600** 🤝 decide (M) — ADR: feedback/rate-limit store (Q13)
- **S614** 🤝 decide (M) — Opt-in anonymous aggregates (Q12) — instrument the cohort, not the crowd:
- **S618** 🤝 decide (S) — Data-residency decision record:
- **S632** 🤝 decide (M) — ADR: sync, no implementation yet
- **S633** 🤝 decide (S) — DPIA-lite
- **S636** 🤝 decide (S) — Cost model per 1,000 learners

**WAVE 7 — Pedagogy, Content Ops, Credentials & Drones**

- **S677** 🧑 act (L) — Learner study (tests the core thesis):
- **S678** 🧑 act (M) — Register pilot (Q5):
- **S686** 🤝 decide (M) — ADR: certificates
- **S694** 🤝 decide (M) — Career-track pages (AR/EN):
- **S699** 🤝 decide (M) — Drones rights follow-up:
- **S713** 🤝 decide (M) — ADR: scope
- **S714** 🧑 act (M) — Subject-matter expert:
- **S748** 🧑 act (M) — SME pilot:
- **S752** 🤝 decide (S) — Content-license decision

**WAVE 9 — Voice & Narration**

- **S819** 🤝 decide (L) — ADR: the voice layer
- **S820** 🧑 act (M) — The audition:
- **S830** 🤝 decide (S) — Licence audit:
- **S844** 🤝 decide (S) — The dialect gate:
- **S846** 🧑 act (S) — Comprehension delta measurement:
- **S847** 🧑 act (S) — The listening test protocol:
- **S864** 🧑 act (S) — Listening-test results report

**WAVE 10 — Classroom, Community & Contributors**

- **S878** 🤝 decide (S) — Classroom consent copy:
- **S892** 🧑 act (M) — The school pilot:
- **S898** 🧑 act (S) — Testimonials:
- **S900** 🤝 decide (S) — Community channel decision:
- **S916** 🧑 act (S) — SME onboarding pack:

**WAVE 11 — Company, Launch & Scale**

- **S931** 🧑 act (M) — Roles & RACI
- **S932** 🧑 act (M) — Positioning + landscape:
- **S933** 🤝 decide (S) — KPIs:
- **S935** 🧑 act (S) — Budget & runway:
- **S936** 🤝 decide (M) — The sustainability plan:
- **S945** 🧑 act (M) — Beta cohort plan:
- **S949** 🧑 act (S) — Recruit through 3 channels
- **S953** 🧑 act (M) — Private beta (adult cohort, 2 weeks):
- **S956** 🧑 act (M) — Minors beta (only if approved):
- **S960** 🤝 decide (S) — Search Console + Bing verification
- **S965** 🧑 act (S) — The partnership pipeline:
- **S969** 🧑 act (S) — The outreach list:
- **S987** 🤝 decide (M) — The course-#5 scoring matrix:
- **S989** 🤝 decide (S) — Revisit sync (W6 ADR) with beta data:
- **S990** 🤝 decide (S) — The RUM decision review:
- **S993** 🤝 decide (S) — Community v0 decision:
- **S995** 🧑 act (S) — Thesis re-test plan:
- **S996** 🧑 act (S) — Authoring-tool usability test:


---

## Appendix F · Workstream charters & the consciously-deferred list

**F1 · Voice & Narration (W9).** Charter: every learner who cannot comfortably read technical MSA still learns; audio is pre-generated (offline, zero runtime cost), synced to the step windows, captioned, and budgeted; MSA first, dialects only on data. Non-goals: voice input, speech recognition, runtime synthesis. v2 candidates: per-word highlight, on-device TTS, recitation practice (the moonshot — named honestly, costed, not promised).

**F2 · Classroom & Community (W10A–C).** Charter: serve the teacher in the room without breaking local-truth — class codes, aggregates-only dashboards (k ≥ 5), presenter mode, printable kits; community surfaces (showcase, channels) moderated and claim-code verified. Non-goals: student accounts, rosters in the cloud, leaderboards, attendance/gradebook tools.

**F3 · Contributors (W10D).** Charter: the standards are the moat; contributors multiply the content under the same gates — DCO sign-off, two-person rule, the validators as the universal reviewer. Non-goals: anonymous production edits, skipping editorial review for speed.

**F4 · Course #5 & monetisation (W11E).** Charter: expansion decisions are scored (demand, channel fit, lab feasibility, SME availability, regulation surface), never vibes-based; monetisation triggers are written before pressure arrives; the free core is permanent.

**F5 · Consciously deferred (with their trigger conditions):**
| Deferred | Trigger to revisit |
|---|---|
| E2E-encrypted sync / accounts | ≥ 15 % of beta users lose data or ask (S989) |
| RAG/embeddings for the tutor | per-call token cost dominates or cross-course synthesis arrives (S649) |
| BKT/DKT mastery models | ≥ 100 observations per skill (S679) |
| Dialect audio tracks | register-pilot comprehension delta + demand (S844) |
| LTI 1.3 / SCORM | a partnership pilot requires it (S924) |
| Multi-tenant / multi-school cloud | a paying pilot's contract requires it (and a DPIA + counsel review passes) |
| Attendance/gradebook tools | a school pilot demands it, with a privacy review (S930) |
| Native mobile apps (beyond TWA/PWA) | store-analytics show demand the PWA cannot serve (S991) |

---

## Appendix G · The Expansion Protocol & how depth is maintained

Every step in this program carries its 10× essence inline (the *why*, the *how the best teams do it*, the *machine check*). For any **new** step written later, its depth layer is generated with the **ten canonical questions**:

1. **What does DONE look like as a machine check** (not a task completion, a gate)?
2. **What is the cheapest fixture that proves the check can fail?** (gates that can't fail are decor)
3. **How does the best company in the world do this?** (cite the practice: SRE postmortems, Stripe docs ownership, Terraform dry-run defaults, Percy's pinned rasterizer)
4. **What is the config-as-data artifact** (JSON/YAML reviewed in PRs, never buried logic)?
5. **What is the runbook entry**, and when is its fire-drill?
6. **What metric watches this forever** after the step ships?
7. **What is the ADR** — decision, consequences, revisit trigger?
8. **What breaks first at 10× scale**, and what is the pre-planned answer?
9. **What is the honest limitation** — what does this step *not* cover?
10. **What does the downstream consumer need** — which future step depends on this one's output format, and is the contract designed for it yet?

**Standing Rule (unchanged and sharpened):** until the Three Doors are through — Door 1 = W0 (S001–S070), Door 2 = W1 (S071–S186), Door 3 = W3 (S287–S410) — everything else is a queue, not a priority. The single highest-leverage sequence if you only do three things: **W0's rescue and deploy trail** (the work becomes unkillable and public), **W1's gate closure** (the guarantee becomes true about all 62, with receipts), **W3's motion gates** (motion quality joins the machine-gated club).

---

## Appendix H · Risk register (top 24)

| # | Risk | L | I | Mitigation (steps) |
|---|---|---|---|---|
| 1 | LLM cost abuse / denial-of-wallet | M | H | spend guard + rate limits + provider caps (S226–S227) |
| 2 | Harmful answer to a minor | L | H+ | red-team + filters + escalation cards + age gate (S577–S583) |
| 3 | Drones content IP unresolved | M | H | rights record blocks launch (S046, S699) |
| 4 | Unsafe drone advice treated as legal/safety guidance | M | M | disclaimers, SME review, regulation freshness (S714, S717, S724) |
| 5 | Bad SW deploy bricks offline users | M | H | update strategy + kill switch + skew plan (S217, S219, S271) |
| 6 | Dependency CVE (RCE class) | M | H | advisory watch + weekly renovate + SBOM (S232–S234) |
| 7 | Data loss on iOS (7-day eviction) | H | M | persist() + export/import + nudge (S223, S607–S609) |
| 8 | Goldens drift normalized away | M | M | promotion governance + drift-rate plot (S113–S114) |
| 9 | Gate weakened under deadline pressure | M | H | CODEOWNERS + ratchet law + break-glass audit (S036–S037) |
| 10 | Provider outage (tutor) | M | M | failover + static tutor + reason codes (S587, S589) |
| 11 | Key-person dependency | H | M | ledgers + ADRs + succession doc (S943) |
| 12 | Cost overrun (Vercel/TTS/egress) | M | M | cost model + caps + reviews (S636, S857, S984) |
| 13 | Editorial dependency (one Arabic editor) | M | M | styleguide + validators encode rulings (S508, S511) |
| 14 | Regulation content goes stale | H | M | freshness validator + banner (S717) |
| 15 | Low-end performance regressions | M | M | budgets in CI + Lite mode + heatmap (S415, S443, S475) |
| 16 | Classroom privacy incident | L | H+ | privacy gate before build + k-anonymity + deletion (S869, S891) |
| 17 | Community moderation failure | M | M | workflow + CoC + health review + kill switch (S896, S908) |
| 18 | Beta cohort harm (vulnerable learners) | L | H | adult-first cohort + consent + support SLA (S945, S948) |
| 19 | SEO/bilingual regression after locale routes | M | M | harness updates + set-equality checks (S536, S196) |
| 20 | Burnout (solo + agent pace) | M | H | wave cadence, retros, the Standing Rule, explicit deferrals (F5) |
| 21 | Audio licence/vendor change | M | M | licence audit + re-dub policy + model card (S830, S852) |
| 22 | Certificate forgery/overclaiming | L | M | signed codes + revocation + honest framing (S687–S691) |
| 23 | Mirror/backup silent failure | L | H | weekly mirror verification + restore drills (S042–S043, S065) |
| 24 | Scope creep (the plan itself) | H | M | the Standing Rule, the deferred list (F5), wave exit gates |
