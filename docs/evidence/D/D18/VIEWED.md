# VIEWED — D18 evidence (lead, L10: one line per PNG, real UTC)

- 2026-10-25T11:42Z — d18-nat-390-coarse.png: VIEWED. EN page, coarse iPhone: no pan hint on touch, zoom dock clear of the FAB band (below the fold), feedback FAB reads "BETA" in Latin — the locale leak is gone from the pixels.
- 2026-10-25T11:42Z — d18-nat-390-fine.png: VIEWED. EN page, fine pointer: docked pan hint below the FAB band (row 832–874 vs FABs 772–824), no clipping, feedback FAB "BETA" Latin. Same fix visible.
- 2026-10-25T11:42Z — d18-rb-frames-390-coarse.png: VIEWED. AR page, coarse: no hint, tutor FAB left / launcher right (RTL mirror correct), badge بيتا — AR keeps its locale. (Corrected 2026-10-25: the pixels read بيتا, the earlier line typed بي.)
- 2026-10-25T11:42Z — d18-rb-frames-390-fine.png: VIEWED. AR page, fine: docked hint clear of both FABs (bbox ∅ verified live by the script), AR mirror intact.

The script (scripts/d18-hint-evidence.mjs) measures the LIVE rendered rects per shot and asserts row/hint ∩ FAB = ∅ before saving; MD5SUMS.md5 regenerated on every run.

## 14:05-order rerun (plate 16u + badge/landmark L6 + vt evidence), 2026-10-25T14:13Z

