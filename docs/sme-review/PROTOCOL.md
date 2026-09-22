# S305 — The SME review protocol (the creative multiplier)

> Hand a domain expert the motion-map table plus the playing scene and ask
> exactly one question per row: **does the motion match the idea?** Two
> minutes per concept, no TSX required. This file defines the procedure;
> `bun run review:gen` seeds one sheet per concept under `docs/sme-review/`.

## Why this exists

Every gate proves the animation machinery is *lawful* (geometry, seams,
periods, motion-maps). None of them can answer the pedagogical question:
does the movement actually **teach the claimed idea** to a learner? That
judgment needs domain eyes. The S304 motion-map tables make each concept
reviewable in isolation — element → idea → steps → carrier — so a reviewer
never reads code: they open the sheet, press play, and judge row by row.
Review at zero extra scheduling: one concept per coffee, findings filed
in the same commit as any fix.

## The review — four questions per row

For each row of the sheet's table (`scene · element · idea · teaches · carrier`):

1. **Match** — does the element's motion visualize exactly the idea's text?
   Not something adjacent, not a weaker version of it.
2. **Timing** — does the motion happen when the idea says (the right step,
   the right causal moment — e.g. attributes only *after* `__init__`)?
3. **Readability** — at a glance, without narration, does the motion read
   as the idea? (Law #2 applies: labels horizontal, ≥ readable size.)
4. **No false claims** — does the idea text promise a dynamic the scene
   does not deliver? (The tombstone law for prose: overclaiming teaches
   wrongly.) This is the classic SME catch — see the first-run finding
   in `dr-battery` below.

## Verdict vocabulary (filed per row)

| verdict | meaning | action |
|---|---|---|
| `OK` | motion matches the idea on all four questions | none |
| `NOTE` | matches, with a nuance worth recording | record, no change required |
| `FIX` | mismatch, mistiming, unreadable, or overclaiming | fix scene or idea text in the same commit; re-verdict |
| `DEFER` | real issue, needs a step of its own | link the S-number; row stays `DEFER` until landed |

## Who reviews, and the honesty rule

- **The domain expert (human):** the protocol's design target. Two minutes,
  no TSX, findings filed per concept. Any `FIX` they file becomes a Wave 3
  scene-elevation edit with the row as its acceptance check.
- **The agent proxy:** between human sessions the executing agent may run
  the same four questions by reading the scene source (the motion-map rows
  name the exact carriers). Every agent-reviewed sheet is stamped
  `reviewer: agent-proxy (pending human confirmation)` — it is evidence,
  never a substitute. F11 (self-graded QA) stays honest by labeling.

## Sheet mechanics

- Sheets live at `docs/sme-review/{concept}.md`; `bun run review:gen`
  seeds any missing sheet from the SAME parser as the gate and the S304
  tables (`scripts/lib/motion-map-lib.mjs` — the law and its review
  material cannot disagree).
- A seeded sheet is a **working document**: verdicts and findings are
  hand-written below the generated table. The generator never overwrites
  an existing sheet (use `--force` deliberately, e.g. after a rename).
- Concepts with no `motionIdeas[]` yet get a sheet that says so — the
  gate's ratchet baseline (`tests/motion/motion-map-baseline.json`) is the
  annotation worklist; review those concepts **after** annotation lands.
- Playing the scene: the sheet's links are the platform's deep links
  (`/?m={module}&c={concept}&mode=guided|loop`) — the exact position a
  learner would see, no dev tooling required.

## First-run receipt (the protocol proving its worth)

The agent-proxy review of the first two annotated concepts (commit of
record: S305) filed:

- `py-oop` — 8/8 rows `OK`, 2 `NOTE`s (belt-roller sweep rhythm is the
  belt's, not the cards' beat; attribute "stamp" arrives as a fade-in —
  both accepted, the teaching point survives).
- `dr-battery` — 6/7 rows `OK`, **1 `FIX`**: the `c-rate-tradeoff` idea
  promised "the flight-time bar shortens" — a dynamic the scene never
  animates (the contrast is a static juxtaposition: long bar at 25C,
  fast wheel at 200C). Fixed in the idea text, same commit; re-verdict `OK`.
