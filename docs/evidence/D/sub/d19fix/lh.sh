#!/bin/bash
# usage: lh.sh OUTDIR(absolute)
O="$1"
export CHROME_PATH=/usr/bin/google-chrome
cd /tmp/d19lh
for pt in 3122:before 3121:after; do port=${pt%%:*}; tag=${pt##*:}
 for r in networking/dhcp python/py-lists robotics/rb-ik; do n=$(echo $r | tr / -)
  timeout 200 ./node_modules/.bin/lighthouse http://localhost:$port/ar/$r --form-factor=mobile --only-categories=performance --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$O/lh-$tag-$n.json" --quiet >/dev/null 2>&1
  node -e 'const r=require(process.argv[1]);const a=r.audits;console.log(process.argv[2],process.argv[3],r.categories.performance.score,a["largest-contentful-paint"].displayValue,a["cumulative-layout-shift"].displayValue,a["total-blocking-time"].displayValue)' "$O/lh-$tag-$n.json" $tag $n
 done
done
echo DONE
