# nat scene — the ORDERS 16:44 redo (the L10 pill overflow, FIXED and VIEWED)

Every PNG below was opened one by one at capture time (the Read tool),
not taken on faith, and each frame line cites its zoom crop (ORDERS
15:07 item 3). MD5s in MD5SUMS.md5 (frames + crops + the containment
probe JSON). Build: fresh production build of the commit tree
(BUILD_ID O4Bh_qBC), standalone server on :3000,
`scripts/w3-nat-scene-shots.mjs` (the phoneHidden instrument documented
in its header — reversed for the capture only).

## Fix round — ORDERS 2026-10-30 04:45 (the pill∩line family, w3)
The dns s4 reject generalized to a family law: a line never strikes
through a pill; a pill that RIDES a line keeps the line painted BEHIND
it. For nat that meant (Law 12 in tests/ci/nat-table.test.mjs, red
first with a selftest — the sampler must fire on the dns strike
geometry and stay silent on the gapped fix):
- s4: the gateway branch path rides UNDER the hand-off pill — 21
  sampled points inside its box, and the path renders BEFORE the chip
  (paint order pinned). The reply chip's flight range (ry ∈
  [M_GATE.y, M_PACKET_Y1]) stays clear of the branch (0 samples).
- s5 RED → FIXED: the knock tick held its bottom 1 u INSIDE the stray
  pill box (340 vs box top 339) and the arrow tips touched the edge —
  both painted OVER the pill. Lifted 4 u (tick 336/330, arrow 335/329);
  Law 12 now samples 0 inside, +1 u margin.
- s1/s2: no static line is authored in the resting-pill steps at all
  (0 lines — steps are separate compositions).
All 10 frames re-shot this run (s1–s5 × AR/EN, 390×844, rows-written
token verified pre-capture); the four fix-relevant frames (s4+s5 both
langs) were read at 100 % full size, s1–s3 via full-width 3-up sheets
(code unchanged there since the accepted 16:44 round). The s4/s5 zoom
crops are refreshed 1× crops of the fresh fulls. Honest note carried
from the pixels: the EN s4 side tag "the reply" sits 9 model-u (≈3 px
rendered) right of the reply pill — modelled disjoint by the
scene-overlap gate, pre-existing tightness, NOT touched in this
one-concept commit.

## What the 16:44 verdict caught, and what changed

The 26 Oct round fixed the chip ZONE (cloud down 12 u, lane on the tag
slot, ISP label below the cloud) but MISSED the defect INSIDE the pill:
«203.0.113.7» overflowed it on BOTH sides — visible in my own
`nat-s1-ar-zoom.png` while VIEWED claimed "clear" (the L10).

Root cause (diagnosed this run from the old PNGs + a live DOM probe):
the pill was the shared Chip's **46 u SSR minimum**. nat mounts inside
the phoneHidden CSS swap (display:none at 390), the measure hook's
getComputedTextLength() reports 0 in a display:none subtree, and the
old hook pinned max(46, 0+22) = 46 and never re-measured (its deps
never change). s5's «:51400» only escaped because it is shorter than
46 u. The 26 Oct clearances were measured pill-EDGE-to-furniture —
never text-to-pill.

The fix (three layers, one commit):
1. **The shared measure hook** (`scene-text.tsx`) only accepts widths
   > 0 and re-measures each frame until the subtree is renderable
   (bounded ~10 s, jsdom-safe) — the mounted-hidden pill cannot stick.
2. **`useFontsTick`** also bumps on `document.fonts` `loadingdone` — a
   font load that starts after `ready` resolved once re-triggers
   measurement (the probe caught the residual fallback-metrics gap).
3. **Every nat mobile Chip authors `w` from the CHIP_W_* literals**
   (`nat-table.ts`: PUB 114.51, PACKET 173.38, STRAY 72.46 — the
   0.58 u/char model + 22 u pad, pinned to the literals by the F11
   laws) — SSR paints the pill ALREADY containing its text; the static
   overlap gate resolves the literals (its ssrfloor law is now silent
   on nat; the selftest flipped to green-after, red-before stands in
   w4's P0b round 2 + the 16:44 review).

## The frames (all opened this run; crop = 3× LANCZOS of the tightest zone)

- `nat-s1-ar-390-after.png` — s1 AR: «203.0.113.7» INSIDE its pill
  (~12 px/side at 390), wire plugs the pill border, pill 9 u/7 u clear
  of box/cloud, ISP label below the cloud. Crop:
  `nat-s1-ar-zoom.png` (the tightest label = the pub-IP pill itself).
- `nat-s1-en-390-after.png` — s1 EN: same geometry, "ISP" below the
  cloud. Crop: `nat-s1-en-zoom.png`.
- `nat-s2-ar-390-after.png` — s2 AR: the pub-IP chip sized in the lane;
  the card's three priv rows clean (crop `nat-s2-ar-zoom.png`: name +
  token clear of the row rects).
