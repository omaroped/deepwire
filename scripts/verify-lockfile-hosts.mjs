#!/usr/bin/env node
/* ============================================================
   Q9.3 — lockfile host gate (supply-chain hygiene)

   Parses bun.lock as text (it is JSONC-ish; URLs are regexed
   out, not resolved) and fails on:
     1. any URL whose host is not allowlisted,
     2. any cleartext http:// URL (even an allowlisted host),
     3. any unparseable URL,
     4. a missing bun.lock (frozen installs need the lock).

   Allowlist: npm, Inc.'s official registry hosts only —
   registry.npmjs.org (the canonical npm hostname) and
   registry.npmjs.com (the same registry's CDN host, the form
   bun actually records in this repo's lock). A mirror/proxy can
   extend the allowlist per-run via
     LOCK_HOST_ALLOWLIST="host1,host2" node scripts/verify-lockfile-hosts.mjs
   — an explicit, reviewed act (see docs/plan/deploy-supply-chain.md),
   never a silent default.

   Run: node scripts/verify-lockfile-hosts.mjs
   Wire-in: `bun run verify:hosts`, first gate of gates:ci.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";

const REPO = path.resolve(import.meta.dirname, "..");
const LOCK = path.join(REPO, "bun.lock");

const DEFAULT_ALLOW = ["registry.npmjs.org", "registry.npmjs.com"];
const extra = (process.env.LOCK_HOST_ALLOWLIST ?? "")
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);
const ALLOW = new Set([...DEFAULT_ALLOW, ...extra]);

/* URL tail is intentionally greedy-but-terminating: bun.lock quotes its
 * strings, so [^\s"'] stops at the closing quote; <>\\ are belt-and-braces */
const URL_RE = /https?:\/\/[^\s"'<>\\]+/g;

if (!fs.existsSync(LOCK)) {
  console.error("lockfile-hosts: FAIL — bun.lock missing (a frozen install needs a committed lockfile)");
  process.exit(1);
}
const text = fs.readFileSync(LOCK, "utf8");

const census = new Map(); // host -> { count, cleartext }
const offenders = [];

const urls = text.match(URL_RE) ?? [];
for (const raw of urls) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    offenders.push({ reason: "unparseable URL", detail: raw });
    continue;
  }
  const entry = census.get(url.host) ?? { count: 0, cleartext: false };
  entry.count += 1;
  if (url.protocol === "http:") entry.cleartext = true;
  census.set(url.host, entry);

  if (url.protocol !== "https:") {
    offenders.push({ reason: `cleartext scheme (${url.protocol}//)`, detail: raw });
    continue;
  }
  if (!ALLOW.has(url.host)) {
    offenders.push({ reason: `host not allowlisted: ${url.host}`, detail: raw });
  }
}

if (offenders.length) {
  console.error(`lockfile-hosts: FAIL — ${offenders.length} offending URL(s) in bun.lock:`);
  for (const o of offenders.slice(0, 20)) console.error(`  ${o.reason}  ${o.detail}`);
  if (offenders.length > 20) console.error(`  … +${offenders.length - 20} more`);
  console.error(`  allowlist: ${[...ALLOW].join(", ")}`);
  console.error("  a non-registry URL in the lock is a supply-chain event — review it,");
  console.error("  repin the dep to the official registry, or extend LOCK_HOST_ALLOWLIST");
  console.error("  deliberately (docs/plan/deploy-supply-chain.md). Never widen by reflex.");
  process.exit(1);
}

const rows = [...census.entries()]
  .sort((a, b) => b[1].count - a[1].count)
  .map(([h, e]) => `${h} (${e.count})`)
  .join(", ");
console.log(`lockfile-hosts: OK — ${urls.length} URL(s) across ${census.size} host(s): ${rows || "none"}`);
