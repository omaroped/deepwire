task: FL47-w4d — FINISH-LINE §5 last box: "Arabic reads right to left everywhere:
arrows, steppers and progress bars too" — the D18-rtl L3 in-scene ratchet growth
published in the tcp-udp claim note and GAPS §5.4: vpn, firewall, http-https
  owner: w4d   claimed: 2026-11-01T1314Z   heartbeat: 2026-11-01T1314Z
lane: w4 → w4c → w4d (FL33 accepted 13:17; ORDERS 12:21 + 13:17 "Next: FL47")
files: tests/ci/rtl-arrows.test.mjs (RTL_SCENE_PINS grow-only — 3 entries ADDED, none
  removed, no threshold touched)  src/components/animations/networking/
  {vpn,firewall,http-https}-scene-mobile-steps-ar.tsx (NEW AR mirror variants, the
  dhcp/ports/tcp-udp precedent)  {vpn,firewall,http-https}-scene-mobile.tsx (switcher
  wiring per lang, the tcp-udp switcher shape)  {vpn,firewall,http-https}-labels.ts
  (lang key rides the labels tree, the tcp-udp-labels precedent)  docs/evidence/D/D18-rtl/
  (law-red/green-rtl-*.txt logs, vpn/ firewall/ http-https/ before+after PNG frames,
  VIEWED.md, MD5SUMS)  docs/director/REPORTS.md (ONE entry, appended at the top)
  docs/team/claims/FL47-w4d.md. Nothing else — EN steps files byte-untouched, desktop
  scenes untouched, package.json untouched (rtl-arrows is already wired in test:ci; the
  ratchet grows inside the same law file).
basis:
- ORDERS 13:17: "w4c edca31d9 — ACCEPTED … Next: FL47." The 12:21 roster note hands
  w4's lane to w4c; w4c's chat died after FL33; this is w4d (replaces w4c a84cd511).
- FINISH-LINE §5 line 47 (the box) + GAPS §5.4 (PARTIAL: "In-scene composition (L3)
  is pinned for dhcp and ports only" + the tcp-udp extension landed by w0b) — the box
  closes by growing the grow-only pin list to the published next set.
- The tcp-udp VIEWED.md publishes this exact round: "Next ratchet growth (published,
  one per commit): vpn (جهازكم 61 vs بوابة 329), firewall (طلب خارج left-flowing),
  http-https verb table (LTR column order)."
claim check (nobody else holds it):
- grep docs/team/claims/*.md + docs/director/REPORTS.md for "FL47|rtl-arrows|D18-rtl":
  FL33-w4c.md's "Next in lane: FL47 RTL controls" is the handoff to this claim; w0/w0b
  own the landed dhcp/ports/tcp-udp pins (closed rounds, listed in their claims); no
  in-flight rtl claim.
plan (one concept per commit, each born RED first):
1. vpn — pins startRightOfEnd:جهازكم|خادم داخلي@1 and startRightOfEnd:جهازكم|بوابة
   VPN@3 land → law run RED (device labels sit LEFT — the LTR start side) → before
   frames AR+EN × 1440/390/360 (+ s3 AR phone crops) → AR mirror variant (café zone
   right, company left; learner's device on the RTL start side) → law GREEN → after
   frames → VIEWED + MD5SUMS → commit.
2. firewall — pin startRightOfEnd:الشبكة الداخلية|الإنترنت@1 → RED → before → AR
   mirror (internal net right, internet left, طلب خارج flows right→left) → GREEN →
   after → VIEWED + MD5SUMS → commit.
3. http-https — pins startRightOfEnd:المتصفح|الخادم@1, startRightOfEnd:GET|POST@3,
   startRightOfEnd:200|301@4 → RED → before → AR mirror (browser right / server left;
   the verb + status 2×2 grids read RTL: first card of each row top-RIGHT; card
   internals mirror, Latin verb/path/code tokens stay LTR islands) → GREEN → after →
   VIEWED + MD5SUMS → commit.
4. Claim completed + ONE REPORTS entry (real UTC stamp); pull --rebase before each
   push; dev only, never main, no force; gates: typecheck + lint + the law's final
   all-green run; no gate weakened (the pins only ADD checks; test:ci wiring is
   pre-existing and byte-untouched).
