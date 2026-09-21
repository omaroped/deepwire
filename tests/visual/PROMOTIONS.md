# PROMOTIONS — every golden that changed and why

> Law (S114): a promotion without a reason row is a defect even when nobody is watching
> (D-023). Rows are appended mechanically by
> `node scripts/visual-regress.mjs --promote --reason="…" --tag=…`.
> Tag vocabulary: `intended-change` (designed visual change) · `toolkit-change` (shared
> animation/render pipeline) · `dependency-update` (upstream). `unexplained` can never be
> promoted — the gate refuses it with exit 2. Branch protection (when a remote exists,
> S041) is the other half: direct-to-main promotions become impossible there.
>
> **Revert any promotion:**
> `git show HEAD~1:<golden-path> > <golden-path>` (per frame), or
> `git checkout HEAD~1 -- tests/visual/goldens/<concept>/` (whole concept) —
> the exact command is printed in every row's Revert column.

## Promotions

| date | tag | frames | frame ids | reason | report | revert |
|------|-----|--------|-----------|--------|--------|--------|

*(empty on purpose — the founding incident that built this ledger, D-023, was an
UNTAGGED promotion; it was reverted in ac1b4d1 and is recorded in DISCOVERED.md.
The ledger stays empty until the first legitimate, governed promotion.)*

## Chaos-drill log (quarterly — scratch branch, never main)

| date | drill | branch | result |
|------|-------|--------|--------|
| 2026-09-21 | Deliberate wrong-step frame swapped into dr-battery/ar/paper/guided-4, then promoted through the governed path (`--reason` + `--tag=intended-change`) | `chaos/promotion-drill` (deleted) | Gate detected the drift, re-captured fresh through the pinned pipeline, replaced the golden, appended the ledger row with reason + report + revert command, exit 0. Refusal paths verified on main beforehand: no reason/tag → exit 2, `--tag=unexplained` → exit 2, unknown tag → exit 2, goldens untouched in all refusals. Evidence: regress-promote-20260921-052045.json |
