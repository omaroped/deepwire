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
| 2026-09-22 | intended-change | 6 | packets/ar/terminal/guided-4, packets/en/terminal/guided-0, dhcp/ar/paper/guided-4, dhcp/ar/terminal/guided-4, dhcp/en/paper/guided-4, dhcp/en/terminal/guided-4 | first real full-catalog visual run (gate artifact-blocked since S165): re-certify at HEAD against W3 choreography retimings (e230f04, seam/period zero-proofs) + D-022 fixes; sandbox diffs reproduce CI pixel-identically (real drift, not runner noise) | `regress-promote-20260922-104304.json` | git checkout HEAD~1 -- tests/visual/goldens/packets/  # per-frame: git show HEAD~1:<golden-path> > <golden-path> |
| 2026-09-22 | intended-change | 10 | rb-service/ar/paper/guided-4, rb-service/ar/terminal/guided-4, rb-service/en/paper/guided-4, rb-service/en/terminal/guided-4, rb-perception/ar/paper/loop-1, rb-perception/ar/terminal/loop-1, rb-perception/en/paper/loop-1, rb-perception/en/terminal/loop-1, rb-transparency/ar/paper/guided-2, rb-transparency/en/paper/guided-2 | first real full-catalog visual run (gate artifact-blocked since S165): re-certify at HEAD against W3 choreography retimings (e230f04, seam/period zero-proofs) + D-022 fixes; sandbox diffs reproduce CI pixel-identically (real drift, not runner noise) | `regress-promote-20260922-105100.json` | git checkout HEAD~1 -- tests/visual/goldens/rb-service/  # per-frame: git show HEAD~1:<golden-path> > <golden-path> |
| 2026-09-22 | intended-change | 7 | py-functions/ar/paper/guided-2, py-functions/ar/terminal/guided-2, py-lists/ar/paper/guided-2, py-lists/ar/terminal/guided-2, py-lists/en/paper/guided-2, py-lists/en/terminal/guided-2, py-exceptions/ar/terminal/guided-3 | first real full-catalog visual run (gate artifact-blocked since S165): re-certify at HEAD against W3 choreography retimings (e230f04, seam/period zero-proofs) + D-022 fixes; sandbox diffs reproduce CI pixel-identically (real drift, not runner noise) | `regress-promote-20260922-105856.json` | git checkout HEAD~1 -- tests/visual/goldens/py-functions/  # per-frame: git show HEAD~1:<golden-path> > <golden-path> |
| 2026-09-22 | intended-change | 48 | dr-four-forces/ar/paper/loop-0, dr-four-forces/ar/paper/loop-1, dr-four-forces/ar/paper/loop-2, dr-four-forces/ar/paper/loop-3, dr-four-forces/ar/terminal/loop-0, dr-four-forces/ar/terminal/loop-1, dr-four-forces/ar/terminal/loop-2, dr-four-forces/ar/terminal/loop-3, dr-four-forces/en/paper/loop-0, dr-four-forces/en/paper/loop-1, dr-four-forces/en/paper/loop-2, dr-four-forces/en/paper/loop-3, dr-four-forces/en/terminal/loop-0, dr-four-forces/en/terminal/loop-1, dr-four-forces/en/terminal/loop-2, dr-four-forces/en/terminal/loop-3, dr-rc-chain/ar/paper/loop-0, dr-rc-chain/ar/paper/loop-1, dr-rc-chain/ar/paper/loop-2, dr-rc-chain/ar/paper/loop-3, dr-rc-chain/ar/terminal/loop-0, dr-rc-chain/ar/terminal/loop-1, dr-rc-chain/ar/terminal/loop-2, dr-rc-chain/ar/terminal/loop-3, dr-rc-chain/en/paper/loop-0, dr-rc-chain/en/paper/loop-1, dr-rc-chain/en/paper/loop-2, dr-rc-chain/en/paper/loop-3, dr-rc-chain/en/terminal/loop-0, dr-rc-chain/en/terminal/loop-1, dr-rc-chain/en/terminal/loop-2, dr-rc-chain/en/terminal/loop-3, dr-radio-link/ar/paper/loop-0, dr-radio-link/ar/paper/loop-1, dr-radio-link/ar/paper/loop-2, dr-radio-link/ar/paper/loop-3, dr-radio-link/ar/terminal/loop-0, dr-radio-link/ar/terminal/loop-1, dr-radio-link/ar/terminal/loop-2, dr-radio-link/ar/terminal/loop-3, dr-radio-link/en/paper/loop-0, dr-radio-link/en/paper/loop-1, dr-radio-link/en/paper/loop-2, dr-radio-link/en/paper/loop-3, dr-radio-link/en/terminal/loop-0, dr-radio-link/en/terminal/loop-1, dr-radio-link/en/terminal/loop-2, dr-radio-link/en/terminal/loop-3 | first real full-catalog visual run (gate artifact-blocked since S165): re-certify at HEAD against W3 choreography retimings (e230f04, seam/period zero-proofs) + D-022 fixes; sandbox diffs reproduce CI pixel-identically (real drift, not runner noise) | `regress-promote-20260922-110700.json` | git checkout HEAD~1 -- tests/visual/goldens/dr-four-forces/  # per-frame: git show HEAD~1:<golden-path> > <golden-path> |
