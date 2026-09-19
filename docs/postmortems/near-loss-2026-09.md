# Near-miss postmortem: gate artifacts almost lost with the repository itself

Date: 2026-09-19 · Trigger: master-plan W0, S002–S010 · Severity: near-miss (actual outcome: no loss)

## What almost happened

The DeepWire workspace — 48 commits of platform work plus the four gate artifact sets
that made its quality claims verifiable (45 teaching contracts, 3 onboarding docs,
4 gate scripts, ~135 audit report dirs) — was moved between machines as a zip that
**carried no `.git` directory at all**. Not corrupted history: *zero* history.

Had this transfer been the only copy, the project's entire verifiable past would have
evaporated: every commit, tag, the audit trail that says "we proved this", and the
ability to answer "which tree does this report describe?". The report's own summary
line ("committed, 0 violations") would have become unfalsifiable — and unfalsifiable
quality claims are worse than none.

## Why it was a near miss and not an incident

1. The gate artifacts **also existed as working-tree files** outside git (contracts/,
   docs/, scripts/, tests/audit/reports/ were untracked-but-on-disk — the original
   repo's hygiene failure, finding F17, ironically saved them from the zip's lack of .git).
2. The transfer zip was created from that working tree, so the artifacts travelled —
   untracked, unversioned, but present.
3. W0's snapshot-and-rescue sequence (S001–S010) was executed immediately on arrival:
   pre-commit snapshot → forensic pass → tar backup → contracts committed with gate
   evidence → docs → scripts → historical audit runs + honesty note → clone test → tags.

## What actually happened (the honest ledger)

- Git history: **lost** (unrecoverable from the zip; recorded as D-001 in DISCOVERED.md).
- Gate artifacts: **rescued** — all committed with evidence by S005–S008; clone test S009
  proves a stranger's fresh checkout reproduces the contracts gate (45/45, 197/197 clauses).
- Backup: `download/deepwire-untracked-2026-09-19.tgz` (182 KB) created before any commit
  surgery; human second-copy is pending (WAITING-HUMAN, S003).

## Root causes

1. **The original repo left its verification artifacts untracked** — the single most
   damaging hygiene decision in the project's history. Evidence that isn't in git isn't
   evidence; it's a local decoration.
2. **The transfer path treated the repo as "just files"** — a zip of a working tree,
   with no `git bundle` / `git clone --mirror` step. A one-line `git bundle create
   deepwire.bundle --all` would have carried the full history in ~the same megabytes.
3. **No second location existed** for either the repo or the artifacts (S003 exists to
   change that, starting now).

## What the manifest/process now prevents

- Every gate artifact class is tracked in git as of `rescue/contracts-2026-09`:
  contracts (S005), docs (S006), gate scripts (S007), canonical audit evidence (S008).
- The evidence policy (S012–S013) gives reports a defined home (`canonical/<sha>/`,
  `LATEST.json` pointer) so "which tree?" is always answerable going forward.
- Rotation-as-code (S016) keeps the ~135-report-directory sprawl from returning while
  never again leaving the canonical runs out of version control.
- Any future transfer uses `git bundle` as the default transport; a zip without `.git`
  is treated as a defective payload and rejected on arrival (check added to S001's
  snapshot ritual: `test -d .git || abort`).

## Lesson, one paragraph

Rescue steps written *before* a loss are the only ones that work; this one cost two
hours because it existed, and would have cost the project's entire audit history if it
hadn't. The near miss was survivable by luck (untracked files happened to travel in the
zip) — and luck is not a retention policy. Untracked evidence was the gas leak; the
history-less zip was the spark; W0 is the inspection.
