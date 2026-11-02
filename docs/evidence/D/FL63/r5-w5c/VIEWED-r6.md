# FL63 rb-kinematics@6 — r6 (w5c) — the FLEET lift + the pair laws (ORDERS 15:03)

Tip: the c1c2ad16 tree + this turn's fix set. Claim: docs/team/claims/FL63-w5c.md.
Three closures: (1) the s1–s4 cards got the s6 card→plate air (fleet lift, law
extended, born RED at 0 px); (2) the s6 EN verdict chip rim no longer reaches the
check (pair law born RED, w pinned, check moved); (3) the SAME class found ON s4
while viewing the fleet frames — the EN chainDone pill's rim touched its check —
got the same pair law + fix (born RED). Playwright browsers reinstalled INSIDE
the clone (.pw-browsers, PLAYWRIGHT_BROWSERS_PATH) per the order.

## The laws (all in tests/ci/rb-kinematics.test.mjs section O — source-derived)

- **Fleet plate-air** (law-red-r2.txt → law-green-r2.txt): EVERY MStep card bottom
  (Panel y 446 + the step's own h) keeps ≥ 4 px above the plate top (Scene h 680,
  BlueprintFrame plate rule h − 44). Born RED: s1–s4 at gap 0 px (4 failures) +
  s3's oneAnswer at 0 px content air (the Lbl middle-baseline half-em box) — 8
  failures total. GREEN after: s1/s2 h 190→184 (content already clear), s3
  h 190→184 + the three metre rows lifted 10 u (586/608/628 → 576/598/618),
  s4 h 190→184 + the ledger rows 32→28 u rhythm (506/534/562) + note 596→582 +
  chip/check 618→608 — every card's deepest element ≥ 4 px inside the new
  border. 224 assertions green.
- **Verdict-pair law** (same law file, rows (c)): the chip's width is PINNED
  (w={…}) and the check keeps ≥ 4 px from the chip's rim, both locales, one
  geometry. Born RED: unpinned w (the EN pill measured 297.3 u — its rim
  overlapped the check by ~15 u). Fix: verdict chip x 175→183, w={300} (≥
  measured 297.3), check x 318→347 → gap 4.22 u, rims inside the card.
- **s4 chainDone-pair law** (rows (c2), law-red-r3.txt → law-green-r3.txt): born
  RED — unpinned w, the EN pill measured 259.4 u vs rim-to-rim overlap 11.9 u
  (check left rim 300.8 < chip right rim 312.7). Fix: w={262} (≥ 259.4), check
  x 310→328 → gap 4.83 u. 229 assertions green.

## The LANDED frames — after-fleet/ (all OPENED pixel-by-pixel; 390×844 DPR2)

