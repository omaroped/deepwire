# Branch protection as law (S037, 🤝 — human applies on the provider)

**Status: WAITING-HUMAN** — protection is provider-side configuration; the agent prepares
the exact settings. Apply on GitHub (Settings → Branches → Add ruleset) once the origin
remote exists (S041).

## Ruleset: `main`

| rule | value | closes |
|---|---|---|
| Require a pull request before merging | on | "direct pushes to main during a rushed week" |
| Required approvals | 1 | solo review-blindness (the approval is a deliberate second look, even by yourself the next morning) |
| Dismiss stale approvals on new commits | on | "approved, then snuck in" |
| Require linear history | on | merge-commit archaeology in bisects |
| Require status checks to pass | on, required: `lint-typecheck`, `audit`, `lab-audit` (names as wired in ci.yml) | a red gate merged by force of will |
| Block force pushes | on | history rewriting under review |
| Restrict deletions | on | "the branch protection removed the branch" |
| Require signed commits (after S031) | on | unverified authorship |

## Ruleset: `v*` tags

- Undeletable + no force-update: release tags are time capsules (S060); rewriting one
  falsifies every provenance record that cites it.

## Break-glass bypass

- Admins may bypass **only** to restore service during an incident, **only** with an
  immediate postmortem issue filed the same day (`docs/postmortems/`), linking the commit
  that bypassed review.
- Rationale: a break-glass with no paperwork teaches the team that undocumented bypasses
  are how things get done at 2 a.m. — someone will invent an *undocumented* one otherwise.

## Quarterly tightening review

- Team size 1 → 2 changes the calculus (approval becomes a real second brain).
- Calendar: review with the S019 retrieval drill, every quarter.

## Attack-test (S038, after application)

1. Open a deliberately failing PR (a 1-char type error in a scene) → every required check
   must go red and the merge button must stay disabled at every layer.
2. Attempt `git push --force` to main → must be rejected.
3. Attempt to delete a `v*` tag → must be rejected.
4. Auto-delete head branches: on (merged PR branches are history, not surface).
