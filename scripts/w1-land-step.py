#!/usr/bin/env python3
"""Per-concept landing helper for the D14-py phone lane (w1).
Usage: python3 scripts/w1-land-step.py <slug> <hidden_after> <seq_ids_csv>
Flips meta, regenerates the registry, re-pins hidden-concepts.test.mjs,
wires the law test into package.json test:ci."""
import subprocess, sys, json

slug = sys.argv[1]
hidden_after = int(sys.argv[2])
seq = sys.argv[3].split(",")

meta = f"courses/python/concepts/{slug}/meta.yaml"
s = open(meta).read()
old = "# P1 learner-path fail (docs/director/P1-learner-path.md) — unlisted until it passes\nphoneHidden: true"
new = "# P1 learner-path row PASSED AR+EN at 390 (D14-py phone scene, 2026-10-26) — phoneHidden removed per ORDERS 17:13"
assert old in s, f"{slug}: phoneHidden block not found"
open(meta, "w").write(s.replace(old, new))

r = subprocess.run(["bun", "run", "gen:registry"], capture_output=True, text=True)
tail = r.stdout.strip().split("\n")[-1] if r.stdout else ""
m = open("src/generated/manifest.ts").read()
flagged = m.count('"phoneHidden": true')
print("registry:", tail.split("—")[-1].strip() if tail else "?", "| flagged:", flagged)
assert flagged == hidden_after, f"flagged {flagged} != expected {hidden_after}"

p = "tests/ci/hidden-concepts.test.mjs"
s = open(p).read()
# count law
import re
s = re.sub(r"the generated manifest carries phoneHidden with \d+ flagged concepts",
           f"the generated manifest carries phoneHidden with {hidden_after} flagged concepts", s)
s = re.sub(r"phoneHiddenIds\.length === \d+\n\);",
           f"phoneHiddenIds.length === {hidden_after}\n);", s, count=1)
s = s.replace('"the flag lookup agrees with the manifest ({} phone-hidden)"'.format(hidden_after + 1),
              '"the flag lookup agrees with the manifest ({} phone-hidden)"'.format(hidden_after))
# the python phone sequence pin
seq_lit = ", ".join(f'"{c}"' for c in seq)
checks = " && ".join([f'pyPhoneSeq[{i}] === "{c}"' for i, c in enumerate(seq)] + [f"pyPhoneSeq.length === {len(seq)}"])
new_block = f'''  "python's phone sequence: {', '.join(seq)}",
  {checks}'''
s = re.sub(r'  "python\'s phone sequence[^"]*",\n  pyPhoneSeq\[0\][^\n]*\n', new_block + "\n", s)
# the phone-visible sets block (label + per-index pins) — kept in the same commit
s = re.sub(r'python \d+ \([^)]*\) · robotics 15',
           f'python {len(seq)} ({", ".join(c[3:] for c in seq)}) · robotics 15', s, count=1)
chain = " && ".join([f'pyPhone[{i}] === "{c}"' for i, c in enumerate(seq)])
s = re.sub(r'pyPhone\.length === \d+ && .*? && rbPhone\.length === 15',
           f'pyPhone.length === {len(seq)} && {chain} && rbPhone.length === 15', s, count=1)
open(p, "w").write(s)
print("pins updated")

pkg = "package.json"
s = open(pkg).read()
test = f"bun tests/ci/{slug}-scene-phone.test.mjs"
if test not in s:
    s = s.replace("bun tests/ci/py-code-ltr.test.mjs", f"{test} && bun tests/ci/py-code-ltr.test.mjs", 1)
    open(pkg, "w").write(s)
    print("wired", test)
else:
    print("already wired")
