# GAPS — D15 (Python code line + variables table) and D16 (networking real field values)

Census of `origin/dev` at 5daa20f9, read-only (no `src/` edits). Rules checked:
DIRECTOR.md §8 (Python: real code, running line highlighted, variables table that
updates per step; Networking: real header fields, NAT-style tables) and
FINISH-LINE.md §1 boxes 3 and 4.

Legend. **C** = a real code line is on stage and the shared `PyCodePanel` highlights
the running line (`active >= 0`). **C~** = code is drawn but without the highlight bar
(local `CodeRow` / `CodeT` / raw text, or `active={-1}`): counts as a gap. **V** = a
`PyVarsTable` is on stage. **n/a** = the step has no variable state, so a table would
be decoration. Step numbers are 1-based and follow the scene dispatch order.
Files are the desktop scenes in `src/components/animations/python/` (abbreviated `py/`)
and `src/components/animations/networking/` (abbreviated `net/`).

## 0. Law tests already in tests/ci (run on this branch)

| test | result | what it proves / does not prove |
|---|---|---|
| `py-code-panel.test.mjs` | PASS (65 checks) | each of 14 of 45 concepts imports the panel, declares `active=`, and has `<PyVarsTable` or a `D15 skip:` comment. It checks the **file**, not each step. |
| `py-code-ltr.test.mjs` | PASS | 77 code lines in the loops are LTR-isolated. Not about step coverage. |
| `nat-table.test.mjs` | PASS (158 checks) | nat header/table truth (D16-nat). The only networking concept with a law. |
| `plausibility.test.mjs` | PASS | numbers are physically/protocol plausible (dns TTL bound included). |

Findings that the green laws hide:

1. `py-operators` is not in the `ADOPTED` list of `py-code-panel.test.mjs`: the test
   checks 14 of the 15 Python concepts, and `py-operators` imports no panel at all.
2. L6 accepts one `PyVarsTable` anywhere in the file, so a concept passes with the
   table on 1 of 5 steps. Census: **13 of 75** steps have a table.
3. Phone compositions (shown below 640 px, the main target) have **no
   `PyCodePanel` and no `PyVarsTable` in any of the 15 python concepts** (own `MCode` bands,
   no highlight bar, no table). The law excludes them ("w1's lane").
4. Only `py-exceptions` step 2 moves the highlight within a step (`active={active}`);
   all other panels hold a constant line, so no multi-line panel shows the
   line-by-line execution that Python Tutor semantics ask for (`py-oop` step 5,
   `py-functions` step 5, `py-exceptions` step 5, `py-loops` step 5 hold one line).

## 1. Python census (15 of 45 concepts, 75 steps)

Totals: **C present on 40/75 steps, V present on 13/75**. Concepts PASS: **0**.
Concepts GAP: **15**.

| concept | verdict | C steps (of 5) | V steps (of 5) | file to change |
|---|---|---|---|---|
| py-operators | GAP | 0 | 0 | `py/py-operators-scene.tsx` (+ add to `ADOPTED` in the law) |
| py-types | GAP | 2 | 1 | `py/py-types-scene.tsx` |
| py-variables | GAP | 2 | 2 | `py/py-variables-scene.tsx` |
| py-exceptions | GAP | 2 | 0 | `py/py-exceptions-scene.tsx` |
| py-oop | GAP | 3 | 0 | `py/py-oop-scene.tsx` |
| py-libraries | GAP | 1 | 1 | `py/py-libraries-scene.tsx` |
| py-loops | GAP | 3 | 1 | `py/py-loops-scene.tsx` |
| py-conditions | GAP | 2 | 1 | `py/py-conditions-scene.tsx` |
| py-files | GAP | 2 | 1 | `py/py-files-scene.tsx` |
| py-lists | GAP | 3 | 1 | `py/py-lists-scene.tsx`, `py/py-lists-scene-parts.tsx` |
| py-modules | GAP | 3 | 1 | `py/py-modules-scene.tsx` |
| py-sets | GAP | 3 | 1 | `py/py-sets-scene.tsx`, `py/py-sets-scene-parts.tsx` |
| py-tuples | GAP | 4 | 1 | `py/py-tuples-scene.tsx`, `py/py-tuples-scene-parts.tsx` |
| py-functions | GAP | 5 | 1 | `py/py-functions-scene.tsx` |
| py-dicts | GAP | 5 | 1 | `py/py-dicts-scene.tsx`, `py/py-dicts-scene-parts.tsx` |

Every concept also carries the phone gap (section 0, finding 3): file
`py/py-<name>-scene-mobile*.tsx` for each row. It is not repeated below.

### Per-step detail (missing items only; steps not listed are PASS or n/a)

**py-operators** (`py/py-operators-scene.tsx`): s1 arithmetic, s2 floor/remainder,
s3 power/comparison, s4 logic, s5 parentheses: no code line at all. Show
`a + b`, `7 // 3`, `7 % 3`, `2 ** 10`, `a and b`, `(2 + 3) * 4` as a highlighted
line. V n/a for s1-s4; s5 should show the two results (14 vs 20) as table rows.

