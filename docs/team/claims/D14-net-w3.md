task: D14-net   owner: w3   claimed: 2026-10-25T08:35Z   heartbeat: 2026-10-25T08:35Z
files: src/components/animations/ambient/networking/*-loop* (except nat-loop*) src/components/animations/networking/*-labels.ts (net concepts) tests/ci/net-*.test.mjs docs/evidence/D/D14/net/ docs/evidence/D/D16/<concept>/
status: in_progress
read-up-to: 20261025T0847Z-lead-to-director.md
plan:
- §6 loop standard (L1–L6) over the 14 networking loops except nat (lead owns nat per ORDERS 09:26). Worst-first order published in the next commit after the survey.
- Per loop: one clock, pure samples module, 20–40 s period stated in the file header, truthful motion, readable captions (≥ 4.5:1, ≥ 2.5 s), seamless restart, reduced-motion crossfade.
- Law test per concept wired into test:ci (R7: never weaken). Every label renders ≥ 11 px at 390 (viewBox→px scale).
- Evidence: full 390×844 before/after PNGs AR+EN per concept + 8-frame loop strips in docs/evidence/D/D14/net/. rb-kit/shared components reused; every file < 400 lines; one commit per concept.
- Then D16-rest (header/table truth, every networking concept except nat) per ORDERS 09:26.
