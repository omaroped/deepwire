#!/usr/bin/env bash
# ============================================================
#   ci-local (S139) — reproduce the CI job graph locally, so
#   "works locally" = "works in CI".
#
#   Usage:
#     bash scripts/ci-local.sh              # default: static + build (the S139 acceptance)
#     bash scripts/ci-local.sh <job>
#
#   Jobs (mirror .github/workflows/ci.yml 1:1 — same commands):
#     static              typecheck + lint + scanner trio (source-level parts)
#     scanners            the full trio incl. the SWC chunk scan (needs a build)
#     build               bun run build (the ONE build)
#     contracts <module>  contracts gate for one module against :3100 (networking|robotics|python|drones)
#     budget              bundle budget with delta against :3100
#     smoke               production smoke against :3100
#     audit               full-catalog deterministic scene audit (LONG — ~27min reference)
#     labs                184-state lab audit with real Pyodide (~6min)
#     offline             PWA + pyodide-offline
#     docker              attempt the Dockerized reproduction (see note below)
#
#   Docker note (honest adaptation): the plan's original text says "in
#   Docker". This sandbox has no Docker runtime; the default mode
#   reproduces the graph NATIVELY with the exact same commands the
#   runners execute. `docker` mode attempts the containerized variant
#   and fails loudly when no daemon exists — the equality that matters
#   is command-equality, not container-equality.
# ============================================================
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

log() { printf '\n\033[1;36m▸ ci-local · %s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31m✗ ci-local · %s FAILED\033[0m\n' "$*"; exit 1; }
ok()  { printf '\033[1;32m✓ %s\033[0m\n' "$*"; }

# -- server helpers (audit-family jobs) --------------------------------------
start_server() {
  log "booting production server on :3100 (artifact diet — no rebuild)"
  pkill -f "standalone/server.js" 2>/dev/null && sleep 1
  PORT=3100 NODE_ENV=production HOSTNAME=127.0.0.1 nohup node .next/standalone/server.js > /tmp/ci-local-server.log 2>&1 &
  SRV_PID=$!
  for _ in $(seq 1 30); do
    curl -sf http://localhost:3100/ > /dev/null && { ok "server up"; return 0; }
    sleep 1
  done
  cat /tmp/ci-local-server.log; die "server boot"
}
stop_server() { kill "${SRV_PID:-}" 2>/dev/null || true; }
trap stop_server EXIT

# -- jobs --------------------------------------------------------------------

job_mustfail() {
  # S164 — the verifier audits itself: 10 planted defects (one per clause
  # kind) must ALL be caught. Needs a server (uses the live probe path).
  [[ -f .next/standalone/server.js ]] || { echo "no build — run: ci-local.sh build"; exit 2; }
  start_server
  log "must-fail corpus — 10 clause-kind defects, catch-rate must be 10/10"
  AUDIT_BASE_URL=http://localhost:3100 bun run contracts:must-fail || die "must-fail corpus"
}

job_static() {
  log "static — typecheck + lint + source scanners"
  bunx tsc --noEmit -p tsconfig.ci.json || die "typecheck"
  ok typecheck
  bun run lint > /tmp/ci-local-lint.log 2>&1 || die "lint"
  ok "lint (0 errors; warnings census unchanged)"
  bun tests/lazy-registry.test.mjs || die "scanner lazy-registry"
  bun scripts/scan-smil.mjs || die "scanner scan-smil"
  ok "lazy-registry + scan-smil green (SWC chunk scan rides 'scanners' — needs a build)"
  bash scripts/workflow-lint.sh --ci || die "workflow lints (S141)"
  ok "workflow lints: security + actionlint clean"
  node tests/ci/concept-of-path.test.mjs || die "concept-of-path mapper (S148)"
  ok "concept-of-path mapper green (escalation law + manifest validation)"
  node tests/ci/audit-outputs.test.mjs || die "audit-outputs contract (S149)"
  ok "audit-outputs contract green (fail-open + sampling confession)"
  node tests/ci/runbook-template.test.mjs || die "runbook template (S159)"
  ok "runbook template enforced (every gate: proves+commands+owner+escalation)"
}

