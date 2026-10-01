# AMBIENT LOOPS CENSUS · Python (14 loops) — Protocol v4 DISCOVER

Stage: 480×270 (`AMB_W/AMB_H`, ambient/shared.tsx:19-20). Engine: **pure SMIL
by design** (shared.tsx:4-15 — zero JS per frame, keyTimes sanitized, seam
laws S294/S295). This is the ambient engine contract; the "no SMIL" law
applies to GUIDED scenes, and none of the 14 python guided scenes contain
SMIL (verified by grep). Registry wiring: lazy-registry.tsx:204-217; py-libraries has NO
loop → module fallback `PythonAmbient` (lazy-registry.tsx:241-247).

Systemic flags (apply to all 14 unless noted):
- (A) `Amb` title prop is a hardcoded ENGLISH literal in every loop .tsx —
  EN prose invisible to the Arabic-only lint rules and not localized.
- (B) `holdAnim()` helper is copy-pasted in 9 loops (variables uses Timed
  instead; types/sets use pulseAnim only) — Q6.1 token work should absorb it.
- (C) No prefers-reduced-motion handling anywhere in the ambient engine
  (SMIL has no gate) — ULTIMATE-VERSION reduced-motion law gap, shared engine fix.
- (D) py-variables-loop ignores `lang` entirely (param `_`) and its Amb title
  `PY_VARIABLES_LOOP_T1` is an Arabic-ONLY single string (loop-texts.ts:9) —
  the only loop whose title does not localize.

