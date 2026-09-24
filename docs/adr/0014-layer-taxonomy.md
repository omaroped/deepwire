# ADR-0014: Scene layer taxonomy (paint strata for the SVG stage)

- **Status:** ACCEPTED (TASKS.md Q4.4 directive; taxonomy frozen for Q4.7 migrations)
- **Date:** 2026-09-25
- **Deciders:** Omar (product owner, via TASKS.md priority injection) · Coder (drafter)
- **Supersedes:** the 7-value taxonomy sketched in `docs/quality/EXECUTION-PLAN.md` (Q4.4 row: `backdrop/wire/node/card/mover/label/overlay`) — collapsed to 4 values per the TASKS.md directive.
- **Builds on:** Q2.3 occlusion detector (`data-dw-key` + 9-point sampling), R6.10 (key glyphs drawn last / never covered), R22.2 zero-overlap law.

## Context

The Q2.3 occlusion detector flags any `data-dw-key` glyph covered > 30 % by a later
sibling. On real scenes some cover is BY DESIGN: an `fg` label rides on a `mid` card,
a hint pill floats over backdrop furniture, the camera dock overlays everything.
Without a vocabulary for intent, every such overlap is either a false violation
(silencing the detector via blanket exemptions) or forces scenes to contort their
JSX order. Q4.7 (worst-first scene migration onto the layout primitives) needs that
vocabulary encoded in the primitives themselves, not in prose.

SVG paint order is DOM order, so "layer" is a *paint stratum*: a node on a higher
stratum legitimately paints over lower ones, and JSX order only matters WITHIN a
stratum.

## Decision

Four strata, painted bg first (TASKS.md Q4.4):

| Layer | Meaning | Typical content |
| --- | --- | --- |
| `bg` | backdrop furniture | grid, blueprint frame, DWG block, backdrop shapes, wires behind devices |
| `mid` | structure | devices/glyphs, cards, notes, pillars, token chips |
| `fg` | content that must never be covered | labels, key-glyph labels, status marks (Check/Cross) |
| `chrome` | HUD riding above everything | camera dock, hint pills, floating controls (mostly HTML; reserved in SVG) |

**Laws**

1. **Declaration.** Primitives carry a `layer` prop and emit `data-dw-layer` on
   their root node: `Lbl` (default `fg`), `Note`/`Card`/`Device`/`Chip`
   (default `mid`). Un-tagged DOM resolves to `mid` — the same fallback the
   primitives use, so legacy scenes keep today's strict behavior.
2. **Render order derives from layer.** `Layers` (layout/Layers.tsx) paints
   array entries in bucket order bg → mid → fg → chrome regardless of array
   order. Within a bucket, array/JSX order decides (the R6.10 "draw the key
   glyph last" rule becomes "same stratum, later entry").
3. **Occlusion intent law.** A cover whose layer ranks STRICTLY HIGHER than the
   covered key glyph is intentional and skipped by the Q2.3 detector. Same-layer
   or lower-layer cover remains a violation (misdeclared layer or a real defect —
   both need a human look).
4. **Key glyph tagging.** `Device keyGlyph` emits `data-dw-key="true"`. Scenes
   tag their primary glyphs during migration (Q4.7); the detector stays silent
   about untagged scenes exactly as before.

The pure law (`LAYER_ORDER`, `layerRank`, `occlusionIntentional`) lives in
`layout/geometry.ts` and is unit-tested in `tests/ci/layout.test.mjs` — shipped
law == tested law (Q4.3 convention).

## Consequences

- Intentional overlaps are declared, not worked around: the detector keeps its
  teeth (must-fail fixture still fires) while real design intent stops producing
  noise.
- A misdeclared layer (e.g. a `mid` shape thrown over an `fg` label) now reads as
  a contract violation, not a mystery overlap — the finding records
  `coveredLayer`/`covererLayer` for debugging.
- Q4.5 (`?debug=layout`) can visualize strata cheaply: one outline color per
  `data-dw-layer` value.
- Migration cost is per-instance props; no scene restructuring is required for
  the detector to benefit (defaults carry the common cases).
- The `chrome` stratum is deliberately reserved though today's chrome is HTML —
  SVG-side chrome (e.g. in-stage hint pills) arrives with Q4.6's phone composition.