- `nat-s2-en-390-after.png` — s2 EN: same. Crop: `nat-s2-en-zoom.png`.
- `nat-s3-ar-390-after.png` / `nat-s3-en-390-after.png` — the table
  pre-write state (empty rows) — the KNOWN honest gap (the row-write
  moment is not PNG-able on this box; unchanged class, lead's lane).
  Crops: `nat-s3-ar-zoom.png`, `nat-s3-en-zoom.png` (col heads +
  caption clear of the card edges).
- `nat-s4-ar-390-after.png` / `nat-s4-en-390-after.png` — the inverse
  rows with the active row lit; the riding reply chip is not at a
  visible phase at the captured moment (same class as the 26 Oct
  evidence). Its geometry is now authored (CHIP_W_PACKET) and pinned by
  F11. Crops: `nat-s4-ar-zoom.png`, `nat-s4-en-zoom.png`.
- `nat-s5-ar-390-after.png` / `nat-s5-en-390-after.png` — the stray
  «:51400» chip INSIDE its red pill (crop `nat-s5-ar-zoom.png` /
  `nat-s5-en-zoom.png`: chip + bounce arrow + the «ارتدّت عند البوابة»
  label clear of the cloud flank, box corner, and card).

## The live containment probe (numbers, not eyeballs)

`nat-chip-containment.json` — Playwright at 390, every VISIBLE chip
measured: pill rect width vs the label's rendered text width.
ALL 6 visible chips (s1/s2/s5 × ar/en): headroom ≥ 19.2 px (the pub-IP
pill 99.8 px vs text 76 px = 23.8). The bar: ≥ 16 px (8 px/side). Exit 0.

## Honest notes

- The s4 replyTag graze (flagged 26 Oct for a batched pass) — the
  widened riding chips deepen it during the TRANSIENT ride; no static
  off-lane placement fits a 173 u chip + the AR tag in 390 u. Not
  silently claimed clean; the crops show the true captured state.
- w2's three scenes still hold red on w4's gate (packets s5,
  router-switch s4, vpn s4) — their order per 16:44; untouched here.
- The phoneHidden flag stays ON in meta.yaml (comes off when the P1
  row passes — Omar's call).

## NAT LOOP — §2.1 one-clock law (FINISH-LINE §2.1 / GAPS "nat covered only inside nat-table", w3, 31 Oct)

Law: `tests/ci/nat-loop.test.mjs` (NEW, wired in test:ci right after nat-table).
Born red TWICE, both captured in this dir:
- `law-red.txt` — 155 ✓ / 9 ✗ on the untouched tip: seven prose sites authored
  10/10.5/11/11.5 u below the seven sibling loop laws' 12 u bar; the back-lane
  ripple (y 172 + R 32 = 204) poking the table top (202) the samples module
  claims it clears; `phaseOf` missing (the strip captions' beat truth).
- `law-red2-row-tokens.txt` — 169 ✓ / 7 ✗ after fix 1, caught by the required
  frame-by-frame read (not by the first law): at 390 the row's two code tokens
  OVERPRINTED at the divider ("…:51034" into "203.0…") — the shared ALbl shell
  floor (LOOP_FLOOR_U = 17) silently inflates the fixed 11.5 u tokens on the
  phone, blowing the 272 px table the samples' string law assumed. Fix: table
  272→400 px (cells 200 u), tokens authored AT the floor (`ROW_CODE_U = 17`,
  the one size that renders 12.04 px at the 340 px 390 stage AND fits its cell),
  column centres derived from TABLE in the tsx (no re-typed x literals).
`law-green-final.txt` — 176 ✓ / 0 ✗ on the final tree.

The frames (all opened one by one this run):
- before/nat-loop-ar-390-before.png — the row overprint VISIBLE (the law-red2 defect, live)
- before/nat-loop-en-390-before.png — same defect, EN
- before/nat-loop-ar-1280-before.png / -en- — desktop pre-fix: prose at authored
  10–11.5 u, row tokens fine at 11.5 u (no shell floor at desktop)
- after/nat-loop-ar-390-after.png — row reads "192.168.1.10:51034 | 203.0.113.7:40001",
  complete, separated by the dashed divider; chips/NAT title/labels clean
- after/nat-loop-en-390-after.png — same, EN ("inside | public", host | server)
- after/nat-loop-ar-1280-after.png / -en- — the wider table (400 px), 17 u tokens
  readable at desktop, prose at 12 u, no new collisions
- after/nat-loop-strip.png — 1280, 8 frames × 3 s, captions from phaseOf: f0 calm →
  f1 BEAT 1 (cyan chip + cyan packet in) → f2 BEAT 2 (amber chip, amber packet out,
  row lit) → f3 server thinks → f4 BEAT 3 (amber reply) → f5 inverse lookup (row lit
  again, cyan delivered) → f6/f7 calm. Colour code cyan→amber→amber→cyan at the gate
  in every frame — the translation is the colour.
- after/nat-loop-strip-390.png — same 8 beats at the 340 px stage; the row reads
  cleanly in ALL EIGHT frames (the pre-fix strip could not have).

Shot provenance: fresh prod build -RJrm-iYeyg3uJvqw1oNy, standalone server on :3000
(started with exec, chunk probe 200 BEFORE shooting, EADDRINUSE grep 0, pkill +
port-refused verify AFTER). The first after-run was DISCARDED: a stale `next-server`
from a previous session held :3000 and served the PRE-fix build (EADDRINUSE in the
new server's log exposed it); `kill $SRV` had only killed a subshell wrapper, not
node — the shot calls now start node with exec and verify the port is refused after.

Honest notes:
- The first after/ set (4 shots, stale server) never entered this dir; before/ was
  shot by its own clean server (srv-before.log has no EADDRINUSE, 6-try cold start).
- test:ci ran SPLIT on this machine (600 s call cap): 136 pure + 5 browser entries,
  0 reds on the final tree; the earlier single-run failure of visual-truth-fixture
  was a missing PLAYWRIGHT_BROWSERS_PATH in that shell, green on rerun.
- The loop's code tokens render 11.6 px at the 360 stage (17 u × 0.683) — the shared
  loop-stage scale for EVERY loop's fixed tokens, unchanged by this lane; flagged
  for the shell owner if the 360 bar ever applies to loop routes.
