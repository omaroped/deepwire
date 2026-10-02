# Q6.3 motion review — py-sets (/en/python/py-sets)

Recorded: `videos/py-sets-before.webm` → `videos/py-sets-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** sets = uniqueness + O(1) membership — duplicates dissolve, add/discard, union, intersection, and the list-scan vs set-jump race.

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 duplicates dissolve | dup `3` falls, dims and sinks (delay 0.9+i·0.25) while unique balls settle into the set ellipse (1.5+i·0.2) | yes — one dissolve story, sequenced |
| 2 add/discard | add(5) glow 1.0s → discard(9) dim 0.3–2.7s | yes — two beats in causal order |
| 3 union | circles slide in from both sides (0.25/0.55), result bar 1.1s | yes |
| 4 intersection | lens fades in 0.9s, shared `3` pops 1.3s, non-shared dim 1.3s, result 1.7s | yes |
| 5 the race | scanner dot sweeps the list lane (0.7–3.3s) + cell flashes ahead of it, then the set-lane jump (1.2s) | yes — a race IS two runners, sequenced lanes |

## Competing loops inventory

- Guided: **zero perpetual loops.** Every `motion.*` in the file is a one-shot entrance/tween (all `repeat` values absent or 0); the only SMIL in the step view is none. Quiescence (D-022) holds: all choreography completes ≤ 3.3s into a 10–12s step.
- s5 cell flashes use `repeat: 0` explicitly (py-sets-scene.tsx:344) — one sweep, no strobe.
- Loop mode (`py-sets-loop.tsx`, DUR=10): venn breath — circles orbit closer/apart; lens pulses green (first half), union pulses amber (second half). One system pulsing at a time by windowed phases; no competition.

## Timing tied to narration

- s2 narration says `discard(7)`; the scene stages `discard(9)` (chip at py-sets-scene.tsx:148, narration py-sets.ts:74). **SME-GATED (P02 §2 narration conflict ×4) — FLAG ONLY, not touched.** Motion itself is synced: the dim fires after the add beat, matching "then … removes it calmly".
- s5 narration "watch the timer — the gap widens": the scene's gap is spatial (scanner travel 2.6s vs one 0.7s jump), no timer staged. Mild overclaim; no timing defect. Flagged for the SME list, no change.
- s1 "dissolves the moment it enters": dissolve at 0.9s after arrival 0.5s. Syncs.

## Reduce-motion state

Q6.2 verified (see nw-dns checklist header). Under reduce the entrances become fades; the dup-dissolve keyframed path also degrades via MotionConfig — step content (all labeled geometry) still renders; q62-verify py-sets checks PASS after edits.

## Verdict

No competing loops; narration conflict is SME-gated (flagged only). No motion edits required — after video = before video with the checkerboard re-capture.
