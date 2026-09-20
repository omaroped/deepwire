# ADR-0003: where the visual goldens live

- **Status:** PROPOSED — agent recommendation; human sign-off pending (🤝 S030, WAITING-HUMAN)
- **Date:** 2026-09-19

## Context

The visual-regression gate compares 36 frames/concept (2 langs × 2 themes × 9 frames).
Pre-transfer, 1,620 goldens (45 concepts) lived as committed PNGs. The set was lost in the
workspace transfer (D-004) and must be regenerated for all 62 concepts — **2,232 PNGs**,
on the order of 40–60 MB. This ADR decides where they live before regeneration (W1), so
the pipeline is built once, correctly.

## Options

| option | storage | CI cost | risks | verdict |
|---|---|---|---|---|
| plain git | ~50 MB in-repo | zero extra (clone carries them) | clone size grows; PNG churn in diffs | **chosen for now** |
| Git LFS | pointer files in git, blobs in LFS | free tier: 1 GB storage / 1 GB bandwidth/mo — CI clones on every PR burn bandwidth fast | quota exhaustion mid-milestone; secondary failure mode for the gate | rejected at this size |
| separate `deepwire-goldens` repo | clean main history | extra clone step in CI; version-skew risk (golden SHA must match code SHA) | two-artifact consistency burden | deferred |
| release asset / R2 | zero repo weight | download + cache step; needs credentials (none exist — S017 rclone already WAITING-HUMAN) | golden set must be fetched before gate; drift risk | deferred |

## Decision

1. **Regenerated goldens are committed to plain git** under `tests/visual/goldens/`.
   At ~50 MB the clone-size cost is acceptable and the gate stays hermetic: clone → run,
   nothing fetched, nothing synced. `*.png binary` in `.gitattributes` (S029) prevents
   eol churn; the repo-size tripwire (S066) watches creep.
2. **Promotion governance (closes F35):** `visual:regress --promote` is forbidden as a
   blanket flag. Promotion requires: the diff is explained by an intended change named in
   the commit message, and the promoting commit contains the before/after frames for
   human review in `docs/adr/` when the change is animation-visible. Drift waved through
   by its author is exactly the failure the gate exists to prevent.
3. **Revisit triggers:** golden set > ~5,000 files or > ~150 MB; or CI bandwidth becomes
   measurable; or a second machine starts regenerating (concurrency). Next step then:
   the separate-goldens repo with SHA-pinned fetch.

## Consequences

- Positive: hermetic gate, zero new infrastructure, history of visual changes IS the
  history of the platform's look.
- Negative: ~50 MB clone for every contributor; PNG diffs are noise in `git log --stat`
  (mitigated: `.gitattributes binary` + `git log --oneline -- <path>` discipline).
