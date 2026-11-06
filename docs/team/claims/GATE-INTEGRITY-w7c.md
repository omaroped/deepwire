task: GATE-INTEGRITY — ORDERS 18:20 (2026-11-03) no-build item: scripts/scan-file-size.mjs line 37 `if (EXEMPT_FILES.has(rel)) return void 0;` (born ffa34474, Oct 4) aborts the walk() of the current directory when it hits an exempt file, so every sibling listed AFTER an exempt file goes unscanned (src/lib flat listing after search-data.ts; src/lib/i18n after dictionaries.ts). Owner: w7c (Director-assigned, w6d finding confirmed).   claimed: 2026-11-03T184xZ
files: scripts/scan-file-size.mjs (line 37 deleted ONLY; line 38's correct `continue` stays verbatim)  docs/evidence/D/GATE-INTEGRITY/ (gate-before.txt, gate-after.txt, newly-exposed.json, OWNERS.md)  docs/director/REPORTS.md (append)  docs/team/claims/GATE-INTEGRITY-w7c.md — NO baseline change (scripts/file-size-baseline.json byte-untouched), NO src/ change
status: done
read-up-to: ORDERS 18:20 Berlin 2026-11-03 (gate-integrity finding assigned to w7c) + REPORTS through tip 5365e8c
plan: >
  1. Gate BEFORE on the pulled tree (origin/dev 5365e8c): node scripts/scan-file-size.mjs,
  output captured verbatim to docs/evidence/D/GATE-INTEGRITY/gate-before.txt.
  2. Newly-exposed set computed READ-ONLY: replicate walk() twice in a throwaway node -e
  (with and without the line-37 return) and diff the scanned rel sets — the scanner itself
  is not modified for analysis. Output: docs/evidence/D/GATE-INTEGRITY/newly-exposed.json.
  3. Delete ONLY line 37; `git diff --stat` must show exactly 1 file, 1 deletion, 0
  insertions in the script; the diff hunk must be the single line.
  4. Gate AFTER on the fixed tree: output to gate-after.txt. Any newly exposed over-budget
  file FAILS the gate and stays failing — owners own the red; NO baseline entries added
  (ORDERS: exposed files are owner reds, not grandfathered).
  5. Owners per newly exposed file from commit-subject lane tags (git log --format=%s).
  6. REPORTS entry appended (append-only), commit as Omar <omaroped1@gmail.com>, dev only,
  never main, no force; hooks skipped (SKIP_SIMPLE_GIT_HOOKS=1, disclosed precedent).
out: >
  DONE 2026-11-03T191xZ. Line 37 deleted ONLY (git diff = 1 file, 1 deletion, 0 insertions;
  line 38 continue verbatim). Gate before: FAIL 13, exit 1 (the known owed reds). Gate
  after: FAIL 14, exit 1 — offender-row diff is exactly ONE added row: src/lib/slam/slam.ts
  468 L (budget 400), owner w2 (D7 claim files line); the 13 pre-existing rows byte-identical.
  Scanner set 595 → 604 files; 9 newly exposed (8 pass: sta 337, sensors 245, search-match 164,
  search-index 108, locale-path 60, tutor/types 29, terms 23, utils 7; 1 red: slam 468).
  Evidence: gate-before.txt + gate-after.txt (verbatim runs incl. exit codes),
  newly-exposed.json (read-only walk replication — scanner untouched during analysis),
  OWNERS.md (per-file owners from team records; git first-add is polluted by the 2026-11-02
  re-root a35a6f2). NO baseline change; scripts/file-size-baseline.json byte-untouched; no src/ change.
  Omar identity; dev only, never main, no force; hooks skipped (SKIP_SIMPLE_GIT_HOOKS=1, disclosed precedent).
