# GAPS-D17 — teaching-text census (DIRECTOR.md §8), read-only audit

Base: `origin/dev` 5daa20f9 (2026-10-30). Branch `audit-d17`. Nothing under `courses/`, `src/` or `tests/` was touched.

## Method

- Source of truth = the generated records `src/generated/content/<cid>.ts` (what the player renders), same as `tests/ci/teaching-text.test.mjs`.
- FULL (per language) = every step carries the labels الفكرة / مثال بالأرقام / في الواقع (EN: The idea / Worked example / In real life), خطأ شائع / Common mistake on at least 2 steps, and the last step carries سؤال سريع + الجواب (Quick check + Answer). This is the exact test the law applies.
- PARTIAL = some but not all of those; the cell lists the missing step numbers. MISSING = none of the labels anywhere.
- English leak = a Latin run in an AR narration that is not in the law's frozen `ALLOW` set. For networking and Python the ALLOW set was derived from robotics only, so most of those hits are legitimate protocol/code tokens (HTTPS, `range(5`, `KeyError`) that need a deliberate ALLOW review rather than deletion. Step titles with Latin are listed separately below (the law does not check titles).
- The check is label-based. rb-kinematics and rb-planning claims (D17.md, D17-w1.md) say they were woven; the records on dev have no labels, which is why the law pins them in `OWE_RB`.

## Counts (45 concepts)

| | FULL (AR and EN) | PARTIAL | MISSING |
|---|---|---|---|
| robotics (15) | 13 | remaining Python: py-dicts, py-functions, py-tuples, py-sets, py-exceptions, py-files, py-modules, py-libraries, py-oop | MISSING | w1 |
| python (15) | 1 (py-variables) | 0 | 14 |
| networking (15) | 2 (ip-address, dns) | 0 | 13 | remaining Python: py-dicts, py-functions, py-tuples, py-sets, py-exceptions, py-files, py-modules, py-libraries, py-oop | MISSING | w1 |
| **total (45)** | **16** | **1** | **28** |

- AR and EN are always in the same state (EN mirrors AR everywhere); no AR-only or EN-only concept.
- Step counts AR = EN for all 45.
- rb-planning: has خطأ شائع x2 and the quiz, and no الفكرة / مثال بالأرقام labels on any of 5 steps; في الواقع present on all 5 per this census, but the law's A-recipe still fails on idea and worked.
- Worked-example digit debt (`WORKED_DIGIT_DEBT`, may only shrink): rb-ai:4, rb-ik:5, rb-ros:1, rb-see-think-act:1. The law's A-recipe passes for the 13 ratcheted robotics concepts and py-variables.
- Law ratchet today: robotics 13, python 1, networking 0. ip-address and dns are FULL but not yet ratcheted, because their AR text fails the no-English check (see leaks) until the ALLOW set is reviewed.
- English in Arabic prose: 0 leaks in all 13 ratcheted robotics concepts, py-variables, rb-kinematics, rb-planning, firewall and subnetting. Leaks in 27 other concepts (tables below); 2 of them (ip-address, dns) are already FULL.
- Latin in Arabic step titles: ip-address s1 (IP), dhcp s2-s4 (Discover, Offer, Request, ACK), tcp-udp s4 (UDP), py-libraries s2-s4, py-modules s2-s4, py-oop s2 and s5, py-exceptions s2/s4/s5, py-sets s2, py-files s2/s4, rb-pid s4 (P, PID). Most are code keywords; decide per title.
- Narration length: FULL concepts average 410-640 chars per AR step; unwoven networking/Python concepts average 165-200 (nat 306).

## Lane ownership (docs/team/claims/D17*.md)

| claim file | owner | scope | state |
|---|---|---|---|
| D17.md | w5 | robotics 15, original lane | closed for w5: 14/15 landed, re-pointed. Says rb-kinematics landed (de7a0ebf), but the labelled recipe is absent on dev |
| D17-g2.md | g2 | rb-safety, rb-vision, rb-ai, rb-sensors, rb-actuators, rb-pid, rb-fsm | g2 retired (ORDERS 00:30); all landed |
| D17-w1.md | w1 | rb-frames, rb-localization, rb-slam, rb-planning | w1 queue complete; rb-planning on dev lacks idea/worked labels |
| D17-ros-w1.md | w1 | rb-ros | done |
| D17-py-w1.md | w1 | 15 Python, one per commit; owner of the teaching-text law | working; py-variables done, py-types next, 13 more after |
| D17-net-w5.md | w5 | networking 1-4: ip-address, dns, tcp-udp, http-https | working; ip-address + dns landed, tcp-udp next (resumed after hang, ORDERS 10:26) |

