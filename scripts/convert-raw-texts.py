#!/usr/bin/env python3
"""Q3.7 networking migration: raw <text className="svg-lbl"> -> <Lbl>.
Mapping: fontSize->size, fontWeight->weight, textAnchor default start
(legacy flip preserves geometry), dominantBaseline="middle" -> Lbl default,
absent dominantBaseline -> baseline="alphabetic". Only single-line
attribute forms; multi-line sites are handled manually after."""
import re
import sys

PAT = re.compile(
    r'<text\s+x=(\{[^}]+\})\s+y=(\{[^}]+\})\s+className="svg-lbl"\s+'
    r'fontSize=(\{[^}]+\})\s+(?:fontWeight=(\{[^}]+\})\s+)?'
    r'(?:textAnchor="(start|middle|end)"\s+)?'
    r'(dominantBaseline="middle"\s+)?'
    r'(?:opacity=(\{[^}]+\})\s+)?'
    r'fill=(\{[^}]+\}|"[^"]+")\s*>'
    r"(.*?)"
    r"</text>",
    re.S,
)

def conv(m):
    x, y, size, weight, anchor, mid, opacity, fill, children = m.groups()
    attrs = [f"x={x}", f"y={y}", f"size={size}"]
    if weight:
        attrs.append(f"weight={weight}")
    attrs.append(f'anchor="{anchor or "start"}"')
    if not mid:
        attrs.append('baseline="alphabetic"')
    if opacity:
        attrs.append(f"opacity={opacity}")
    attrs.append(f"fill={fill}")
    kids = children.strip("\n")
    return "<Lbl " + " ".join(attrs) + ">\n" + kids + "\n            </Lbl>"

for path in sys.argv[1:]:
    s = open(path).read()
    s2, n = PAT.subn(conv, s)
    if n:
        open(path, "w").write(s2)
    print(f"{path}: {n} converted")
