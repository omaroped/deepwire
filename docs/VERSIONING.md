# Versioning policy (S063)

> Written before the first argument about numbers.

## Scheme

SemVer `MAJOR.MINOR.PATCH`, pre-1.0 with `-rcN` candidates tagged `vX.Y.Z-rcN`.

## What bumps what

| change | bump | rationale |
|---|---|---|
| gate-coverage expansion (a new gate, a gate going strict, new concept contracts/goldens) | **MINOR** | the guarantee grew — that is the product of this repo |
| new concepts/modules, content fixes that keep schema | **MINOR** | additive catalog |
| content-schema break (a field every consumer must migrate) | **MAJOR** even pre-1.0 | downstream (stores, contracts, goldens) breaks together |
| any gate regression (threshold loosened, violation count rises on the same SHA, strict matrix goes red) | **release forbidden outright** | a release that ships a weaker guarantee is a lie with a tag on it |
| docs-only, tooling-only, refactors with gates green | **PATCH** | no observable guarantee change |
| security dependency bumps | **PATCH** (MINOR if behavior-affecting) | fast path to release |

## Laws

1. **Tags are time capsules (S060):** annotated + signed (S031), message embeds the
   gate summary `gates: audit=…/… labs=…/… contracts=…/… goldens=…/… js=…KB`;
   `git describe --dirty` must be clean or the release aborts.
2. **Every release carries provenance (S061):** `RELEASE.provenance.json` committed
   and attached to the Release — tag, SHA, toolchain, gate outputs.
3. **Clean-checkout builds or it doesn't ship (S062):** the rc tag is checked out into
   a fresh directory, installed, and built before the Release is published.
4. **No gate was weakened in the making of this release** — any threshold change needs
   an ADR and human approval (protocol §0.5), and the changelog says so explicitly.
