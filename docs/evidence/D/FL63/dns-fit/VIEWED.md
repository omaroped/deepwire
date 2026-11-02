# D20 dns PHONE FIT — FL63 w6d — literal VIEWED (rev 1)

> Director IM 10:32 (Berlin), resumed per IM 15:22 after the mid-run turn end
> + a sandbox reset (fresh clone at c1c2ad16; the RED archive re-captured on
> the marker-only tree — the first red capture died with the reset).
> Rig: the standalone production build served from the GREEN law's build
> (scripts/dns-fit-shoot.mjs — `reusing the current standalone build`),
> chromium headless-shell 151 (playwright v1234), viewport 390×844 AND
> 360×740, DPR 2, mobile + touch, consent seeded pre-paint per ORDERS 09:17
> (no banner on any frame), locale ar/en, deep links ?step=2 / ?step=3,
> born-paused entry (stepT=0; the rows' entrance animation settles ≤ 0.62 s,
> shots wait 2.6 s). Every PNG opened personally at full size BEFORE this
> file was written; every string below is quoted from the pixels.

## The ordered findings → the drawn state

1. **«٣ ← ٢ ← ١» readout drawn on no 390 frame → DRAWN, on the stage's top
   line, both viewports, both locales.** `dns-fit-s2-ar-390.png` reads, at
   the top of the stage card under the title row: «٣ ← ٢ ← ١» — ٣ leftmost,
   ٢ centre, ١ RIGHTMOST, BOTH arrows pointing LEFT (the reading direction,
   the r2-pinned bidi geometry — the RTL reader starts at ١). Cyan digits
   over the paper stage. `dns-fit-s2-en-390.png` reads "1 → 2 → 3" — 1
   leftmost, both arrows pointing RIGHT. At 360 the same line draws whole:
   `dns-fit-s2-ar-360.png` «٣ ← ٢ ← ١» fully inside the band (the FIRST
   360 frame of this readout anywhere — the panel row never reached any
   frame); `dns-fit-s2-en-360.png` "1 → 2 → 3" whole. The digits are the
   SAME three chain nodes the rows below number (١/٢/٣ AR, 1/2/3 EN) — one
   digit system per locale (the law asserts the system + the visual order
   per cell; 3 digit nodes each).
2. **Step 2's third chain row cut → ALL THREE ROWS INSIDE THE CARD.**
   `dns-fit-s2-ar-390.png`: rows «١ من يعرف نطاق .com ؟» / «٢ من يعرف
   example.com ؟» / «٣ ما عنوانه؟» (Arabic-Indic chips on each row's left
   end as drawn, cyan numerals) all fully inside the stage card, clear air
   between row ٣'s bottom stroke and the card's bottom edge. `dns-fit-s2-
   en-390.png`: "1 Who knows the .com domain?" / "2 Who knows example.com?"
   / "3 What is its address?" — the caption's promise («three cards
   numbered 1, 2 and 3 on stage» / «ثلاث بطاقات مرقمة 1 و2 و3») now draws
   3 of 3. The caption card below draws as before (2/5 «سلسلة الاستعلام» /
   "The query chain").
