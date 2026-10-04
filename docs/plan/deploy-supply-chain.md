# Deploy supply chain — reproducible frozen installs behind a strict proxy

**Task:** W10-P10.1-B · **Q:** 9.3 · **Gate:** `bun run verify:hosts` → `node scripts/verify-lockfile-hosts.mjs` (first gate of `gates:ci`)

This is the runbook for installing dependencies reproducibly when the deploy
environment sits behind a strict egress proxy, and for keeping the lockfile a
registry-only artifact.

## 1. Lockfile host census (as of Q9.3)

`rg -o 'https?://[^"]+' bun.lock` over the committed lock:

| host                | URLs | scheme |
| ------------------- | ---- | ------ |
| registry.npmjs.com  | 477  | https  |

- **No** `http://` URLs, no `localhost`, no git/tarball/`file:`/`link:` dependencies.
- Registry config: there is **no `.npmrc` and no `bunfig.toml`** at the repo
  root — installs use bun's default registry. Any future registry override
  (mirror, proxy URL, scoped registry) is a reviewed change that MUST be
  paired with a deliberate allowlist update (§3), never a local-only edit.
- Host note: bun records `registry.npmjs.com` (the registry's CDN host) in
  tarball URLs; `registry.npmjs.org` is the canonical npm hostname for the
  same registry. Both are npm, Inc. owned and both are allowlisted.

## 2. What the gate enforces

`scripts/verify-lockfile-hosts.mjs` parses `bun.lock` as text (it is
JSONC-ish; URLs are regexed out, not resolved) and fails (exit 1) on:

1. any URL whose host is not allowlisted,
2. any cleartext `http://` URL — even an allowlisted host,
3. any unparseable URL,
4. a missing `bun.lock`.

Default allowlist (hard-coded, visible in the script header):
`registry.npmjs.org`, `registry.npmjs.com`. Extending it is possible only
per-run via the environment:

```bash
LOCK_HOST_ALLOWLIST="mirror.corp.example" node scripts/verify-lockfile-hosts.mjs
```

That is deliberate friction: a wider allowlist must be typed into the deploy
invocation (and reviewed in the deploy change), never slipped into the repo
or a dotfile. The cleartext check survives any allowlist extension — a mirror
must serve HTTPS.

## 3. Reproducible frozen install behind a strict proxy — exact steps

```bash
# 0. Pin the toolchain (record in the deploy runbook; lockfileVersion 1)
bun --version                      # repo current: 1.3.14 — use one bun major across CI/deploy

# 1. Install FROZEN — never a bare `bun install` in CI/deploy:
#    --frozen-lockfile refuses to resolve anything not already in bun.lock
#    (no version drift, no re-resolution, no lockfile mutation).
bun install --frozen-lockfile

# 2. VERIFY_HOSTS — the supply-chain gate (already the first step of gates:ci;
#    run it standalone at deploy time too, with the same env as the deploy):
bun run verify:hosts

# 3. (optional) Offline cache for air-gapped/zero-egress deploys:
bun pm cache                       # prints the cache dir (warm it once on a trusted, connected machine)
bun pm cache ls | head             # inspect contents before replicating
#    replicate/cache-mount that dir to the deploy host, then install with no
#    registry egress at all:
bun install --frozen-lockfile --offline
```

Proxy posture while online installs are allowed at all:

- Egress allowlist: `registry.npmjs.org` and `registry.npmjs.com`, TCP 443
  only. Everything else denied (incl. generic blob hosts — this repo needs
  none at install time; browser-facing vendor bundles are committed, not
  downloaded).
- Deny-by-default makes any unexpected host a *build failure* (timeout) plus
  a *gate failure* (§2) — two independent tripwires for the same event.
- Integrity is not relaxed: bun still verifies the `sha512` checksums recorded
  in `bun.lock` against every tarball; the host gate is the *scope* control
  (only npm), checksums are the *content* control.

CI note: `.github/workflows/ci.yml` and `deploy-verify.yml` already run
`bun install --frozen-lockfile` in every job; `gates:ci` jobs therefore pick
up the host gate automatically as its first step.

## 4. Failure playbook

| gate message | meaning | fix |
| --- | --- | --- |
| `host not allowlisted: <host>` | a dep (transitive included) resolves outside npm — dependency-confusion or typosquat attempt, or a legitimate registry move | `rg '<host>' bun.lock` to find the package; repin to the official registry, or (only after review) extend `LOCK_HOST_ALLOWLIST` for that deploy and open a ticket to repin |
| `cleartext scheme (http://)` | a URL serves over plaintext — MITM-able | repin/upgrade; never allowlist around this |
| `unparseable URL` | lockfile corruption or a new bun lock format | re-freeze with the pinned bun version; diff the lock |
| `bun.lock missing` | lockfile not committed / wrong workdir | restore the committed lock; frozen installs without a lock are meaningless |

Rule of thumb: the lockfile is the only artifact that decides *what* is
installed; the gate decides *from where*; the proxy decides *whether*.
All three must agree before a deploy installs anything.
