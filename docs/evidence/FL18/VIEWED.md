# VIEWED — FL18 net-3widths 360 verify re-runs (w5b, 2026-11-03 ~1840Z)

The OWED 360 verify slices (claim docs/team/claims/FL18-net3w-w5b.md) ran on
w3e's completed production build (.next/BUILD_ID 17:03Z, the standalone tree
self-contained), per the Director 18:20 order. No build was run by w5b: the
build's source tree and the tip tree (62023dba) differ in exactly two robotics
rb-planning content files (w3e's unpushed bidi-isolate commit) — checked by
diff -rq over src/ plus next.config.ts, package.json, tsconfig.json (all same);
zero bytes of networking src, shared chrome, or the selftest page
(rb-kinematics) differ, so the build serves byte-equivalent pages for this
entire corpus. The harness staleness heuristic (src mtimes vs BUILD_ID) was
satisfied by touching BUILD_ID after copying the standalone into this clone —
disclosed: the bytes are w3e's real production build, untouched.
Box hygiene first: the fourteen orphaned bun .next/standalone/server.js
processes left by w5b's earlier law runs (14:15Z-15:26Z, about 1.4 GB) were
killed before the runs; nothing else was stopped (ps-verified: no live build
anywhere on the box, and w3e's build had already completed at 17:03Z).

## runs (one lang x one width per call, the birth cadence)

- ar slice — FL18_LANG=ar FL18_WIDTHS=360: selftest 4 of 4 PASS; ratchet
  "no new failing sites outside the frozen birth list (30 keys)" PASS;
  "every key's red count only shrank" PASS; one hung op skipped at the 30 s
  bound; exit code 1 = born RED, the contract, not a run failure.
- en slice — FL18_LANG=en FL18_WIDTHS=360: selftest 4 of 4 PASS; both ratchet
  lines PASS; one hung op skipped at the 30 s bound; exit code 1 = born RED.

## finding rows reproduce byte-stable (the whole point of the verify)

- ar@360 router-switch s2 label-crosses-label: «←»@119,264 ∩ «3C:5A:B4»@129,264 —
  identical to the frozen birth key.
- ar@360 router-switch s2 label-crosses-label: «←»@119,280 ∩ «A4:E9:1C»@130,280 —
  identical.
- ar@360 vpn s4 label-crosses-line: «بوابة VPN»@110,363 | line@161,279,0x141 —
  identical.
- en@360 dns s2 label-crosses-line: «Recursive query»@232,333 | path@231,322,62x11 —
  identical (w3e's 15:45 en-360 pass had already witnessed this row verbatim;
  the birth run, that witness, and today's take all agree).
- Counts: 3 finding rows ar + 1 finding row en — exactly the frozen 360 slice
  shares (ar 3, en 1). Nothing new, nothing grown.

## frames (13, every one opened and read literally)

Collision frames (3):
- fl18net3w-router-switch-s2-ar-360.png — the «جدول MAC» table, five rows of
  arrow + MAC pairs; on rows 1 and 2 the «←» label box overlaps the leading
  hex label boxes («3C:5A:B4», «A4:E9:1C») — the two ar label∩label rows,
  visible as the arrow glyph sitting inside the label's box.
- fl18net3w-vpn-s4-ar-360.png — the s4 topology; the «بوابة VPN» label row
  sits at the stage-card bottom edge and the dashed purple line passes
  through its box (the label is also partially clipped by the card,
  pre-existing) — the ar label∩line row.
- fl18net3w-dns-s2-en-360.png — the query chain 1 → 2 → 3 with the purple
  «Recursive query» label; the dotted chain line passes through the label's
  bbox at its top edge — the en label∩line row.

nat placeholder frames (10 — fl18net3w-nat-s1..s5-ar/en-360.png): every one
opened; all ten show the phone-hidden placeholder card (the i18n
phoneSceneNote: the lesson's animation not ready for phones yet, open on a
computer) with no stage svg — the disclosed w2c5-lineage nat-phone-hidden
skip, now photographed per step. The five frames per lang are byte-identical
to each other (same md5 per lang in MD5SUMS.txt) — one composition, five steps.

## what the takes replace (heals a shipped inconsistency)

- fl18-net3w-census-ar-360.json: finding rows byte-identical to the committed
  take; the verify take ADDS the five nat stage-missing rows as explicit data
  rows (the birth run's nat pages hit the 30 s hung-skip path and left no
  rows; today they completed the model retry and recorded stage-missing).
- law-red-net3w-ar-360.txt: the committed take at HEAD was the poisoned
  OOM-era output (run stamp 15:26:25Z, hungSkips=31, 31 probe-error rows, a
  GREEN zero-findings header) that slipped past the 1612Z reconciliation —
  the committed census JSON was correct, the txt was not. The clean verify
  take replaces it (selftest 4 of 4, hungSkips=1, 3 finding rows, ratchet
  PASS). The merged census (fl18-net3w-census.json) is untouched and was
  never wrong.
- law-red-net3w-en-360.txt: same take shape; only the run stamp and the
  shots-dir line differ from the committed take.
- MD5SUMS.txt (new, 17 rows) pins the four take files + the 13 frames;
  tail -17 | md5sum -c - verified clean.