3. **Step 3's referral card cut → THE REFERRAL TARGET DRAWS WHOLE.**
   `dns-fit-s3-ar-390.png`: «المحلِّل (Resolver)» teal stack → dashed amber
   arrow → «الخادم الجذري» olive stack with the «? .com» chip → the violet
   dashed referral arrow (arrowhead pointing DOWN at the chain's end) →
   «إحالة إلى خادم .com.» violet label → **«خادم .com» violet server stack
   fully inside the stage card** with clear air below. `dns-fit-s3-en-
   390.png`: "Resolver" → "Root server" + ".com ?" chip → "Referral to the
   . com server" (spacing as drawn) → **".com server" whole**, air below.
   The s3 caption draws completely in both locales (EN ends "…referral to
   the .com server."; AR ends «…«من يعرف نطاق .com؟» —» with the final
   dash inside the card).

## How the fit was won (the drawn geometry)

The s2 stage re-tiers: readout line y=30 → hub y=132 (device scale
2.2→1.8, the s4/s5 pattern; the icons draw visibly smaller — honest
trade, the 38 u text floor untouched) → labels y=204 → rows y=236 pitch
62, band 56 (the dns-scene law's band pin moves 70→56 with the ordered
fit — disclosed in that law; the 840 u span and number-column pins
unchanged). The recursion label + its outward dashed arrow keep their
shape and move to the top-right (label at x=780 y=84, under the arrow's
tail; the arrow sweeps y 14..58) — CLEAR of the readout's x-run (the
digits sit x 128..592): no digit touches the arrow or the label in any
frame. The s3 chain compresses (resolver 100→68, root 300→224, tld
490→388): the violet referral arrow now ends INSIDE the band.

## The 360 disclosures (the bounded-frame regime, not hidden)

- `dns-fit-s2-ar-360.png` / `dns-fit-s2-en-360.png`: the READOUT and the
  hub draw whole; row ١'s top stroke shows as a sliver at the card's
  bottom edge and rows ٢–٣ sit below the band — they SCROLL inside the
  bounded stage frame at full scale (the d18-fit disclosed tall-comp
  regime; the law asserts their presence in the drawn tree at 360, never
  a scroll-state pin). The EN 360 title wraps five lines ("The / Domain /
  Name / System / (DNS)") — the header eats the band; pre-existing
  header wrap class, not this lane.
- `dns-fit-s3-ar-360.png`: Resolver + Root server + the «? .com» chip
  draw inside the band; the referral label and the خادم .com node sit
  below the fold (scroll, same regime). `dns-fit-s3-en-360.png`: the
  5-line title leaves the band showing only the Resolver + the amber
  wire's top; Root and the .com server scroll (presence asserted).
- The AR caption paragraphs cut mid-sentence at 360 (3 lines visible,
  the ≥3-line floor held) — the disclosed caption-band class, not this
  lane.

## Law + gates

- `law-red.txt`: 9 failures on the marker-only tree (readout missing ×4
  s2 cells; s2 row cuts ar-390 [row 3, bottom 442.8 vs band 424] and
  en-390 [rows 2 AND 3, 429.4/457.6 vs 424]; s3 tld cuts ar/en-390
  [442.2/457 vs 424]). `law-green.txt`: 0 failures, same law text, 8
  cells (ar+en × 390/360 × s2/s3).
- Hand gates this commit: typecheck 0 · lint 0 errors (11 pre-existing
  warnings) · scan-smil 0 · dns-scene PASS (the amended band pin) ·
  dns-loop PASS · no-arabic-literals 23/23 · dns-phone-fit 0/0.
  NOT re-run whole in-sandbox (wall clock): the test:ci chain —
  CI authoritative. The rtl-arrows L4 census scope argument: the diff
  adds ZERO text arrow glyphs (the readout arrows are SVG paths; the
  digits ride qNum) and the census's L3 pin table has NO dns entries —
  the dns@2/@4 L4 rows the census reads are the unchanged panel row.
- test:ci tail: `dns-phone-fit.test.mjs` appended (the law is green —
  wired per the ORDERS 10:17 wiring discipline), append-only.
- Pre-existing, observed-not-ordered (next-queue material, NOT fixed
  here): at 390 EN the s4 return pill's bottom (y 404 h 56 → bottom
  432 u) sits ~1 px from the band and the s5 TTL chip (bottom 450 u)
  crosses it by ~2 px — both are the FL1 s4fit-pinned compositions
  (w3b/w3c lane); disclosed for the owners, untouched here.

---

# rev 2 — the F4/F5 follow-up slice (w6d, Director IM 16:20: the two
# disclosed findings above ordered back as the next dns slice)

