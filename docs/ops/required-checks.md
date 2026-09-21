# Runbook — Required-checks wiring, verified by attack (S134)

> Status: **WAITING-HUMAN** — this procedure needs the GitHub remote (S041) and
> a human in repo Settings. Nothing here can be proven from the sandbox.

## The check names that MUST appear as required

The `ci.yml` job graph (post S126–S133) emits these status checks. With a
matrix job, EACH leg reports its own check name — all four legs must be
required, not the parent:

| check name (exact) | gate |
|---|---|
| `build` | lint + typecheck + build + artifact |
| `scanners` | lazy-registry + scan-smil + scan-swc-temps |
| `contracts (networking)` | networking shard, AR+EN |
| `contracts (robotics)` | robotics shard, AR+EN |
| `contracts (python)` | python shard, AR+EN |
| `contracts (drones)` | drones shard, AR+EN |
| `audit` | full-catalog deterministic scene audit |
| `labs` | 184 lab states, real Pyodide |
| `offline` | PWA + pyodide-offline |
| `bundle-budget` | warn 190 / fail 200 with delta |

`summary` is `if: always()` by design — it must NEVER be required (it exists
to report on failures, and must be able to run when everything else failed).
`title-lint / title` is recommended-required as well.

## The attack procedure (the only proof that counts)

1. Settings → Branches → `main` protection → required status checks.
2. Tick every name in the table above — **by selecting them from the live
   dropdown**, never from memory. The dropdown is populated from checks that
   ACTUALLY ran on recent heads; a name missing from the dropdown is a
   workflow bug, not a settings bug.
3. Open a scratch PR titled `test: S134: protection attack`.
4. In the PR's merge box, confirm EVERY row above shows as *required* and
   *pending* — a check that is merely "expected" but not "required" is the
   typo-silent-failure the plan warns about.
5. Rename one check name in `ci.yml` on the scratch branch (e.g. `scanners`
   → `scanner`), push, and confirm the merge box now shows a red
   "required check unknown" state — this proves the wiring bites.
6. Revert the rename, merge nothing, delete the branch.

## Failure signature to watch for

A green PR whose merge box lists fewer than 10 required checks = wiring drift.
The most common cause: a job renamed without updating this runbook + settings.
