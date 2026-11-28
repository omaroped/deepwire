# FL23 loop census — w0b — 2026-11-03T1554Z — tree bd72ef1c — READ-ONLY

Director order (15:3x, this session): "FINISH-LINE 23 has never been measured. git pull
--rebase origin dev, then for all 45 concepts open ?mode=loop (AR, 390) and record per
concept: does one cycle show the whole idea, is it driven by one clock (DIRECTOR.md §6),
and the cycle length in seconds." FINISH-LINE line 23 = *"Every `?mode=loop` shows its
whole idea in one cycle, driven by one clock (D14, DIRECTOR.md §6)."* No .ts/.tsx edited,
no Director file touched (this file is the only path in the commit).

## Method (browser-measured, no repo edit)

- `git pull --rebase origin dev` → **bd72ef1c** (w1i py-sets on top of my 26d53e83 census).
- Dev server (`next dev -p 3000`, Turbopack). Playwright chromium-headless-shell-1234,
  viewport **390×844**, locale **ar**, URL `/ar/<course>/<concept>?mode=loop` for each of
  the **45** concepts enumerated from `AMBIENT_REGISTRY` (src/generated/eager-registry.ts)
  — the same 45 the one-clock law pins; 15 networking + 15 robotics + 15 python.
- Per concept, on the live loop SVG (`svg.amb-anim`):
  1. **one clock, live** — every `animate/animateMotion/animateTransform` node's `dur`
     collected: all 45 loops render **exactly one distinct dur** across all their SMIL
     sites (phase lags ride `begin=` offsets on the same period). The SMIL clock was
     sampled over 2 s wall (`getCurrentTime()` Δt = 2.00–2.03 s, 0 suspended latches).
     Corroborated statically: `bun tests/ci/loop-one-clock.test.mjs` → **45 concepts,
     0 off-clock, 0 red rows** on this tree.
  2. **cycle length** — the single rendered dur (seconds), cross-checked against the
     file's `const DUR` declaration.
  3. **whole idea in one cycle** — the clock was paused (`pauseAnimations()`), seeked to
     8 evenly spaced phases of one cycle (`setCurrentTime(k·DUR/8)`), and screenshotted;
     45 labeled contact sheets (8 frames each) were read one by one. Judged per
     DIRECTOR.md §6 L1: visible beginning/middle/end, the concept's cause→effect shown,
     not a decorative orbit. Two concepts got a second targeted pass: firewall re-shot at
     its 4 verdict arrivals (1.9/7.9/13.9/19.9 s — both allow-through and drop-to-bin
     pulses confirmed), rb-sensors captions re-read at 2× zoom (approach → stop-and-read
     → re-scan beats confirmed).
- Environment repairs (disclosed, no repo source touched): `bun install --frozen-lockfile`
  (bin links), one `.next` cache clear after the dev server was OOM-killed mid-cache-
  compaction (stale truncated JSON → 500), three dev-server restarts under the census.
- Ephemeral rig kept out of the repo: /tmp/loopcensus/ (shoot.mjs, 360 phase PNGs + 12
  firewall verdict PNGs, 45 sheets + 2 verification sheets, per-concept JSON).

## Census — 45 concepts, AR, 390, `?mode=loop` (tree bd72ef1c)

Columns: **cycle s** = measured period (⚠ = below the §6 L6 20–40 s band); **clock** =
one clock (live single dur + advancing clock); **idea** = whole idea in one cycle (§6 L1);
**verdict** = FL23 verdict (idea + clock). All rows share the clock evidence: exactly one
distinct dur in the rendered DOM, clock advances at wall time, static law 0 rows.

