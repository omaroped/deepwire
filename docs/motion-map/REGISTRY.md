<!-- generated — edit src/content/motion-vocabulary.ts and the content files, not this file (regenerate: bun run motion:map) -->

# Motion-idea registry (S304)

The shared vocabulary of motion ideas. Canonical cross-concept ids live in
`src/content/motion-vocabulary.ts`; concept-local ideas live in each concept's
`motionIdeas[]`. A claim always references the concept's OWN declaration —
reuse a canonical id there when the concept visualizes a canonical idea.

## Canonical cross-concept ideas

| id | teaches (ar) | teaches (en) | visualized by |
|---|---|---|---|
| `syn-handshake` | المصافحة ثلاثية الاتجاهات: SYN ثم SYN-ACK ثم ACK | the three-way handshake — SYN, SYN-ACK, ACK — two parties agreeing to talk before any payload moves | — (reserved, not yet claimed) |
| `packet-travel` | الحزمة تسلك السلك من مصدر إلى وجهة عبر وسيط | a packet rides the wire from source to destination through some mediating node | — (reserved, not yet claimed) |
| `current-flow` | التيار يسري في دائرة مغلقة من المصب إلى المصدر | current flowing around a closed loop, from supply through the load and back | — (reserved, not yet claimed) |
| `drain` | التفريغ: مخزن يفرغ مشحونه عبر مسار مضلّع المقاومة | the drain — a store emptying its charge through a resistance-gated path | — (reserved, not yet claimed) |

## Concept vocabularies

| concept | ideas declared | claims |
|---|---|---|
| `ip-address` | `octet-arrival` | 4 |
| `nat` | `nat-translate`, `chip-swap`, `gateway-pulse`, `caption-beats` | 8 |
| `http-https` | `tunnel-scramble`, `lock-window` | 3 |
| `tls` | `cipher-transit`, `lock-settles` | 3 |
| `vpn` | `shared-ground` | 1 |
| `rb-actuators` | `signal-drive` | 6 |
| `rb-sensors` | `approach-drive`, `lidar-sweep`, `lidar-countdown`, `ultra-breathe`, `cam-glide`, `cam-lock`, `noise-scatter` | 14 |
| `rb-pid` | `pid-settle` | 2 |
| `rb-frames` | `rover-lap`, `chip-counter`, `world-beacon`, `base-beat` | 8 |
| `rb-kinematics` | `chain-term`, `sweep-arc` | 4 |
| `rb-localization` | `filter-cycle`, `cloud-morph` | 6 |
| `rb-slam` | `patrol-drive`, `drift-bend`, `loop-snap` | 5 |
| `rb-planning` | `astar-cycle` | 9 |
| `rb-vision` | `decision-beat` | 2 |
| `rb-ros` | `message-lap`, `hub-beat` | 3 |
| `rb-ai` | `policy-glow`, `vla-beat` | 4 |
| `py-types` | `type-follows-value` | 1 |
| `py-conditions` | `failed-test-flash` | 1 |
| `py-loops` | `bead-window`, `pointer-holds`, `readout-sync`, `output-accumulate`, `search-miss`, `magnifier-scan`, `else-verdict` | 7 |
| `py-oop` | `class-stamp`, `card-birth`, `attribute-stamp`, `impact-flash`, `belt-flow` | 8 |
| `py-libraries` | `community-check` | 1 |

## Cross-concept usage (id → concepts, ≥2 = cross-concept)

_None yet — canonical ids above are reserved; concepts adopt them as their
motion is annotated. The detector is automatic: an id claimed by two concepts
appears here._

