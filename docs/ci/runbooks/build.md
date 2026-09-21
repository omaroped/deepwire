# Runbook — build

Read the LAST failing log line before anything else — build failures name their file.

Reproduce locally with `bash scripts/ci-local.sh build` (same node, same bun).

If lint/typecheck passed but build failed, suspect SWC codegen — run `bun scripts/scan-swc-temps.mjs`.


Owner: platform owner · Expected duration: build ≈ 90 s + smoke · Escalation: a prod-only crash that survives a clean rebuild is a P1 (record the class).
