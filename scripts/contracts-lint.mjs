#!/usr/bin/env node
/**
 * S078 — contracts:lint — structural meta-rules for teaching contracts.
 *
 * Checks per contract (contracts/<id>.json):
 *   L1  file name == concept field; version present; teaches sentence present
 *   L2  ≥ 3 clauses
 *   L3  ≥ 1 causal clause (textOrder | loopOrder | loopMonotonic | stepMonotonic)
 *   L4  numeric scenes (declared set) carry ≥ 1 readoutEquals — a displayed
 *       number must be pinned to its domain law
 *   L5  clause ids unique
 *
 * NOT checked here (the verifier owns them at runtime, with live evidence):
 *   selector existence, geometry truth, monotonic truth, language rendering.
 * L6 (WARN): contracts without any lang:"en" clause probe the AR render only;
 *   full EN coverage lands with the W5 editorial pass — recorded, not failed.
 *
 * Numeric-scene set (L4) with waivers — waivers need a reason (visible escape
 * hatch, same discipline as docs-lint ALLOWLIST):
 *   dr-flight-time  → lands with S092 + the S077 sign-off execution (28.6)
 *   dr-esc-pwm      → D-013: scene max-RPM constant contradicts KV×V; the
 *                     KV×V readoutEquals lands with S089 after sign-off
 *
 * Run: node scripts/contracts-lint.mjs   (wired into gates:fast as contracts:lint)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTRACTS_DIR = path.join(__dirname, "..", "contracts");

const CAUSAL = new Set(["textOrder", "loopOrder", "loopMonotonic", "stepMonotonic", "loopClearance"]);
const NUMERIC_SCENES = new Set(["dr-battery", "dr-flight-time", "dr-esc-pwm", "dr-propulsion-choice", "dr-brushless"]);
const WAIVERS = new Map([
  ["dr-flight-time", "readoutEquals lands with S092 + S077 sign-off (rounding decision: 28.6)"],
  ["dr-esc-pwm", "D-013: scene max-RPM (8600) contradicts KV×V (520×11.1=5772); KV×V clause lands with S089 after human sign-off (protocol §0.9)"],
]);

/* L3 causal waivers — presence-only contracts whose causal clauses are owned
   by a named later step (drones: S083–S099; others: D-014). The waiver is
   the ratchet's memory: as each owning step lands, its row is removed and
   the lint starts failing if the causal clause disappears again. */
const L3_WAIVERS = new Map([
  ["dns", "D-014 → resolution-chain textOrder lands with the W1 1F causal sweep"],
  ["nat", "D-014 → translation-table monotonic lands with the W1 1F causal sweep"],
  ["http-https", "D-014 → request/response order lands with the W1 1F causal sweep"],
  ["tls", "D-014 → handshake order lands with the W1 1F causal sweep"],
  ["router-switch", "D-014 → forwarding decision order lands with the W1 1F causal sweep"],
  ["vpn", "D-014 → encapsulation order lands with the W1 1F causal sweep"],
  ["py-libraries", "D-014 → import/usage order lands with the W1 1F causal sweep"],
  ["rb-cognition", "D-014 → plan-execute order lands with the W1 1F causal sweep"],
  ["rb-distributed", "D-014 → consensus sequence lands with the W1 1F causal sweep"],
  ["rb-industrial", "D-014 → pick-and-place FK order lands with the W1 1F causal sweep"],
  ["rb-perception", "D-014 → sensing pipeline order lands with the W1 1F causal sweep"],
  ["rb-service", "D-014 → task allocation order lands with the W1 1F causal sweep"],
  ["rb-timeline", "D-014 → era ordering textOrder lands with the W1 1F causal sweep"],
  ["dr-anatomy", "S083 owns the causal clause (narration-order textOrder)"],
  ["dr-battery", "S091 owns the causal clause (cells ↑ ⇒ voltage ↑ monotonic)"],
  ["dr-brushless", "S088 owns the causal clause (commutation-race loopOrder + KV×V)"],
  ["dr-build-to-fly", "S099 owns the causal clause (checklist textOrder)"],
  ["dr-control-modes", "S096 owns the causal clause (pilot → mode logic → FC order)"],
  ["dr-esc-pwm", "S089 owns the causal clause (duty ↑ ⇒ voltage ↑ stepMonotonic)"],
  ["dr-flight-controller", "S094 owns the causal clause (sense→estimate→PID→mix order)"],
  ["dr-flight-time", "S092 owns the causal clause (formula → substitution → result → margin)"],
  ["dr-four-forces", "S086 owns the causal clause (thrust vs weight arrow relations)"],
  ["dr-gcs", "S098 owns the causal clause (waypoint monotonic + no-fly geometry)"],
  ["dr-power-grid", "S093 owns the causal clause (branch currents sum readoutEquals + glow monotonic)"],
  ["dr-propulsion-choice", "S090 owns the causal clause (gauge flips at exactly 2.0)"],
  ["dr-quad-dynamics", "S085 owns the causal clause (command → motor → attitude order)"],
  ["dr-radio-link", "S097 owns the causal clause (strength ↓ with distance monotonic)"],
  ["dr-rc-chain", "S095 owns the causal clause (chain textOrder + stick↔channel monotonic)"],
  ["dr-sky-conditions", "S087 owns the causal clause (wind ↑ ⇒ tilt ↑ monotonic)"],
]);

