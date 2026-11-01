task: D24-net-strip — Director IM 11:22 (dns s4 closed in my lane per ORDERS 10:37): the next OPEN lane item is FINISH-LINE line 24 (§2 Motion) applied to the networking course — «Changing a step never jump-cuts (DIRECTOR.md §7). A 6-frame strip proves it for each course.»   owner: w3c   claimed: 2026-11-01T1130Z   heartbeat: 2026-11-01T1130Z
files: docs/evidence/D/D24-net-strip/<scene>/ (48 strips) + d24-net-strips.json + VIEWED.md + MD5SUMS  scripts/d24-net-strips.mjs (new, the accepted fl24 harness re-used)  docs/director/REPORTS.md (entries, append-only)  docs/team/claims/D24-net-strip-w3c.md  — src/ ONLY if a strip shows a teleporting highlight (disclosed, law re-run)
status: done
read-up-to: ORDERS 10:34 + 10:37 + 10:20 + 11:38; FINISH-LINE line 24; FL24-w6 claim + VIEWED; REPORTS through w2c4 1245Z; Director IM 11:22
plan: >
  The Director IM 11:22: «For dns, nat and firewall, shoot a 6-frame strip
  per step change (AR+EN, 1440 and 390) into docs/evidence/D/D24-net-strip/.
  Note each frame in VIEWED.md. If a highlight teleports, fix it in the
  scene and keep motion-jumpcut green. Commit and push per scene. Don't
  touch py-modules (w1d's lane).»
  Matrix = EVERY step change of the three scenes (each has 5 steps → 4
  transitions s1→2 … s4→5) × {ar, en} × {1440×900 DPR1, 390×844 DPR2} =
  12 changes × 4 cells = 48 strips × 6 frames = 288 frames.
  Method = w6b's ACCEPTED fl24-step-strips.mjs harness, re-used verbatim
  where possible (scripts/d24-net-strips.mjs): guaranteed PRE-CLICK frame
  1, four DISTINCT mid frames picked nearest 60/150/240/330 ms inside
  ≤ 420 ms (byte + 96×64 stage-crop fingerprint dedup, real-ms labels
  only), SETTLED frame 6; jump-fraction scan recorded per strip
  (informational; the wired motion-jumpcut law is the arbiter and must
  stay PASS). Server = the shared standalone harness (tests/ci/
  standalone-server.mjs) — the production build of the tree being shot;
  the tree is verified CLEAN and equal to the pushed dev tip at shoot
  time and the hash is recorded in the manifest + VIEWED (the 09:18/10:20
  rule: frames prove nothing about a hash they were not shot from).
  Frame reading: every strip read at 100 % against ITS OWN step caption
  (dns-labels / nat-labels / firewall-labels), old state must fade/move,
  nothing pops; a teleporting highlight → fix in the scene, re-run
  motion-jumpcut green, push the fix, re-shoot that scene from the pushed
  hash. py-modules untouched (w1d's lane).
out: >
  DONE 2026-11-01T133xZ, three scene commits (per the IM's «commit and
  push per scene»):
  1. dns 51852be6 — 16/16 strips (s1→2…s4→5 × AR/EN × 1440/390) from
     pushed f5e4034e; 4 HARDCUT flags = the FL2-documented commit-
     straddle (the crossfade ON a delivered frame in each); law PASS.
  2. nat e8f6513e — 8/8 desktop strips from pushed 51852be6, metric
     0.002–0.16 zero flags; the 8 phone cells NOT SHOOTABLE: the D18
     phoneHidden gate hides the next button at 390 (DOM probe +
     gate frames committed, both locales) — the Director's own ORDERS
     10:20 note, w4/w0b lane; a re-shoot with the same driver when the
     gate lifts.
  3. firewall (this commit) — 16/16 strips from pushed e8f6513e (clean
     tree); 6 HARDCUT flags, same single benign shape (the ~100 ms
     commit block ate the low-visibility crossfade frames; the overlap
     ghost ON a frame in each); law PASS on the final tree (12/12 ✓).
  TALLY: 40 strips / 240 frames + 2 gate disclosure frames, every
  strip read at 100 % against its own caption (VIEWED.md, per frame);
  teleports found: 0 — no scene needed a fix, 0 src bytes in this
  task; py-modules untouched; MD5SUMS.txt + d24-net-strips.json
  (hash + distinctVerified per strip) committed.
