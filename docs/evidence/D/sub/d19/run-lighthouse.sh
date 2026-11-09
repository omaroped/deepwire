#!/bin/bash
W="/home/omar/Desktop/Daily activities/deepwire/.claude/worktrees/agent-a61f89a31087052d1"
E="$W/docs/evidence/D/sub/d19"; mkdir -p "$E"
export CHROME_PATH=/usr/bin/google-chrome
cd /tmp/d19lh
for spec in "home:" "networking-dhcp:networking/dhcp" "python-py-lists:python/py-lists"; do
 n=${spec%%:*}; p=${spec#*:}
 timeout 150 ./node_modules/.bin/lighthouse "http://localhost:3120/ar/$p" --form-factor=mobile --only-categories=performance --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$E/lh-$n.json" --quiet 2>&1 | tail -2
 node -e 'const r=require(process.argv[1]);const a=r.audits;console.log(process.argv[2],r.categories.performance.score,a["largest-contentful-paint"].displayValue,a["cumulative-layout-shift"].displayValue,a["total-blocking-time"].displayValue,(a["long-tasks"].details?.items||[]).map(i=>Math.round(i.duration)).join(","))' "$E/lh-$n.json" $n
done
