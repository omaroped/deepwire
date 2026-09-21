#!/usr/bin/env bash
# S141 — provision actionlint at a pinned version with a verified checksum.
#
# The download is verify-then-extract (never curl | bash — see the R4 rule
# in scripts/workflow-security-lint.mjs). Version and SHA256 are embedded
# below; bumping the version REQUIRES its checksum from the official
# actionlint_<ver>_checksums.txt.
#
# Usage: install-actionlint.sh [--lazy]
#   --lazy : if provisioning fails, exit 0 with a loud note (local runs on
#            flaky networks stay usable). Without it (CI): failure is fatal.
set -euo pipefail
cd "$(dirname "$0")/.."

VERSION="1.7.7"
SHA256="023070a287cd8cccd71515fedc843f1985bf96c436b7effaecce67290e7e0757"
BINDIR=".tools/bin"
BIN="$BINDIR/actionlint"

lazy() { echo "[workflow-lint] SKIP: $1 (local lazy mode)"; exit 0; }

if [ -x "$BIN" ] && "$BIN" --version | grep -q "$VERSION"; then
    echo "[workflow-lint] actionlint $VERSION already provisioned"
    exit 0
fi

mkdir -p "$BINDIR"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

URL="https://github.com/rhysd/actionlint/releases/download/v${VERSION}/actionlint_${VERSION}_linux_amd64.tar.gz"
if ! curl -fsSL --max-time 180 -o "$TMP/a.tgz" "$URL"; then
    [ "${1:-}" = "--lazy" ] && lazy "cannot download actionlint (offline?)"
    echo "[workflow-lint] FATAL: download failed: $URL" >&2
    exit 1
fi

GOT="$(sha256sum "$TMP/a.tgz" | awk '{print $1}')"
if [ "$GOT" != "$SHA256" ]; then
    [ "${1:-}" = "--lazy" ] && lazy "checksum mismatch (got $GOT)"
    echo "[workflow-lint] FATAL: checksum mismatch — want $SHA256 got $GOT" >&2
    exit 1
fi

tar xzf "$TMP/a.tgz" -C "$TMP" actionlint
mv "$TMP/actionlint" "$BIN"
echo "[workflow-lint] actionlint ${VERSION} provisioned (checksum OK)"
