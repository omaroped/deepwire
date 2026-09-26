#!/usr/bin/env bash
# Q4.8 verification (foreground chunks — sandbox reaper kills background jobs).
# Phases: guidedA | guidedB | loops | spots
set -u
cd /home/z/my-project
BASE=http://localhost:3100
export DW_BASE=$BASE
CHECKS="clip,overlap,occlusion,chrome,textsize,bidi"
PHASE="${1:-guidedA}"

ensure_server() {
  local code
  code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 4 "$BASE/" || true)
  if [ "$code" != "200" ]; then
    echo "[srv] restarting standalone server"
    PORT=3100 NODE_ENV=production bun .next/standalone/server.js >> server-3100.log 2>&1 &
    for i in $(seq 1 25); do
      sleep 1
      code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 4 "$BASE/" || true)
      [ "$code" = "200" ] && break
    done
  fi
  echo "[srv] code=$code"
}

GUIDED="dhcp dr-build-to-fly firewall http-https mac-address nat osi packets py-conditions py-dicts py-exceptions py-files py-functions py-lists py-loops py-modules py-oop py-operators py-sets py-tuples py-types rb-architectures rb-cognition rb-distributed rb-laws rb-localization rb-middleware rb-perception rb-questions rb-scaling rb-see-think-act rb-service rb-timeline rb-transparency subnetting tls vpn"
LOOP="dhcp dr-battery dr-gcs dr-radio-link firewall http-https nat osi ports py-conditions py-dicts py-exceptions py-files py-functions py-lists py-loops py-modules py-oop py-operators py-sets py-tuples py-types rb-architectures rb-cognition rb-distributed rb-laws rb-localization rb-middleware rb-perception rb-questions rb-scaling rb-see-think-act rb-service rb-timeline rb-transparency router-switch subnetting tls vpn"
SPOT="dr-gcs rb-see-think-act py-oop nat"

ensure_server
case "$PHASE" in
  guidedA|guidedB)
    LIST=$(echo $GUIDED | awk -v half="$PHASE" '{o=0; for(i=1;i<=NF;i++){o++; if(half=="guidedB"){if(o%2==0) printf "%s ", $i} else {if(o%2==1) printf "%s ", $i}}}')
    for c in $LIST; do
      echo "[guided390] $c $(date +%H:%M:%S)"
      bun scripts/visual-truth.mjs --concepts "$c" --vp 390 --steps 1,3,5 \
        --checks "$CHECKS" --sleep 1200 --max 6 \
        --report "docs/evidence/Q4.8/verify/$c" 2>&1 | rg '"textsize": [1-9]|"clip": [1-9]|"overlap": [1-9]|"occlusion": [1-9]|"chrome": [1-9]|"bidi": [1-9]|error|Error' | head -4 || true
    done
    ;;
  loops)
    for c in $LOOP; do
      echo "[loop] $c $(date +%H:%M:%S)"
      bun scripts/visual-truth.mjs --concepts "$c" --vp 390,1440 --mode loop \
        --checks "$CHECKS" --sleep 1200 --max 6 \
        --report "docs/evidence/Q4.8/verify-loop/$c" 2>&1 | rg '"textsize": [1-9]|"clip": [1-9]|"overlap": [1-9]|"occlusion": [1-9]|"chrome": [1-9]|"bidi": [1-9]|error|Error' | head -4 || true
    done
    ;;
  spots)
    for c in $SPOT; do
      echo "[spot1440] $c $(date +%H:%M:%S)"
      bun scripts/visual-truth.mjs --concepts "$c" --vp 1440 --steps 1,3,5 \
        --checks "$CHECKS" --sleep 1200 --max 6 \
        --report "docs/evidence/Q4.8/verify1440/$c" 2>&1 | rg '"textsize": [1-9]|"clip": [1-9]|"overlap": [1-9]|"occlusion": [1-9]|"chrome": [1-9]|"bidi": [1-9]|error|Error' | head -4 || true
    done
    ;;
esac
echo "[$PHASE] DONE $(date +%H:%M:%S)"