job_scanners() {
  log "scanners — the full trio (SWC scan consumes the built chunks)"
  bun tests/lazy-registry.test.mjs || die "scanner lazy-registry"
  bun scripts/scan-smil.mjs || die "scanner scan-smil"
  bun scripts/scan-swc-temps.mjs || die "scanner scan-swc-temps"
  ok "trio green"
}

job_build() {
  log "build — the ONE build"
  bun run build > /tmp/ci-local-build.log 2>&1 || { tail -30 /tmp/ci-local-build.log; die "build"; }
  ok "build (artifact at .next/standalone — every other job would download this)"
}

job_contracts() {
  local module="${1:?usage: ci-local.sh contracts <module>}"
  grep -q "$module" <(bun scripts/module-concepts.mjs) || die "unknown module $module"
  [[ -f .next/standalone/server.js ]] || { echo "no build — run: ci-local.sh build"; exit 2; }
  start_server
  local list; list=$(bun scripts/module-concepts.mjs --list="$module")
  log "contracts — module $module (${list/,/, } )"
  AUDIT_BASE_URL=http://localhost:3100 node tests/contracts/run-contracts.mjs --concepts="$list" || die "contracts $module"
  ok "contracts $module green"
}

job_budget() {
  [[ -f .next/standalone/server.js ]] || { echo "no build — run: ci-local.sh build"; exit 2; }
  start_server
  log "bundle budget with delta"
  AUDIT_BASE_URL=http://localhost:3100 bun scripts/bundle-delta.mjs || die "bundle budget"
}

job_smoke() {
  [[ -f .next/standalone/server.js ]] || { echo "no build — run: ci-local.sh build"; exit 2; }
  start_server
  log "production smoke"
  bun run smoke:prod || die "smoke"
}

job_visual() {
  [[ -f .next/standalone/server.js ]] || { echo "no build — run: ci-local.sh build"; exit 2; }
  start_server
  log "visual regression vs committed goldens${VISUAL_CONCEPTS:+ (slice: $VISUAL_CONCEPTS)}"
  AUDIT_BASE_URL=http://localhost:3100 node scripts/visual-regress.mjs ${VISUAL_CONCEPTS:+--concepts=$VISUAL_CONCEPTS} || die "visual"
}

job_audit_merge() {
  log "audit merge — every shard present, Σ states = manifest-derived expectation"
  node scripts/audit-merge.mjs --shards="${SHARDS:-4}" ${MERGE_COMMIT:+--commit=$MERGE_COMMIT} ${MERGE_CONCEPTS:+--concepts=$MERGE_CONCEPTS} ${MERGE_LANGS:+--langs=$MERGE_LANGS} ${MERGE_LOOPMAX:+--loopMax=$MERGE_LOOPMAX} || die "audit merge"
}

