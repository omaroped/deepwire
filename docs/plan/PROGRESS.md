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
| S014 | One clean full-catalog audit | IN PROGRESS (attempt 3) | 701205c | attempt 1/2 failed: D-008 (wrong port + lost server, 2,791 harness errors); attempt 3 running against :3100 on 701205c | 2026-09-19 |
| S015 | Every other gate on the same SHA | NOT STARTED | — | queued behind S014 (server + worker contention) | — |
| S016 | Rotation as code | VERIFIED (code) | 1ca5516 | scripts/rotate-reports.mjs; wired as runner final step; first live invocation errored (execFileSync import — fixed 701205c); live rotation proof pending first successful run | 2026-09-19 |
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
| S039 | Program folder | IN PROGRESS | (this commit) | docs/plan/DEEPWIRE-1000.md (md5-identical copy) + this PROGRESS.md | 2026-09-19 |
| S040 | DISCOVERED.md + MISTAKES.md | IN PROGRESS | (this commit) | DISCOVERED.md live since setup (D-001…D-008); MISTAKES.md seeded with Appendix B + today's two near-misses | 2026-09-19 |
| S041–S044 | Mirror network | BLOCKED (no remote/credentials) | — | human must create origin + pull mirror; gitleaks pre-scan queued (S048) | — |
| S045 | Topology diagram + AGENTS split | IN PROGRESS | (this commit) | docs/architecture.md topology section; AGENTS split into LAWS/LEDGER | 2026-09-19 |
| S046 | Drones rights record | WAITING-HUMAN | (this commit) | docs/legal/content-sources.md template prepared — human fills the rights facts; **launch blocker per plan** | 2026-09-19 |
| S047 | Dependency snapshot | IN PROGRESS | (this commit) | docs/baseline/deps.txt | 2026-09-19 |
| S048 | Secrets scan | IN PROGRESS | (this commit) | gitleaks availability + manual sweep | 2026-09-19 |
| S049 | ADR: public/ledger/ | IN PROGRESS | (this commit) | ADR-0004 with verification of both claims | 2026-09-19 |
| S050 | Is the archive public? | WAITING-HUMAN | — | no remote exists → nothing is public today; decision lands with S041/S044 | — |
| S051–S056 | Quarantine diet | NOT STARTED | — | queued behind S014/S015 (requires builds; resource isolation during canonical audit) | — |
| S057–S070 | Gates, release protocol, wave exit | NOT STARTED | — | next after diet | — |
