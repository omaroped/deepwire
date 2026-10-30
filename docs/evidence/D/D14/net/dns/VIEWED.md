# dns — UN-HIDE AUDIT (ORDERS 00:30, w3 — g3's retired queue)

Every PNG below was opened one by one at capture time (the Read tool),
not taken on faith. MD5s in MD5SUMS.md5. Build: fresh production build
of the audit tree (phoneHidden flipped false + regenned manifest), the
standalone server run from ITS OWN directory (see the ip-address VIEWED
hazard note — the same fix applies here).

## Fix round — ORDERS 2026-10-30 04:45 (the Director's L10 pixel reject)
Defect (d5dab09b, dns PARTIAL): in s4 the dashed return link ran straight
through its own label pill "93.184.216.34" — §1 "No label crosses a line";
dns-s4-ar-zoom-authoritative.png showed a strikethrough, and the arrowhead
poked inside the pill's left edge. Fix (one concept, this commit): the
stroke is BROKEN behind the pill — two segments (692→666 and 274→248 at
y 470) stop 16 u short of the pill box (x 290–650) on each side, paint
BEFORE the pill, arrowhead tip at 248 outside. Re-shot this cycle:
dns-s4-{ar,en}-390-after.png + dns-s4-{ar,en}-zoom-authoritative.png
(dsf-3 clips of stage x 180–780 / y 270–530: the record card, both
segments, the gap, the pill) — the zooms show clean dashes approaching
the pill and stopping, no stroke over the label. Pinned by Law 4b in
tests/ci/dns-scene.test.mjs (pill∩stroke disjointness from the authored
literals, margin 8 u + span + paint-order + arrow-outside; RED on the
rejected geometry, GREEN after). The dns-vt.json section below is the
un-hide audit's run and predates this fix; the s4 pixel truth now rides
on the four fresh PNGs + the law.

## What changed in this audit
- `phoneHidden: true → false` (meta.yaml) + `bun run gen:registry`
  (src/generated/manifest.ts) + the hidden-concepts ratchet 7 → 6 and the
  phone-visible/neighbour laws (dns IS on the phone path now: ip-address →
  dns → ports; the deep-link re-entry law moved to packets, the first
  still-hidden concept) — same commit as the evidence.
- **NO scene defects** — the pre-audit sweep (30 frames across the three
  concepts) and this un-aided audit found the dns composition clean; one
  >160-char motion.g line in the mobile steps was wrapped (attributes
  split, zero semantics) so the new ≤160 pin holds from day one. Law 9
  pins meta false + manifest false + the 218-line scene ratchet (wc 218;
  split-count 219 with the EOF part).
- The shot script's CSS-reversal instrument is REMOVED
  (scripts/d14dns-scene-shots.mjs): the captures are the real learner
  render, viewport 390×844 (IHDR-checked in-script).

## Frames (390×844, AR + EN, s1–s5) — each opened
- dns-s1-ar-390-after.png / dns-s1-en-390-after.png: name↔address question
  chips, browser/server labels, panel rows (Browser example.com / Server
  93.184.216.34). Crops: dns-s1-{ar,en}-zoom-name-address.png.
- dns-s2-ar-390-after.png / dns-s2-en-390-after.png: recursive query —
  resolver card, the three numbered rows («من يعرف نطاق .com؟» islands
  render correctly RTL), sequence row 3←2←1. Crops:
  dns-s2-{ar,en}-zoom-query-rows.png (+ the legacy dns-s2-en-rows-zoom.png
  from the composition landing — re-opened this cycle).
- dns-s3-ar-390-after.png / dns-s3-en-390-after.png: the referral chain —
  root (.com؟) → «إحاله إلى خادم .com» → خادم .com; EN mirror. Crops:
  dns-s3-{ar,en}-zoom-referral-chain.png.
- dns-s4-ar-390-after.png / dns-s4-en-390-after.png: authoritative server,
  A-type record card (example.com → 93.184.216.34), returned chip, panel
  (سجل نوع A / A-type record). Crops:
  dns-s4-{ar,en}-zoom-authoritative.png.
- dns-s5-ar-390-after.png / dns-s5-en-390-after.png: the cache — «الذاكرة
  المؤقتة (Cache)» card, mapping, TTL 3600s pill, panel rows. Crops:
  dns-s5-{ar,en}-zoom-cache-card.png (+ the legacy dns-s5-ar-card-zoom.png
  from the composition landing — re-opened this cycle).

No collisions, no clipped text, every rendered label ≥ 12 px on every
frame — eyeballed at 1× AND via the 3× crops per frame (the 15:07 rule).

