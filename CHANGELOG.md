# Changelog

All notable changes to DeepWire عربي are documented here.
Format: Keep a Changelog; versioning policy in `docs/VERSIONING.md`.

## [0.9.1] — 2026-09-21 (W1 close: the proof extension)

The guarantee grew to the whole catalog: contracts, goldens, strict matrix
and the CI factory — the W1 exit candidate, tagged with its gate summary.

### Added — contracts (the drones cycle)
- Drones contracts 17/17 → catalog-wide **62/62 concepts · 517/517 clauses**
  (M96); clause kinds `stepMonotonic` + `readoutEquals` (safe expression
  evaluator) (S074–S075); `contracts:lint` L1–L7 (S078); monotonic-gauge law
  enforced at authoring AND CI with a reasoned whitelist (S082).
- Single source of truth for course numbers (`src/lib/course-constants`) +
  the `scan-course-numbers` scanner in `gates:fast` (S076).
- Authoring accelerants: contracts guide (S072) + `clause-menu.json` 36
  templates (S073).

### Added — goldens (universal, governed)
- 2,232 goldens / 62 concept dirs / 9 frames each, S104 schema +
  completeness lint (M97); glyph-ruler self-test (S102); capture through the
  audit freeze route (S103); pinned renderer + skip-is-honest + unpinned
  captures can never promote (S101/S115); promotion governance with reason +
  tag mandatory, PROMOTIONS.md ledger (S114) — founded on the D-023 incident.

### Added — the CI factory
- 9-job graph: static (no build, 10-min leash), build+smoke, visual,
  affected-goldens quick job, nightly matrix; asymmetric concurrency,
  leashes, fail-open publishing boundary with the ONE coverageMeta block,
  provable slicing (dns,tls = 296/296 states), PR strategy (changed ∪ 12.5%
  seeded stratified sample), nightly responder state machine, must-fail
  corpus (catch-rate 10/10), Renovate with teeth, pipeline dry-run measured
  (PR ≈6 min vs 25 bar) (S126–S170, M98).

### Added — the scaffolder chapter
- `new-concept.ts` emits contract template + clause-menu sidecar
  (module-filtered) + per-concept checklist from ONE shared builder (S171).
- Guide–tool convergence enforced mechanically: every documented flag must
  exist in the tool's `--help` (S172).
- `docs/checklists/{id}.md` ×62 rendered deterministically, wired into the
  freshness gate (S173).

### Added — release engineering
- Evidence table in the plan §4 with links into report directories (S174).
- LEDGER M96–M99 chapter (the drones cycle) (S174).
- README headline via COUNT tokens rewritten from `docs/counts.json` — the
  front page cannot claim a stale number (S175).
- Beta-candidate memo: claims → gates, non-claims, top-5 risks (S176).
- Canonical contracts report tracked per ADR-0001
  (`tests/contracts/reports/canonical/`) (S177).
- `gate-matrix --strict` PASS exit 0 — 62 concepts × 8 columns, 0 gaps (S178).
- Tag `v0.9.1` annotated with the gate summary + `RELEASE.provenance.json`
  committed (S180).

### Fixed
- LATEST.json stale pointer (rotated-away target) → the canonical run (S178).
- gate-matrix golden discovery: flat S104 layout, not the never-existing
  `<module>/<id>` nesting (S178).
- package.json version aligned 0.2.1 → 0.9.1 (stale second source) (S180).

### Known gaps (deliberate, tracked)
- Mirror network, branch protection, required checks, signing, two-machine
  proof — runbooks + specs ready, WAITING-HUMAN on the remote (S041 et al.).
- Drones course rights record — human must complete (S046, launch blocker).
- `py-libraries` storyboard fallback is the 1/62 non-bespoke guided scene.

## [0.9.0-rc1] — 2026-09-19 (W0 exit candidate)

The first tagged release candidate. Baseline: the platform as restored from the
2026-09 transfer (62 concepts · 4 modules · 3 labs · tutor), plus the whole of
W0 (Operation Unkillable). Git history before this date did not survive the
transfer (D-001); this rc is the beginning of the recoverable record.

### Added — evidence & gates
- Teaching contracts committed (45 files) with gate evidence at the door (S004–S005).
- Evidence policy (ADR-0001): `canonical/<sha>/` runs, `LATEST.json` pointer,
  rotation-as-code with per-gate retention, orphan archive branch (133 legacy runs).
- Coverage matrix (`scripts/gate-matrix.mjs` → `docs/COVERAGE.md`, honest red for
  drones contracts + regenerating goldens).
- Canonical full-catalog audit runner: commit-SHA recording, naming law
  `{gate}-{ts}-{shortsha}-{result}`, rotation as final step.

### Added — docs truth
- `docs/counts.json` producer + `docs/STATUS.generated.md` renderer (S021–S022).
- `docs-lint.mjs` with fixture test + ADR-0002 — first run caught the 310-vs-298
  quiz rot (D-007).
- `docs/STATUS.generated.md` linked from architecture; stale counts fixed in
  architecture/ci.yml/sitemap/components (S023–S026).

### Added — release engineering
- Git hooks (pre-commit lint+typecheck, pre-push scanners+manifest freshness).
- PR template + title-lint Action + CODEOWNERS (S035–S036).
- `gates:fast` / `gates:full` / `session:guard` / `status:gen` scripts (S057–S059).
- Repo-size tripwire (`scripts/repo-size-check.mjs`, 5%/week budget) (S066).
- Release provenance generator (`scripts/release-notes.mjs`) (S061).

### Changed
- AGENTS.md split into `LAWS.md` (stable rules) + `LEDGER.md` (milestone history);
  tutor snapshot concatenates both; public mirror carries all three (S045).
- Lint surface scoped to first-party code (vendored Monaco/Pyodide bundles are not
  lint surface; pre-commit OOM lesson L2).

### Security
- 94 known dependency vulns recorded (3 critical) with the fix path in DISCOVERED
  D-009 (diet/W2 hardening) (S047).
- Secrets sweep clean; gitleaks scan queued for the mirror step (S048/S041).

### Known gaps (deliberate, tracked)
- Drones contracts 0/17 + goldens regeneration — W1 (the coverage matrix is red on purpose).
- Mirror network, branch protection, signing — runbooks ready, WAITING-HUMAN.
- Drones course rights record template prepared — human must complete (S046, launch blocker).
