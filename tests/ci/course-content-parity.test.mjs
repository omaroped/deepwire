/*
 * Q7.4 — ADR-0017 D5: the content-migration parity proof.
 *
 * The 62 bilingual records moved out of src/content/** into the
 * authoring packages (courses/<id>/concepts/<cid>/content.yaml,
 * inline { ar, en, steps, loop, motionIdeas? } form). This test
 * pins the migration BYTE-FOR-BYTE, three ways, for every concept:
 *
 *   1. package-assembled  ==  original src/content record
 *      (canonical-JSON deep-equal: identical string values, key
 *      order irrelevant; the ONE documented exception is the dead
 *      legacy meta.order field — see the DRIFT pin below)
 *   2. the assembled record YAML-round-trips exactly
 *      (everything in the packages is true data, no TS-only forms)
 *   3. the GENERATED registry entry (EAGER_CONTENT, emitted from
 *      the packages) equals the original record too — closing the
 *      loop YAML → generator → runtime map
 *
 * Also pins the Q7.4 done-when: zero transitional {record,export}
 * pointers remain under courses/**.
 * Run: bun tests/ci/course-content-parity.test.mjs
 */
import { assembleAll } from "../../src/lib/course-package/assemble";
import { recordFromPackage } from "../../src/lib/course-package/content-record";
import { getContentRecord, CONTENT_CONCEPT_IDS } from "../../src/content/index.ts";
import { EAGER_CONTENT } from "../../src/generated/eager-registry.ts";
import YAML from "yaml";

let failures = 0;
const ok = (msg) => console.log(`  ✓ ${msg}`);
const fail = (msg) => {
  failures++;
  console.error(`  ✗ ${msg}`);
};

/* canonical JSON: key-order-insensitive deep-equality with readable diffs */
function canonical(v) {
  if (Array.isArray(v)) return `[${v.map(canonical).join(",")}]`;
  if (v && typeof v === "object") {
    return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonical(v[k])}`).join(",")}}`;
  }
  return JSON.stringify(v);
}

/* the documented meta.order exception: the legacy records carry a
 * GLOBAL position (1..17, pinned by scripts/validate-drones-*.mjs)
 * while meta.yaml carries the per-phase position. Dead data — zero
 * runtime consumers (only concept-overlay reads content.meta.minutes
 * /difficulty) — stripped on BOTH sides before the deep-equal. */
const DOCUMENTED_ORDER_DRIFT = new Set([
  "dr-quad-dynamics",
  "dr-four-forces",
  "dr-sky-conditions",
  "dr-brushless",
  "dr-esc-pwm",
  "dr-propulsion-choice",
  "dr-battery",
  "dr-flight-time",
  "dr-power-grid",
  "dr-flight-controller",
  "dr-rc-chain",
  "dr-control-modes",
  "dr-radio-link",
  "dr-gcs",
  "dr-build-to-fly",
]);
const stripOrder = (r) => {
  const { order: _dead, ...meta } = r.meta;
  return { ...r, meta };
};

/* ---------- 1 — no transitional pointers remain ---------- */
const packages = assembleAll("courses");
let pointers = 0, inline = 0;
for (const pkg of packages.values()) {
  for (const c of pkg.concepts) {
    if (c.content && (c.content.record !== undefined || c.content.story !== undefined)) pointers++;
    else if (c.content && c.content.ar !== undefined) inline++;
  }
}
if (pointers === 0 && inline === 62) ok("62/62 concepts carry inline content — zero transitional pointers");
else fail(`transitional forms remain: ${pointers} pointer concepts, ${inline} inline`);

/* ---------- 2+3 — the parity sweep ---------- */
let compared = 0;
const driftSeen = new Set();
for (const [dirId, pkg] of packages) {
  for (const c of pkg.concepts) {
    const cid = c.meta.id;
    const original = getContentRecord(cid);
    if (!original) {
      fail(`${cid}: no original src/content record to compare against`);
      continue;
    }
    let assembled;
    try {
      assembled = recordFromPackage(pkg.course, { meta: c.meta, content: c.content });
    } catch (e) {
      fail(`${cid}: package content cannot assemble — ${e.message}`);
      continue;
    }

    /* 2 — canonical deep-equal (meta.order stripped on both sides) */
    const a = canonical(stripOrder(assembled));
    const b = canonical(stripOrder(original));
    if (a !== b) {
      fail(`${cid}: assembled ≠ original record (canonical JSON divergence)`);
      continue;
    }
    if (original.meta.order !== assembled.meta.order) {
      if (!DOCUMENTED_ORDER_DRIFT.has(cid) || dirId !== "drones") {
        fail(`${cid}: undocumented meta.order drift (record=${original.meta.order} meta.yaml=${assembled.meta.order})`);
        continue;
      }
      driftSeen.add(cid);
    }

    /* 3 — YAML round-trip of the assembled record is exact */
    let back;
    try {
      back = YAML.parse(YAML.stringify(assembled, { lineWidth: 0 }));
    } catch (e) {
      fail(`${cid}: YAML round-trip threw — ${e.message.split("\n")[0]}`);
      continue;
    }
    if (canonical(stripOrder(back)) !== canonical(stripOrder(original))) {
      fail(`${cid}: YAML round-trip diverges from the original record`);
      continue;
    }

    /* 4 — the generated registry entry equals the original record */
    const emitted = EAGER_CONTENT[cid];
    if (!emitted) {
      fail(`${cid}: missing from EAGER_CONTENT (generated registry)`);
      continue;
    }
    if (canonical(stripOrder(emitted)) !== canonical(stripOrder(original))) {
      fail(`${cid}: generated registry entry ≠ original record`);
      continue;
    }
    compared++;
  }
}
if (compared === 62 && failures === 0) ok(`byte-parity proven for ${compared}/62 concepts (package ⇄ record ⇄ YAML ⇄ generated registry)`);
else if (compared !== 62) fail(`parity sweep completed for only ${compared}/62 concepts`);

/* ---------- 5 — the drift pin ---------- */
const driftOk =
  driftSeen.size === DOCUMENTED_ORDER_DRIFT.size && [...driftSeen].every((id) => DOCUMENTED_ORDER_DRIFT.has(id));
if (driftOk) ok(`meta.order drift matches the documented set (${driftSeen.size} legacy drone records)`);
else fail(`meta.order drift set mismatch: seen ${[...driftSeen].sort().join(",") || "∅"}`);

/* ---------- 6 — content index parity (until the records retire) ---------- */
const idxOk = CONTENT_CONCEPT_IDS.length === 62;
if (idxOk) ok(`src/content index still carries all ${CONTENT_CONCEPT_IDS.length} records (retirement is a separate follow-up)`);
else fail(`content index holds ${CONTENT_CONCEPT_IDS.length} records, expected 62`);

if (failures > 0) {
  console.error(`\ncourse-content-parity: ${failures} FAILURE(S)`);
  process.exit(1);
}
console.log("\nCOURSE CONTENT PARITY: PASS");
