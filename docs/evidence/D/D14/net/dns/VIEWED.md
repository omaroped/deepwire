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
  93.184.216.34 riding the dashed return arrow (lift covers the line,
  the desktop s4 pattern). Panel: authHint + the record row.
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
