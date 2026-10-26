# nat scene — the ORDERS 12:07 s1/s2 fixes (pub-IP chip zone + ISP label)

Every PNG below was opened one by one at capture time (the Read tool),
not taken on faith, and each frame line cites its zoom crop (ORDERS
15:07 item 3 — the w3 dns zoom proofs are the model). MD5s in
MD5SUMS.md5. Build: fresh production build of the commit tree,
standalone server on :3000, `scripts/w3-nat-scene-shots.mjs`.

## What changed (the two reject items, ORDERS 12:07 + 14:07 order)
1. **«203.0.113.7» was crossed by the antenna/wire line** — the pub-IP
   chip's slot ON the trunk lane had the cloud apex poking its bottom
   edge (cloud top y 363 vs pill bottom 365 at the old M_ISP.y 396) and
   the wire stubs reading through the pill zone. Fix: the cloud moved
   DOWN 12 u (M_ISP.y 396 → 408, new M_CLOUD_TOP/BOTTOM/RIGHT envelope
   constants), the packet lane now RESTS on the chip slot
   (M_PACKET_Y1 = M_PUB_CHIP_Y = 352, was M_ISP.y − 26 = on the old
   apex), and the trunk wire ends AT the cloud apex (M_CLOUD_TOP).
   The pill now holds 9 u off the gateway box and 7 u off the cloud;
   the wire plugs into the pill border, never the text.
2. **«مزوّد الخدمة» overlapped the cloud glyph** — the label sat beside
   the cloud at x +62 with its left ink ON the glyph's right bulge
   (label left ≈ 214 vs cloud right ≈ 225). Fix: the label moved BELOW
   the cloud (x M_ISP.x, y M_ISP_LBL_Y = 436): ink top 425 clears the
   cloud base 419 by 6 u, ink bottom 440 clears the card 446 by 6 u.
3. **s5 knock-on** (same class, caught while fixing): the bounced label
   at x 250 would have ridden the moved cloud's right flank — now
   CENTRED at x 306 (dir-agnostic anchor=middle; the AR string is
   ~135 u and rtl flips a "start" anchor), clearing the cloud right
   flank by ≥ 12 u and the stage edge in both languages.

## The law (R7, red before → green after, proven live)
nat-table.test.mjs grew the F10 section + the bounced-label re-point:
14 new assertions (138 total). RED first: the suite FAILED on the
unfixed source (SyntaxError: M_CLOUD_RIGHT not found — the documented
module-absent class, captured with exit 1), then the source landed and
the same suite ran GREEN (138 assertions). The F10 laws pin the cloud
envelope model, the pill's 3 u clearances (box + cloud), the packet
rest = the tag slot, the ISP label's 3 u clearances (cloud base + card),
the reply chip's exported lane end, and source greps that no stale
hardcode (`M_ISP.y - 26`, `y={352}`, `x={M_ISP.x} + 62`) survives.

## The measurement instrument (documented, no product change)
nat is `phoneHidden: true` (meta.yaml, Omar 17:13) — below md the guided
scene is CSS-swapped for the phone note (pure CSS, concept-overlay.tsx
`max-md:hidden` / `md:hidden`). The scene IS in the DOM, so the shot
script reverses the swap for the capture only. Once the P1 row passes
the flag comes off and the same URL renders un-aided.

## Frames (all opened one by one; crop = the tightest-label proof)
- nat-s1-ar-390-after.png — the chip sits alone on the lane between box
  and cloud; the wire plugs into the pill border; «مزوّد الخدمة» under
  the cloud, clear of glyph and card. Crop: nat-s1-ar-zoom.png.
- nat-s1-en-390-after.png — same story, EN; "ISP" below the cloud.
  Crop: nat-s1-en-zoom.png.
- nat-s2-ar-390-after.png — the chip zone clear; the card rows
  (device name + priv token) untouched at 14.5 u. Crop:
  nat-s2-ar-zoom.png.
- nat-s2-en-390-after.png — same, EN. Crop: nat-s2-en-zoom.png.
- nat-s3-ar-390-after.png / nat-s3-en-390-after.png — the MStack band
  (the changed region) clean in the translation step; the table card
  furniture (title, col heads, caption) unchanged. Known honest gap
  unchanged: the gated row-write frame is not PNG'd (the player's rAF
  never advances stepT under the P0 SyntaxError — lead's lane);
  nat-s3-row-geometry.json stays the live-DOM substitute. Crops:
  nat-s3-ar-zoom.png, nat-s3-en-zoom.png.
- nat-s4-ar-390-after.png / nat-s4-en-390-after.png — the reply has
  handed into the gateway at the sampled moment (trunkF = 1); the
  inverse table with the active row lit, unchanged. The reply chip's
  rest now rides the exported lane end (M_PACKET_Y1) — 7 u above the
  cloud apex at the ride's start. Crops: nat-s4-ar-zoom.png,
  nat-s4-en-zoom.png.
- nat-s5-ar-390-after.png — the stray :51400 chip clear on the lane;
  «ارتدّت عند البوابة» in its new centred zone clear of the cloud
  flank. Crop: nat-s5-ar-zoom.png.
- nat-s5-en-390-after.png — same, EN ("bounced"). Crop:
  nat-s5-en-zoom.png.

## Audit
- nat-vt.json — checked 20 (390 + 360 × ar/en × s1–s5), ALL EIGHT
  TOTALS 0 (clip, overlap, occlusion, chrome, textsize, bidi,
  stageclip, codeorder), findings [] — run AFTER the fix on this build.
- MD5SUMS.md5 — the 10 frames + 10 crops, captured at rest.
- nat-s3-row-geometry.json, nat-d18-audit.json — prior-run instruments,
  unaffected by this layout change (the s3 row geometry lives in the
  card, below the moved band).
