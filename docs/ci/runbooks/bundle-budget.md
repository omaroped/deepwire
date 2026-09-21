# Runbook — bundle-budget

The comment carries the delta — a jump >2 KB without a feature is a dependency leak (inspect the chunk table).

Reproduce: `bun scripts/bundle-delta.mjs` against :3100, then `bun scripts/dissect-initial-js.mjs`.

Threshold law: warn 190 / fail 200 — raising either is a main-branch decision with a commit-message rationale.


Owner: platform owner · Expected duration: < 1 min · Escalation: a REAL regression needs a lazy-registry fix or an explicit main-branch budget decision — never a silent threshold raise.
