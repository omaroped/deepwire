# Q6.3 motion review — py-exceptions (/en/python/py-exceptions)

Recorded: `videos/py-exceptions-before.webm` → `videos/py-exceptions-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** exceptions are the safety net — uncaught errors halt the program; try/except catches, else/finally route, raise broadcasts.

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 halt | green line draws to the boom marker (0.6–1.8s), boom pops, traceback card lands 2.2s | yes — one causal stop |
| 2 the net | Err ball falls 1.0–2.1s, net flexes 1.9–2.7s, recovered card slides 2.4s | yes — fall → catch → recover |
| 3 types | four rows slide in alternately 0.25+i·0.22 | yes |
| 4 else/finally | success arrow 1.0 → else 1.2 → error arrow 1.4 → except 1.6 → finally rail 2.0 | yes — strict causal order |
| 5 raise | beam draws 1.5s, arrowhead 2.2s, broadcast rings 2.3+0.18i, receiver 2.8s | yes |

## Competing loops inventory

- Guided: **zero perpetual loops** — all framer tweens are one-shot and settle (latest entrance 2.8s + 0.9s ring fade ≈ 3.7s into a 12s step). D-022 quiescence holds. No SMIL in the scene.
- The three broadcast rings (s5) are a single one-shot keyframe family, staggered 0.18s — read as one pulse, not a strobe.
- Loop mode (`py-exceptions-loop.tsx`, DUR=10): acrobat/net story — ball drops, bounces once, net flexes (scale dip), recovered dot rolls out, finally gate swings on the final fifth. Windowed phases on one timeline; no simultaneous competitors.

## Timing tied to narration

- s1 "the whole program stops instantly": line draw is linear 1.2s and the dead remainder is dashed from the start — the stop point and boom marker sit on the same x (P02 geometry fix already landed). Syncs.
- s2 "the net catches it, the rescue plan runs": catch 1.9s → recovery card 2.4s. Syncs.
- s3 narration lists TypeError fourth; scene stages FileNotFoundError fourth (label source: py-exceptions-labels / scene:195). **SME-GATED — FLAG ONLY, not touched** (text-level, not motion).
- P02 also flagged the drawn-timeline-vs-boom stop (fixed pre-Q6.3) — verified in the geometry comments (scene:56–58).
- No numbers staged to conflict (narration values like `-5` match the scene call `set_age(-5)`).

## Reduce-motion state

Q6.2 engine verified after edits. Under reduce: falls/arrows become fades; the error ball's keyframed fall degrades via MotionConfig; the net flex and rings still convey "caught" statically. q62-verify ALL PASS after edits.

## Verdict

No flags requiring motion edits. After video = re-capture (content-identical, no fix applied).
