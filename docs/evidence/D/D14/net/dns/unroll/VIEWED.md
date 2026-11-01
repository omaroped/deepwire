# dns — UNROLL FIX: w4 finding 3 (msgs/20261101T0310Z) — the three chain-row badge dots off the row rects (w3b, 2026-11-01)

Every PNG below was opened one by one at capture time (the Read tool), not
taken on faith. MD5s in MD5SUMS-before.txt / MD5SUMS-after.txt. Captured on
a local `next dev -p 3210` server of the working tree (before = the
firewall-fix tip d9ddf574 + only the test-file law added; after = the fix
commit's tree), via scripts/w3b-fw-dns-shots.mjs (deep-links ?step=2,
transport pause, settle budget; lang fixed into the filename).

## The finding and the fix
w4's unroll resolves the qs.map sites in MStepChain and fires THREE
glyph-on-container findings: the numbered badge circles
«Dot@115,{335,415,495}» (r=26 + the gate's 1.5 u stroke pad → 55×55 u
boxes) sit ON the chain row rects `rect@60,{300,380,460} 840×70` — the
exact mac-address s1 row-bullet class (those bullets were REMOVED there,
18c769e8 era: "the row's stroke + label carry the identity"). Fix: the
badge circles come off; the bare cyan 40 u numbers stay inside their rows
— the row band + number + question carry the chain-node identity, and the
s2 panel's «1 → 2 → 3» row still reads the order (w4's alternative —
shrink/move clear like the mac radar ring — would have meant re-seating
the row bands; the removal is the smaller, precedent-exact fix). Pinned by
Law 4c in tests/ci/dns-scene.test.mjs (no badge circles in the MStepChain
slice + the row bands keep their 840×70 span + the number column rides
inside the band + the sequence row survives; RED on the badge geometry —
law-red.txt, exit 1, found 1 authored circle site = the 3 rendered dots —
GREEN after — law-green.txt, exit 0).

## Frames (before / after, AR + EN, 390×844 dsf-2 and 1440×900 dsf-1, s2)
- w3b-dns-ar-s2-before-390.png: AR phone frame. Captions verified against
  dns-labels.ts AR: «استعلام تكراري» + dashed arc, «المتصفح» laptop,
  «المُحلّل (Resolver)» server, rows «من يعرف نطاق .com ؟» / «من يعرف
  example.com ؟» / «ما عنوانه؟» with the badge circles 1/2/3 INSIDE the
  row bands, hint «سلسلة كاملة من الاستعلامات تجري خلف زيارةٍ واحدة
  لموقع», panel row «ثلاثة أسئلة متتالية» + «1 → 2 → 3». THE DEFECT
  VISIBLE: the three badge dots ride the row bands.
- w3b-dns-ar-s2-zoom-chain-rows-before-390.png: stage-coord zoom of the
  three rows — the badges sit on the bands (the mac s1 class).
- w3b-dns-en-s2-before-390.png / -zoom-…-before-390.png: EN mirror
  (Recursive query / Browser / Resolver / Who knows the .com domain? /
  Who knows example.com? / What is its address? / Three questions in
  sequence + 1 → 2 → 3), same badge defect. The header pill's «The Domain
  N…» truncation is app chrome (the title-block wrap law is chrome-side,
  not this scene) — unchanged by this fix, noted for honesty.
- w3b-dns-{ar,en}-s2-after-390.png + zooms: the badge circles GONE; the
  bare cyan numbers ride inside their row bands; every caption identical
  to before; the rows read as a clean ordered list; no new proximity
  anywhere (the numbers sit exactly where the badges were, x=115, and the
  questions are untouched at x=545).
- w3b-dns-{ar,en}-s2-before-1440.png + zooms: DESKTOP composition (the
  finding is mobile-only). The three questions ride a card + the recursion
  arc — no badges exist there; captions verified both langs.
- w3b-dns-{ar,en}-s2-after-1440.png + zooms: byte-same desktop composition
  as before (my change is in the mobile steps file only) — the pairs prove
  zero desktop impact.

## Gate note
With the badges gone, w4's dns slug trial resolves 3 skips → the honest
remainder with ZERO findings (the three Dot findings die with their
targets; the row bands + numbers + questions all sit inside the laws —
containment, pairs, glyph — with no rider). The scene-overlap live run on
this tree: PASS (pin 57 untouched — the pin moves at w4's slug flip, not
here). No ALLOWED entry was added, none was needed.

No collisions remain in the mobile s2; every rendered caption matches its
label key in both languages on every frame; the fix removes one authored
glyph site and nothing else.
