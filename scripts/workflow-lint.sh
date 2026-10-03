#!/usr/bin/env bash
# S141 — the two workflow lints, one entry point.
#
#   1. workflow-security-lint.mjs — the pull_request_target / unpinned-action
#      / write-all / pipe-to-shell / undeclared-permissions danger classes.
#      Pure Node, zero network, always fatal on findings.
#   2. actionlint — workflow SYNTAX + the actionlint rule set, provisioned
#      at a pinned, checksum-verified version (scripts/install-actionlint.sh).
#
# Local default is lazy on the ACTIONLINT DOWNLOAD only (a flaky network must
# not break an offline gates run) — never lazy on findings. CI passes --ci:
# provisioning failure is fatal. Findings are fatal in both modes.
set -euo pipefail
cd "$(dirname "$0")/.."

MODE="${1:-local}"

node scripts/workflow-security-lint.mjs
node scripts/cache-policy-lint.mjs

if ! bash scripts/install-actionlint.sh $([ "$MODE" = "--ci" ] && echo "" || echo "--lazy"); then
    echo "[workflow-lint] FATAL: actionlint provisioning failed" >&2
    exit 1
fi

if [ "$MODE" != "--ci" ] && [ ! -x .tools/bin/actionlint ]; then
    # lazy local mode: the documented contract is that a flaky network
    # must not break an offline gates run — the two node lints above run
    # fatal-on-findings; actionlint syntax runs in CI with --ci.
    echo "[workflow-lint] SKIP: actionlint binary unavailable offline (CI runs it via --ci)"
    exit 0
fi

.tools/bin/actionlint .github/workflows/*.yml
echo "[workflow-lint] actionlint: clean"