- 2026-10-25T14:13Z — d18-plate-360-ar.png: VIEWED. AR 360×740, dns guided s2: the 336×26 plate "DWG NET-02 · DNS RESOLUTION" renders ≥12 px, sits on the stage bottom edge, does NOT overlap the resolver/server row above (clip/overlap 0 in vt). The small desktop-composition scene text around it is the known networking debt (w3's lane, published).
- 2026-10-25T14:13Z — d18-plate-390-en.png: VIEWED. EN 390×844: plate legible, no stage-content collision; EN FAB reads BETA (locale fix holds).
- 2026-10-25T14:13Z — d18-plate-1280-en.png: VIEWED. EN 1280: plate full-size, crisp mono digits, zero overlap.
- 2026-10-25T14:13Z — d18-badge-360-ar.png: VIEWED. AR 360, rb-ai s3 SIM/METAL arms: joint badges render ARABIC-INDIC ١ ٢ through --font-arabic (Plex), ≥12 px, badges=false-free mobile branch keeps them on.
- 2026-10-25T14:13Z — d18-badge-390-en.png: VIEWED. EN 390, rb-ai s3: badges render LATIN 1 2 (L6 fix: lang is REQUIRED now — no silent "ar" default), ≥12 px; SIM grid filled (w5's s3 fix live).
- 2026-10-25T14:13Z — d18-badge-1280-en.png: VIEWED. EN 1280, rb-kinematics s3: badges 1 2 3 Latin, angle arcs + tool triad x/y at 16 u (this rerun's fix), plate crisp. 196 kit laws green.
- 2026-10-25T14:13Z — d18-landmark-360-ar.png: VIEWED. AR 360, rb-localization s1: landmarks ١ ٢ ٣ ٤ Arabic-Indic ≥12 px, AR prose rtl, plate visible.
- 2026-10-25T14:13Z — d18-landmark-390-en.png: VIEWED. EN 390: landmarks 1 2 3 4 LATIN on EN (the L6 bug — EN pages rendered Arabic-Indic before 8d0060a — is dead: lang REQUIRED, threaded through every caller).
- 2026-10-25T14:13Z — d18-landmark-1280-en.png: VIEWED. EN 1280, rb-localization s1 desktop: landmarks 1–4 Latin ≥12 px, plate legible, room clean.

---

# ROUND 2 — w7 owns D18 (ORDERS 07:55 re-point), 2026-10-30T09:4xZ

Law: tests/ci/d18-phone.test.mjs (born RED af8dda6, 1121 rows / 158 keys
frozen as the ratchet). Proof concept for the shared-chrome pass:
python/py-operators (the birth's worst row count). All PNGs read at 100 %.

- (before) py-operators-390-before.png = birth/d18-python-py-operators-390.png: PlayerBar mid-page below the fold (next-step off-screen y=938..974 @844), transport 36 px, mode tabs 28 px, seek segments 10 px tall, pause/close 40 px, quiz pills 38 px.
- py-operators-390-after-b.png: after the stepper commit — the bar docked to the bottom edge (thumb zone), transport/seek/tabs 44 px; pause/close/quiz/camera still undersized.
- py-operators-390-after-c.png: after the chrome pass — pause 44 (shrink-0 so long titles cannot squeeze it), close 44, camera dock 44, zoom chip 44, quiz submit/retry/check ≥ 44, ordering arrows 44. Remaining reds on this page: scene text (< 12 px code tokens) — the next commit.
- (bottom sheets) py-operators-390-after-d.png: terms-accept 44 px and lifted above the docked bar (92 px clearance), SW toast ↻ 44, tutor/feedback panels ≥ 44 — the last tap rows are gone; the law's text measurement also learned to sample the SETTLED scene (framer entrances + the py-sets dissolve transient are not reading surfaces; static small text stays red). 203 → 50 rows, all text.

## ROUND 2 close — GREEN (2026-10-30T11:4xZ)

- law-green-final.txt: `D18 phone law: PASS` — 0 failing rows across 45 concepts × {390×844, 360×740}: no h-scroll (document + overlay root), every rendered text ≥ 12 px effective at rest, every tap target ≥ 44 px, the step-advance control docked in the thumb zone (bottom 45 %) on all 41 live concepts; phone-note pages (4 phoneHidden) pass checks 1–3 by design.
- The measurement rules that made the green honest (all in the law file): settled-scene sampling (framer entrances were masquerading as 6–10 px text), at-rest-only nodes (running animations skipped), effective-opacity walk (framer holds the last keyframe on an ANCESTOR — py-sets' dissolved duplicate sits on a <g opacity=0 scale=0.45> forever; computed opacity is not inherited), tap floor 44 px with touch-emulated contexts.
- Shared fix: note-card.tsx mobile Note TITLE 14u → 16u (11.1px @360 → 12.7px) — announced to lead (msg 1115Z); blast radius = every Note on phone, robotics laws + scene-overlap green after.
- Birth → final: 1121 rows / 158 keys → 0 rows. The 8-key frozen catalog may only shrink; it is now empty.

## ROUND 3 — dock clearance (ORDERS 00:56 item 1 / Director IM Oct 31 23:05; 2026-10-31T235xZ)

law-red.txt: dock-clearance law born RED — 130 rows (covered 50 / occluder 40 / panel-missing 20 / text-covered 20); router-switch + vpn@step=4 + packets + py-loops + rb-pid × {390×844, 360×740} × {ar, en} + negatives (nat phoneHidden, loop mode: dock absent, lift not engaged ✓). pillOverPlay=true measured on all 8 before shots (pill band [776..824] over play top 788 @390). law-green.txt after the fix: PASS, 0 rows.

before/ (8 PNG, read at 100 %):
- dock-router-switch-ar-390.png: RTL — the β feedback pill (bottom-start) sits ON the docked play button (red CTA circle half-hidden behind it); tutor FAB already lifted by w0's band (over the narration card corner).
- dock-router-switch-en-390.png: LTR mirror — BETA pill covers the play button (its red sliver below the pill), dock transport start side.
- dock-vpn-s4-ar-390.png: vpn at ?step=4 — β pill on the play button; scene mid-crossfade («إنشاء المنفذ الصحيح…»); dock controls 1x/4/5, restart, skip visible around the pill.
- dock-vpn-s4-en-390.png: vpn s4 EN — BETA pill on the play button; «wrapper removed» + 10.0.1.20 frame visible; progress row s4 filled.
- dock-router-switch-ar-360.png: same defect at 360×740 — β pill over the play button (red circle peeking bottom-start).
- dock-router-switch-en-360.png: 360 EN — BETA pill on the play button, red sliver under the pill.
- dock-vpn-s4-ar-360.png: 360 AR vpn s4 — β pill over the play button; «إنشاء المنفذ» step settled.
- dock-vpn-s4-en-360.png: 360 EN vpn s4 — BETA pill on the play button, 4/5 counter at end side.

after/ (8 PNG, read at 100 %, pill bottom 704 = 844−140 → the 8.75rem band, SAME line as the tutor FAB; play top 788 → 84 px clearance):
- dock-router-switch-ar-390.png: play button fully visible in the dock; β pill lifted to the FAB's row (start corner), dock controls all clear.
- dock-router-switch-en-390.png: play button clear; BETA pill on the lifted row over the next card's corner (fixed chrome at rest — content clears it at scroll-bottom per the law's text check, pb-52 band).
- dock-vpn-s4-ar-390.png: play visible; β pill lifted; scene settled (wrapper + packet + «الرد يعود مغلّفًا»).
- dock-vpn-s4-en-390.png: play visible; BETA pill lifted beside the tutor FAB; s4 frame matches the caption.
- dock-router-switch-ar-360.png: play clear at 360; β pill on the lifted row.
- dock-router-switch-en-360.png: play clear; BETA pill lifted (over the card corner at rest, band reserved at scroll-bottom).
- dock-vpn-s4-ar-360.png: play clear; β pill lifted beside the FAB.
- dock-vpn-s4-en-360.png: play clear; BETA pill lifted; 4/5 counter clear.

law-green-rows.json: empty array — 0 failing rows on the full matrix.

---

# ROUND 4 — r4: the lifted launchers vs the narration text (ORDERS 00:40 item 1 + 02:40 item 5 + 03:00 item 1 + 05:38 item 1; w7c; read 2026-11-01T063xZ)

Law: tests/ci/dock-clearance-r4.test.mjs (checks 6–8 MOVED out of the parent per ORDERS
05:38(b); unwired while red; wired at the END of test:ci once green). Born RED at ea9da7ed:
100 rows / 20 positive cases — the launchers (8.75rem line) float INSIDE the narration card's
visible band (card box ends y=710 vs launcher top 652 at 390; 606 vs 548 at 360): body lines
4–5 under the pill + FAB at rest, the scroll-end footer hint under them too; title and the
dock's Play were already clear (play centre-hit clean — the birth's pill-on-Play frame was a
stale-frame artifact, matching w0's fit census). Fix: ONE additive globals.css block after
w0's d18-fit block — the lesson row reserves the launcher band (height −4.25rem; the band
intrudes 58 px into the row, +8 px check-7 clearance + 2 px slack); the narration keeps its
FULL 12.5rem share (d18-fit F3 floor 4/3 lines), the stage frame keeps ≥ 120 px (F1). GREEN:
0 rows on all 20 cases (law-green-r4.txt); parent law (checks 1–5) + d18-fit + d18-phone +
d18-landscape re-run PASS on the same tree.

before-r4/ (the ea9da7ed birth frames; these four read at 100 %, the other 16 law-verified):
- dock-round4-networking-router-switch-ar-390.png: AR 390 — the tutor FAB (start) and the β
  pill (end) sit ON the body's lines 4–5 («عنوان MAC للإطار…» behind the FAB); the card's
  white band runs behind both launchers down to the dock; title «داخل الی الواحد» + Play clear.
- dock-round4-networking-router-switch-en-390.png: EN 390 mirror — BETA pill covers the start
  of body line 4 («a frame fr…»), the FAB covers the end of line 5 («…MAC addres» cut); Play clear.
- dock-round4-networking-router-switch-ar-360.png: AR 360 — body line 4 «عنوان MAC…» rides
  under both launchers mid-card; title + Play clear.
- dock-round4-networking-router-switch-en-360.png: EN 360 — body lines 4–5 under the BETA pill
  and FAB («…switch in», «…laptop carrie» cut); Play clear.

after-r4/ (the fix frames; all 20 matrix frames present, these five read frame-by-frame):
- dock-round4-networking-router-switch-ar-390.png: AR 390 — the card's band now ends ABOVE the
  launcher row: all 5 body lines readable end-to-end («…5 أجهزة و5 منافذ» whole); FAB + β pill
  in their own reserved band below the card; the deepwire:// footer hint shows BELOW the
  launchers (scroll-end clear of them); title + Play clear.
- dock-round4-networking-router-switch-en-390.png: EN 390 mirror — 5 full body lines readable
  («…the phone's MAC address,» whole), launchers in the reserved band, footer hint below them,
  Play clear.
- dock-round4-networking-router-switch-ar-360.png: AR 360 — same at 360: card ends above the
  band, 5 lines readable, launchers + footer hint clear of all text, Play clear. Honest trade:
  the stage frame is 66 px shorter — the portrait composition shows its top at rest and scrolls
  INSIDE the bounded frame at authored scale (d18-fit's disclosed per-concept scroll debt rows;
  the law stays green).
- dock-round4-networking-router-switch-en-360.png: EN 360 — mirror of the AR 360 after frame;
  5 lines readable; launchers + hint clear; Play clear; stage scrolls internally, unshrunk svg.
- dock-round4-python-py-loops-ar-390.png: py-loops AR 390 — python's portrait composition
  (for-line, item pill, basket arc) renders inside the shorter frame; narration title + 5 lines
  clear of the launchers; footer hint below the band; Play clear.

## dock-chip after-frames (w7c fix round, Director IM 11:25) — law-green from pushed df469a56

Caption for all 20 frames: at rest the lifted BETA pill band holds NO chip — the
minutes / level / deepwire:// meta strip waits below the fold (mt-[15rem] after the
lesson row), the pill and the tutor FAB float over empty background, the dock and
its progress strips are unobstructed. Every frame was opened and read; every one
matches its caption:
- dock-fc-networking-router-switch-{ar,en}-{390,360}.png — the ORDERS 08:18 defect
  site; the 'Intermediate'/'متوسط' chip is not on the first screen in any of the 4
  (en-360 mirrors the historical overlap evidence — now clean).
- dock-fc-networking-vpn-{ar,en}-{390,360}.png — vpn@s4; DWG NET-15 plate + narration
  clear of the band in all 4.
- dock-fc-networking-packets-{ar,en}-{390,360}.png — packets; NET-05 plate clear, all 4.
- dock-fc-python-py-loops-{ar,en}-{390,360}.png — py-loops portrait composition + LTR
  code island clear, all 4.
- dock-fc-robotics-rb-pid-{ar,en}-{390,360}.png — rb-pid ring scene clear, all 4.
Measured backdrop: law-green.txt (0 failing rows) + after/rows.json (empty row set).

## dock-chip max-sm scoping frames (w7c, Director IM 12:53) — from pushed ff6f4222

Caption: on desktop the meta strip follows the lesson row DIRECTLY (the 15rem empty
band is gone — gapRowToStrip 0px at 1440, AR+EN); on the phone it still opens below
the fold at rest (stripTop 882 > vh 844, the 240px wait intact — the law's phone rows
are byte-identical). All four frames opened and read — dock-chip/scope/VIEWED.md
holds the per-frame reads, scope-measure.json the numbers, law-green-ff6f4222.txt
the 0-row law on the same tree.
