# FL63 rb-kinematics@6 — r7 (w5c) — the s4 instruction-line air law (ORDERS 18:22)

Tip: the bbb1504c RED-wip tree + this fix set. Claim: docs/team/claims/FL63-w5c.md.
The 18:22 rejection said the r6 s4 EN frame «cuts the instruction line …up to the
tool position» at the stage's right edge. VIEWED literally: the shipped frame
(after-fleet/rb-kinematics-s4-landed-en-390.png) renders the third hint line as
"…up to the tool positior" — the final n of "position" loses its RIGHT STEM at
image x 747/748 (pixel scan, threshold 200). Root cause measured, not guessed:
in FOCUS mode the stage svg is sized max-width 100vw-20px (370 px @390) while
its nearest overflow-hidden ancestor .dw-stage-frame spans 358 px (right edge
374 CSS px) — the clipper slices everything drawn past 377.3 u; the 52-char
line measures 375.1 u (drawn right 378.9 CSS px) → cut. Probes committed:
probe-hint-air-r7.mjs (full matrix), probe-focus-geom-r7.mjs, probe-landed-geom-r7.mjs
(the clipper chain dump).

## The law — tests/ci/rb-kinematics-s4-hint-air.test.mjs (born RED, now GREEN, wired test:ci tail as a pure append)

Every s4 instruction line (the phone Hint band: svg texts y 40..100) must clear
the stage's VISIBLE boundary — the tightest of the svg rect and every
overflow-clipping ancestor rect — by ≥ 4 px on BOTH edges, AR+EN × 390+360, in
BOTH the plain and the focused (shipped-frame) state, LANDED on step 4 via the
r6 closed-loop recipe (seek 0.9 → the player's own Play → Node-side pause at
fill ≥ 98.5 through the aria-pressed-less toggle; landed = counter 4 + fill
98–100 % + the chainDone chip drawn). The joined line text must still end with
the authored chainHint tail (wrap may move words, nothing may drop).

- **Born RED** (law-red-r7.txt): en 390 focused minAir −3 px (the line drawn to
  378.9 vs clipper 374), en 360 focused −5.5 px. All 6 other cells green: AR
  45–57.5 px (the AR tail «…حتى موضع الطرف» measures 259.2 u), EN plain 6–6.5 px.
- **Fix**: EN chainHint tail "up to the tool position" → "up to the tip"
  (rb-kinematics-scene-labels.ts, one string; 42 chars ≈ 304 u). Font relief
  was FROZEN: 16 u renders 12.7 px at plain 360 — any shrink breaks the 12 px
  scene-text floor; a content-preserving rewrap is geometrically impossible
  (3 authored segments × the 3-line hint cap; a 4th line needs a y-slot inside
  the drawing band). AR untouched. The desktop scene renders the same string
  on one 960-wide line — fits trivially.
- **GREEN** (law-green-r7.txt): 8/8 cells. The fixed line holds 26–38 px plain
  / 26–29.5 px focused (worst cell minAir across all lines: 19 px, en 360
  focused line 1 — pre-existing, was green before). Tail pin true (tip /
  الطرف). Landed verified on every cell: counter 4, fill 98.6–98.8 %,
  chainDone true.

## The re-shot frames — after-s4hint/ (all OPENED pixel-by-pixel; 390×844 DPR2; MD5SUMS-s4hint.txt 4 lines)

Shooter shoot-s4hint-r7.mjs (committed), same build as the GREEN law run.

- **s4 EN focused** (3b7343802dc667797ac69791eba448e1) — title "DOF & Forward
  Kinematics"; hint band reads "forward kinematics FK is a chain of rotations" /
  "each joint turns every link after it" / "we sum the terms one by one up to
  the tip" — the final word WHOLE, clear air to both stage edges (probe:
  L41.5 R29.5 px). Landed: counter 4/6, the term ledger lit l1·cos q1
  (0.33, 0.26) m / + l2·cos(q1+q2) (0.32, 0.60) m / + l3·cos(q1+q2+q3)
  (0.37, 0.82) m, "y likewise, with sin", verdict chip "three terms, one
  certain position" + green check, DWG RBT-07 · DOF FK block.
