# Vulnerability disclosure policy (S240)

## How to report
- Email **security@deepwire.example** (the S255 operator owns this inbox;
  the placeholder domain is replaced the day DNS lands, S188 — recorded so
  the placeholder cannot outlive setup).
- Include: URL/steps or PoC, impact hypothesis, and (optionally) a patch.
- A GPG key for encrypted reports lands with the S041 remote.

## Our commitments
- **48 h**: acknowledgement.
- **7 days**: triage verdict (accepted/declined + why) and a severity via
  CVSS-BT; accepted reports enter DISCOVERED.md with the reporter credited
  (unless anonymity is requested).
- **90 days**: coordinated fix window before public disclosure; a
  critical-in-the-wild shortens everything (fix-first, disclose-when-safe).

## Scope and safe harbor
- IN scope: the deployed web app, both API routes, the service worker, the
  release pipeline artifacts.
- OUT of scope: volumetric DoS, social engineering, physical attacks,
  automated scanner output without a reproduced vulnerability.
- **Safe harbor:** good-faith research within this scope is welcome; we will
  not pursue legal action for it. Stay on your own accounts, do not access
  learner devices, do not exfiltrate data you do not need to prove the bug.