| concept | cycle s | clock | idea | verdict | reason (what one cycle shows) | owner lane |
|---|---|---|---|---|---|---|
| networking/ip-address | 24 | ✓ | ✓ | GREEN | the 32-bit strip splits: «جزء الشبكة» walks first, then «جزء المضيف» — cause (split) → effect (which part routes) per cycle | w3 |
| networking/dns | 24 | ✓ | ✓ | GREEN | query climbs resolver/.com pillars, answer chip 93.184.216.34 returns and drops to the asker — full lookup arc | w3 |
| networking/ports | 24 | ✓ | ✓ | GREEN | the device's 4 service wires (443/53/80/22) each take their packet in one cycle — port→service mapping complete | w3 |
| networking/mac-address | 24 | ✓ | ✓ | GREEN | the 6 bytes of 3C:5A:B4:9F:1E:02 assemble one by one, then the dashed OUI المُصنِّع / الرقم التسلسلي split — build→split arc | w3 |
| networking/packets | 24 | ✓ | ✓ | GREEN | message rides the path while SEQ fills 1→5 — big message → ordered numbered chunks | w3 |
| networking/nat | 24 | ✓ | ✓ | GREEN | outbound src rewritten (private→public chip) at the NAT box, mapping row highlights, reply returns on the same pair | w3 |
| networking/dhcp | 24 | ✓ | ✓ | GREEN | dot walks D→O→R→A rails in order, then the lease bar «مدة ٢٤ ساعة» fills — DORA + lease complete | w3 |
| networking/osi | 12 ⚠ | ✓ | ✓ | GREEN | full descent 7→1, wire crossing, ascent 1→7 — encapsulation story per cycle; period below the §6 L6 band | w3 |
| networking/subnetting | 24 | ✓ | ✓ | GREEN | /24 strip carved 1×256 → 2×128 → 4×/64 with usable count 62 — mask-walk cause→effect | w3 |
| networking/router-switch | 12 ⚠ | ✓ | ✓ | GREEN | L2·MAC local delivery, then BROADCAST fan stopped at the router (✗ at the dashed boundary) — switch-vs-router idea; below band | w3 |
| networking/tcp-udp | 24 | ✓ | ✓ | GREEN | TCP half: SYN/SYN-ACK/ACK then reliable delivery; UDP half: one-shot with the ✗ loss mark — the contrast is the idea | w3 |
| networking/http-https | 24 | ✓ | ✓ | GREEN | request blocks assemble, cross the TLS tunnel (:443, TLS 1.3 lock), response returns — round trip per cycle | w3 |
| networking/tls | 24 | ✓ | ✓ | GREEN | ClientHello → ServerHello+Certificate → Finished light in order, lock closes at 1-RTT — handshake arc | w3 |
| networking/firewall | 24 | ✓ | ✓ | GREEN | 4 judged arrivals/cycle: :443 passes the wall (×2), :23 and :80 fall into the الحجب bin (×2) — verified at the arrival pulses | w3 |
| networking/vpn | 12 ⚠ | ✓ | ✓ | GREEN | packet enters the tunnel at café, travels encapsulated, exits at company while the watcher chip holds «????»; below band | w3 |
| robotics/rb-see-think-act | 9 ⚠ | ✓ | ✓ | GREEN | one 9 s lap of the انظر→فكِّر→تحرّك triangle — sense-decide-act arc; below band (9 s is the accepted one-clock value, ORDERS 18:35) | w6c/w6d |
| robotics/rb-actuators | 24 | ✓ | ✓ | GREEN | three actuator cards demo input→motion: motor PWM speed, servo pulse-width angle, stepper counted steps | w8b |
| robotics/rb-sensors | 28 | ✓ | ✓ | GREEN | approach with live distance readout ٤٫١→٠٫٦ م, stop-and-read fixate beat, re-scan round — measure→read→re-measure | w8b |
| robotics/rb-pid | 24 | ✓ | ✓ | GREEN | error spike, P/I/D traces draw (derivative vs overshoot, integral vs steady-state), settle at target — full PID arc | w8b |
| robotics/rb-fsm | 12 ⚠ | ✓ | ✓ | GREEN | each ring state lights in turn with its transitions (خامل → دورية → حائر مرحود → تقلّي → استئناف); below band | w8b |
| robotics/rb-frames | 24 | ✓ | ✓ | GREEN | rover laps a fixed P; world caption vs rover-frame readout (المركبة · …) update in lockstep — two frames, one point | w8b |
| robotics/rb-kinematics | 24 | ✓ | ✓ | GREEN | 3-link arm sweeps the workspace arc, folds at the elbow, then the wrist — each joint's contribution per cycle | w5/w5c |
| robotics/rb-ik | 24 | ✓ | ✓ | GREEN | reach → توقّف at target → خارج المتناول (no solution) → elbow-up/elbow-down mirrored pair — the IK decision space | w8b |
| robotics/rb-localization | 32 | ✓ | ✓ | GREEN | cloud spreads on motion, weights cluster, resampling tightens, kidnapped-robot reset re-spreads — full filter loop | w8b |
| robotics/rb-slam | 24 | ✓ | ✓ | GREEN | blank map → occupancy grid fills while the rover traces → loop closure locks the map — full SLAM arc | w8b |
| robotics/rb-planning | 24 | ✓ | ✓ | GREEN | wavefront floods from start, path backtracks to goal, ✗ marks the forbidden shortcut, reset — plan arc | w8b |
| robotics/rb-vision | 12 ⚠ | ✓ | ✓ | GREEN | frame enters → pixel grid → filters → feature match vs reference → box «كوب · 0.9» — full pipeline; below band | w8b |
| robotics/rb-ros | 12 ⚠ | ✓ | ✓ | GREEN | pub/sub flow /camera → /planner → /driver with /image ٣٠ Hz + /cmd_vel ١٠٠ Hz chips — the message journey is the per-cycle arc; below band | w8b |
| robotics/rb-ai | 12 ⚠ | ✓ | ✓ | GREEN | four windowed beats: scripted motion → RL reward in sim → sim-to-real transfer → VLA — the four eras per cycle; below band | w8b |
| robotics/rb-safety | 12 ⚠ | ✓ | ✓ | GREEN | fenced arm swings full speed while the cobot slows as the worker dot nears; «السلامة صيغة للظرف» — cause→effect; below band | w6c/w6d |
| python/py-variables | 24 | ✓ | ✓ | GREEN | x = 5 assigned, x rebound to 7 (old value struck), then y = x aliases — rebind arc | w1 |
| python/py-types | 24 | ✓ | ✓ | GREEN | int 17 then str «مرحبا» drop into the same box, badge + type(x) readout flip with each value — type follows the value | w1 |
| python/py-operators | 24 | ✓ | ✓ | GREEN | two worked gates per cycle: 7 + 3 = 10 then 6 * 4 = 24 — operands→operator→result | w1 |
| python/py-conditions | 24 | ✓ | ✓ | GREEN | score = 95 lights the True branch (ممتاز), score = 42 lights the False branch (جيد) — both verdicts per cycle | w1 |
| python/py-loops | 24 | ✓ | ✓ | GREEN | the highlight walks all 5 words while the output row accumulates — iteration arc | w1 |
| python/py-functions | 24 | ✓ | ✓ | GREEN | "سارة" enters, the body binds name and returns, «أهلاً سارة» exits — call→return arc | w1 |
| python/py-lists | 24 | ✓ | ✓ | GREEN | len 3 → append grows to 4 (fruits[3]) → pop shrinks to 3 — grow/shrink arc | w1 |
| python/py-dicts | 24 | ✓ | ✓ | GREEN | hash("الجنسية") jumps straight to slot 1, readout user["الجنسية"] in 1 خطو — O(1) lookup | w1 |
| python/py-sets | 24 | ✓ | ✓ | GREEN | the list's duplicate 3 refused (رفض؛ موجود من قبل) while 3,7,9 land once, then 3 in my_set → True — dedup + membership | w1 |
| python/py-tuples | 24 | ✓ | ✓ | GREEN | the mutation attempt is blocked, the padlock seals the row, 10/20/30 unpack to x/y/z — immutable then unpack | w1 |
| python/py-oop | 24 | ✓ | ✓ | GREEN | class Robot card → instance r1 (name/battery) → r1.speak() → battery 100→90 — class→instance→method→state | w1 |
| python/py-modules | 24 | ✓ | ✓ | GREEN | math's names fly into the program (math.pi/sqrt/floor), math.sqrt(16) → 4.0 — import→use arc | w1 |
| python/py-files | 24 | ✓ | ✓ | GREEN | f.write lands «السطر الأول» in data.txt, the cursor walks the line, print(f.read()) echoes it — write→read arc | w1 |
| python/py-exceptions | 24 | ✓ | ✓ | GREEN | int("abc") raises the Err ball, it drops into the except arc, finally: close() runs — raise→catch→finally | w1 |
| python/py-libraries | 24 | ✓ | ✓ | GREEN | requests rides pip from PyPI into the env, import requests → requests.get(url) → <Response [200]> — install→use arc | w1 |

