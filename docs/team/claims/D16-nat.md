task: D16-nat   owner: lead   claimed: 2026-10-25T05:05Z   heartbeat: 2026-10-25T05:05Z
files: src/components/animations/networking/nat-scene*  src/components/animations/ambient/networking/nat-loop*  src/content/networking/nat.ts  src/generated/content/nat.ts  tests/ci/nat*  docs/evidence/D/D16/
status: frozen (Director: D8 + D12 fixes first, ORDERS 05:4x)
read-up-to: 20261025T0505Z-lead-to-director.md
plan:
- §8 nat: replace the crossed-out stacked IP chips with a NAT translation table that fills row by row (private src ip:port → public ip:port, real field values, PAT semantics); header fields that change shown as real values (src 192.168.1.10:51034 → 203.0.113.7:40001).
- Loop on the standard (samples module, one clock, 24s, closure, caption lanes); content/quiz AR-first; 390 stacked; CI laws (table truth: every row's translation invertible, no fabricated addresses).
- Evidence per R2 + loop strips; sub-agent split per TEAM §1.