- **s4 AR focused** (bdaa16e7f22f7d8747164dba7125b813) — «درجات الحركة
  الأمامية»; hints «الحركة الأمامية FK سلسلة دوران» / «كل مفصل يدير الوصلات
  التي بعده» / «نجمع الحدود واحدًا واحدًا حتى موضع الطرف» (UNchanged, air
  L47.5 R59.5); joints ١ ٢ ٣; ledger «سجل الحدود — المجاميع الجارية (م)» rows
  (٠.٣٣، ٠.٢٦) م / (٠.٣٢، ٠.٦٠) م / (٠.٣٧، ٠.٨٢) م (zoomed on the pixels —
  the exact EN mirror); note «y كذلك بـ sin»; chip «ثلاثة حدود، وموضع واحد
  حتمي» + check; counter 4/6. RTL whole.
- Plain shots kept alongside (-plain.png, 46bb85cf… / 167e443e…).

## Probes (s4hint-digit-probe.txt)

- s4 en hint tail "…up to the tip": last glyph p = U+0070, final word tip =
  U+0074 U+0069 U+0070 — whole word drawn, no clipping.
- s4 ar hint tail «…موضع الطرف»: الطرف = U+0627 U+0644 U+0637 U+0631 U+0641.
- s4 ar digits Arabic-Indic: ١ U+0661 ٢ U+0662 ٣ U+0663; ledger (٠.٣٣، ٠.٢٦) م
  with U+0660 + Arabic comma U+060C. s4 en digits Western ASCII (U+0030–0039).
- Counter "4/6" both locales (player span), fill 98.6 % (ar) / 98.8 % (en).

## Disclosures

1. **Desktop golden debt**: the EN chainHint string renders on the DESKTOP
   scene too (rb-kinematics-scene.tsx L195, one line at 960 wide). The pinned
   goldens (tests/visual/goldens/rb-kinematics/, captured 2026-11-01 on node
   24.21.0 by RB5-w5) go stale for en/paper/guided-3 + en/terminal/guided-3.
   This sandbox runs node 24.22.2 — the pin cannot be honored here, so the
   re-baseline is OWED to the goldens owner (visual:goldens on the pinned
   renderer); disclosed, not silently shipped. AR goldens unaffected (AR string
   untouched). visual:regress is not in test:ci.
2. **Same-class finding, NOT fixed (out of the ordered s4 scope)**: the s6 EN
   hint line 1 "position needs three numbers, orientation three more" measures
   390.0 u = the FULL viewBox width — 0 px air plain (measured), and clipped at
   both edges focused (drawn past 0..390 u). Its AR mirror is 222.5 u (fine).
   The Director's law covers s4 only; fixing s6 changes s6 frames (not
   ordered). Flagging for the next call — the same law extended to s6 would be
   born RED there.
3. The law's plain-state EN cells pass at 6–6.5 px pre-fix — the CUT lived in
   the focused state only; the law probes both states so the clipper class
   stays pinned.
4. Sandbox traps solved this round: the build's sw-kill stub rewrites
   public/sw.js and the dirty file then BLOCKS pull --rebase (autostash +
   rebase --quit + checkout path documented); the huge .pw-browsers/ dir was
   being LINTED (1 error from chromium's inspector_overlay) — added to
   eslint.config.mjs ignores and .git/info/exclude (local, untracked infra);
   one build hit the 570 s tool cap mid-finalize (BUILD_ID written, server.js
   missing → rebuilt before the GREEN run).
5. Two commits per the orders: the RED wip pushed FIRST (bbb1504c, rebased
   onto the 19:40–20:0x tip twice through push races), then this GREEN +
   frames + VIEWED commit.

— w5c, 2026-11-02, frames+law on the r7 trees; law 8/8 cells green, wired test:ci tail
