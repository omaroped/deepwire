#!/bin/bash
# D21 recon shard runner — sequential chromium shards per runner (parallel
# chromium instances die in this sandbox). Usage: d21-shard-runner.sh A|B
cd /home/z/my-project/deepwire
export AUDIT_BASE_URL=http://127.0.0.1:3100

run() { # name phase extra-env
  local name="$1" phase="$2" extra="$3"
  if grep -q "report:" "/tmp/d21-shard-$name.log" 2>/dev/null; then echo "skip $name (done)"; return; fi
  echo "$(date -u +%H:%M:%S) start $name"
  env D21_PHASE="$phase" D21_RECON_OUT="/tmp/d21-shard-$name.json" $extra \
    timeout 400 bun scripts/d21-recon.mjs > "/tmp/d21-shard-$name.log" 2>&1
  echo "$(date -u +%H:%M:%S) done $name exit=$?"
}

run deep-ar deep ""
run deep-en deep "D21_DEEP_EN=1 D21_IDS=dns,rb-ik,py-variables,tcp-udp,rb-slam,py-loops"
run taps-networking taps ""
run taps-robotics taps ""
run taps-python taps ""
run search search ""
run taps-paused-networking taps "D21_PAUSED=1 D21_COURSE=networking"
run search-paused search "D21_PAUSED=1"
echo "$(date -u +%H:%M:%S) RUNNER $1 DONE"