Unclaimed: rb-kinematics, rb-planning (the law calls them "the owning lane's work"; no live claim), and 11 networking concepts (ports, router-switch, dhcp, vpn, osi, mac-address, firewall, subnetting, packets, tls, nat). The networking claim covers 4 of 15; the other 11 have no text owner. nat, mac-address, subnetting etc. have other lanes for scenes (D14/D16/un-hide), not for text.

## Per-concept table

### robotics

| concept | steps | AR | EN | AR Latin leaks (steps) | lane |
|---|---|---|---|---|---|
| rb-vision | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-fsm | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-kinematics | 6 | py-operators, py-conditions, py-loops, py-lists (course order after py-types; py-loops is the code-panel model) | MISSING | w1 |
| rb-ik | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-sensors | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-localization | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-actuators | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-frames | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-planning | 5 | PARTIAL (idea:none; worked:none) | PARTIAL (idea:none; worked:none) | none | UNCLAIMED |
| rb-ai | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-slam | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-safety | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-see-think-act | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-pid | 5 | FULL | FULL | none | w5/w1/g2 (done) |
| rb-ros | 5 | FULL | FULL | none | w5/w1/g2 (done) |

### python

| concept | steps | AR | EN | AR Latin leaks (steps) | lane |
|---|---|---|---|---|---|
| py-tuples | 5 | MISSING | MISSING | s1: TypeError / s3: point | w1 (D17-py-w1, queued) |
| py-dicts | 5 | MISSING | MISSING | s1: key value / s2: user KeyError / s3: get / s4: for items / s5: len(name for in names | w1 (D17-py-w1, queued) |
| py-libraries | 5 | MISSING | MISSING | s1: datetime json random / s3: pip install requests / s4: requests import requests.get(url / s5: requirements | w1 (D17-py-w1, queued) |
| py-modules | 5 | MISSING | MISSING | s1: mytools.py greet import mytools / s2: import math math.sqrt(2 sqrt / s3: from math import sqrt +4 / s4: name__ main__ / s5: shop cart.py prices.py shop.cart | w1 (D17-py-w1, queued) |
| py-oop | 5 | MISSING | MISSING | s1: class Robot / s2: r1 Robot init__ self +2 / s3: r1 battery move / s4: class Drone(Robot fly / s5: Drone super().__init__(name battery altitude | w1 (D17-py-w1, queued) |
| py-types | 5 | MISSING | MISSING | s1: int str type / s2: int / s3: float / s4: str / s5: True TypeError | w1 (D17-py-w1, next) |
| py-loops | 5 | MISSING | MISSING | s1: item / s2: range(5 i / s4: continue break / s5: break else | w1 (D17-py-w1, queued) |
| py-functions | 5 | MISSING | MISSING | s1: greet def / s2: greet / s3: return None / s4: count cups / s5: docstring help | w1 (D17-py-w1, queued) |
| py-exceptions | 5 | MISSING | MISSING | s1: int abc ValueError / s2: try except ValueError / s3: ValueError KeyError FileNotFoundError TypeError / s4: else try except finally / s5: set_age(-5 raise ValueError EAFP | w1 (D17-py-w1, queued) |
| py-sets | 5 | MISSING | MISSING | s2: add(5 discard(7 discard / s5: in | w1 (D17-py-w1, queued) |
| py-files | 5 | MISSING | MISSING | s1: w / s2: w write n / s3: read readline readlines / s4: with / s5: encoding utf-8 | w1 (D17-py-w1, queued) |
| py-variables | 5 | FULL | FULL | none | w1 (done) |
| py-conditions | 5 | MISSING | MISSING | s1: score bool / s2: if else / s3: if elif else / s5: label if grade else | w1 (D17-py-w1, queued) |
| py-operators | 5 | MISSING | MISSING | s1: float / s2: n / s3: True / s4: True and False or +1 | w1 (D17-py-w1, queued) |
| py-lists | 5 | MISSING | MISSING | s2: fruits IndexError / s3: append remove / s5: for in range(5 append | w1 (D17-py-w1, queued) |

### networking

| concept | steps | AR | EN | AR Latin leaks (steps) | lane |
|---|---|---|---|---|---|
| ports | 5 | MISSING | MISSING | s1: IP / s3: HTTPS DNS SSH / s4: Socket | UNCLAIMED |
| router-switch | 5 | MISSING | MISSING | s1: MAC / s2: MAC | UNCLAIMED |
| ip-address | 5 | FULL | FULL | s1: IP DHCP / s2: ipconfig ifconfig IPv4 / s3: Wireshark / s4: x.x x.x.x / s5: NAT | w5 (done 99b74ccb) |
| http-https | 5 | MISSING | MISSING | s1: GET weather / s2: text/html / s3: GET POST PUT DELETE / s4: xx / s5: TLS HTTPS | w5 (claim D17-net-w5, next) |
| dhcp | 5 | MISSING | MISSING | s1: Wi-Fi IP / s2: Discover DHCP / s3: Offer DNS / s4: Request ACK | UNCLAIMED |
| vpn | 5 | MISSING | MISSING | s4: VPN / s5: Remote Access Site-to-Site | UNCLAIMED |
| osi | 5 | MISSING | MISSING | s1: OSI / s3: IP MAC / s4: Encapsulation | UNCLAIMED |
| mac-address | 5 | MISSING | MISSING | s1: IP MAC / s2: MAC C B4 F +1 / s3: OUI / s4: MAC IP / s5: Wi-Fi MAC | UNCLAIMED |
| firewall | 5 | MISSING | MISSING | none | UNCLAIMED |
| subnetting | 5 | MISSING | MISSING | none | UNCLAIMED |
| tcp-udp | 5 | MISSING | MISSING | s1: TCP UDP / s2: SYN SYN-ACK ACK ESTABLISHED / s3: seq TCP / s4: UDP / s5: TCP UDP | w5 (claim D17-net-w5, next) |
| dns | 5 | FULL | FULL | s1: example.com DNS etc/resolv.conf / s2: com example.com / s3: example.com com Anycast / s4: com example.com CNAME MX / s5: TTL example.com s | w5 (done d2a7b333) |
| nat | 5 | MISSING | MISSING | s2: ip src / s3: src dst PAT / s4: dst / s5: NAT Port Forwarding | UNCLAIMED |
| packets | 5 | MISSING | MISSING | s2: Header Payload | UNCLAIMED |
| tls | 5 | MISSING | MISSING | s1: ClientHello / s2: ServerHello / s5: Finished https TLS | UNCLAIMED |

## Ordered work queue

Order = shortest path to a closed ratchet first (robotics 15/15 is two concepts away), then lanes already running, then unclaimed networking by learner value (ports and dhcp feed the others). One concept per commit, AR first, EN mirror, as the law and ORDERS require.

| # | concept | gap | lane |
|---|---|---|---|
| 1 | rb-kinematics | MISSING all 6 steps | UNCLAIMED. Weave the full recipe, move to RATCHET, shrink OWE_RB |
| 2 | rb-planning | idea + worked on 5/5 steps (mistake and quiz already present) | UNCLAIMED. Same; closes robotics 15/15 |
| 3 | py-types | MISSING | w1, next in claim |
| 4 | tcp-udp | MISSING | w5, next in claim |
| 5 | http-https | MISSING | w5, in claim |
| 6 | py-operators, py-conditions, py-loops, py-lists (course order after py-types; py-loops is the code-panel model) | MISSING | w1 |
| 7 | ports | MISSING | UNCLAIMED, needs an owner |
| 8 | dhcp | MISSING, Latin in titles | UNCLAIMED |
| 9 | nat | MISSING (avg 306 chars, already partly reworked in D16) | UNCLAIMED, coordinate with w3 (nat-table law) |
| 10 | ALLOW review for ip-address + dns: add the legitimate Latin tokens (IP, DNS, TTL, CNAME, MX, IPv4, ipconfig...) so they can join the networking ratchet | not text, test-file edit | w1 owns the law; w5 requests |
| 11 | mac-address, osi, router-switch, packets | MISSING | UNCLAIMED |
| 12 | tls, vpn, firewall, subnetting | MISSING | UNCLAIMED |
| 13 | remaining Python: py-dicts, py-functions, py-tuples, py-sets, py-exceptions, py-files, py-modules, py-libraries, py-oop | MISSING | w1 |
| 14 | WORKED_DIGIT_DEBT: rb-ai:4, rb-ik:5, rb-ros:1, rb-see-think-act:1 (the set may only shrink) | digit in worked span | any robotics lane |

Notes for whoever takes the queue:

- Items 1-2 and 7-12 have no live owner. Suggest the Director assigns 1-2 to a free chat and splits networking 5-15 (11 of 45 concepts) across at most two chats, since w5 holds 4.
- Networking and Python texts need real numbers from the scene modules (the recipe forbids invented ones); nat must show the PAT table values, per DIRECTOR §8.
- Latin in AR prose for Python is mostly code (`range(5`, `KeyError`); the law's ALLOW is a frozen robotics vocabulary, so each Python/networking concept will add tokens in the same commit as its text (reviewable diff).
- Quiz census (5 questions, 2 read-the-picture, a why per wrong option) is a separate §8 requirement and was not audited here.