## Verdict

- **One clock: GREEN on all 45 loops.** Every rendered loop carries exactly one distinct `dur`
  across all SMIL sites (phase lags ride `begin=`, same period); SMIL clock advances at
  wall time; zero suspended latches. Static law `loop-one-clock` corroborates: 0 rows.
- **Whole idea in one cycle: GREEN on all 45 loops** (§6 L1 — beginning/middle/end + cause→effect,
  read from 8-frame phase sheets of one cycle each; firewall + rb-sensors verified with a
  second targeted pass).
- **FL23 reds: zero across the 45 loops.**
- **§6 L6 rhythm rows (data, not FL23 reds): 9 / 45 below the 20–40 s band** —
  osi, router-switch, vpn, rb-ai, rb-fsm, rb-ros, rb-safety, rb-vision at **12 s**, and
  rb-see-think-act at **9 s**. The other 36 are in band (34 × 24 s, rb-sensors 28 s,
  rb-localization 32 s). Context: the D14-net survey (docs/team/claims/D14-net-w3.md)
  found all 14 net loops at 12 s and the standard rebuild moved 12 of 15 to 24 s —
  osi/router-switch/vpn are exactly the three GAPS.md lists as lacking `*-loop.test.mjs`
  laws. rb-see-think-act's 9 s was the value the Director accepted with its one-clock fix
  (ORDERS 18:35). Routing the band rows belongs to the loop owners above; no limits or
  baselines were touched by this census.