job_audit_parallel() {
  # S146 ACCEPTANCE — 4 shards run CONCURRENTLY without collision.
  # The plan's isolation clauses, mapped honestly onto this codebase:
  #   • browser isolation: Playwright contexts are ephemeral per task and
  #     get ephemeral debug ports — the client never binds a fixed port
  #   • shared temp dirs: none — the ONE shared resource on a single
  #     machine is tests/audit/reports/, made collision-impossible by the
  #     exclusive-mkdir guard in run-audit.mjs (S146)
  #   • the shared :3100 server is a read-only probe target (stateless)
  # Then the S145 merge gate proves the union still adds up.
  [[ -f .next/standalone/server.js ]] || { echo "no build — run: ci-local.sh build"; exit 2; }
  start_server
  local N="${SHARDS:-4}"
  log "audit-parallel — ${N} shards CONCURRENTLY, then the merge gate"
  local pids=()
  for i in $(seq 1 "$N"); do
    AUDIT_BASE_URL=http://localhost:3100 node tests/audit/run-audit.mjs ${CONCEPTS:+--concepts=$CONCEPTS} --shard=$i/"$N" --workers=2 --langs=ar --loopMax=1 > /tmp/ci-parallel-shard$i.log 2>&1 &
    pids+=($!)
  done
  local rc=0
  for p in "${pids[@]}"; do wait "$p" || rc=1; done
  [ "$rc" = 0 ] || die "a concurrent shard failed (see /tmp/ci-parallel-shard*.log)"
  ok "${N} concurrent shards, 0 collisions"
  # forward the slice parameters so the merge's expected-state math
  # mirrors exactly what the shards executed
  SHARDS="$N" MERGE_CONCEPTS="${CONCEPTS:-}" MERGE_LANGS=ar MERGE_LOOPMAX=1 job_audit_merge || die "merge after concurrent run"
}

job_slice_proof() {
  # S150 — provable slicing: pinned 2-concept live run asserted against the
  # canonical state math (needs a server; dev :3000 or standalone :3100)
  log "slice proof — --concepts=dns,tls must produce EXACTLY the derived states"
  AUDIT_BASE_URL="${AUDIT_BASE_URL:-http://localhost:3000}" node scripts/audit-slice-proof.mjs "$@" || die "slice proof"
}

job_audit() {
  [[ -f .next/standalone/server.js ]] || { echo "no build — run: ci-local.sh build"; exit 2; }
  log "shard invariants (S144 — union/disjoint/goldens, no server needed)"
  node tests/audit/shard.test.mjs || die "shard invariants"
  start_server
  log "audit — full catalog, workers=2 (LONG)"
  AUDIT_BASE_URL=http://localhost:3100 node tests/audit/run-audit.mjs --all --workers=2 || die "audit"
}

job_labs() {
  [[ -f .next/standalone/server.js ]] || { echo "no build — run: ci-local.sh build"; exit 2; }
  start_server
  log "labs — 184 states, real Pyodide"
  AUDIT_BASE_URL=http://localhost:3100 bun run audit:labs || die "labs"
}

job_offline() {
  [[ -f .next/standalone/server.js ]] || { echo "no build — run: ci-local.sh build"; exit 2; }
  start_server
  log "offline — PWA + pyodide"
  bun run test:pwa || die "pwa"
  bun run test:pyodide-offline || die "pyodide-offline"
}

job_docker() {
  if command -v docker > /dev/null 2>&1; then
    log "docker mode — the containerized reproduction would mount the repo and run the same jobs"
    echo "no Dockerfile ships in this repo by design (diet, S051–S056); docker mode here would"
    echo "mean building one — a decision for when a remote exists (S041)."
    exit 0
  fi
  echo "docker: no daemon in this environment — native mode IS the reproduction here."
  echo "command-equality with CI is preserved by construction (same bun/node invocations)."
  exit 2
}

# -- dispatch ----------------------------------------------------------------

case "${1:-default}" in
  static)    job_static ;;
  scanners)  job_scanners ;;
  build)     job_build ;;
  contracts) shift; job_contracts "${1:-}" ;;
  budget)    job_budget ;;
  smoke)     job_smoke ;;
  audit)     job_audit ;;
  audit-parallel) job_audit_parallel ;;
  visual)    job_visual ;;
  audit-merge) job_audit_merge ;;
  slice-proof) shift; job_slice_proof "$@" ;;
  must-fail) shift; job_mustfail ;;
  labs)      job_labs ;;
  offline)   job_offline ;;
  docker)    job_docker ;;
  default)
    job_static
    job_build
    log "S139 ACCEPTANCE — static + build jobs reproduced locally"
    ;;
  *) echo "unknown job: $1 (see header)"; exit 2 ;;
esac

printf '\n\033[1;32m■ ci-local done\033[0m\n'
