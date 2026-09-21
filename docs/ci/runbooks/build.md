# Runbook — build

Read the LAST failing log line before anything else — build failures name their file.

Reproduce locally with `bash scripts/ci-local.sh build` (same node, same bun).

If lint/typecheck passed but build failed, suspect SWC codegen — run `bun scripts/scan-swc-temps.mjs`.