const failures = [];
const warnings = [];

/* gauge whitelist (S082) — monotonic-gauge law exceptions with reasons */
const GAUGE_WHITELIST = (() => {
  const p = path.join(CONTRACTS_DIR, "gauge-whitelist.json");
  if (!fs.existsSync(p)) return new Map();
  const j = JSON.parse(fs.readFileSync(p, "utf8"));
  return new Map(j.entries.map((e) => [e.concept, e.reason]));
})();
const MONOTONIC = new Set(["stepMonotonic", "loopMonotonic"]);

const files = fs.readdirSync(CONTRACTS_DIR).filter((f) => f.endsWith(".json"));
for (const f of files) {
  const full = path.join(CONTRACTS_DIR, f);
  const json = JSON.parse(fs.readFileSync(full, "utf8"));

  /* data files beside contracts (clause-menu.json, …) carry no concept field */
  if (!json || typeof json !== "object" || !json.concept) continue;

  const id = json.concept;
  const name = f.replace(/\.json$/, "");

  /* L1 — identity + intent */
  if (name !== id) failures.push(`L1 ${f}: file name ≠ concept "${id}"`);
  if (!json.version) failures.push(`L1 ${id}: missing version`);
  if (!json.teaches || typeof json.teaches !== "string" || json.teaches.length < 40) {
    failures.push(`L1 ${id}: teaches must be a sentence naming the pinned behavior (≥40 chars) — the midnight-debugger sentence (S081)`);
  }

  const clauses = Array.isArray(json.clauses) ? json.clauses : [];

  /* L2 — minimum count */
  if (clauses.length < 3) failures.push(`L2 ${id}: only ${clauses.length} clauses (≥3 required)`);

  /* L3 — causal presence */
  if (!clauses.some((c) => CAUSAL.has(c.kind))) {
    if (L3_WAIVERS.has(id)) {
      warnings.push(`L3 ${id}: no causal clause — WAIVED: ${L3_WAIVERS.get(id)}`);
    } else {
      failures.push(`L3 ${id}: no causal clause (order/monotonic) — a contract of presence checks decorates, it does not test`);
    }
  }

  /* L4 — numeric scenes pin their numbers */
  if (NUMERIC_SCENES.has(id)) {
    const has = clauses.some((c) => c.kind === "readoutEquals");
    if (!has) {
      if (WAIVERS.has(id)) {
        warnings.push(`L4 ${id}: no readoutEquals — WAIVED: ${WAIVERS.get(id)}`);
      } else {
        failures.push(`L4 ${id}: numeric scene without a readoutEquals clause — add one like: {"id":"<x>-readout","kind":"readoutEquals","match":{"text":"<shown>"},"expr":"<law>","consts":{...},"step":<n>}`);
      }
    }
  }

  /* L5 — unique ids */
  const ids = clauses.map((c) => c.id);
  const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
  if (dup.length) failures.push(`L5 ${id}: duplicate clause ids: ${[...new Set(dup)].join(", ")}`);

  /* L6 — EN coverage (WARN; W5 owns the editorial pass) */
  if (!clauses.some((c) => c.lang === "en")) {
    warnings.push(`L6 ${id}: no lang:"en" clause — probes cover the AR render only (W5 editorial pass will add EN coverage)`);
  }

  /* L7 — monotonic-gauge law (S082): a numeric scene's gauge motion must be
     asserted (stepMonotonic/loopMonotonic) or whitelisted with a reason.
     Errors link to the guide and carry a copy-pasteable clause. */
  if (NUMERIC_SCENES.has(id)) {
    const hasMonotonic = clauses.some((c) => MONOTONIC.has(c.kind));
    if (!hasMonotonic) {
      if (GAUGE_WHITELIST.has(id)) {
        warnings.push(`L7 ${id}: no monotonic gauge clause — whitelisted: ${GAUGE_WHITELIST.get(id)}`);
      } else {
        failures.push(
          `L7 ${id}: numeric scene without a monotonic gauge clause — the law (docs/contracts-guide.md §4b) requires one, or a reasoned entry in contracts/gauge-whitelist.json. Copy-paste: {"id":"<gauge>-moves-with-input","kind":"stepMonotonic","match":{"cls":"<gauge-fill-class>"},"measure":"w","dir":"nonDecreasing","step":<n>}`
        );
      }
    }
  }
}

/* ---------- verdict ---------- */
for (const w of warnings) console.warn(`  ⚠ ${w}`);
if (failures.length) {
  console.error(`contracts:lint: ${failures.length} violation(s)`);
  for (const f of failures) console.error("  ✗ " + f);
  process.exit(1);
}
console.log(`contracts:lint: clean (${warnings.length} warning(s) recorded)`);