> Same rig as rev 1: standalone production build (the GREEN law's build,
> scripts/dns-fit-shoot.mjs — `reusing the current standalone build`),
> chromium headless-shell (playwright), 390×844 AND 360×740, DPR 2,
> mobile + touch, consent seeded pre-paint (no banner on any frame),
> deep links ?step=4 / ?step=5, entrance settled (2.6 s wait). Every
> PNG opened personally at full size BEFORE this section was written;
> every string below is quoted from the pixels. Law: born RED
> (law-red-s4s5.txt: 2 failures — en-390-s4 pill bottom 423.1 vs band
> 424 = 0.9 px air; en-390-s5 TTL probe box 429.4 vs 424 = cut 5.4 px;
> AR + all 360 presence rows PASS — the EN band 424 px / 434.6 u at the
> rig's 0.350 px/u is the binding band) → GREEN (law-green-s4s5.txt:
> 0 failures, full 16-cell matrix ar+en × 390/360 × s2–s5).

## The two findings → the drawn state

1. **s4 return pill ~1 px of air → LIFTED, whole with clear air.**
   `dns-fit-s4-en-390.png` reads, under the green A-record card («A-type
   record» / «example.com → 93.184.216.34», both whole): the return row —
   a short dashed segment, a LEFT-pointing cyan arrowhead, the pill
   «93.184.216.34» (white fill, cyan border) WHOLE, then the right dashed
   segment. Clear cream air between the pill's bottom edge and the stage
   card's bottom edge — a visible gap, no graze, no cut (the law measures
   5.1 px). `dns-fit-s4-ar-390.png` the same row RTL: pill whole with
   generous air, arrowhead pointing left (the RTL reading direction), the
   record card reads «سجل نوع A» / «example.com ← 93.184.216.34».
2. **s5 TTL chip cut → LIFTED, whole with clear air.**
   `dns-fit-s5-en-390.png` reads: the amber cache card («Cache» /
   «example.com · 93.184.216.34») whole at the top, Browser laptop ↔
   Resolver server over the dashed wire, labels «Browser»/«Resolver»
   whole, then the amber-outline chip «TTL 3600s» WHOLE with clear air
   below it to the stage card's bottom edge (the law: 5.8 px).
   `dns-fit-s5-ar-390.png`: «ذاكرة المؤقتة (Cache)» card whole,
   «المتصفح»/«المحلِّل (Resolver)» labels, the same «TTL 3600s» chip
   whole with generous air.

## The 360 quartet (chrome-bounded band — the presence regime)

- `dns-fit-s4-en-360.png` / `dns-fit-s4-ar-360.png`: the band shows the
  composition top — title block, the «example.com ?» chip whole, both
  device glyphs + the dashed wire, the record card's top border entering
  at the band's bottom edge. The return pill is drawn in the stage tree
  (law row ✓ both locales) but below the fold of the bounded band — the
  disclosed 360 scroll regime (rev 1 header: presence is the grow-only
  pin, never a scroll-state pin), unchanged by this slice.
- `dns-fit-s5-en-360.png`: the cache card whole inside the band
  («Cache» / «example.com · 93.184.216.34»), the resolver glyph's top
  at the band edge; `dns-fit-s5-ar-360.png`: the cache card + both
  device glyphs whole inside the band. The TTL chip is drawn in the
  stage tree (law row ✓ both locales), below the fold.

## Chrome notes (unchanged, observed)

- Consent: no banner on any frame (seeded pre-paint per ORDERS 09:17).
- The pager lags the deep-linked step by one segment (s4 → 3 lit EN /
  3 lit right-side RTL AR; s5 → 4 lit) — the stepper's own progress
  semantics, out of this slice's scope, noted literally.
- MD5SUMS.txt regenerated over after/: 16 lines; the eight s2/s3
  hashes are byte-identical to the accepted rev-1 run (the rebuild
  changed no s2/s3 pixel — this slice touched s4/s5 source only).
