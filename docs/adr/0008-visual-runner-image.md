# ADR-0008 — The visual-runner image: versioning IS the visual contract's version

- Status: PROPOSED (sign-off box open — the runner itself rides S154 WAITING-HUMAN)
- Date: 2026-09-22
- Deciders: platform owner + CI operator
- Context step: S157 (economics + versioning), with S154/S156 as the physical legs

## Context

The visual contract (per-frame goldens, 1,620→2,232 frames) asserts BYTE
identity of rendered screenshots. Byte identity requires a frozen
rasterizer: same browser build, same font files, same fontconfig, same
OS rasterization stack. GitHub's shared runner fleet cannot promise any
of that — images update under us. The answer is one self-hosted runner
running a PINNED IMAGE we own (`infra/runner/Dockerfile`).

## Decision

1. **The image version IS the visual contract's version.**
   `deepwire-visual-runner:vN` — bumped when and only when the rendering
   environment changes:
   - font addition/removal → **bump** (glyph shapes change)
   - Playwright/Chromium upgrade → **bump + EXPECTED golden re-baseline**
     (the re-baseline PR must be merged BEFORE any content PR rides it)
   - OS/rasterizer stack change → **bump**
   - anything that does not change rendered output (CI scripts, docs) → no bump
2. **Version lineage is recorded here.** Every bump appends a row to the
   table below with the re-baseline commit; the goldens' provenance is
   thus auditable for the life of the project.
3. **Pyodide and Monaco are COPYed into the image** (vendored in-repo, the
   S158 zero-downloads law) — a runner must never fetch runtime code
   mid-job.

## Version lineage

| version | date | change | golden re-baseline |
|---|---|---|---|
| v1 | (at provision, with S154) | initial image — Debian bookworm-slim, Node 22.11, Playwright 1.49.1, platform Arabic fonts | baseline (current goldens) |

## Economics (to be measured at provision time — honest placeholders)

The plan demands size/pull-time/ghcr-cache numbers recorded NEXT to the
Dockerfile. The sandbox has no Docker; the measurement script is prepared
(`infra/runner/benchmark.sh` + the `docker images`/`time docker pull`
one-liners below) and this ADR is updated at provision time. The budget
bar is already recorded: **$20–40/month** for a 4-vCPU VPS, benchmarked
against 8-vCPU BEFORE purchase.

```bash
docker build -t deepwire-visual-runner:v1 infra/runner/
docker images deepwire-visual-runner:v1 --format "{{.Size}}"     # → record here
time docker pull ghcr.io/<org>/deepwire-visual-runner:v1          # → record here
bash infra/runner/benchmark.sh                                     # 4-shard wall clock
```

| metric | target | measured |
|---|---|---|
| image size | ≤ 2.5 GB | WAITING-HUMAN (S154) |
| pull time (VPS, 1 Gbps) | ≤ 60 s | WAITING-HUMAN (S154) |
| 4-shard audit wall | ≤ 720 s | WAITING-HUMAN (S154) |
| monthly cost | $20–40 | WAITING-HUMAN (S154) |

## Consequences

- Positive: byte-identical visual verdicts forever; fonts become a
  PROPERTY of the runner (the Q3 question, answered physically); runner
  drift becomes a version event instead of a mystery.
- Negative: one more machine to patch (the image is rebuilt only on bumps;
  security patches ride a bump); cost; a human dependency for provisioning.
- Neutral: the goldens re-baseline ceremony is unchanged (S114's governed
  promote); the image bump just makes some re-baselines EXPECTED.
