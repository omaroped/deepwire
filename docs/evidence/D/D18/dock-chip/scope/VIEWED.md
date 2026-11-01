# dock-chip max-sm scoping — the 12:53 frames (w7c, Director IM 12:53)

Shot from pushed ff6f4222 (`node tests/ci/shots-dockchip-scope.mjs`, the production
standalone build the law harness builds — no src change after the push). Claim under
test: the meta strip's 15rem below-fold wait is phone-only (max-sm:mt-[15rem]) —
desktop shows NO empty band, the phone keeps the strip below the fold at rest.

Captions and reads (all four frames opened and read):

- scope-1440-ar-router-switch.png — AR 1440×900, dialog scrolled so the row→strip
  seam is on screen: the «7 دقائق / لا يا متوسط / deepwire://networking/router-switch/visualizer»
  strip sits IMMEDIATELY under the player/narration row (measured gapRowToStrip=0;
  before the fix it was 240px of empty background). «شارك ملاحظة» BETA pill and the
  tutor FAB float over empty background; the narration card's full text («داخل الحي
  الواحد», body ending «…على لينكس بالأمر ip link») is unobstructed. MATCHES.
- scope-1440-en-router-switch.png — EN mirror: "7 min / Intermediate /
  deepwire://networking/router-switch/visualizer" directly under the player card,
  no band; "Share feedback BETA" + "AI tutor" clear of all content; "Inside one
  neighborhood" narration readable end-to-end. MATCHES.
- scope-390-ar-router-switch.png — AR 390×844 AT REST: NO meta chip on the first
  screen (measured stripTop=882 > vh=844, gapRowToStrip=240 — the phone wait is
  intact); the BETA pill and the FAB float over the narration card's empty tail;
  the dock (progress strips + player row) is unobstructed; title + stage caption
  lines clear. MATCHES.
- scope-390-en-router-switch.png — EN mirror at rest: "Inside one neighborhood" 1/5,
  no meta strip visible, pills over empty card area, dock clear. MATCHES.

Numbers: scope-measure.json (4 rows, ok=true each). Laws on the same pushed tree:
dock-feedback-chip 0 failing rows (law-green-ff6f4222.txt), dock-clearance PASS,
dock-clearance-r4 PASS, home-two-taps 180/180 (desktop surface included).
