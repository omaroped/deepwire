# VIEWED — D19 evidence (w4, 2026-10-25)

One line per PNG (L10). All shots 390×844 @2x. after/ shots come from the
current build served via `PORT=3100 NODE_ENV=production bun .next/standalone/server.js`
(settle 2500 ms — the same window the LCP verdicts use).

## after/ (current build)

- home-ar-390-after.png — home /ar: hero H1 + subtitle fully painted (no opacity gate), 517-clause pill, CTA, terminal, SSR terms bar at the bottom edge — no blank first paint.
- rb-ik-ar-390-after.png — /ar/robotics/rb-ik: full scene (arm + الهدف target + اسحبني), math card with live numbers (0.38 م / 0.28 م / 85.4° / ‎−118.0°), DWG RBT-08 plate, terms bar.
- py-loops-ar-390-after.png — /ar/python/py-loops: scene drawn (for item in basket, bead path في → قهوة → هيل, output box), caption المسح حبّة حبّة, player 1/5, terms bar.
- nat-ar-390-after.png — /ar/networking/nat: المنزل devices (laptop / الراوتر / جهاز الألعاب), gateway 203.0.113.7, مزوّد الخدمة cloud, public-address card, terms bar.
- home-en-390-after.png — home /en: EN hero "Technology you can see, not just read" fully painted, EN chrome left/right mirrored correctly, OK terms bar.
- rb-ik-en-390-after.png — /en/robotics/rb-ik: EN scene + math card (target x 0.38 m, θ1 85.4°), all labels inside the stage, no clipping.
- py-loops-en-390-after.png — /en/python/py-loops: EN scene + narration "Walking bead by bead", player + 100% pill, terms bar.
- nat-en-390-after.png — /en/networking/nat: EN scene (the home / ISP / the only public address 203.0.113.7), no clipping, terms bar.

## baseline/ (before build probes)

- home-ar-390-before-hydration.png — before build around hydration: the typewriter terminal is typing but the consent bar is NOT in the first viewport — the bar painted later at ~TTI and became the 5.7 s LCP element.
- home-ar-390-before-1s.png — before build, +1 s: same first viewport, terminal now types "عنوان IP", still no consent bar — the probe pair that documents the before-state the fixes target.
