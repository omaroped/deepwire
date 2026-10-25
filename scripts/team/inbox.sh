#!/usr/bin/env bash
# Director → chat control channel over GitHub (TEAM §11b, rule L20).
#
# The Director writes docs/team/control/<role>.md on origin/dev:
#   command: run | stop
#   note: <what to do instead, or why>
#   issued: <UTC time>
# Every chat reads it from GitHub, not from the z.ai Stop button.
#
# Usage (inside the chat's sandbox; role from DW_ROLE or .git/dw-role = lead|w1|...|w5):
#   bash scripts/team/inbox.sh            # check now: print inbox, exit 3 on stop
#   bash scripts/team/inbox.sh --watch &  # background poller, every 5 min
#   bash scripts/team/inbox.sh --gate     # pre-commit hook: blocks commits while stop is ordered
# Without DW_ROLE every mode is a no-op (exit 0), so Omar's and the Director's commits pass.
set -u
MODE="${1:-check}"
cd "$(git rev-parse --show-toplevel)" || exit 0
# The role survives fresh shells via an untracked file: echo w1 > .git/dw-role
ROLE="${DW_ROLE:-$(cat "$(git rev-parse --git-dir)/dw-role" 2>/dev/null)}"
[ -z "$ROLE" ] && exit 0

INBOX="/tmp/dw-inbox-$ROLE.txt"
SEEN="/tmp/dw-inbox-$ROLE.seen"
STOPFLAG="/tmp/dw-STOP-$ROLE"

refresh() {
  if ! git fetch -q origin dev 2>/tmp/dw-inbox-fetch.err; then
    echo "inbox: git fetch failed — $(head -1 /tmp/dw-inbox-fetch.err)" >&2
  fi
  local ctl cmd note issued
  ctl="$(git show "origin/dev:docs/team/control/$ROLE.md" 2>/dev/null)"
  cmd="$(printf '%s\n' "$ctl" | sed -n 's/^command:[[:space:]]*//p' | head -1)"
  note="$(printf '%s\n' "$ctl" | sed -n 's/^note:[[:space:]]*//p' | head -1)"
  issued="$(printf '%s\n' "$ctl" | sed -n 's/^issued:[[:space:]]*//p' | head -1)"
  [ -z "$cmd" ] && cmd="run"
  if [ "$cmd" = "stop" ]; then touch "$STOPFLAG"; else rm -f "$STOPFLAG"; fi

  # ORDERS headers that name this role and were not shown before.
  local heads new
  heads="$(git show origin/dev:docs/director/ORDERS.md 2>/dev/null | grep -E '^## ' | grep -iwE "$ROLE|all" | head -5)"
  if [ -f "$SEEN" ]; then
    new="$(printf '%s\n' "$heads" | grep -vxF -f "$SEEN" || true)"
  else
    new="$heads"
  fi
  {
    echo "inbox for $ROLE @ $(date -u +%H:%MZ) — origin/dev $(git rev-parse --short origin/dev)"
    echo "command: $cmd   issued: ${issued:-—}"
    [ -n "$note" ] && echo "note: $note"
    if [ -n "$new" ]; then echo "NEW ORDERS naming you (read them now):"; printf '%s\n' "$new"; fi
  } >"$INBOX"
  printf '%s\n' "$heads" >"$SEEN.next"
  [ "$cmd" = "stop" ] && return 3
  return 0
}

case "$MODE" in
  --watch)
    while true; do refresh; sleep 300; done
    ;;
  --gate)
    # L8/L22: a chat sandbox that lost its git identity commits as z@container, which Vercel Hobby rejects.
    if [ "$(git config user.email)" != "omaroped1@gmail.com" ]; then
      echo "BLOCKED: author is '$(git config user.email)'. Run: git config user.name Omar && git config user.email omaroped1@gmail.com" >&2
      exit 4
    fi
    # Uses the poller's flag when it is fresh, else checks GitHub now.
    if [ ! -f "$INBOX" ] || [ -n "$(find "$INBOX" -mmin +6 2>/dev/null)" ]; then refresh; fi
    if [ -f "$STOPFLAG" ]; then
      cat "$INBOX" >&2
      echo "BLOCKED: the Director ordered $ROLE to STOP (docs/team/control/$ROLE.md)." >&2
      echo "Commit only docs/team/status/$ROLE.md with state: stopping (git commit --no-verify is NOT allowed), push wip/$ROLE, then end your reply." >&2
      git diff --cached --name-only | grep -qvx "docs/team/status/$ROLE.md" && exit 3
    fi
    exit 0
    ;;
  *)
    refresh; rc=$?
    cat "$INBOX"
    [ -f "$SEEN.next" ] && mv "$SEEN.next" "$SEEN"
    exit $rc
    ;;
esac
