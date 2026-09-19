#!/usr/bin/env bash
# fetch-report.sh — one-command retrieval of an archived evidence run (S017/S019).
#
# Usage:
#   scripts/fetch-report.sh <name>            # retrieve dir `audit-runs/<name>` from archive/reports
#   scripts/fetch-report.sh --list            # list archived runs
#
# The run is materialized under tests/audit/reports/archive/<name>/ (gitignored tier)
# and its path is printed. Retrieval must be one command or it never happens.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BR="archive/reports"
DEST="$ROOT/tests/audit/reports/archive"

if [ "${1:-}" = "--list" ]; then
  git -C "$ROOT" archive "$BR" README.md | tar -t >/dev/null 2>&1 || true
  git -C "$ROOT" ls-tree -r --name-only "$BR" | cut -d/ -f2 | sort -u | rg -v '^$' | rg -v 'README.md'
  exit 0
fi

NAME="${1:?usage: fetch-report.sh <name> | --list}"
if ! git -C "$ROOT" cat-file -e "$BR:audit-runs/$NAME" 2>/dev/null; then
  echo "✗ no archived run named '$NAME' on $BR" >&2
  echo "  try: scripts/fetch-report.sh --list" >&2
  exit 1
fi
mkdir -p "$DEST"
git -C "$ROOT" archive "$BR" "audit-runs/$NAME" | tar -x -C "$DEST" --strip-components=1
echo "$DEST/$NAME"
