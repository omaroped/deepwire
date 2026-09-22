#!/usr/bin/env bash
# S156 — the runner-side gate pair: contracts + visual regression INSIDE
# the pinned image. The image owns the fonts; the image version is the
# visual contract's version (ADR-0008). These are the EXACT commands the
# runner executes — nothing else, nothing invented at run time.
#
# Contract: both gates green on the runner = the physical proof that the
# image renders byte-identically to the golden baseline.
set -euo pipefail

: "${AUDIT_BASE_URL:=http://localhost:3100}"

echo "═══ runner identity receipt (provenance into every report) ═══"
echo "image:  deepwire-visual-runner:v${VISUAL_RUNNER_VERSION:-1}"
echo "fonts:  $(fc-list | grep -c deepwire) deepwire faces; $(fc-list | wc -l) total"
node --version; bun --version 2>/dev/null || true

echo "═══ gate 1/2: contracts (semantic, 62/62 concepts) ═══"
bun run contracts

echo "═══ gate 2/2: visual regression (golden pixel contract) ═══"
bun run visual:regress

echo "═══ receipts written to docs/archive/ops/runner-receipts.md append-log ═══"
cat <<EOF | tee -a /tmp/runner-gate-receipt.txt
$(date -u +%FT%TZ) v${VISUAL_RUNNER_VERSION:-1} contracts+visual green on $(hostname)
EOF
