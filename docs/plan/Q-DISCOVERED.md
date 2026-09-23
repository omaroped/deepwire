# DeepWire عربي — Q-Discovered Findings

> Structural problems and defects found while executing the Q-track that do not
> belong to the current task. Log per EXECUTION-PLAN §7: stop, write it up, propose
> a task, continue. This doubles as the carried-debt table for the Q-track.
> Format: id · severity (P0/P1/P2) · finding · proposed task · status.

| ID | Severity | Finding | Proposed task | Status |
|---|---|---|---|---|
| D-Q001 | P2 | Q0.5 archived 8 frozen groups → docs/ top level is 24 entries, not ≤ 15. The remaining 9 overage are generator/CI write targets (motion-map/, motion-quality/, sme-review/, checklists/, perf/, counts.json, STATUS.generated.md, COVERAGE.md, drones-concepts.md) — moving each requires editing the gate/script that writes it (R0.4 risk mid-Q0). | Bundle the consolidation into Q2.8 (CI visual-truth rewiring) when those scripts are touched anyway; each moves with its script path update. | OPEN |
| D-Q002 | P2 | AUDIT_TOKEN gating (S231 pattern, applied to /glyph-ruler in Q1.8) did not engage under the sandbox's `bun .next/standalone/server.js` — /audit behaves identically (pre-existing). Env present in /proc, check present in compiled chunk; suspected bun-vs-Node standalone worker env quirk. CI/dev run with AUDIT_TOKEN unset (routes open by design). | Verify on Node runtime (Vercel prod or CI with AUDIT_TOKEN set + node server.js); until then treat token gating as Vercel-layer behavior. | OPEN |
