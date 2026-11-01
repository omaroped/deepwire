task: py-modules line budget (ORDERS 12:26 "py-modules line budget (405/400 desktop, 418/400 mobile) → w1d"; lane w1d → w1f → w1g, this chat) — get py-modules-scene.tsx and py-modules-scene-mobile.tsx under the 400-line budget by extracting sub-components into new files (the W6-P6.1 barrel pattern, the py-dicts/py-lists/py-sets/py-tuples precedent). Never raise the budget, never loosen the gate, never squeeze lines.
  owner: w1i (takeover: w1g died → w1h 0b2ac649 died ~19:40 mid-census, NOTHING pushed; ORDERS 18:35 recreation chain)   claimed: 2026-11-01T1725Z   heartbeat: 2026-11-01T1941Z
files: src/components/animations/python/py-modules-scene.tsx · py-modules-scene-mobile.tsx ·
  py-modules-scene-parts.tsx (NEW) · py-modules-scene-mobile-parts.tsx (NEW) ·
  docs/evidence/D/D15-line/py-modules/ (re-shot after frames + VIEWED.md round 2) ·
  docs/director/REPORTS.md (ONE appended entry) · this claim. Nothing else — the gate
  scripts, the baseline JSON, the law tests and every other lane's over-budget file
  (concept-overlay, shared, ports-scene, …) untouched.
basis:
- ORDERS 12:26: the split is this lane's first task, "before anything else in your lane".
- scan-file-size.mjs on tip 06a09276: 15 offenders; the two py-modules files are this
  lane's (406 and 419 by the gate's count). The other 13 belong to other lanes — not mine.
- The gate itself names the fix: "split the file (barrel pattern, see W6-P6.1)".
- The scene's own law (py-modules-scene-phone.test.mjs §E) asserts both files ≤ 400.
claim check (nobody else holds it): docs/team/claims/ has no py-modules split claim;
  w1b's D15-codeline round (79ac2390) is closed; w1f never pushed (ORDERS 14:40 owes).
plan:
1. Desktop: move StepFileToModule + StepImport verbatim into py-modules-scene-parts.tsx
   (one importer: py-modules-scene.tsx); the D15-skip comment rides along.
2. Mobile: move the shared phone primitives + StepFromImport + StepPackages verbatim
   into py-modules-scene-mobile-parts.tsx (one importer: py-modules-scene-mobile.tsx);
   s4 (StepMainGuard) STAYS in py-modules-scene-mobile.tsx — the R7 flap law pins its
   `<motion.g initial={{ scaleX: 1 … MFlap` match to that file's source.
3. Gates: node scripts/scan-file-size.mjs (the two py-modules rows gone), bun
   tests/ci/py-modules-scene-phone.test.mjs, py-modules-loop, py-step-panel, then full
   test:ci. No baseline edit, no law edit, code moved verbatim.
4. Re-shoot py-modules AR+EN × 1440/390, all 5 steps, after the split; each frame read
   against its caption + code line; VIEWED.md round 2; ONE REPORTS entry; push.
5. Then (next turn) the w1 lane continues: D15 code-line census (FINISH-LINE §1 line 20),
   per docs/team/claims/D15-codeline-w1b.md.

### w1i takeover — 2026-11-01T1941Z
- Sandbox was blank of the repo (fresh container); /home/user_skills survived. Restored git
  creds from /home/user_skills/.deepwire/git-credentials, cloned omaroped/deepwire (the
  D15-codeline-w1b note's 404 reconciliation holds), dev checked out, Omar identity set.
- w1h pushed nothing (verified: no w1h-tagged commit on origin/dev); plan above executes
  as written. Round-2 evidence lands in after-r2/ beside w1b's round-1 after/ (append-only
  pixels); VIEWED.md gets a round-2 section, no round-1 line touched.

status: DONE-ACCEPTED (Director IM 21:40: "py-modules split e00ecebd ACCEPTED"). Lane moved to the D15 phone rounds per D15-codeline-w1b.md — heartbeat there.
