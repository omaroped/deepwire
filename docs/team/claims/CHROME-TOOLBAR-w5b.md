---
task: CHROME-TOOLBAR — Director IM 20:00 (2026-11-04), the concept-overlay/player-chrome lane: the player toolbar's ⤢ fullscreen button is cut at the right edge in AR @360 (w5c's FL63-ACT frames, likely every concept). Law row: every toolbar button's rect ⊂ the viewport at 360/390 AR+EN on 3 sample concepts; born red → fix the chrome layout (no shrink below the 44 px tap target) → green; frames before/after opened literally; wire as a pure tail append.   owner: w5b   claimed: 2026-11-03T2030Z   heartbeat: 2026-11-03T2030Z
files: tests/ci/chrome-toolbar-bounds.test.mjs (new law) · src/components/concept/terminal-frame.tsx (the chrome fix) · docs/evidence/D/CHROME-TOOLBAR/ (census takes + law txts + before/after/birth-shots frames + shooter + VIEWED.md) · package.json (ONLY the tail append) · docs/director/REPORTS.md (top entry) · this claim
status: done — born RED 40f94f28 (6 rows one class, 3/3 concepts at ar@360, take2 byte-identical, frames BEFORE opened literal) · fix+GREEN+wiring this commit (0 rows, frames AFTER opened literal, numstat 1/1)
read-up-to: Director IM 20:00 (3c98b378 + 27b4c94f ACCEPTED, ORDERS 19:20)
plan: >
  Done as ordered in one arc. The law row's precise geometry: rect ⊂
  viewport AND ⊂ every overflow-clipping ancestor's box (the card edge
  sits 17 px inside the 360 viewport — a viewport-only law is GREEN on
  the live defect). Detector is this lane's own (chrome rows, not the
  SVG label probe) with the fixed-subtree escape rule; selftest injects
  both fault classes. The fix: below sm the decorative traffic dots
  yield + gap tightens one step — no button below 44 px, sm+
  byte-identical, the freed slack heals the crushed Globe URL pill.
out: born RED 40f94f28 · fix + GREEN + tail-append wire + REPORTS + claim this commit · adjacent: fl88-rtl-pills 0 FAILURES on the fixed tree; fl88-rtl-arrows-stepper died twice to box OOM (dmesg global_oom) at 3 page-load steps with zero geometry failures — disclosed, not claimed as regression
