# Commit signing — setup for Verified badges (S031, 🤝)

**Status: WAITING-HUMAN** — a GPG key is an identity decision; the agent cannot mint one.
Until the key exists, `commit.gpgsign` stays **off** (turning it on without a key blocks
all commits).

## Why it matters

This repo will be shown to expert panels and possibly funders. The signature turns
authorship into a visible invariant: unsigned commits show UNVERIFIED in GitHub
"vigilant mode", making tampering or impersonation legible at a glance.

## Steps (human, ~10 min)

1. Generate a signing key (ED25519 preferred):
   ```bash
   gpg --quick-generate-key "DeepWire Release Eng" ed25519 sign never
   ```
2. Export the public key and add it to the GitHub account (Settings → SSH and GPG keys):
   ```bash
   gpg --armor --export <KEY-ID>
   ```
3. Wire git to the key:
   ```bash
   git config --global user.signingkey <KEY-ID>
   git config --global commit.gpgsign true
   git config --global tag.gpgsign true
   ```
4. Enable GitHub **vigilant mode** (Settings → SSH and GPG keys → flag).
5. Verify on the next commit: `git log --show-signature` locally; "Verified" in the UI.

## Fallback

If GPG is operationally painful (headless, key ceremonies), SSH-key signing
(`git config --global gpg.format ssh`) is an acceptable substitute — same Verified
outcome, key already exists for push access.

## Acceptance (from the plan)

✅ = new commits show **Verified** in the repository UI.
