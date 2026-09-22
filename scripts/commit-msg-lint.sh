#!/usr/bin/env bash
# commit-msg lint (EXECUTION-PLAN Q0.6): reject subjects > 72 chars.
# Wire: simple-git-hooks "commit-msg". $1 = path to the commit message file.
set -euo pipefail

# simple-git-hooks may not forward hook args in every version; git always
# stages the message at $GIT_DIR/COMMIT_EDITMSG before commit-msg runs.
MSG_FILE="${1:-.git/COMMIT_EDITMSG}"
subject=$(head -n 1 "$MSG_FILE")

# Skip fixup/squash/revert temp subjects; git rewrites them.
case "$subject" in
  "fixup!"*|"squash!"*|"Revert"*) exit 0 ;;
esac

# Comments (template hints) are stripped by git before this hook runs;
# if the first line is still empty, let git's own empty-message check fire.
[ -z "$subject" ] && exit 0

len=${#subject}
if [ "$len" -gt 72 ]; then
  echo "commit-msg: subject is ${len} chars (max 72) — AGENT-RULES R14.2" >&2
  echo "  subject: ${subject}" >&2
  exit 1
fi
exit 0
