#!/usr/bin/env bash
# scripts/doctor.sh — preflight doctor for the DeepWire sandbox (Wave 1 / W1-c).
#
# WHY: session sandbox resets wipe parts of ~/.cache/ms-playwright while the
# pinned playwright version wants a different chromium build (this exactly
# broke gates:commit twice: chromium_headless_shell-1234 missing while
# 1200/1243 were cached). Run this BEFORE any gate/dev session:
#
#   bash scripts/doctor.sh          # or ./scripts/doctor.sh
#
# Checks (PASS/FAIL lines, exit non-zero on any FAIL):
#   1. bun available
#   2. node available
#   3. playwright required chromium + chromium-headless-shell revisions
#      (from node_modules/playwright-core/browsers.json) present in the
#      browser cache; if missing → runs `npx playwright install chromium`
#      and re-verifies
#   4. dev.log / server.log sizes (FAIL above 10 MB; absent = clean)
#
# Intentionally NOT wired into package.json — master decides the entry point.
set -u
cd "$(dirname "$0")/.." || exit 1

FAIL=0

pass() { printf 'PASS  %s\n' "$1"; }
fail() { printf 'FAIL  %s\n' "$1"; FAIL=1; }

# --- 1. toolchain -----------------------------------------------------------
if command -v bun >/dev/null 2>&1; then
  pass "bun available ($(bun --version))"
else
  fail "bun not found on PATH"
fi

if command -v node >/dev/null 2>&1; then
  pass "node available ($(node --version))"
else
  fail "node not found on PATH"
fi

# --- 2. playwright browser cache vs pinned revision --------------------------
CACHE_DIR="${PLAYWRIGHT_BROWSERS_PATH:-$HOME/.cache/ms-playwright}"
BROWSERS_JSON="node_modules/playwright-core/browsers.json"

if [ ! -f "$BROWSERS_JSON" ]; then
  fail "playwright-core not installed ($BROWSERS_JSON missing) — run: bun install"
else
  # Read the pinned revisions with node (already a required tool).
  # A missing $CACHE_DIR is handled by the check below (both dirs "missing" → install).
  REVS="$(node -e '
    const j = require("./" + process.argv[1]);
    const rev = (n) => { const b = j.browsers.find((x) => x.name === n); if (!b) process.exit(3); process.stdout.write(String(b.revision) + "\n"); };
    rev("chromium"); rev("chromium-headless-shell");
  ' "$BROWSERS_JSON" 2>/dev/null)"
  if [ -z "$REVS" ]; then
    fail "could not parse pinned chromium revisions from $BROWSERS_JSON"
  else
    CHROMIUM_REV="$(printf '%s\n' "$REVS" | sed -n 1p)"
    SHELL_REV="$(printf '%s\n' "$REVS" | sed -n 2p)"
    pass "pinned playwright chromium build: $CHROMIUM_REV (headless shell: $SHELL_REV)"
    MISSING=""
    for pair in "chromium:$CHROMIUM_REV" "chromium_headless_shell:$SHELL_REV"; do
      name="${pair%%:*}"; rev="${pair##*:}"
      [ -d "$CACHE_DIR/$name-$rev" ] || MISSING="$MISSING $name-$rev"
    done
    if [ -n "$MISSING" ]; then
      echo "NOTE  browser cache missing:$MISSING — running: npx playwright install chromium"
      if npx playwright install chromium &&
        [ -d "$CACHE_DIR/chromium-$CHROMIUM_REV" ] &&
        [ -d "$CACHE_DIR/chromium_headless_shell-$SHELL_REV" ]; then
        pass "playwright chromium installed + verified ($CHROMIUM_REV)"
      else
        fail "install did not produce chromium-$CHROMIUM_REV + chromium_headless_shell-$SHELL_REV in $CACHE_DIR (offline? run it manually)"
      fi
    else
      pass "browser cache matches pinned build (chromium-$CHROMIUM_REV + headless shell present)"
    fi
  fi
fi

# --- 3. log sizes -------------------------------------------------------------
LOG_LIMIT=$((10 * 1024 * 1024)) # 10 MB
for log in dev.log server.log; do
  if [ ! -f "$log" ]; then
    pass "$log absent (clean)"
  else
    size="$(wc -c <"$log" | tr -d '[:space:]')"
    if [ "$size" -gt "$LOG_LIMIT" ]; then
      fail "$log is $((size / 1024 / 1024)) MB (> 10 MB) — truncate or rotate before committing/running gates"
    else
      pass "$log size OK ($((size / 1024)) KB ≤ 10 MB)"
    fi
  fi
done

# --- verdict -------------------------------------------------------------------
if [ "$FAIL" -eq 0 ]; then
  echo "doctor: ALL CHECKS PASSED"
  exit 0
fi
echo "doctor: FAILURES PRESENT — fix the FAIL lines above before running gates"
exit 1
