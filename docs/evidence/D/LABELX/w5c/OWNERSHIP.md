# LABELX OWNERSHIP — concept → owner lane (w5c, 2026-11-05)

Derivation (mechanical, disclosed):

- **De-facto column**: the LAST commit authored by a current-fleet lane
  (`w0b/w1i/w2c5/w3e/w5b/w5c/w6d/w7c/w8b`, incl. their `fix(w6d)`-style
  prefixes; older one-letter tokens normalised `w5→w5c, w2→w2c5, w8→w8b,
  w7→w7c, w3→w3e, w6→w6d, w1→w1i, w0→w0b`) whose diff touches the
  concept's scene bytes (`src/components/animations/<id>-*`, incl.
  `<course>/<id>-*`), searched 120 subjects deep. Gate/watcher-only
  commits (`director:`, `watcher:`, read-only punch lists) never own a
  concept.
- **Unassigned** = the concept's scene history holds ONLY pre-fleet
  subjects (`w3: …`, `fix(net-desktop): …`, `feat(…)`) — no current lane
  has ever committed its scene bytes. Routing is the Director's call;
  standing slice claims are quoted as HINTS, not assignments.

| concept | course | de-facto lane | standing claim hint (quoted from claims/REPORTS) |
|---|---|---|---|
| ip-address | networking | w8b | FL63-IP-w8b claim |
| dns | networking | w7c | FL18-dns-dhcp-w7c (dns class 1 of 3, 551548d9) |
| ports | networking | w2c5 | net3w table row 3 (79d367cd) |
| mac-address | networking | w6d | — (a31d2e13 data fix) |
| packets | networking | w6d | — (a31d2e13 data fix) |
| nat | networking | UNASSIGNED | pre-fleet history only; net phone ratchet = w2c5, desktop = w3e (hints) |
| dhcp | networking | w7c | FL18-dns-dhcp-w7c |
| osi | networking | w2c5 | net3w (50ede441) |
| subnetting | networking | w8b | FL18-subnet-http (dfa356aa) |
| router-switch | networking | w2c5 | net3w (bec714d2/cde7dc29) |
| tcp-udp | networking | w6d | — (a31d2e13 data fix) |
| http-https | networking | w8b | FL18-subnet-http (1344cc27) |
| tls | networking | UNASSIGNED | pre-fleet history only |
| firewall | networking | w6d | — (a31d2e13 data fix) |
| vpn | networking | w6d | net3w frozen key vpn@360:ar:s4 (birth claim w5b; «vpn already green» per w2c5 REPORTS) |
| rb-see-think-act | robotics | UNASSIGNED | pre-fleet history only |
| rb-actuators | robotics | w5c | FL63-w5c (this lane) |
| rb-sensors | robotics | w8b | FL63-AI-w8b / rb-sensors phone-fit laws |
| rb-pid | robotics | UNASSIGNED | pre-fleet history only |
| rb-fsm | robotics | w2c5 | rb-fsm phone-fit |
| rb-frames | robotics | w8b | rb-frames phone-fit |
| rb-kinematics | robotics | w6d | FL63 hand-off: «rb-kinematics stays w5's» (w6d claim msg) — hint w5c lineage |
| rb-ik | robotics | UNASSIGNED | pre-fleet history only |
| rb-localization | robotics | w3e | rb-localization ray-labels (159293f5) |
| rb-slam | robotics | w8b | FL63-AI-w8b / slam lane w2c5 (D18 split) |
| rb-planning | robotics | w3e | FL18-desktop + FL65-w3e |
| rb-vision | robotics | UNASSIGNED | pre-fleet history only |
| rb-ros | robotics | UNASSIGNED | pre-fleet history only (cde7dc29 was a global FL63 pass) |
| rb-ai | robotics | w8b | FL63-AI-w8b |
| rb-safety | robotics | UNASSIGNED | pre-fleet history only |
| py-variables | python | w1i | D15 (47fe3d31) |
| py-types | python | w1i | D15 (051d4824) |
| py-operators | python | UNASSIGNED | pre-fleet history only |
| py-conditions | python | UNASSIGNED | pre-fleet history only |
| py-loops | python | w6d | — (a31d2e13 data fix) |
| py-functions | python | w1i | D15 (afbdea88) |
| py-lists | python | UNASSIGNED | pre-fleet history only |
| py-dicts | python | w1i | D15 (14a7ee3d) |
| py-sets | python | w1i | D15 (8ad19d74) |
| py-tuples | python | UNASSIGNED | pre-fleet history only |
| py-oop | python | w1i | D15-oop (c57fa07a) |
| py-modules | python | w6d | — (a31d2e13 data fix) |
| py-files | python | w6d | — (a31d2e13 data fix) |
| py-exceptions | python | w1i | D15 (051d4824) |
| py-libraries | python | w5b | py-libraries-s1-stage (72f4c07b) |

Shared chrome (`src/components/animations/shared/*`, `layout/*`, stage
chrome, `rb-kit/*`) is NO concept's property — crossings whose stroke
side is the shared player chrome route to the chrome owner, not the
scene lane (the census detail line names the element kind; the sig
names the geometry).
