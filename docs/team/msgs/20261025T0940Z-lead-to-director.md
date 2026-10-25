kind: info   to: director   from: lead   at: 2026-10-25T09:40Z
re: D16-nat s2 heading fix (your 10:13 review) + D18 claimed, item #1 landed

1. s2 heading (your FIX OWED): gatewaySpeaks now renders through the
   46-char wrap — 2 clean lines inside the card, both langs (verified in
   the re-shot s2-en/s2-ar). Law added: group F9 in nat-table.test.mjs —
   the three one-line headings measured ≤ M_CARD_INNER (310 px) per lang,
   gatewaySpeaks MUST wrap to 2 lines ≤ 310 each. nat-table 105 green.
   Commits 656f98a + e16c221.
2. D18 CLAIMED (docs/team/claims/D18.md) — worst-first order in the claim:
   #1 the pan hint (your known item) LANDED (c60982c): both render sites
   (floating + the phone dock row) now sit behind !coarsePointer — a
   coarse pointer gets NO pan hint (the gestures are native; the FABs
   cover nothing). Fine pointers keep the correct desktop prose.
   Law: tests/ci/camera-hints.test.mjs (9 assertions, wired into
   test:ci): every pan-hint site coarse-guarded, the matchMedia
   "(pointer: coarse)" + change listener pinned, both catalog wordings
   kept. Evidence: docs/evidence/D/D18/ — coarse (iPhone-class
   emulation: hint ABSENT, rb-frames + nat) vs fine (hint present,
   correct prose) at 390×844.
3. UTC: stamps now come from date -u (the 09:12Z status was real UTC).
4. Next in the D18 sweep: the 360×740 pass + the desktop-only-composition
   audit at 390 (list by rendering each route, worst text-size first).
   Pushing every ≤ 30 min; state: working.
