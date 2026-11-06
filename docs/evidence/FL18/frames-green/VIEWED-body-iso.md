# VIEWED — FL18 body-isolate lane (s5 AR BODY worked example) — rev 1

Order: Director IM ORDERS adf1af60 14:3x — the s5 BODY worked example
«A*: 24 خطوة» rendered «24 :*A خطوة» on AR 390 (bidi scramble). Fix: the
run wrapped in LRI…PDI (U+2066…U+2069) wherever an LTR run follows Arabic
in the served s5 body — five sites, byte-identical in all three content
mirrors (courses yaml → src/content record → gen:registry re-emit, 1:1
asserted: 1× «⁦A*: 24⁩» + 4× «⁦A*⁩»).

Frames (consent seeded pre-paint — html[data-terms-accepted] live, no
[data-terms-bar] on either frame; fonts settled; 0 failed cells,
body-iso-frames-report.json):

## fl18-rb-planning-body-iso-s5-ar-390.png (390×844 @2x) — opened
The mobile s5 composition serves clean: header, map (the violet A* path
A→B around the two walls), narration card 5/5 «الجشع يصطدم بالجدار»,
player 5/5. The card's chip line reads LITERALLY:

    «الجشع: فشل» عند الجدار، و«A*: 24 خطوة» عند الهدف

The worked example renders «A*: 24» IN ORDER — the star RIGHT of the A,
the colon right of the star, the digits 24 right of the colon, and
«خطوة» in its RTL slot to the LEFT of the island. The «24 :*A خطوة»
scramble is GONE.

Glyph-cluster proof (DOM client rects on the served text node, y=584):
A x=142.5 < * x=151.3 < : x=158.1 < SP x=162.4 < 2 x=166 < 4 x=175 —
the island paints strictly left-to-right «A*: 24»; the opening « sits at
x=184 (RIGHT of the island) and «خطوة» glyphs at x=105.6–129.4 (LEFT of
the island) — reading the line right-to-left: «, A*: 24 (LTR intact),
خطوة. The bare-isolated site on the same card («بينما A* قرأت») renders
A* intact with the star right of the A.

## fl18-rb-planning-body-iso-s5-ar-360.png (360×740 @2x) — opened
Same composition at 360. The authored narration-card window (294×94 css
at (33,432)) shows the first three body lines literally:

    الفكرة: الخط المستقيم الجشع يمشي نحو الهدف بلا
    نظرة حوله، فيصطدم بالجدار الأول ويفشل، بينما A*
    قرأت الفتحة قبل أن تعبر. على المسرح شريحا الحكم

«بينما A*» renders A* intact (star RIGHT of the A). DISCLOSED: the chip
line و«A*: 24 خطوة» lays out BELOW the authored card window at 360 (the
island line y=528 vs card bottom y=526 — the pre-existing fixed card
window geometry; zero-width isolates do not reflow) — it is not visible
on the 360 first view, same window that served the pre-fix frames. The
laid-out (clipped) line was still measured: island chars x=57.7 < 66.5 <
73.3 < 77.7 < 81.2 < 90.2 — strictly left-to-right «A*: 24», opening «
at x=99.2 — the isolate holds wherever the line lands.

Served-DOM assertions (both cells, fail-closed in the shooter): the
served body textContent carries the isolated byte form «⁦A*: 24⁩ خطوة»;
the law-identical bodyLtrSites sweep over the served body returns 0
un-isolated LTR-after-Arabic runs; consent seeded; no terms bar.

## Adjacent classes NOT ordered this pass (one class per commit)
- The s1–s4 AR bodies of rb-planning carry bare A* sites (s2 «وA*»,
  «هي A*», s3 «لـ A*») — same recipe, not ordered this lane-pass.
- The on-stage verdict chip «A*: ٢٤ خطوة» (Arabic-Indic digits, the
  scene lane's own label) — the f7ef6774 disclosure stands; the content
  lane is clean.
- The §8 note row («حزمة التنقل (nav2) بنظام (ROS 2) يشغّل مخططها العام
  A* أو Dijkstra فوق خريطة التكلفة…») keeps its bare A* — the note lane
  is separate from the s5 body narration (whose own «يشغّل ⁦A*⁩ أو»
  site, offset 435, IS isolated in this commit).
