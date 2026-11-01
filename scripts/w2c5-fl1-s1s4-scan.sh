#!/usr/bin/env bash
# w2c5 FL1 s1-s4 phone-corpus addendum — chunked born-RED scan driver.
# Per concept × {390,360}: the law's own knobs (CONCEPTS, NET_VW), default
# steps s1..s5 (s1-s4 = the addendum corpus; s5 = regression watch).
# Exit 1 (rows found) is EXPECTED on a born-red run — never stops the loop.
set -u
cd /home/z/deepwire
OUT=docs/evidence/D/FL1/addendum-s1-s4
mkdir -p "$OUT"
CONCEPTS="ip-address dns ports mac-address packets nat dhcp osi subnetting router-switch tcp-udp http-https tls firewall vpn"
i=0
for C in $CONCEPTS; do
  for VW in 390 360; do
    i=$((i+1))
    echo "=== chunk $i/30: $C @$VW $(date -u +%H:%M:%SZ) ==="
    # resumable: a completed chunk's catalog JSON is authoritative; a killed
    # chunk (session teardown / OOM) has none and is re-run
    if [ -s "$OUT/rows-$C-$VW.json" ]; then echo "    skip (rows exist)"; continue; fi
    FL1_JSON="$OUT/rows-$C-$VW.json" CONCEPTS="$C" NET_VW="$VW" \
      timeout 420 bun tests/ci/net-label-crossing.test.mjs > "$OUT/log-$C-$VW.txt" 2>&1
    echo "    exit=$? $(date -u +%H:%M:%SZ)"
    # the law never stops its spawned standalone server — an orphan per
    # chunk exhausts the 4 GB sandbox in ~10 chunks (OOM lesson). Runner-
    # side hygiene only; the law file is untouched.
    pkill -f ".next/standalone/server.js" 2>/dev/null
    sleep 2
  done
done
echo "=== ALL CHUNKS DONE $(date -u +%H:%M:%SZ) ==="
