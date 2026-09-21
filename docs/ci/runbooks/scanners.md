# Runbook — scanners

The trio is sub-second — a failure here is a REAL finding, not flake. Never retry.

lazy-registry: run `bun tests/lazy-registry.test.mjs` — the diff names the drifted concept.

scan-smil: `bun scripts/scan-smil.mjs` prints file+line of the unlawful choreography (see D-010 class).
