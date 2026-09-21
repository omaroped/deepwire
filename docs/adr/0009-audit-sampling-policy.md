# ADR-0009 — Audit sampling policy: what a PR proves, what a night proves

- Status: ACCEPTED (mechanism live: S148 mapper, S149 outputs, S151 strategy, S163 visual slice)
- Date: 2026-09-22
- Context step: S166, with S148–S153 as the physical machinery

## Decision

| surface | what runs | why |
|---|---|---|
| PR (targeted) | 100% of affected concepts + a 12.5% stratified sample of the remainder (seeded by PR number, largest-remainder quotas per module) | fast, honest, every module gets eyes |
| PR (shared surface) | FULL catalog — a toolkit/player/audit-machinery change re-proves everything | the escalation law (S148) |
| nightly + main | 100% — all 8,928 states + labs + contracts + census | "all states proven" lives HERE, never on a PR |
| PR visual | affected slice of the golden wall (S163) | <5 min feedback, nightly owns the rest |

## The arithmetic (why these numbers detect what they claim to)

- Catalog: 62 concepts × ≈144 states ≈ 8,928 (loop periods vary; exact per
  concept via state-math).
- **Detection latency ≤ 24 h:** any defect that survives a PR's targeted
  run is re-exposed by the next nightly (cron 02:17, off the hour on
  purpose) — worst case one day between introduction and detection, and
  the nightly's issue machinery (S152) makes detection LOUD.
- **PR savings ≈ 90%:** a typical content PR touches 1–2 concepts → its
  run is ≈9 concepts (2 changed + 8 sample − overlap) ≈ 1,300 states
  against 8,928 — ≈85–90% of the per-PR cost avoided, while the sampled
  remainder keeps every module under observation.
- **Accepted risk, one sentence:** a defect in an UNCHANGED, UN-SAMPLED
  concept could exist for up to 24 h before the nightly exposes it —
  accepted because no commit can reach main without the nightly re-proving
  the full catalog within that window.

## Governance

- The sample seed (`pr<number>:<conceptId>` → sha256) is recorded in every
  strategy output and PR comment — reproducible years later.
- A slice above the S149 cap (24 concepts) is annotated SAMPLED so no PR
  report can masquerade as the full proof.
- Changing these numbers = changing this ADR (and re-proving S148–S151).