## Evidence landing (2026-11-03 ~18:05 Berlin, Director 18:00 order)

The visual + machine evidence behind the table now lives in the repo next to this file:

- `sheets/` — 45 labeled eight-frame contact sheets (one per concept, the 8 phases
  `setCurrentTime(k·DUR/8)` of one cycle at AR 390 `?mode=loop`) plus the 2 verification
  sheets: `firewall-verdicts.png` (second pass at the 4 verdict arrivals
  1.9/7.9/13.9/19.9 s) and `rb-sensors-captions.png` (2× caption re-read).
- `json/` — the 45 per-concept census JSONs (`animCount`, `durDistinct`, `durFreq`,
  `beginCount`, `suspended`, `clockDt`, `cycle` — the numbers behind each row) plus
  `firewall-reshoot.json` (the second pass).
- `MD5SUMS.txt` — pins all 93 files; `md5sum -c MD5SUMS.txt` from this directory.
- The 360 phase PNGs and 12 firewall verdict frames stay ephemeral (/tmp/loopcensus);
  the sheets above are the repo evidence, the JSONs carry the measured durs.
- Machine cross-check of the committed JSONs: 45 of 45 `durDistinct` length 1 (one clock),
  cycles {9, 12, 24, 28, 32}, 9 rows below 20 s, 36 in band — the same rows as the
  table above (shot on tree bd72ef1c).
