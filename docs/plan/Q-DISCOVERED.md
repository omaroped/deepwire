# DeepWire عربي — Q-Discovered Findings

> Structural problems and defects found while executing the Q-track that do not
> belong to the current task. Log per EXECUTION-PLAN §7: stop, write it up, propose
> a task, continue. This doubles as the carried-debt table for the Q-track.
> Format: id · severity (P0/P1/P2) · finding · proposed task · status.

| ID | Severity | Finding | Proposed task | Status |
|---|---|---|---|---|
| D-Q001 | P2 | Q0.5 archived 8 frozen groups → docs/ top level is 24 entries, not ≤ 15. The remaining 9 overage are generator/CI write targets (motion-map/, motion-quality/, sme-review/, checklists/, perf/, counts.json, STATUS.generated.md, COVERAGE.md, drones-concepts.md) — moving each requires editing the gate/script that writes it (R0.4 risk mid-Q0). | Bundle the consolidation into Q2.8 (CI visual-truth rewiring) when those scripts are touched anyway; each moves with its script path update. | OPEN |
| D-Q002 | P2 | AUDIT_TOKEN gating (S231 pattern, applied to /glyph-ruler in Q1.8) did not engage under the sandbox's `bun .next/standalone/server.js` — /audit behaves identically (pre-existing). Env present in /proc, check present in compiled chunk; suspected bun-vs-Node standalone worker env quirk. CI/dev run with AUDIT_TOKEN unset (routes open by design). | Verify on Node runtime (Vercel prod or CI with AUDIT_TOKEN set + node server.js); until then treat token gating as Vercel-layer behavior. | OPEN |
| D-Q003 | P1 (NEEDS-OMAR) | Transcript-derived claim "fixed-wing aircraft stayed aloft 60 to 80 hours on a Tattu 22000 mAh 6S (~3.6 kg) battery" shipped in 5 content files (dr-battery, dr-brushless, dr-flight-time, dr-types, dr-four-forces — AR+EN). A battery-only endurance of 60–80 h is implausible (auto-transcript likely said ساعة/minutes). Agent action: claim neutralized to "ساعات طويلة / many hours" (no new number invented) in all 10 strings; schema kept at exactly 3 facts. Question for Omar: (A) source meant minutes → restore "60–80 دقيقة/minutes"; (B) source meant a refuel/rotation record → restore hours with a citation; (C) keep neutral wording (recommended). Source lines: dr-battery.ts:31/57 (pre-edit). | Omar answers A/B/C (or provides the source page/timestamp); then SME re-check via Q7.8 plausibility gate | OPEN |