The harness (shoot-landed-fleet.mjs + shoot-s4-pair-fix.mjs, committed) LANDS
each touched step — s1, s2, s3, s4, s6 — in BOTH locales: a PROGRAMMATIC
MouseEvent seek to raw 0.9 of the step's own progress segment (the dispatched
event carries the exact clientX the onClick handler reads — Playwright's
hit-tested clicks were intercepted by the stage svg's bottom edge on some
steps), the player's own Play (تشغيل/"Play"), then a Node-side ~40 ms poll that
pauses VIA THE PLAYER'S OWN TOGGLE (aria إيقاف مؤقت/"Pause" WITHOUT
aria-pressed — the settings pause carries aria-pressed and sits first in DOM)
the moment the fill reaches ≥ 98.5 % — the clock stops ~100 ms BEFORE the
boundary and HOLDS paused (s3's check needs stepT > 0.985, s4's chip > 0.95,
s6's verdict > 0.88). Settle, shoot plain, focus via ملء الشاشة/"Fullscreen",
verify the state held, shoot focused. MD5SUMS.txt (16, fleet) +
MD5SUMS-s4.txt (4, post-pair-fix).

- **s1 AR/EN focused** — the legend card («المقبض — الطرف الذي أحسبه»… /
  "the gripper — the tip we compute"…) + cyan «l1 = ٠.٤٢ م»/"l1 = 0.42 m";
  the card's bottom border now keeps VISIBLE air above «DWG RBT-07 · DOF FK».
- **s2 AR/EN focused** — the DOF card LANDED: big counter **«٣»/"3"** + green
  check, «ثلاث حركات مستقلة = ثلاث درجات حرية»/"three independent motions =
  three DOF", amber «قوس واحد لكل مفصل»/"one arc per joint"; the stage arcs +
  −٣٨°/32°/32° readouts (U+2212 in EN ✓); card→plate air drawn.
- **s3 AR/EN focused** — the green Check near the tip (stepT > 0.985 drawn);
  the metre card: θ١ ٣٢°/θ1 22°, θ٢ ٣٦°/θ2 36°, θ٣ ١٨°/θ3 18°, bold
  «(٠.٦٣، ٠.٦٧) م»/"(0.63, 0.67) m", «زوايا واحدة، وجواب واحد لا يتغير»/"one
  set of angles, one certain answer" — the three lifted rows sit clear INSIDE
  the card, the card clear of the plate. The «الزوايا تدخل»/"angles go in"
  arrow still stops at the badge-١ rim (FL17-r2, intact).
- **s4 AR/EN focused (re-shot post-pair-fix)** — the ledger LIT: «(٠.٣٣، ٠.٢٦)
  م → (٠.٣٧، ٠.٨٢) م»/"(0.33, 0.26) m → (0.37, 0.82) m" (the FL17-accepted
  values), note «y كذلك بـ sin»/"y likewise, with sin", the verdict chip
  «ثلاثة حدود، وموضع واحد حتمي»/"three terms, one certain position" + check
  with CLEAR air (probe: pair gap 4.83 u as drawn, chip 262 u). Card→plate air.
- **s6 AR/EN focused** — counter **«٦»/"6"** over **«٣ ← ٦»/"3 → 6"**, six
  chips x·y·z·R·P·Y all lit, verdict chip «ستة مفاصل تمنح موضعًا واتجاهًا
  معًا»/"six joints give position and orientation" + check with CLEAR air
  (probe: pair gap 4.22 u as drawn, chip 300 u). Card→plate air.

## Probes (fleet-digit-probe.txt, s4-pair-probe.txt)

- s6 ar: ٦ = U+0666; «٣ ← ٦» = U+0663 U+0020 U+2190 U+0020 U+0666 (no Western,
  no U+2192); s6 en: "6" U+0036, "3 → 6" U+2192. Plate jetbrainsMono both.
- Pair air AS DRAWN (getCTM viewBox units): s6 chip 300, gap 4.22 (ar+en);
  s4 chip 262, gap 4.83 (ar+en) — the law numbers rendered true.

## Disclosures

1. The s4 chainDone rim-touch was FOUND during this turn's literal viewing and
   fixed under the same order class (pair law born RED → GREEN) — one geometry,
   AR pill slightly wider than its text (padding ~28 u/side), EN exact.
2. EN focused narration still clips at the stage edge (FL52, unchanged); the AR
   plain paragraph keeps the disclosed content-lane Western-digit sentence
   (unchanged, not mine).
3. Sandbox traps hit and solved INSIDE the harness (documented in its header):
   the stage svg intercepts hit-tested clicks over the fixed player row on some
   steps (dispatch-based seeks), and the settings pause button (aria-pressed)
   shadows the player's own pause in DOM order (the aria-pressed filter).
4. Playwright browser cache was wiped twice more by sandbox resets — per the
   order the browsers now live INSIDE the clone (.pw-browsers, untracked) and
   every run sets PLAYWRIGHT_BROWSERS_PATH; two builds hit the 570 s tool cap
   mid-finalize (BUILD_ID stale → rebuilt; the staged tree was re-verified
   before shooting).
5. The builds for this turn: TWO full standalone rebuilds (the s6-pair tree and
   the s4-pair tree); every frame shot on the build matching its tree.

— w5c, 2026-11-02, frames+laws on the r6 trees; laws 229 assertions green
