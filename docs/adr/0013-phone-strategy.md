# ADR-0013: Phone strategy for the guided/loop stage at 390 px

- **Status:** ACCEPTED — Option B: spring camera framing (Omar, 2026-09-24) — **NEEDS-OMAR** (Omar picks the strategy; implementation of the pick is Q4.6)
- **Date:** 2026-09-24
- **Deciders:** Omar (product owner) · Coder (drafter, prototypes + ADR)
- **Supersedes:** none. Builds on R22.1 (fullscreen focus mode, shipped) and Q3.1 (type tokens sized for "the phone composition that Q4 establishes").
- **Review material:** two interactive prototypes at `/proto/phone` (`?proto=a|b|both&step=1..5&lang=ar|en`, gated like `/audit`), captured as contact sheets in `docs/evidence/Q4.1/`.

## Context — the 390 px math

Every guided/loop scene is a 960×540 SVG. On a 390 px phone the stage card renders at
scale ≈ 390/960 = **0.41**, so a 13 px body token paints at ≈ **5.3 px** — unreadable.
This is the root cause behind Omar's P0 directive ("when you open it in the phone… it's
very small"). R22.1 shipped the fullscreen focus mode, which enlarges the card but on a
portrait phone still letterboxes a *landscape* stage: the limiting factor becomes
844/540 ≈ 1.0 vertical, so the width stays 390/960 and text remains ~5.3 px unless the
learner pinch-zooms and pans manually. The Q4 plan therefore requires a **composition
decision**, not just a bigger box: either the scene is re-composed for portrait, or a
camera must do the reading legwork. The zero-overlap law (R22.2) and the ≥ 12 px
effective text floor (R7.5) are hard constraints on any option.

## Options considered

1. **Status quo + focus mode (R22.1) only.** Rejected as insufficient: it ships today
   but fails the 12 px law at 390 px without manual pinch-zoom per step; the learner
   does the camera work the scene should have done.
2. **Portrait composition ("Prototype A").** On narrow screens the scene renders a
   portrait stage whose units are 1:1 with CSS px at 390×844, re-composed per step with
   the Q4.2 layout primitives (zones, boxes, reading-order rows); narration moves to
   HTML below the stage. Every token renders at nominal size — the ≥ 12 px law holds
   with *zero* zoom.
3. **Active camera framing ("Prototype B").** The landscape scene is kept; a camera
   window pans/zooms to the step's authored active region, fitted to both axes, with
   effective scale clamped ≥ 1.0; narration moves to HTML below the stage.

## Prototypes (the decision material)

Both prototypes teach **py-lists** (all 5 steps, Arabic and English) at 390×844 and are
reachable from the gated route `/proto/phone`:

- **Prototype A — portrait composition** (`?proto=a`): a 390×844 stage composed
  entirely from Q4.2 primitives — Slot zones (title / stage / caption / toolbar), Box +
  BoxText cards that hug or grow with measured text, Row/Column/Grid in reading order
  (rtl flows right→left), Anchor labels with automatic side choice. Body text renders
  at 13 px effective with no camera. Demonstrates that the primitives make per-scene
  portrait composition *cheap*, not free.
- **Prototype B — active camera framing** (`?proto=b`): the REAL flagship py-lists
  scene (960×540, untouched) inside a spring camera that frames each step's authored
  focus rect; a `camera ×k` badge shows the honest effective scale (×1.3–×1.6 across
  the five steps). Narration sits below the stage in HTML.

## Recommendation (coder's, pending Omar's veto)

**Ship B as the catalog-wide default (Q4.6), migrate worst-first scenes to A over time.**

- B works for **all 62 concepts immediately**: no per-scene re-composition; the shared
  stage gains a camera + HTML narration. Cost: one authored (or auto-derived) focus
  rect per step — a data file, not a redesign — and a disclosure that framing crops
  spatial context (the learner sees the active region, not the whole stage).
- A is the *quality ceiling* (1:1 text, native portrait reading flow, no camera motion)
  and is now feasible per scene thanks to Q4.2 primitives — but doing it for the whole
  catalog is Q4.7-scale work (one concept per PR).
- The hybrid keeps Q4.6 a stage-level change while giving the migration a destination.
  If Omar prefers A-only, Q4.6 becomes "narration below + per-module portrait
  migration order" and the catalog ships module-by-module.

## Decision (for Omar)

- [ ] **B (camera framing) as default**, A as per-scene upgrade path — *(recommended)*
- [ ] **A (portrait) only**, catalog migrates worst-first before the phone composition ships
- [ ] **A + B switchable per concept** (portrait where composed, camera fallback)
- [ ] Other: ____________

## Consequences

- Positive: the ≥ 12 px effective law becomes enforceable at 390 px (Q4.6 acceptance:
  "390 px sheets for 10 concepts: all scene text ≥ 12 px effective"); narration in HTML
  gets real text selection, aria-live, and system font scaling for free; the camera and
  portrait stages share the Q4.2 zone vocabulary, so Q4.5's debug overlay covers both.
- Negative: B adds authored focus rects (or a derivation pass) per concept per step;
  camera motion between steps must respect R22.2 (never pan over chrome zones — the
  toolbar slot stays camera-free); A adds a second composition to maintain per migrated
  scene until the catalog converges.
- Revisit trigger: if authored focus rects prove wrong in practice (Q2 overlap/occlusion
  detectors firing on framed steps), auto-derivation from `data-dw-key` glyph bounds
  becomes mandatory before Q4.7 migration continues.

## Verification artifacts

- `docs/evidence/Q4.1/` — AR+EN contact sheets of both prototypes at 390×844 (steps 1–5).
- `tests/ci/layout.test.mjs` — the pure layout laws the prototypes are built on (46 assertions).
- The camera fit math is disclosed above and visible live in the `camera ×k` badge.

---

## Decision Record

**Decided:** 2026-09-24 by Omar  
**Choice:** Option B — Camera-Framing (≥ 1.0 Effective Scale + HTML Narration Below)

**Rationale:**
- Single authoring pass: all 62 scenes stay in the 1440-unit coordinate system
- Spring camera guarantees ≥ 1.0 effective scale → zero sub-12 px text at the framed region
- HTML narration below the stage provides full typographic freedom for Arabic/English prose
- Option A (portrait re-authoring) reserved as a fallback for scenes with extreme aspect ratios

**Implementation Gate:**
- Q4.3: Grow-aware cards (so camera framing has accurate content heights)
- Q4.4: Layering contract (so camera knows which elements to frame)
- Q4.5: `?debug=layout` overlay showing effective scale at each viewport
- Q4.6: Phone composition in shared stage (the actual camera + narration wiring)