## Verified in the detector, not just the eye (UN-AIDED)
dns-vt.json: checked 20 (390 + 360 × ar/en × s1–s5), ALL EIGHT TOTALS 0 —
clip 0, overlap 0, occlusion 0, chrome 0, textsize 0, bidi 0, stageclip 0,
codeorder 0. Run TWICE on the un-aided build: 1800 ms (mid-intro) and
settled 6500 ms; the settled run is the saved json; BOTH all zero. This is
the FIRST dns vt run auditing the REAL phone render (the pre-flip runs
audited the phone-note path — documented in the landing VIEWED history).

## History (preserved below — the phone-composition landing rounds)
# dns — L13 phone composition (ORDERS 17:11 phone-scenes lane, w3)

Every PNG below was opened one by one at capture time (the Read tool),
not taken on faith. MD5s in MD5SUMS.md5. Build: fresh production build
of the final commit tree (rebuilt once mid-session after a parallel
sandbox build wiped `.next/standalone` — all ten shots re-taken from the
new build, the only evidence set that counts is the one hashed here),
standalone server on :3000.

## The measurement instrument (documented, no product change)
dns is `phoneHidden: true` (meta.yaml, Omar 17:13) — below md the guided
scene is CSS-swapped for the phone note (pure CSS, concept-overlay.tsx
`max-md:hidden` / `md:hidden`). The scene IS in the DOM, so the shot
script (scripts/d14dns-scene-shots.mjs) reverses the swap for the
capture only. Once the P1 row passes, the flag comes off and the same
URL renders un-aided. The vt runner does NOT reverse the swap — its
390/360 findings therefore audit the rendered phone-note path (and it
is clean too); the scene's own proof is the PNGs + the law test.

## What the shots prove (AR + EN, s1–s5, 390×844)
- s1 (AR + EN): name → address. example.com chip / ? / 93.184.216.34
  chip on one row (the ? sits clear in the 460–510 gap), Browser/Server
  (المتصفح/الخادم) devices with the flowing wire, labels 38 u; panel
  nameHint + whyText + two readout rows. RTL rows correct.
- s2 (AR + EN): the resolver hub (aura) + browser→resolver flow, the
  recursion dashed arrow with its label clear of it, and the THREE
  questions as numbered rows (q1/q2/q3 keys). The ".com" /
  "example.com" islands are MixedLbl code tspans (mono) — see the
  zoom proof below; AR rows read RTL with the island last, EN rows
  LTR. Panel: chainHint + the 1 → 2 → 3 sequence row.
- s3 (AR + EN): the vertical chain resolver → root → TLD, amber flow
  down, the root's ".com ?" chip beside الخادم الجذري/Root server, the
  violet dashed referral + «إحالة إلى خادم .com»/"Referral to the
  .com server" MixedLbl, «خادم .com»/".com server" at the bottom.
  Panel: rootNoteText + rootHint.
- s4 (AR + EN): the authoritative answer. example.com ? chip above the
  green flow, resolver/auth devices labelled, the A-record card
  («سجل نوع A» + example.com → 93.184.216.34), the answer chip
  93.184.216.34 on the dashed return stroke — CORRECTED 04:45: the
  stroke now BREAKS behind the pill (see the fix round below); the
  original "lift covers the line" claim was wrong — the Director's
  zoom showed the dashes striking through the label. Panel: authHint
  + the record row.
- s5 (AR + EN): the cache payoff. Cache card («الذاكرة المؤقتة
  (Cache)» — Arabic right, parenthesised island left, correct RTL;
  value example.com · 93.184.216.34 mono), dashed connector to the
  resolver, Browser/Resolver flow again, TTL 3600s chip. Panel:
  cacheHint + the cache row.

## Zoom proofs (3× device-scale clips, DOM cross-checked)
- dns-s2-en-rows-zoom.png: the s2 EN rows at 3×. The dots read "apart"
  at 1× — that is the MONO island's period side-bearings, not a bidi
  break: DOM textContent is byte-identical to the labels ("Who knows
  the .com domain?", "Who knows example.com?") and each island is ONE
  tspan ([".com"], ["example.com"]). Order intact.
- dns-s5-ar-card-zoom.png: the s5 AR card at 3×. «الذاكرة المؤقتة»
  renders first (right), "(Cache)" last (left) — correct RTL; the
  value's two code tspans ["example.com","93.184.216.34"] sandwich the
  " · " prose run; dot order intact.

## Verified in the detector, not just the eye
dns-vt.json — visual-truth, checked 20 (dns × 390,360 × ar,en × s1–s5):
clip 0, overlap 0, occlusion 0, chrome 0, textsize 0, bidi 0,
stageclip 0, codeorder 0. Run TWICE: default 1800 ms (mid-intro) AND
settled 6500 ms (w1's finding that in-flight intro-zoom rects can
flake the sampler) — all totals 0 at BOTH windows. (See the instrument
note: at 390/360 the vt audits the phone-note path; the scene itself
is proven by the ten PNGs above + tests/ci/dns-scene.test.mjs, 49
assertions, red-before (module absent) → green after, wired into
test:ci in the same commit.)
