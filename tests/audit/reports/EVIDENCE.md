# EVIDENCE — what the committed audit reports do and do not prove

Committed by S008 (2026-09-19). These directories are historical evidence from the
pre-transfer repository (SHAs unrecoverable — see `docs/plan/DISCOVERED.md` D-001).
They are kept as the reference point for the W0 canonical re-run (S014), **not** as
a green light for the current tree.

| directory | scope | result | what it proves |
|---|---|---|---|
| `audit-20260908-000308/` | full catalog, 62 concepts × 2 langs × 5 steps × 5 stepT + complete SMIL periods | **8,928 states — 4 violations**, all one latent bug (py-functions result ribbon exiting 4.9 px past the right edge at phase 8.25 s) | the pre-transfer tree had a real, found-and-root-caused defect; a "full-catalog pass" claim made before this run was false |
| `audit-20260908-000644/` | re-run of py-functions + dr-gcs only | **272 states — 0 violations** | the two touched scenes were clean after the fix |

## What these runs do NOT prove

1. **A 272-state re-run is not a full-catalog pass.** It proves only the re-run subset.
   No complete 0-violation full-catalog run exists in the historical record — the best
   full-catalog evidence is 8,928 states with 4 violations (fixed, then partially re-proven).
2. **They prove nothing about the current tree.** The workspace was rehydrated from a
   zip; files could differ from the audited state in unknown ways. The only evidence
   that counts for the restored tree is a fresh canonical run on the committed SHA (S014).
3. **No provenance SHA.** The reports name no git SHA (the old runner did not record one —
   the plan's evidence policy, S012, fixes exactly this). "Which tree does this prove?"
   is answerable only as "the pre-transfer workspace as of 2026-09-08".

Until S014 completes, the honest audit status of this repository is:
**CLAIMED DONE, awaiting canonical verification.**
