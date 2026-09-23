#!/usr/bin/env python3
"""Parse visual-truth.mjs stdout: summary JSON is the LAST {...} block."""
import json
import sys

raw = open(sys.argv[1]).read()
# find the last balanced top-level JSON object
start = raw.rfind('{\n  "checked"')
if start == -1:
    start = raw.rfind('{')
d = json.loads(raw[start:])
print("totals:", d["totals"])
sel = sys.argv[2] if len(sys.argv) > 2 else None
for f in d.get("findings", []):
    c = f["counts"]
    if sel:
        if c.get(sel, 0) > 0:
            print(" ", f["tag"], {k: v for k, v in c.items() if v})
    elif any(c.values()):
        print(" ", f["tag"], {k: v for k, v in c.items() if v})
