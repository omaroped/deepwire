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

## w6 round (2026-10-30) — final-build 390×844 @2x shots (shots/)

One line per PNG (L10). All taken by scripts/measure-d19-cwv.mjs /
scripts/offline-proof.mjs on the production build (slow-4G + 4× CPU profile),
viewed by w6 before this note was written.

- cwv-390-ar.png — home /ar online: hero H1 + subtitle fully painted with real fonts, stats pill, CTA, terminal typing "الشف...", ambient canvas entering below, terms bar — no blank regions, no fallback-metric text.
- cwv-390-ar-networking-nat.png — nat online: overlay chrome + phone-scene placeholder ("الرسوم التعليمية لهذا الدرس لم تجهز للهواتف بعد") + نظرة عامة paragraph fully painted — this paragraph IS the LCP element now (1700 ms).
- cwv-390-ar-python-py-loops.png — py-loops online: for item in basket chip, تمير/قهوة/هيل bead path, الحالي output table, DWG PY-05 plate — clean, no clipped labels.
- cwv-390-ar-robotics-rb-ik.png — rb-ik online: scene with الهدف target + اسحبني, math card (0.38 م / 0.28 م / 85.4° / ‎−118.0°), DWG RBT-08 · INVERSE KIN plate — identical to the w4 accepted shot.
- cwv-390-en-robotics-rb-ik.png — EN spot: LTR chrome mirrored correctly ("the target"/"drag me"), math card in EN, EN terms bar — no RTL leaks.
- offline-rb-ik-replay-390.png — rb-ik with the network CUT: byte-equivalent to the online page (scene + math card + plate all from cache) — the lesson fully works offline.
- offline-home-replay-390.png — home offline: hero + terminal + ambient from the shell cache, 30 cards reachable — the landing works offline.
- offline-fallback-page-390.png — a never-visited route offline: the SW's fallback chain served the cached /ar shell (a working page, not a dead end) — the /ar/offline page is the last resort below this.
- offline-page-390.png — /ar/offline served from the install-time precache while offline: DW tile, "أنت غير متصل بالإنترنت", honest copy, أعد المحاولة button — the §6 fallback page exists and renders.

## cwv-law (2026-11-01, w6 — the §6.1 live measurement law) — 5 PNGs, opened and read at 2× before these lines were written

All shots are the law's own post-measurement screenshots (390×844 DPR 2 under the agreed throttling profile), `docs/evidence/D/D19/cwv-law/shots/` — lesson pages arrive as the deep-linked overlay, already open, which is the measured state:

- cwv-390-ar.png — home /ar at LCP 1976–2000 ms: hero H1 + subtitle on real Plex Arabic, stats pill, CTA, terminal typing «نظام أسما…», ambient canvas below, SSR-visible terms bar «موافق» — the measured LCP element is the dw-rise-solid subtitle paragraph; no blank regions, no fallback-metric text.
- cwv-390-ar-robotics-rb-ik.png — rb-ik at LCP 1664–1688 ms: lesson overlay open on arrival — AR narration «ما الزوايا التي تُوصل القابض إلى هنا؟», IK scene (الهدف / اسحبني), math card 0.38 م / 0.28 م / 0.47 م / 85.4°, RTL transport, terms bar; no clipped labels. Step-change long task measured 97–135 ms after this shot.
- cwv-390-ar-python-py-loops.png — py-loops at LCP 1632–1652 ms: overlay open on arrival, AR narration + scene painted clean; step task 119–170 ms, with the honest 219 ms attempt-1 noise row recorded by the two-strike rule in lawtest-green.txt.
- cwv-390-ar-networking-nat.png — nat at LCP 1676–1708 ms: overlay open on arrival — the phoneHidden placeholder «الرسوم التعليمية لهذا الدرس لم تجهز للهواتف بعد» + نظرة عامة paragraph (the LCP element) fully painted; step route recorded as a LOUD skip (no phone step control, D18).
- cwv-390-en-robotics-rb-ik.png — EN spot at LCP 1620 ms: lesson overlay open on arrival, LTR chrome («the target» / «drag me»), EN math card, EN terms bar; no RTL leaks.