**py-types**: s1 badge, s2 int, s3 float (`0.1 + 0.2`), s4 str: C missing on s1-s3,
s4 has C but no V (`s[0] = "x"` rejected: table should show `s` unchanged). V missing
on s1-s4. s5 PASS.

**py-variables**: s1 box (`x = 5` not shown; C and V missing), s3 reassign (code is
drawn in a local `data-dw-code` group, no highlight, no table: `x` goes 5 to 7, the
canonical table step), s5 try sandbox (C and V missing; console has no code line or
variable row). s2 and s4 PASS.

**py-exceptions** (`D15 skip:` marker, deviation accepted by ORDERS 02:25 only for
the file law): s1 halt, s3 types, s4 else/finally have no code line (C missing; the
`try/except/else/finally` source must be shown with the running line moving).
V missing on all 5 (`n` before and after recovery; `result`/`finally` flag on s4).
s2 and s5 have C.

**py-oop**: s1 blueprint (`class Robot:` source missing; C and V missing),
s4 inherit (`class Drone(Robot):` missing; C and V missing). V missing on s2, s3,
s5 (`r1.name`, `r1.battery`; the instance card is a picture, not a table).
`D15 skip:` marker in file.

**py-libraries**: s1 shoulders, s4 giants, s5 community: no code (C missing; at
least `import requests` / `import numpy as np` as the running line). s3 pip is C~
(raw terminal text, no highlight bar). V: only s2 has it; s3 and s4 need the bound
name (`requests`, `np`).

**py-loops** (the model, still incomplete): s2 range and s4 levers (break/continue)
have no code line and no table (`i` = 0, 1, 2; `letter`). V missing on s3
(`count` counts down), s5 (`item`). s1 PASS.

**py-conditions**: s1 fork C~ (local `CodeRow`), s4 nested C~ (local `CodeRow`).
V missing on s1 (`score`), s3, s4, s5 (`score`, `label`). Only s2 has a table.

**py-files**: s1 doors, s3 read (`data = f.read()`), s5 encoding: no code line.
V missing on s3 (`data`), s4 (`f` open/closed). s2 PASS.

**py-lists**: s2 addressing (`lst[0]`, `lst[-1]` not shown as a running line) and
s3 grow/shrink (`append`, `pop`: the list changes, the strongest missing table).
V missing on s2-s5. s1 PASS.

**py-modules**: s1 file-to-module (C missing, n/a for V), s5 packages (C~, local
`CodeRow`). V missing on s3 (`root`), s4 (`__name__` is `"__main__"` or `"module"`:
needs a table row), s5. s2 PASS.

**py-sets**: s2 add/discard has a panel with `active={-1}` showing a morphing
`len(my_set)` label, not the real lines (`my_set.add(7)`, `my_set.discard(3)`): C~.
s5 race has no code (`x in my_set` vs list). V missing on s2-s5 (`my_set`, `s1`,
`s2`, `result`).

**py-tuples**: s3 pack/unpack is C~ (local `CodeT`; `a, b = t`: V needed). V missing
on s2, s3, s4 (`a, b = b, a`: the canonical swap table), s5.

**py-functions**: C on all 5 steps. V missing on s3 (`result`), s4 (`count`, `cups`
default value), s5 (`msg`). s2 PASS. s4's first panel is `active={-1}` (the second
runs, acceptable).

**py-dicts**: C on all 5 steps. V missing on s2 (jump/lookup: `d["k"]`), s3
(`.get`), s4 (insertion order), s5 (comprehension `d`). s1 PASS.

## 2. Networking census (15 of 45 concepts)

Totals: **PASS 4** (nat, http-https, ip-address, packets-with-note),
**GAP 11**. Only `nat` has a law (`nat-table.test.mjs`); all other verdicts are from
reading the scenes and labels (`net/<name>-scene.tsx`, `net/<name>-labels.ts`).
Mobile compositions (`*-scene-mobile*.tsx`) were not step-audited here.

