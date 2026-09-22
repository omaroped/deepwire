# Animation Playbook

> S287 — published from the master plan's Appendix A (the copy step; the
> plan file remains the source, this file is the working surface every
> agent/author reads first — linked from AGENTS.md).
> Statuses live here; the plan keeps history.

> Numbers are starting heuristics. Validate them with the legibility measurements (S322), the reading-time model (S371) and the frame-time profile (S441); when a number and a learner test disagree, the test wins. Everything here serves one aim: **a learner can read it, follow the cause, and remember it.**

### A1 · Twelve principles → DeepWire rules
| Principle | Rule for a scene |
|---|---|
| Staging | One focal element per beat. Dim the *shapes* of everything else; never dim text below contrast. The active element gets an Aura. |
| Timing | Time is set by **reading time first** (A3), then by motion. State changes 200–800 ms; travel across the scene 1.2–3 s. |
| Slow in / slow out | Standard curve `0.4 0 0.2 1`; entering `0 0 0.2 1`; leaving `0.4 0 1 1`. Linear only for constant flow (conveyor, ambient drift). |
| Anticipation / follow-through | 120 ms charge before launch, 160 ms settle on arrival. No instant stops. |
| Arcs | Travel on Bézier arcs (bulge ≈ 12 % of distance) unless following a wire. |
| Secondary action | At most one (a glow, a counter tick) and never competing with the causal action. |
| Exaggeration | Exaggerate the *cause* (packet size, arrow weight), never the *value* — numbers stay exact. |
| Overlap | Children start 80 ms apart; ≤ 3 entering at once. |
| Continuity | Persistent objects keep identity across steps (stable keys / `layoutId`); no teleporting. |
| Solid drawing | One stroke-width set per idiom, one glyph grid, one light direction (top-left, never mirrored). |
| Pose-to-pose | Author the 5 key poses (steps) first, then the in-betweens. |
| Appeal | Ambient loops are quiet — the grid is a menu, not a show. |

### A2 · Timing tokens
Micro 120 ms (press) · 200 ms (hover/fade) · 320 ms (dim/undim, panels) · 480 ms (entrance) · 800 ms (emphasis) · travel 1.2–3 s · stagger 80 ms · springs UI 300/20, scene 200/26 · establish ≥ 1.2 s · **hold ≥ 1.5 s** with the result visible.

### A3 · Step anatomy and reading time
Beats: establish (≈ 15 %) → action (≈ 70 %) → hold (≈ 15 %). Dwell (s) ≥ words ÷ 2.2 + 1.5 for Arabic, words ÷ 3.3 + 1.2 for English; slow-reader ×1.35. Example: 24 Arabic words → 12.4 s; 28 words → 14.2 s (19 s for a slow reader) — narration beyond ≈ 26 words does not fit a 13 s step. Auto-advance only after the hold; never stretch reading time with the speed control; audio (W9) obeys the same window.

### A4 · Multimedia-learning rules (Mayer) as checks
Coherence (delete decoration) · signalling (highlight the active element and the narration sentence) · redundancy (don't show the full text *and* play identical audio by default) · spatial contiguity (label beside its object, no legend hopping) · temporal contiguity (event and sentence together) · segmenting (5 steps, learner-paced) · pre-training (keyTerms first, ≤ 2 in step 1) · modality (audio + picture beats text + picture — W9) · personalisation (second person). Working memory: ≤ 4 *new* named elements per step.

### A5 · SVG / SMIL performance
**Do:** animate `transform` (translate/scale/rotate) with `transform-box: fill-box; transform-origin: center`; animate opacity; use `stroke-dashoffset` for draw-on; pause off-screen loops (`pauseAnimations`); `contain: layout paint` per card. **Budgets:** ≤ 10 `<animate>` and ≤ 150 nodes per ambient loop; ≤ 400 nodes and ≤ 3 filters per guided scene; 0 filters in ambient.
**Don't:** animate `x/y/cx/cy/width/height/d` on many nodes; blur/drop-shadow on moving nodes; `mask` on animated groups; `foreignObject` in scenes; `mix-blend-mode`; `backdrop-filter` near scenes; syncbase chains deeper than 2; `Math.random`/`Date.now`.
**Measure:** guided p95 frame ≤ 33 ms at 4× CPU throttle (S441); ambient grid main-thread ≤ 35 % at 6× (S355).

### A6 · Phone legibility arithmetic
Rendered px = font units × (rendered width ÷ viewBox width). A 960-wide scene on a 360 px phone scales ×0.375, so 14 units → 5.3 px. Target labels ≥ 12 px ⇒ required zoom = 12 ÷ (14 × 0.375) ≈ **2.3×** — hence *focus mode* (S323–S330). Arabic labels ≥ 14 units at desktop scale, weight ≥ 500, 2-unit `paint-order: stroke` halo on wires, line-height 1.5, letter-spacing 0. Touch targets ≥ 24 px (minimum), 44 px (target).

### A7 · RTL / BiDi inside scenes
Physical layouts (topologies, mechanisms, flight paths) don't mirror; reading-order sequences (timelines, step chips) do; code, protocol tokens and math stay LTR islands. Isolate numbers and units (`<bdi dir="ltr">`, NBSP before units, `× ÷ −` not `x / -`). SVG `text-anchor: start/end` flips with direction; `translate-x` does not — use a direction multiplier for UI motion. Western digits for technical values.

### A8 · Determinism and audit-friendliness
Seeded PRNG only · no wall-clock in scenes · every mover has `data-id` and `data-concept-term` · loop period = multiple of 0.25 s and equal to the computed LCM of its `dur`s · first and last frame equal · interactive defaults deterministic · `data-lab-ready` for async labs · numbers imported from `course-constants`.

### A9 · Scene PR checklist *(paste into the PR description)*
**Pedagogy** — objective ≤ 90 chars with a Bloom verb, covered by ≥ 1 quiz item and ≥ 1 contract clause · ≤ 4 new named elements per step; ≤ 2 new keyTerms in step 1 · dwell ≥ reading-time formula in both languages · every mover maps to a keyTerm; every narrated keyTerm visible in its step · numbers from `course-constants`, rounded per the ADR; simplified models carry a note.
**Motion** — tokens only; anticipation + settle on travellers; arcs unless on a wire · ≤ 3 entrances, 80 ms stagger; stable identity · reduced motion = ≤ 200 ms fades, content complete · beats: establish ≥ 1.2 s, hold ≥ 1.5 s.
**Layout & legibility** — focus mode: labels ≥ 12 px, annotations ≥ 10 px at 360 px; `focusRect` covers every active element · no overlap (≥ 2 units clearance), no clipping in AR, EN, +30 % pseudo-locale and full-tashkeel stress · labels topmost; halo on wires · contrast ≥ 4.5:1 / 3:1 both themes; never colour-only.
**RTL** — direction per the ADR; anchors verified; Latin/number tokens isolated.
**Performance & determinism** — node/animate/filter budgets; p95 frame ≤ 33 ms at 4× · no `Math.random`/`Date.now`; ambient period a multiple of 0.25 s and seam-continuous.
**Gates** — contract (≥ 3 clauses: 1 causal, 1 readout if numeric) · goldens in the container · audit 0 violations · motion report no worse than baseline · audio + captions produced (W9) · a human looked at both themes × both languages on a phone-sized viewport.

### A10 · Ambient loops
480×270 · period 9–14 s, multiple of 0.25 s · ≤ 2 elements moving at once · amplitude ≤ 12 % of the viewBox · no text that must be read · no filters · poster frame provided · pauses off-screen, when the tab is hidden, under reduced motion, in Lite mode and via the global pause control.

---

