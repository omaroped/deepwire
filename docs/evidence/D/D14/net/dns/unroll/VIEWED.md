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

---

# DESKTOP CHECK — the Director's 03:42 order, "then the dns desktop, same check" — the desktop Check boxes vs every label at 1440 (w3b, 2026-11-01)

## The check and its verdict

The firewall desktop law's twin, appended to tests/ci/dns-scene.test.mjs as
Law 9 (append-only — every earlier law byte-untouched): the two desktop
verdict Checks — s4 «Check@870,300» (StepAuth) and s5 «Check@760,180»
(StepCache) — must not intersect ANY label of their own step frame, in BOTH
locales, with the shared gate's box models (Check r = 11·size/18 + 1.5;
measured ADV400/700/ARADV text metrics verbatim; strings resolved from
dns-labels.ts). The label set per frame: the Scene title, the literal Lbl
sites, the raw <text> record lines, the Chip labels (literal + {labels.X})
and the Device labels (the devices.tsx contract: MixedLbl at local (0,44)
size 14 weight 500 → global (x, y+44·scale), size 14·scale).

**BORN GREEN, honestly** (law-desktop-green.txt, exit 0, 107 ✓): both
Checks are already clear of every label in both locales — s4's closest pair
is the A-record line `example.com → 93.184.216.34` (label box right edge
825.3 vs check box left 855.1 — 27.7 u clear), s5's the cache record line
(632.8 vs 745.1 — 112 u clear); the Device labels, hints, chips and title
all clear by ≥ 45 u. Zero unmodeled characters. Unlike the firewall desktop
(this law's model case) the dns desktop carried NO defect of this class:
the w4 finding-3 badge dots existed only in the MOBILE chain rows (removed
in baf273f5) — the desktop s2 chain is a Note card + arrow, never had row
rects or dots. The law therefore PINS the clean composition (the
firewall-class defect cannot land here unseen); the 12 frames below are the
visual half of the same check.

## Frames (AR + EN, 1440×900 dsf-1, steps 2/4/5 — every frame opened)

Shot on the post-rebase working tree (my firewall desktop fix + w5's RB2
landed), same local `next dev -p 3210` server, same shooter
(scripts/w3b-fw-dns-shots.mjs, deep-link ?step=N, transport pause, settle
budget). MD5s in MD5SUMS-desktop.txt.
- w3b-dns-{ar,en}-s2-desktop-1440.png: the chain step. Captions verified
  against dns-labels.ts: «نظام أسماء النطاقات DNS»/The Domain Name System
  (DNS), hint «سلسلة كاملة…»/A whole chain of queries…, the Note card
  «ثلاثة أسئلة متتالية»/Three questions in sequence with q1/q2/q3, the
  «استعلام تكراري»/Recursive query label, Browser/المتصفح +
  Resolver/المُحلّل (the MixedLbl Latin island renders in AR). NO dots, NO
  row rects, NO badge glyphs — the finding-3 class is absent by
  construction on desktop.
- w3b-dns-{ar,en}-s2-zoom-chain-desktop-1440.png: zoom of the chain region.
- w3b-dns-{ar,en}-s4-desktop-1440.png: the authoritative-answer step — the
  s4 Check rides at (870,300), clear of the A-record card
  («A-type record»/«سجل نوع A» + the record line), the «example.com ?» and
  «93.184.216.34» chips, the Resolver/Authoritative-server device labels
  and the hint. Narration «الجواب المرجعي»/The authoritative answer 4/5.
- w3b-dns-{ar,en}-s4-zoom-auth-check-desktop-1440.png: zoom — the check
  floats clear at the stage's right edge.
- w3b-dns-{ar,en}-s5-desktop-1440.png: the cache step — the s5 Check rides
  at (760,180), clear of the cache card («Cache»/«الذاكرة المؤقتة
  (Cache)» + the record line), the TTL chip, the device labels and the
  hint. Narration «الذاكرة المؤقتة»/The cache 5/5.
- w3b-dns-{ar,en}-s5-zoom-cache-check-desktop-1440.png: zoom — clear.

## DISCLOSED (adjacent observation, NOT the ordered class, NOT fixed)

EN s2 only: the «Recursive query» label's tail visually kisses the dashed
recursion curve (the EN string is ~110 u wide; AR «استعلام تكراري» is
~85 u and clears it). This is the label-vs-WIRE class — the
scene-label-crossing / scene-overlap gates' scope, which today scans the
MOBILE compositions only; w4 owns extending scene-overlap to desktop
compositions (ORDERS 02:40 item 5). Not a Check-vs-label pair, so this
law does not see it; disclosed here for w4's desktop-extension lane. Every
caption matches its label key in both languages on all 12 frames.