| concept | verdict | steps with missing real field values | file to change |
|---|---|---|---|
| nat | PASS | none; law green | `net/nat-scene*.tsx`, `net/nat-table.ts` |
| http-https | PASS | none (request line, Host/UA/Accept-Language, status, Content-Type, codes are real) | n/a |
| ip-address | PASS | none blocking; s4 mask is shown split as `255.255.255` + `.0` | n/a |
| packets | PASS (note) | s3 paths: router "reads the header" but no header fields shown | `net/packets-scene.tsx` |
| osi | GAP | s4 encapsulation, s5 decapsulation: wrappers are generic ("wrapper"); s2-s3 only prose. No real field per layer (L4 ports, L3 IPs, L2 MACs). | `net/osi-scene.tsx`, `net/osi-labels.ts` |
| router-switch | GAP | s1 frame is "a frame to the phone's MAC" (no MAC); s3 broadcast has no `FF:FF:FF:FF:FF:FF`; s4 "next hop" chip has no value; s5 no values. (s2 MAC table and the routing table rows are real.) | `net/router-switch-scene.tsx`, `net/router-switch-labels.ts` |
| mac-address | GAP | s4 local vs routed: frame chips read "phone MAC -> laptop MAC", switch-table rows read "phone MAC -> port 2". `MAC` constant (`3C:5A:B4:9F:1E:02`) exists, hop frames and table must carry real hex and the rewritten MACs per hop. | `net/mac-address-scene.tsx`, `net/mac-address-labels.ts` |
| dns | GAP | s1 name: no example.com to IP mapping; s2 chain: three questions with no QNAME/QTYPE; s3 root: referral shows no NS record or .com server address. (s4 A record and s5 cache + TTL 3600 s are real.) | `net/dns-scene.tsx`, `net/dns-labels.ts` |
| firewall | GAP | s3 stateless: "request out" / "reply stopped" show no ports or addresses; s4 stateful: connection row is `:443 -> 93.184.216.34`, no source ip:port. (s2 rules and s5 whitelist are real.) | `net/firewall-scene.tsx`, `net/firewall-labels.ts` |
| dhcp | GAP | s4 Request/ACK: chips only, no requested IP / server identifier / yiaddr fields. (s2 `0.0.0.0` to `255.255.255.255`, s3 bundle, s5 `192.168.1.50` + 24 h are real.) | `net/dhcp-scene.tsx`, `net/dhcp-labels.ts` |
| ports | GAP | s1: three packets converge on one IP but carry no destination port (443 / 3478 / 27015 style). (s2-s5 real.) | `net/ports-scene.tsx` |
| subnetting | GAP | s2 borrow, s3 math: only the `/26` chip, no dotted mask `255.255.255.192` or mask bits; s5 map: ranges `.0 - .63` without full `192.168.1.0/26`. (s4 network `.0`, broadcast `.63` real.) | `net/subnetting-scene.tsx`, `net/subnetting-labels.ts` |
| tcp-udp | GAP | s1 two protocols: no header fields (flags, ports, 20 B vs 8 B); s4 speed: UDP datagram shows no fields; s5 use cases name protocols without port numbers. (s2 SYN/SYN-ACK/ACK seq/ack and s3 seq=2000 retransmit are real.) | `net/tcp-udp-scene.tsx`, `net/tcp-udp-labels.ts` |
| tls | GAP | s2: certificate chain is names only (no subject, issuer, validity, serial); s3: keys are `g^ab` abstractions (no curve or key_share bytes); s4-s5: no record header (type, length). (s1 cipher suites is real.) | `net/tls-scene.tsx`, `net/tls-labels.ts` |
| vpn | GAP (minor) | s2 seal: outer packet shows destination `203.0.113.7` only, no outer source (the client's public address); s3 tunnel: the snoop sees "scrambled bytes" with no outer header shown. (s1 `10.0.5.7 -> 10.0.1.20` real.) | `net/vpn-scene.tsx`, `net/vpn-labels.ts` |

## 3. The 10 worst gaps (ranked by learner damage)

1. **py-operators, all 5 steps** (`py/py-operators-scene.tsx`): zero code on stage, and
   the concept is missing from the law's `ADOPTED` list, so CI cannot see it.
2. **Phone compositions, all 15 Python concepts** (`py/py-*-scene-mobile*.tsx`): the
   screen most students use has no highlight bar and no variables table anywhere.
3. **py-types** (`py/py-types-scene.tsx`): code on 2 of 5 steps, table on 1 of 5; the
   float step (`0.1 + 0.2`) shows no line.
4. **py-lists s3** (`py/py-lists-scene.tsx`): append/pop with no code and no table,
   the textbook case for a variables table.
5. **py-exceptions** (`py/py-exceptions-scene.tsx`): no table on any step, and steps
   1, 3, 4 show no code; the highlight should walk try/except/else/finally.
6. **py-oop s1 and s4** (`py/py-oop-scene.tsx`): the `class` lines are never shown, and
   no step has a table (instance state is a drawing).
7. **py-variables s1, s3, s5** (`py/py-variables-scene.tsx`): the concept that
   defines the table has no table when the value is reassigned (s3).
8. **osi s4/s5** (`net/osi-scene.tsx`): encapsulation shows generic wrappers, with no
   real port, IP or MAC field at its layer.
9. **mac-address s4** (`net/mac-address-scene.tsx`): frame chips and switch table use
   placeholders ("phone MAC") although the real hex constant exists in the file.
10. **dns s1-s3** (`net/dns-scene.tsx`): the lookup chain (the core of the concept)
    shows no query or referral fields; only the last two steps have real values.

Close runners-up: router-switch s1/s3/s4 (generic frames), firewall s3 (stateless
reply has no ports), py-tuples s3/s4 (unpack and swap without a table),
py-sets s2 (no real `add`/`discard` line).

## 4. Suggested order of work (not started)

D15: add `py-operators` to `ADOPTED` first (red), then tighten L6 to a per-step law
(every dispatch step must contain a `PyCodePanel` with `active>=0`, or an explicit
`D15 n/a step:` marker), then fix concept by concept starting at the worst row of
section 1. D16: write a `<concept>-table.test.mjs` per concept in the `nat-table`
style (pure data module for fields, scene derives from it), starting with osi,
mac-address, dns.
