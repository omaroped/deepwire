task: FL1-box2 — FINISH-LINE §1 box 2: no label crosses a line or another label at 1440/390/360 (bbox ∩ polyline = ∅)   owner: w2   claimed: 2026-10-31T2300Z Berlin (2200Z)   heartbeat: —
files: tests/ci/scene-label-crossing.test.mjs (new)  src/components/animations/networking/* (fixes, concept by concept)  docs/evidence/D/FL1-box2/  docs/director/REPORTS.md (entry)  docs/team/claims/FL1-box2-w2.md  docs/team/status/w2.md  package.json (test:ci — one appended item, final commit only)
status: in_progress — law written + detector selftest 8/8; birth census running
read-up-to: dev @ 76412b6 (ORDERS Oct 31 22:35 newest)

assigned: ORDERS Oct 31 22:35 (trace 1a193e13f6d5ca6d) — "git pull --rebase origin dev, then FINISH-LINE §1 box 2: no label crosses a line or another label at 1440/390/360 (bbox ∩ polyline = ∅). Write the law first (red), fix the net concepts in your lane, add before/after PNGs AR+EN, VIEWED.md, REPORTS entry. Push after every fix. Don't touch other lanes."

scope guard (own paths only):
- The law measures the 15 networking concepts of the generated manifest (the course auto-picked-up rule): w2's 13 (dhcp dns firewall http-https ip-address mac-address osi packets ports router-switch subnetting tls vpn) + nat (lead's D16-nat lane — DEBT row if it fires) + tcp-udp (w5's slice — DEBT row if it fires). Robotics/python box-2 work is their lanes' — declared follow-up, NOT silent (the net-truth box-3 precedent).
- Scene files of the fixed concepts only; never stage.tsx/BlueprintFrame (shared chrome — if chrome fires, it goes to the Director as a heads-up, not a w2 edit).
- One concept per commit, push after each; before/after PNGs AR+EN at the failing widths; VIEWED.md one line per frame; MD5SUMS.

law design (tests/ci/scene-label-crossing.test.mjs):
- BROWSER law (the D21/a11y-chrome house pattern: standalone build + chromium, env-skip without it): rendered truth, not a metric model. The source-based scene-overlap gate (w4, P0) cannot see polylines — this law is the missing half.
- LINE check: every label ink box vs every OPEN STROKE (path/line/polyline/polygon, computed fill none, stroke paints), sampled ≈ every 2.5 screen px through the live CTM; fail = stroke pierces the ink box + half-stroke + 0.75 px cap pad (touching counts — the vpn s4 pill precedent). Filled shapes stay w4's domain (boxes); markers/arrow-heads are filled → excluded, the stroke they sit on is checked.
- LABEL check: ink box vs ink box, > 0.5 px both axes.
- INK model: getBBox on text is the FONT CELL (ascent..descent); normal leading overlaps cells with zero ink contact (dhcp s3 stack: 39 u pitch, ~5 u cell overlap, ~15 u clear ink) and descender-less chrome strings leave dead descent the frame may legally pass through (the DWG title-block tag vs the inner corner bracket — cell-model false positive, verified clean at 100 % ink). The law trims the cell box 18 % of font-size top and bottom (the house stack's cell-to-ink margin) and measures ink. Horizontal trim: none.
- DETERMINISM: global pause seeded ON (D21 SEED shape), steps walked via the transport's own «الخطوة التالية»/"Next step", every step measured twice 600 ms apart, red only if pierced in BOTH; D18 effective-opacity walk + at-rest filter.
- SELFTEST (red-first proof, the net-truth pattern): authored fixture — CROSSER over a 400 u path fires; EDGE-CROSS poking a polygon edge fires; INSIDE-OK inside the perimeter stays silent; NEIGHBOR stays silent; OVERLAP-A ∩ OVERLAP-B fires; the 22 u-pitch STACKED pair (cell overlap, ink clear) stays silent. 8/8 green on the fixture page.

plan:
1. law + selftest — DONE locally; birth census (15 concepts × 1440/390/360 × AR+EN × every step) running; catalog freezes into FL1_RED next commit (counts only shrink; D18 pattern).
2. fix concept by concept, worst-first, one commit each, before/after PNGs AR+EN at the failing widths, VIEWED + MD5SUMS per concept.
3. nat/tcp-udp rows (if any) → DEBT rows with owner refs; my 13 must reach 0.
4. final commit: law wired into test:ci (one appended item, L19 grep-verify), REPORTS entry, status update.

heartbeats:
- 2200Z: claim written; workspace rebuilt after the container reset (fresh clone 76412b6, identity Omar, dev = origin/dev); standalone build green; playwright chromium installed; law selftest 8/8; dhcp pilot: 30 cell-model rows → 0 under the ink model (two false-positive classes documented above); full birth census launched.
