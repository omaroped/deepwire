# D21 (w6) — FINISH-LINE §4 search / nav / deep links: browser laws at 390

Lane: ORDERS 04:45 Oct 30 — "New lane: FINISH-LINE §4 (search, 2-tap, deep
links), claim D21-w6. w8 drops the search-nav browser check from 02:40."
Laws first (red→green, wired into test:ci append-only), one fix per commit,
push after every law. The 02:40 browser deep-link check is part of this lane.

## What the laws pin (tests/ci/search-nav-browser.test.mjs)

Real production pages (the shared standalone-server harness), real phone
viewport 390×844 DPR2 touch, real keystrokes, both learner states — pause OFF
and pause ON (`<html data-paused>`, the header's global motion pause):

- §4.1 search finds every sampled concept by Arabic name, English name and
  curated common misspellings WHILE typing (no Enter) — 25 queries unpaused
  (w8's 19 curated misspellings + exact AR/EN per course) + spot queries with
  the pause ON.
- §4.2 home → any concept in ≤ 2 taps: drawer census (every phone-visible
  concept of all 3 courses is a real link that scrolls into view on screen,
  ≥ 44 px) + 18 stratified tap-throughs across both pause states.
- §4.3 deep links /ar/<course>/<concept>?step=N for EVERY concept, fresh
  context each, ?step=2 + ?step=5, pause ON: no pageerror, no Next error UI,
  narration shows step min(N, len), progress dots show exactly N−1 full
  segments, and the FIRST title the dialog's narration h2 ever paints is
  step N's (no flash). ?step=99 clamps to the last step; ?step=abc lands on
  step 1 — on real pages.

## RED state (this commit) — the true failing list

Law run: `lawtest-red.txt` in this folder (exit 1, 3 failing assertions,
4m11s). Recon shards (scripts/d21-recon.mjs, per-course/phase shards under
/tmp, summarised in recon-shards.json):

| surface | pause OFF | pause ON |
|---|---|---|
| §4.3 deep links (45 concepts × ?step=2,5, fresh ctx) | 90/90 ok (+ 24/24 /en spot) | 90/90 ok (law, pause ON) |
| §4.2 taps home→concept | 40/40 ok (networking 10, robotics 15, python 15) | **0/10 networking, 6/6 law sample fail — TIMEOUT** |
| §4.1 search while typing | 11/11 shard + 25/25 law | **0/11 shard, 2/2 law spot fail — TIMEOUT** |

### The defect (one root cause, two surfaces)

With the learner's global motion pause ON, `globals.css` freezes **every**
CSS animation (`html[data-paused="true"] * { animation-play-state: paused }`).
The drawer sheet's ENTRANCE animation `dw-sheet-up` starts at
`translateY(100%)`, so freezing it at its first keyframe parks the whole
sheet exactly one viewport BELOW the screen — measured: sheet top = 844 px
on a 844 px viewport (`recon-shards.json` → sheet-probe). Tap 1 (hamburger)
opens a drawer the learner can neither see nor reach: every concept row and
the search entry live inside it, so §4.1's palette and §4.2's tap-2 die
together. The palette panel's `dw-panel-in` entrance has the same shape.

A paused learner is a first-class learner (the pause button sits in the
header next to the hamburger). FINISH-LINE §4 must hold in that state.

### What is NOT red (checked, honestly)

- Deep links: right step, right dots, no pageerror, no flash — for all 45
  concepts in both locales and both steps (the py-libraries "first title"
  probe artifact is `L.batteries`, a same-string label rendered by step 2's
  OWN scene — not a player flash; the narration h2 check is the law's).
- Misspellings in the real palette while typing, pause OFF: 25/25.
- Drawer census, pause OFF: every row scrolls on-screen, ≥ 44 px.

## Fix (next commit, one slice)

`src/app/globals.css`: under `html[data-paused]`, ARRIVAL surfaces complete
their entrance instantly (the same pattern the reduced-motion block already
uses: `animation-duration: 0.01s`) instead of freezing mid-flight at an
off-screen first frame. Decorative loops (spin/pulse) stay frozen; SMIL and
framer pause paths untouched.
