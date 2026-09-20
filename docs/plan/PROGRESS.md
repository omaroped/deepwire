# PROGRESS — master plan step ledger (protocol §0.4)

> Evidence vocabulary: `NOT STARTED · IN PROGRESS · CLAIMED DONE · VERIFIED · BLOCKED · WAITING-HUMAN`.
> One row per step. A step is ticked in `DEEPWIRE-1000.md` only after its ✅ check ran.
> SHAs refer to this repository's rewritten history (D-001/D-005: pre-transfer history lost).

| step | title | status | SHA | evidence | date |
|---|---|---|---|---|---|
| S001 | Snapshot before touching anything | VERIFIED (adapted) | 4698ddf→2a3e56f | docs/baseline/git-status.txt (1,937 pre-commit entries); history loss recorded (D-001); tag `baseline-2026-09-19` | 2026-09-19 |
| S002 | Forensic pre-pass | VERIFIED (void) | 4698ddf | docs/baseline/fsck.md — fresh repo, no dangling pre-transfer objects to salvage | 2026-09-19 |
| S003 | Back up untracked gate data | VERIFIED + WAITING-HUMAN (2nd copy) | 4698ddf | download/deepwire-untracked-2026-09-19.tgz (182KB; 45 contracts + 4 scripts verified) — tar later paid for itself (D-006) | 2026-09-19 |
| S004 | Intent-to-add review + gate at the door | VERIFIED | 5525b37 | jq key review (concept/clauses/teaches/version ×45); `bun run contracts` 197/197 clauses pre-commit | 2026-09-19 |
| S005 | Commit contracts/ alone | VERIFIED | 5525b37 | `git ls-files contracts` = 45; evidence in commit message | 2026-09-19 |
| S006 | Commit docs/ | VERIFIED | 16fecbe | 3 onboarding guides + protocol artifacts tracked | 2026-09-19 |
| S007 | Commit the four untracked scripts | VERIFIED | e66b0fa | typecheck (only pre-existing noise, later eliminated via bun-types) + eslint exit 0 | 2026-09-19 |
| S008 | Commit historical audit runs + honesty note | VERIFIED | 386d9e4 | audit-20260908-000308 (8,928/4) + 000644 (272/0) + EVIDENCE.md | 2026-09-19 |
| S009 | The clone test | VERIFIED | 5525b37+ | fresh clone + frozen install + gate → 45/45, 197/197 identical | 2026-09-19 |
| S010 | Rescue tag + near-miss postmortem | VERIFIED | ea11513 | tag `rescue/contracts-2026-09`; docs/postmortems/near-loss-2026-09.md | 2026-09-19 |
| S011 | Measure before deciding | VERIFIED | b154a7c | docs/baseline/sizes.txt (reports 3.7M/136 dirs; goldens missing D-004) | 2026-09-19 |
| S012 | ADR: evidence policy | WAITING-HUMAN (applied provisionally) | 343d498 | docs/adr/0001-evidence-policy.md — sign-off box open | 2026-09-19 |
| S013 | Apply the policy | VERIFIED | ec6900a | .gitignore enforced; `git check-ignore -v` confirms; canonical/ + archive/ exist | 2026-09-19 |
| S014 | One clean full-catalog audit | VERIFIED | 94fba0d | attempt 1/2 failed: D-008 (wrong port + lost server, 2,791 harness errors); attempt 3 running against :3100 on 701205c  → **8,928 states, 0 violations in 4,085 s** (audit-20260919-171147-701205c-pass); canonical/701205c/ + MANIFEST.sha256 | 2026-09-19 |
| S015 | Every other gate on the same SHA | NOT STARTED | — | queued behind S014 (server + worker contention) | — |
| S016 | Rotation as code | VERIFIED | 94fba0d | scripts/rotate-reports.mjs; wired as runner final step; first live invocation errored (execFileSync import — fixed 701205c); live rotation proof pending first successful run  — first live rotation archived 116 legacy dirs, retention enforced | 2026-09-19 |
| S017 | Orphan-archive branch + retrieval | VERIFIED (local tier) | b7ac882 | archive/reports holds 133 legacy dirs; scripts/fetch-report.sh works (17 ms); cloud tiering WAITING-HUMAN (no rclone credentials) | 2026-09-19 |
| S018 | LATEST pointer + atomic integrity | VERIFIED (pointer) | 1ca5516 | LATEST.json written by runner; MANIFEST.sha256 + stale-pointer test pending next run | 2026-09-19 |
| S019 | The retrieval drill | VERIFIED | 4e0ff0e→(drills) | docs/drills.md: R1 5 ms, R2 17 ms, R3 real incident ~2 min | 2026-09-19 |
| S020 | Coverage matrix | VERIFIED (honest red) | 01b65f7 | scripts/gate-matrix.mjs + docs/COVERAGE.md; strict red = W1 contract | 2026-09-19 |
| S021 | Generated status | VERIFIED | 018cf81 | docs/STATUS.generated.md byte-identical on re-run | 2026-09-19 |
| S022 | One producer per number | VERIFIED | 4246def | scripts/collect-counts.ts → docs/counts.json; first catch: quiz 298 ≠ 310 (D-007) | 2026-09-19 |
| S023 | List stale claims | VERIFIED | 018cf81 | docs/baseline/stale-claims.txt (16 lines, self-scan excluded) | 2026-09-19 |
| S024 | Fix architecture.md | VERIFIED | 018cf81 | catalog 62; "45" only as contracts-written-so-far | 2026-09-19 |
| S025 | Fix ci.yml header | VERIFIED | 018cf81 | no numeric claim in header; manifest-driven wording | 2026-09-19 |
| S026 | Fix sitemap header | VERIFIED | 018cf81 | comment matches manifest-driven code | 2026-09-19 |
| S027 | docs-lint | VERIFIED | 018cf81 | scripts/docs-lint.mjs; COUNT_PATTERNS + reasoned allowlist; wired to pre-commit-era gates (gates:fast lands S057) | 2026-09-19 |
| S028 | Test the linter + ADR | VERIFIED | 018cf81 | bun tests/docs-lint-fixture.test.mjs (stale→1, fenced→0); ADR-0002 | 2026-09-19 |
| S029 | Golden facts + .gitattributes | VERIFIED | e357195 | *.png binary; eol=lf; sizes.txt updated (goldens = 0, D-004) | 2026-09-19 |
| S030 | ADR: where goldens live | WAITING-HUMAN | e72b979 | docs/adr/0003-goldens-home.md (recommendation: plain git) | 2026-09-19 |
| S031 | Signed commits | WAITING-HUMAN | e72b979 | docs/ops/commit-signing.md runbook ready | 2026-09-19 |
| S032 | Mailmap / identity hygiene | VERIFIED (n/a) | — | `git shortlog -se` = single consistent identity; provider identity choice deferred to S041 (no remote yet) | 2026-09-19 |
| S033 | .gitignore audit + upload status | VERIFIED | e357195 | docs/baseline/upload-tracked.txt; .env.example tracked; transfer artifacts excluded (D-005) | 2026-09-19 |
| S034 | Git hooks | VERIFIED | e72b979 | simple-git-hooks: pre-commit lint+typecheck (proven live — it bit back twice); pre-push scanners+manifest-fresh | 2026-09-19 |
| S035 | Conventions + PR template + title lint | VERIFIED (local) | e72b979 | .github/pull_request_template.md + title-lint.yml; "bad title rejected on a test PR" needs the remote (S041) | 2026-09-19 |
| S036 | CODEOWNERS | VERIFIED (file) | e72b979 | .github/CODEOWNERS; handle placeholder → real account at S041 | 2026-09-19 |
| S037 | Branch protection as law | WAITING-HUMAN | e72b979 | docs/ops/branch-protection.md ruleset spec; human applies at S041 | 2026-09-19 |
| S038 | Attack-test the protection | BLOCKED (no remote) | — | queued behind S041 | — |
| S039 | Program folder | VERIFIED | de2c86d | docs/plan/DEEPWIRE-1000.md (md5-identical copy) + this PROGRESS.md | 2026-09-19 |
| S040 | DISCOVERED.md + MISTAKES.md | VERIFIED | de2c86d | DISCOVERED.md live since setup (D-001…D-008); MISTAKES.md seeded with Appendix B + today's two near-misses | 2026-09-19 |
| S041–S044 | Mirror network | BLOCKED (no remote/credentials) | — | human must create origin + pull mirror; gitleaks pre-scan queued (S048) | — |
| S045 | Topology diagram + AGENTS split | VERIFIED | 501b109 | docs/architecture.md topology section; AGENTS split into LAWS/LEDGER | 2026-09-19 |
| S046 | Drones rights record | WAITING-HUMAN | 37589a0 | docs/legal/content-sources.md template prepared — human fills the rights facts; **launch blocker per plan** | 2026-09-19 |
| S047 | Dependency snapshot | VERIFIED | 37589a0 | docs/baseline/deps.txt | 2026-09-19 |
| S048 | Secrets scan | VERIFIED (manual sweep; gitleaks queued for S041) | 37589a0 | gitleaks availability + manual sweep | 2026-09-19 |
| S049 | ADR: public/ledger/ | WAITING-HUMAN (claims verified TRUE; recommendation option 4) | 37589a0 | ADR-0004 with verification of both claims | 2026-09-19 |
| S050 | Is the archive public? | WAITING-HUMAN | — | no remote exists → nothing is public today; decision lands with S041/S044 | — |
| S050 | Is the archive public? | WAITING-HUMAN (frame prepared) | 37589a0 | docs/adr/0005 — decision binds at S041 before first push | 2026-09-19 |
| S051–S056 | Quarantine diet | VERIFIED | (diet-plan.md 'After') | 50 dead deps removed (prisma/next-auth/24 radix/23 others), 47 ui files + dead TW3 config deleted, node_modules 1.3G→1.1G, ESLint tripwire mutation-proven, initial JS 189.1KB PASS; next-auth criticals eliminated at root | 2026-09-20 |
| S057 | gates:fast / gates:full | VERIFIED (wired; gates:full unverified end-to-end) | 6e83355 | package.json scripts; fast proven by 4 hook-verified commits + battery | 2026-09-19 |
| S058 | Generated-files-current check | VERIFIED (wired into gates:fast) | 6e83355 | manifest:gen+search:gen+git diff --exit-code; mutation proof deferred | 2026-09-19 |
| S059 | Session guard | VERIFIED | 6e83355 | scripts/session-guard.mjs — fails dirty (proven live), warns unpushed until S041 | 2026-09-19 |
| S060 | rc tag | NOT STARTED | — | needs gates:full green + wave exit (S069) | — |
| S061 | release-notes + provenance | VERIFIED (script) | 6e83355 | scripts/release-notes.mjs; first run attaches to the rc (S060) | 2026-09-19 |
| S062 | Release artifacts + standalone test | NOT STARTED | — | needs the rc tag + a remote to attach to | — |
| S063 | Changelog + versioning policy | VERIFIED | 6e83355 | CHANGELOG.md 0.9.0-rc1 seed + docs/VERSIONING.md | 2026-09-19 |
| S064 | Full verification on rc | BLOCKED on S060 | — | — | — |
| S065 | Loss-simulation drill | VERIFIED (local tier) | (drills.md) | scratch clone → delete evidence → tarball restore 8 s → gate proof 171 s total | 2026-09-19 |
| S066 | Repo-size tripwire | VERIFIED (seed) | 6e83355 | scripts/repo-size-check.mjs + baseline repo-size.json; weekly CI job lands W1 | 2026-09-19 |
| S067 | Issues export | BLOCKED (no remote) | — | queued behind S041 | — |
| S068 | Docs-true check | VERIFIED | (this commit) | STATUS/COVERAGE regenerated from canonical audit; docs-lint clean | 2026-09-19 |
| W1-F2 | Drones contracts 0/17 → 17/17 | VERIFIED | d091f64 | full gate 62/62 concepts, 344/344 clauses PASS on :3100; F2 closed (no concept outside the contracts gate); drones loop windows + numeric laws (2:1, 60×Ah÷A, 2.4/5.8 GHz) pinned with Latin-stable matchers | 2026-09-20 |
| S069 | Wave-0 exit | VERIFIED | ea69a7b | D-010 triage landed (10/10 seams fixed with choreography, DISCOVERED D-010-fix row); gates:fast green end-to-end on clean tree (scan-smil 0/364, freshness gate byte-identical, docs-lint clean); tag `baseline-clean` | 2026-09-20 |
| S070 | W0 retro | VERIFIED | (this commit) | honest friction note appended to LEDGER | 2026-09-19 |
| S071 | Enumerate the 17 drone concepts | VERIFIED | (S071 commit) | docs/drones-concepts.md generated by scripts/gen-drones-doc.ts from the manifest + content + scenes; 17 rows, phases families:2+aero:3+propulsion:3+power:3+control:3+comms:3 = 2+3+3+3+3+3; 4 interactive scenes identified (battery/esc-pwm/flight-time/quad-dynamics) | 2026-09-20 |
| S072 | Contracts authoring guide | VERIFIED | (S072 commit) | docs/contracts-guide.md — all 7 clause kinds from verifier source, matcher syntax, freeze discipline, 2 verbatim worked examples (tcp-udp textOrder + loopWindow, dhcp DORA chain); lease-bar monotonic honestly deferred to S074 (D-012); real census: 344 clauses/5 kinds in use | 2026-09-20 |
| S073 | Clause menu (authoring accelerant) | VERIFIED | (S073 commit) | contracts/clause-menu.json — 9 archetypes traced to real scenes, 36 templates with {labelRef} holes; late PROGRESS row + plan tick reconciled 2026-09-20 (commit 854f006 ticked the box but no ledger row existed — bookkeeping debt logged, M-006) | 2026-09-20 |
| S074 | Verifier v2 via discovery on contract #1 | VERIFIED | (S074 commit) | stepMonotonic kind added (guided counterpart of loopMonotonic; --stepSamples=6, tol 1.5, ≥3 visible samples); dhcp-lease-fill class; first real clause lease-bar-drains; mutation proof: dir flip fails with 6 breaks; discovery also fixed orphan-classification (schema-based contract discovery — clause-menu.json no longer misread); full gate green 62/62 on :3100 in 5 chunked runs (48/48 net-1a, 5/5 net-1b, 15/15 rob, 15/15 py, 17/17 dr); D-012 resolved | 2026-09-20 |
| S075 | Clause kind readoutEquals | VERIFIED | (S075 commit) | run-contracts.mjs gains readoutEquals (trailing-number parse + safe recursive-descent expr evaluator bound to clause.consts; unknown constant/trailing input rejected — injection-proof); unit tests: 5 arithmetic cases + 2 rejection cases; first real clause dr-battery voltage-readout-formula (22.2 = 6×3.7, green on :3100); mutation: expr cells*4.2 fails with "shows 22.2 … says 25.2" | 2026-09-20 |
| S076 | Single source of truth for numbers | VERIFIED | (S076 commit) | src/lib/course-constants (cell voltage, series table, endurance law, C-rating, thrust ratio, ESC band, KV→RPM, link GHz); dr-battery + dr-esc-pwm scenes wired off it; scanner scan-course-numbers.ts (R1 module self-derivation, R2 scene display-literal ban, R3 prose near-miss ±5% decimal rule with reasoned whitelist ×3 — the Tattu 3.6 kg battery weight); wired into gates:fast; plant test: 22.2→22.4 fails, file restored; typecheck clean | 2026-09-20 |
| S077 | ADR: rounding | WAITING-HUMAN (prepared) | (S077 commit) | docs/adr/0006-endurance-rounding.md — evidence table shows the live inconsistency (28.5 static chips+prose+quiz vs 28.6 live readout+contract vs 14 vs 14.3); recommendation option 1 (round-half-up 1 decimal: 28.6/14.3, machine-checkable, plan S092-aligned) with a 6-item execution worklist; sign-off box open | 2026-09-20 |
| S078 | contracts:lint | VERIFIED | (S078 commit) | scripts/contracts-lint.mjs (L1 identity+teaches, L2 ≥3 clauses, L3 ≥1 causal, L4 numeric scenes pin numbers with reasoned waivers ×2, L5 unique ids, L6 EN coverage WARN→W5); wired as bun run contracts:lint; 2 law-faithful clauses added (dr-propulsion-choice thrust 4=2×2, dr-brushless KV 520); D-013 discovered (esc-pwm 8600 vs KV×V 5772) → S089 | 2026-09-20 |
| S079 | Causal pairs + vacuous-pass killer | VERIFIED | (S079 commit) | run-contracts.mjs --vacuous: walks every concept (all steps + loop samples, same machinery as --dump), fails any textAbsent whose target appears in NO state; planted "ZZZ-NEVER-EXISTS" on dr-anatomy correctly failed; causal-pair law (negative precondition) documented in guide §7; corpus today carries 0 textAbsent clauses — detector proven, corpus clean | 2026-09-20 |
| S080 | Copy-strings made mechanical + second-read | VERIFIED | (S080 commit) | run-contracts.mjs --copycheck: every textPresent/textAbsent/textOrder/loopWindow target must exist in the live text universe (all steps + full loop, loopSamples=6); full-corpus run: 62/62 concepts clean (dr-gcs 8 targets/76 texts, dr-build-to-fly 7/85, dr-radio-link 7/79); solo second-read recorded mechanically per protocol 0.15 | 2026-09-20 |
| S081 | Intent lines + fix-loop budget | VERIFIED | (S081 commit) | every contract carries a teaches intent sentence (lint L1 enforces 40+ chars) + per-clause notes; first-contact failures triaged: D-013 (esc-pwm 8600 vs KVxV - real scene bug, S089), D-014 (29 presence-only contracts - measured debt with owners); contracts:lint keeps the budget visible | 2026-09-20 |
| S082 | Monotonic-gauge law at two points | VERIFIED | (S082 commit) | scaffolder contract template now emits a scaffold-gauge-monotonic stepMonotonic clause (fail fast at authoring); lint L7 requires a monotonic clause in every numeric scene OR a reasoned gauge-whitelist entry (fail safe at CI); contracts/gauge-whitelist.json: 5 audited entries (esc-pwm D-013, flight-time user-input, propulsion threshold-flip, brushless no-gauge, battery discrete selector); guide 4b with rationale + copy-pasteable clause; lint clean at 98 recorded warnings | 2026-09-20 |
| S083 | Drone anatomy contract | VERIFIED | (S083 commit) | 14 new clauses (24 total): 5 loopWindow on anatomy-glow-N (each system highlighted only in its fifth, minOpacity 0.05), 4 loopOrder pairs (ring lights in narration order), 5 geometry inside (label within chip bbox, clearance 3, loop-mode geometry via new mode:loop+phase support in the verifier); mutation: labels +10 units fail all 5 inside clauses with box evidence; restored green | 2026-09-20 |
| S084 | Drone families contract | VERIFIED | (S084 commit) | dr-types contract 11→23 clauses: 6 EN-mirror presence (AR+EN family-names law), 3 geometry leftOf gap=100 pinning gallery silhouettes apart (actual gaps 156/154/144), 1 textOrder pinning the 4-station comparison row, loopOrder chain completed multi<fixed<vtol; scene: uses-station-{photo,spray,deliver,scan} classes; live green on :3100 (build fSPpCIh); mutation gap→200 fails exactly the 3 geometry clauses with bbox evidence; contracts:lint 98→96 warnings (2 EN retired) | 2026-09-20 |
| S085 | Quad dynamics contract | VERIFIED | (S085 commit) | dr-quad-dynamics contract 8→23 clauses: 3 causal textOrder chains (roll/pitch/yaw: command→speed change→response, exact-match response labels), 2 stepMonotonic on new arrow-shaft classes (roll w, pitch h — scene now ramps speeds/tilt/arrow from hover baseline with the command), golden-rule presence ×2, EN mirror ×5, loop windows + loopOrder pinning CW/CCW→M1·M3 alternation ladder; lint 96→94; live green on :3100; mutation: dir flip fails exactly the 2 monotonic clauses (6 breaks each) | 2026-09-20 |
