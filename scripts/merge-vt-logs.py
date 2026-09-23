#!/usr/bin/env python3
"""Merge two visual-truth summary logs (AR run + EN run) into one evidence JSON."""
import json
import sys

def parse(path):
    raw = open(path).read()
    start = raw.rfind('{\n  "checked"')
    return json.loads(raw[start:])

ar = parse(sys.argv[1])
en = parse(sys.argv[2])
merged = {
    "checked": ar["checked"],
    "vps": ar["vps"],
    "langs": ["ar", "en"],
    "steps": ar["steps"],
    "checks": ar["checks"],
    "totals": {k: ar["totals"][k] + en["totals"][k] for k in ar["totals"]},
    "findings": ar["findings"] + en["findings"],
    "note": "Q3.2 after-run: Q2.6 bidi check on the 5 pilot scenes "
            "(dns, dr-battery, ip-address, py-lists, rb-origins) — totals.bidi = 0. "
            "AR and EN halves ran as separate processes; counts summed. "
            "Per-state textsize/chrome counts inside findings[] are incidental "
            "in-page measurements (CHECKS filter = bidi only, they are NOT "
            "tallied here); textsize is ratcheted separately (Q2.5).",
}
out = sys.argv[3]
with open(out, "w") as f:
    json.dump(merged, f, indent=2, ensure_ascii=False)
print(f"wrote {out}: totals={merged['totals']}, findings={len(merged['findings'])}")