| loop | purpose (one line) | visual elements | cycle | texts source | quality flags |
|---|---|---|---|---|---|
| py-variables | value 5⇄7 discrete swap in box x, old value drifts away, then y binds to the same 7 | box x, dual value ALbls, drifting ghost 5, dashed assignment arrows, box y + binding arrow | 10 s | py-variables-loop-texts.ts | D; "x = 5/x = 7/y = x" code-literals inline (68-95); M15 no-cotimidity audit comment honored (8-12) |
| py-types | values ride a conveyor each wearing a permanent type badge — badges never transfer | belt + 10 shimmer dots (pulseAnim windows), 3 value boxes (5/0.1/"hi" + badges) via animateMotion keyPoints windows, arrival flash with r-values DERIVED from p.values (110-119), name tag x | 10 s | py-types-loop-texts.ts | A (title :39); Q4.8 caption-clearance comment (67-71); Ripple-class keyTimes-count bug documented and fixed (110-119) |
| py-operators | three rounds (+, *, //) cycle: operand discs roll into the gate, gear turns, result chip pops out | machine body + continuously-rotating gear (2.4 s), per-round op badge, 2 operand discs (animateMotion), result chip, bottom tally "7 + 2 = 9 · 7 * 2 = 14 · 7 // 2 = 3" | 12 s | py-operators-loop-texts.ts | A (44); local holdAnim (B); gear spins even when idle between rounds (67) — minor over-alive |
| py-conditions | lamp verdict routes a token: green [0.05-0.25] → TRUE lane; red [0.55-0.75] → FALSE lane; score readout swaps 95/42 | diamond + Code "if", dual-color lamp, in-lane + 2 branch tokens (animateMotion), outcome chips, discrete score holds | 10 s | py-conditions-loop-texts.ts | A (48); header comment self-corrects mid-writing ("actually one cycle = one evaluation", 5-10) — stale doc; holdAnim (B) |
| py-loops | highlight window walks a 5-bead chain; item readout swaps in sync; output console accumulates print(i) lines | chain + beads, violet glow per bead (hold windows), pointer with item tag riding keyPoints holds, readout row, 5 console chips in 3-col grid | 12 s | py-loops-loop-texts.ts (BEADS) | A (52); console prints `print(1..5)` — item↔output link is INDEX not VALUE (narrative mismatch with bead labels); holdAnim (B) |
| py-functions | call-return cycle: argument dives into funnel, frame glows while gear spins one turn, result ribbon pops out | greet machine, funnel+slot, gear (1.8 s = DUR/5, begin/end windowed), local frame, green argument dot, result ribbon, 3 phase words call/execute/return | 9 s | py-functions-loop-texts.ts (X1-X3) | A (42); gear `repeatCount="none"` with begin/end — the ONLY windowed animateTransform in the set (76, S294 comment); holdAnim (B) |
| py-lists | shelf breathes: append grows a 4th cell, pop lifts it, len readout follows 3→4→3 | 3 base cells + index rail, appended cell + stretched rail (len4 windows), append/pop arrows + chips, 3 len holds | 10 s | py-lists-loop-texts.ts (BASE/NEW) | A (41); append/pop chips are bare EN keywords (80,90 — code-class, OK); holdAnim (B) |
| py-dicts | key token enters hash gate, dial spins, token LEAPS over cabinet to its drawer; drawer flashes + readout | cabinet with measured key pills (useMeasuredWidths, Q3.6), hash gate + spinning dial (1.1 s = DUR/10), 2 rounds (المدينة→الرياض، العمر→27) with flight arcs + readouts | 11 s | py-dicts-loop-texts.ts (DRAWERS) | A (54); dial begin="0.6s" absolute — fires once per page load, not per cycle (82, comment says "begin stays (phase)") — second round's spin relies on round-1's window only: verify at 390px; holdAnim (B) |
| py-sets | two circles breathe closer/apart; shared lens glows for & then whole union glows for \| | two spline-animated circles + element bubbles 1/4, lens path with "3", union ellipse, phase captions s1&s2={3} / s1\|s2={1,3,4} | 10 s | py-sets-loop-texts.ts (labels only) | A (37); ignores lang content-wise beyond labels (param `_`, 26); cx() piecewise math mirrors keyTimes manually — fragile coupling (31-34) |
| py-tuples | pack → freeze (parentheses close, ice glaze, lock) → unpack onto x/y/z plates | 3 tuple cells, dual-opacity parentheses, glaze + lock, single-file inbound queue (non-overlapping windows), 3 hopping values to plates, phase captions | 9 s | py-tuples-loop-texts.ts | A (44); holdAnim (B); inbound keyTimes windows computed by string formatting — dense but sound (74) |
| py-oop | blueprint stamping press: cards stop under the ram, IMPACT spark, attributes stamp in, card rolls out | class frame + press ram (derived keyTimes), 3 instance cards on belt (r1/r2/r3) with attributes after impact, 9 belt rollers, impact spark IIFE | 11 s | py-oop-loop-texts.ts | A (77); data-motion-map attributes wired to content motionIdeas (py-oop.ts:140-176) — the only loop with S303 Law-3 receipts; SEG constants derived (35-38); local pulseAnim re-implementation shadows shared (49-52) |
| py-modules | symbol chips fly from math crate through import gate into program shelf, gate stamp pulses per crossing | crate (pi/sqrt/floor), gate + pulse rings, program shelf with landed `math.X` labels appearing per chip, 3 flying chips | 10 s | py-modules-loop-texts.ts | A (44); shelf labels derived via `s.replace("()","")` (87) — render-time data mutation; holdAnim (B) |
| py-files | read head slides down a 3-line tape highlighting each line; consumed lines accumulate; seek(0) rewind at end | tape with 3 Arabic lines + highlight windows, read head (animateMotion station holds), output row `line N ✓`, rewind flash | 10 s | py-files-loop-texts.ts (LINES) | A (38); head keyPoints hold pattern (72-74) sound; "line 1 ✓" chips are EN literals (88); holdAnim (B) |
| py-exceptions | error ball drops from try bar, except net flexes to catch, recovered dot rolls right, finally gate swings shut at cycle end | try bar + label, Err ball (fall window), net with spline flex translate, caught flash ring, rolling green dot, finally gate + close(), caption | 10 s | py-exceptions-loop-texts.ts | A (42); "Err"/"n = 0 — continue"/"finally: close()" EN literals (55,108,116); holdAnim (B) |

Cross-cutting findings for the sweep:
1. All 14 loops localize PROSE via `*_LOOP_TEXTS[lang ?? "ar"]` trees (Q5.3
   codemod) EXCEPT py-variables (param `_`, AR-only title — flag D) and the
   Amb titles (flag A — EN prose in every .tsx).
2. Cycle timings: 9 s ×2 (functions, tuples), 10 s ×7, 11 s ×2 (dicts, oop),
   12 s ×2 (operators, loops) — all `DUR` consts tile their internal
   windows; sub-animation periods tile DUR exactly: functions gear
   1.8 s = 9/5 ✓, dicts dial 1.1 s = 11/10 ✓, operators gear 2.4 s = 12/5 ✓.
3. SMIL is load-bearing here: the reduced-motion fix must be engine-level
   (pause SMIL / swap static frames), not per-loop.
4. Loop descs in lazy-registry: py-variables still uses legacy
   `DESC_PY_VARIABLES` from loop-descriptions.ts while the other 13 import
   `*_LOOP_LABELS` trees (lazy-registry.tsx:204 vs 205-217) — same
   convention drift as the guided side's py-variables labels file.
