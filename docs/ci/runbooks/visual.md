# Runbook — visual

A golden regression is a PIXEL delta against the committed baseline. The
triptych sheets (golden | current | diff) are the evidence — open
`tests/visual/reports/` and read the diff lane FIRST.

Reproduce one concept: `node tests/visual/visual-regress.mjs --concepts=<id>`
on :3100 (dev `:3000` renders differently — never judge drift on dev).

## Common failures

1. **Label-shift (a few px, one frame, one theme)** — an AR/EN text change
   moved ink. If intended: promote with `--reason` (`S114` contract), else
   fix the copy back.
2. **Layout-break (element missing/overlapping)** — usually a scene or CSS
   edit; reproduce the state in the browser and fix the source, not the
   golden.
3. **Everything drifts after a dependency bump** — a rasterizer/font change
   through the back door. STOP: this is an image-version event (ADR-0008) —
   bump `deepwire-visual-runner:vN` and re-baseline in a dedicated PR.

Owner: platform owner · Expected duration: < 5 min/concept · Escalation:
unexplained drift = P1 (flake law, docs/testing.md).
