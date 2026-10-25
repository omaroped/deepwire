# BOARD — who is doing what (lead edits only; protocol: docs/director/TEAM.md)

| Task | Owner | Status | Last heartbeat (UTC) | Notes |
|---|---|---|---|---|
| P0 terms + P0-b toggle | lead | BOTH LANDED (0459580, 771b77b) + reviewer queue CLEARED (22:43 Berlin: 4×w5 + w2 shell ACCEPTED) | 2026-10-25T21:47Z | P1 re-walk of flipped rows next |
| P1 robotics rows + loop shell | w2 | shell ACCEPTED (7f96b8f, 22:43); rb-kinematics loop row passes | 2026-10-25T21:47Z | guided lane closed; free for next assignment |
| D18 item 2 close-out (vt +2 BlueprintFrame concepts, d18-shots cookie banner) | lead | parked behind P0/P0-b (L21) | 2026-10-25T21:04Z | dns + rb-fsm rerun owed; net-dns → w3 lane or hide list (15:32) |
| D13 fsm/see-think-act | w2 | DONE (Director 15:55: sta ACCEPTED, fsm ACCEPTED 14:22) | 2026-10-25T14:22Z | cosmetic batch last, do not reopen (L21) |
| D13 ai | w2 | in_progress (vision ?, ai s2/s3 owed per 12:24) | 2026-10-25T14:22Z | vt textsize debt: vision 362, ai 144 (lead msgs 1425Z) |
| D14-py py-libraries | w1 | in_progress (15:39 PARTIAL: Response/caption collision must-fix, then land py-variables) | 2026-10-25T14:36Z | loop test wired + passing under bun |
| D14-net / tls | w3 | in_progress (15:10 PARTIAL: 4 text collisions — own rows, underlines, leaders; L23 byte-check on re-review) | 2026-10-25T14:36Z | then tcp-udp loop fixes, then D16-rest |
| D13 ros+safety + 17:25 lane | w5 | lanes closed (localization/ik/actuators/frames ACCEPTED 22:43) | 2026-10-25T21:47Z | free for next assignment |
| P2 analytics + storeFeedback | w4 | in_progress (14:51 PARTIAL: N2 not measurable, second hook skip) | 2026-10-25T14:52Z | then P3 |
| D16-nat | lead | review (Wave 3 accepted; cosmetic s2 heading owed) | 2026-10-25T09:12Z | nat-table 97 green |
| D19 performance | w4 | pending (after P2/P3) | — | Lighthouse local; no concept-scene edits |

Team: lead → P1 net+py rows + hidden flag + D18 close-out. w1 → py-libraries must-fix → py-variables. w2 → P1 robotics rows (+ D13 ai debt). w3 → tls 4 fixes → tcp-udp loop → D16-rest (+ net-dns counts from lead). w4 → P2 fixes → P3. w5 → vt textsize (ai/vision). Push dev only; §11 status on every push; stamps in UTC (date -u).
