# ADR-0001: Evidence policy for gate reports

- **Status:** PROPOSED — prepared by the agent per S012; human sign-off pending (WAITING-HUMAN). Application (S013) is mechanical and reversible; a veto after the fact costs one revert.
- **Date:** 2026-09-19
- **Deciders:** Gorg (product owner) · agent (drafter)
- **Context finding:** today "which tree does this report prove?" is unanswerable. ~135
  report dirs sit in `tests/audit/reports/` with no SHA recorded inside them (verified:
  `report.json` carries a timestamp but no commit), no retention rule, and no pointer
  saying which run is current. The platform report's evidence section contradicts itself
  for exactly this reason (finding F1).

## Options considered

1. **Keep everything, forever.** Rejected: 136 dirs and counting; search becomes
   archaeology; repo bloat grows monotonically (S066's tripwire would eventually fire).
2. **Keep only the newest run per gate.** Rejected: destroys the ability to answer
   "was this violation class ever seen before?" and makes wave-exit comparisons impossible.
3. **Canonical + bounded history (chosen).** One canonical location keyed by the commit
   it proves, a bounded rotating window for routine runs, an explicit archive tier, and
   a machine-readable pointer. Complexity is paid once, in a script — not forever, in judgement.

## Decision

1. **Canonical evidence** lives at
   `tests/audit/reports/canonical/<git-sha>/` and is created only at wave exits and
   release tags. Contents: `summary.json` (gate outputs incl. states/violations and the
   commit SHA), the full violation list, and the runner's native `report.md`/`report.json`.
   Canonical dirs are **never rotated**.
2. **Every evidence file names the commit it proves.** The audit runner records
   `git rev-parse HEAD` into `report.json` at run time. A report without a SHA is not
   evidence and the rotation step rejects it.
3. **Routine runs** (per-commit, ad-hoc) keep at most
   `RETENTION = {audit: 10, lab-audit: 10, contracts: 20, smoke: 3}` newest dirs per gate,
   enforced by `scripts/rotate-reports.mjs`, which the audit runner invokes as its final
   step (chores attached to rituals survive).
4. **Directory naming is law:** `{gate}-{yyyymmdd}-{HHmmss}-{shortsha}-{result}/`
   where result ∈ {pass, fail}. The current ad-hoc names (timestamp-only) migrate out
   with rotation.
5. **`LATEST.json` pointer** at `tests/audit/reports/LATEST.json` —
   `{type, dir, commit, states, violations, duration}` — written by the runner at the end
   of every run. Consumers never glob for "newest"; they read the pointer. `MANIFEST.sha256`
   covers the canonical tree and is updated in the same commit as the evidence it hashes
   (evidence and hashes never diverge — S018).
6. **Git hygiene:** everything under `tests/audit/reports/` is ignored **except**
   `canonical/`, `LATEST.json`, `MANIFEST.sha256`, and `EVIDENCE.md`. Historical dirs
   beyond the retention window move to the orphan branch `archive/reports` (S017) —
   retrievable with one command, never a search.
7. **Honesty note stays:** `EVIDENCE.md` (committed at S008) documents what historical
   runs do not prove; the canonical run at S014 is the first evidence that names its SHA.

## Consequences

- Positive: any report is attributable to a tree in one look; "0 violations" becomes a
  claim about a SHA, not a mood; disk usage bounded; retrieval scripted (S017/S019 drills).
- Negative: runners must record the SHA (small change, S018); rotation can bite if the
  retention numbers are wrong — they are configuration in one reviewed location, cheap to tune.
- Revisit trigger: when CI produces evidence at PR velocity (W1), retention counts and
  the archive tiering get re-measured; if `canonical/` exceeds ~50 MB, add tree-wide
  compression or move blobs to the archive branch.

## Approval

- [ ] **Gorg sign-off** (human): ______ · date: ______
- Pending approval, applied provisionally by S013–S018; a veto reverts the .gitignore
  and directory moves in one commit.
