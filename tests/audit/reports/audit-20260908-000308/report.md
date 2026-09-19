# M15 Deterministic Audit Report

- generated: 2026-09-08T00:03:08.194Z
- concepts: ip-address, dns, ports, mac-address, packets, nat, dhcp, osi, subnetting, router-switch, tcp-udp, http-https, tls, firewall, vpn, rb-origins, rb-laws, rb-industrial, rb-timeline, rb-service, rb-questions, rb-see-think-act, rb-perception, rb-localization, rb-cognition, rb-middleware, rb-distributed, rb-transparency, rb-scaling, rb-architectures, py-variables, py-types, py-operators, py-conditions, py-loops, py-functions, py-lists, py-dicts, py-sets, py-tuples, py-oop, py-modules, py-files, py-exceptions, py-libraries, dr-anatomy, dr-types, dr-quad-dynamics, dr-four-forces, dr-sky-conditions, dr-brushless, dr-esc-pwm, dr-propulsion-choice, dr-battery, dr-flight-time, dr-power-grid, dr-flight-controller, dr-rc-chain, dr-control-modes, dr-radio-link, dr-gcs, dr-build-to-fly
- languages: ar, en
- guided state space: steps × stepT ∈ {0, 0.25, 0.5, 0.75, 1}
- loop SMIL phases: 0→full period @ 0.25s (per-concept loopPeriodSec)
- total audited states: 8928
- duration: 2456.2s
- violations: **4** {"bounds":4}

## Violations

- **bounds** py-functions / ar / loop / phase 8s — rect overflows right by 1.4px (bbox {"x":401.6,"y":134.1,"w":81.8,"h":27.8})
- **bounds** py-functions / ar / loop / phase 8.25s — rect overflows right by 4.9px (bbox {"x":405.1,"y":134.1,"w":81.8,"h":27.8})
- **bounds** py-functions / en / loop / phase 8s — rect overflows right by 1.4px (bbox {"x":401.6,"y":134.1,"w":81.8,"h":27.8})
- **bounds** py-functions / en / loop / phase 8.25s — rect overflows right by 4.9px (bbox {"x":405.1,"y":134.1,"w":81.8,"h":27.8})
