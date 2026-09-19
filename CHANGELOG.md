# Changelog

All notable changes to DeepWire عربي are documented here.
Format: Keep a Changelog; versioning policy in `docs/VERSIONING.md`.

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
