# Store versioning — the version-bump ceremony (S117)

> Law: a version bump without a migrator is the "everything forgotten" trap —
> zustand discards the persisted state when the stored version doesn't match
> the store's version and no `migrate` function exists. The learner's history
> (progress, quiz bests, analytics) silently resets. That is a P1 defect by
> definition, even though the app looks perfectly fine.

## The 7 persisted stores (coverage matrix)

| store key | version | state shape | merge discipline | migration path |
|-----------|---------|-------------|------------------|----------------|
| `deepwire-theme-v1` | **2** | `{ theme, migratedFrom }` | migrate fn adds `migratedFrom` (the S125 rehearsal — the first real bump) | **migrated** — v1 envelopes migrate on rehydration; the round trip is proven by tests/migration-dryrun.mjs |
| `deepwire-lang-v1` | 1 | `{ lang }` | plain rehydrate | migrate fn required at any bump |
| `deepwire-progress-v1` | 1 | `{ seen: Record<conceptId, true> }` | plain rehydrate | migrate fn required at any bump |
| `deepwire-settings-v1` | 1 | `{ cameraHintDismissed, tiltHintDismissed, defaultSpeed, defaultMode }` | custom merge coerces speed/mode into the valid domain at EVERY rehydration | migrate fn required; keep the coercion |
| `deepwire-quiz-v1` | 1 | `{ best: Record<conceptId, 0..1> }` | plain rehydrate | migrate fn required at any bump |
| `deepwire-analytics-v1` | 1 | `{ conceptOpens, quizAttempts, quizPasses, moduleSeconds, tutorSessions, tutorAsks, daily }` | plain rehydrate | migrate fn required; daily keys are device-local dates — never re-key in a migration |
| `deepwire-sandbox-v1` | 1 | `{ params }` (partialize — triggers are ephemeral) | `valuesFor(spec)` coerces against the sandbox spec at read time | migrate fn required; unknown params keys must survive (they belong to specs the code may not know yet) |

## The ceremony (every version bump, no exceptions)

1. **Bump `version: N → N+1`** in the store's persist config.
2. **Add the migrator in the same commit** — it receives the old version and
   must set `migratedFrom` so "migrated" is forever distinguishable from "empty":
   ```ts
   version: 2,
   migrate: (persisted, fromVersion) => ({
     ...(persisted as ThemeState),
     migratedFrom: fromVersion,
   }),
   ```
3. **Mixed-version window decision** (write it into the PR): can the OLD
   deployed code load a NEW (v2) envelope? Today the answer is safe-by-drift:
   v1 code meeting a v2 envelope logs `couldn't be migrated` and keeps the
   learner's session in memory (proven by S117's `future-version-no-migrator`
   negative — no crash). A destructive migration (dropping/renaming fields)
   must ship only when the old code's answer is also safe; otherwise the SW
   version bumps in lockstep so stale shells never see new envelopes.
4. **Extend the fixtures**: add a `tests/fixtures/stores/v1/`-style envelope
   for the new version (real bytes, exported via `scripts/export-store-fixtures.mjs`
   after the bump) and extend the harness expectations.
5. **Run the discipline suites**:
   - `node tests/store-migration.mjs` — all fixtures rehydrate, preserve, 0 errors
   - `node tests/store-corruption.mjs` — negatives still behave; **the meta-test
     proves the harness can still FAIL** (a v2 envelope at v1 code must be rejected)
6. **CI note**: both suites belong in the `src/stores/**` trigger path (S116);
   until the 1E factory wires path filters, they run in the nightly.

## Known behaviors (documented, not bugs)

- **Write-on-change**: zustand rewrites an envelope only when that store's
  state changes. A hostile envelope on disk can therefore survive on disk
  (harmlessly ignored/coerced at every rehydration) until the learner's next
  real action in that store. The runtime NEVER sees uncoerced values —
  proven by the S117 negatives (0 page errors across all corruption classes).
- **`couldn't be migrated` console warning**: zustand's legible complaint when
  a version mismatch has no migrator. The S116 harness treats it as a FAILURE
  (the meta-test depends on this) — by design, because it means the
  everything-forgotten trap just fired.
- **`migratedFrom`**: LIVE in the theme store (v2, the S125 rehearsal) —
  v1 envelopes migrate on rehydration with `migratedFrom: 1` recorded; the
  round trip (clean, write-back, hostile) is proven by tests/migration-dryrun.mjs.
