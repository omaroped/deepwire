#!/usr/bin/env node
/* S148 — concept-of-path: the affected slice.
 *
 * Given a list of changed repository paths, decide which audit slice the
 * change touches. The mapping DECISIONS live in ci/path-map.json (reviewed
 * data beside the workflow); this script implements only:
 *   1. the glob engine (segments; `:name` captures; `**` crosses slashes)
 *   2. first-match-wins rule evaluation
 *   3. manifest-validated scope verbs: all | module | concept | none
 *
 * Everything the mapper derives is anchored to tests/audit/concept-manifest.json
 * (the canonical 62-concept registry). A capture naming an unknown concept or
 * module makes the rule NOT match — the path stays unknown and the caller
 * fails open to a FULL audit (S149).
 *
 * Output contract (stdout JSON):
 *   { mode: "full"|"slice"|"none",
 *     concepts: [...],           // every id when full; sorted slice otherwise
 *     estimatedStates: number,   // via tests/audit/state-math.mjs (ONE definition)
 *     matches: [{ path, glob, scope, reason }],
 *     unknownPaths: [...] }      // non-empty → caller must treat as full (fail-open)
 *
 * CLI: node scripts/concept-of-path.mjs --paths "a" --paths "b"   (or --paths-file f)
 * Library: import { mapPaths, loadMap } — unit-tested in tests/ci/concept-of-path.test.mjs
 */

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { expectedStates } from "../tests/audit/state-math.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
export const MAP_PATH = resolve(HERE, "../ci/path-map.json");
export const MANIFEST_PATH = resolve(HERE, "../tests/audit/concept-manifest.json");

/* ---------- manifest (canonical anchors) ---------- */

let manifestCache = null;
export function loadManifest(path = MANIFEST_PATH) {
  if (!manifestCache || path !== MANIFEST_PATH) {
    manifestCache = JSON.parse(readFileSync(path, "utf8"));
  }
  return manifestCache;
}

/* ---------- path map (reviewed data) ---------- */

export function loadMap(path = MAP_PATH) {
  const map = JSON.parse(readFileSync(path, "utf8"));
  if (!Array.isArray(map.rules) || map.rules.length === 0) {
    throw new Error(`path map ${path}: no rules`);
  }
  for (const [i, r] of map.rules.entries()) {
    for (const key of ["glob", "scope", "reason"]) {
      if (typeof r[key] !== "string" || !r[key]) throw new Error(`path map rule #${i}: missing "${key}"`);
    }
    if (!["all", "module", "concept", "none"].includes(r.scope)) {
      throw new Error(`path map rule #${i}: unknown scope "${r.scope}"`);
    }
  }
  return map;
}

/* ---------- glob engine ----------
 * SEGMENT-WALKING matcher (S148 bug lesson: a single monolithic regex with a
 * lazy capture followed by an optional `**` tail resolves the capture as
 * EMPTY — one regex pass yields ONE capture assignment, and the wrong one is
 * picked first. Walking segment by segment removes the ambiguity: a bare
 * `:name` segment captures the WHOLE segment, `:name` inside a segment is
 * anchored to that segment's literals, `**` is decided structurally).
 *
 * Segment grammar (no slashes inside a segment):
 *   `:name`    capture — lazily consumes up to the next literal IN THE SEGMENT
 *   `*`        any run of non-slash characters
 *   `**`       as a FULL segment — matches any run of remaining segments (≥0)
 * Everything else is literal. Captures are extracted for manifest validation.
 */
const segmentCache = new Map();
function segmentMatcher(seg, names) {
  const cached = segmentCache.get(seg);
  if (cached) {
    for (const m of cached.source.match(/\(\?<([A-Za-z0-9_]+)>/g) ?? []) names.push(m.slice(3, -1));
    return cached;
  }
  let re = "";
  let i = 0;
  while (i < seg.length) {
    const ch = seg[i];
    if (ch === ":") {
      let j = i + 1;
      while (j < seg.length && /[A-Za-z0-9_]/.test(seg[j])) j++;
      const name = seg.slice(i + 1, j);
      if (!name) throw new Error(`segmentMatcher: bare ":" in "${seg}"`);
      names.push(name);
      // lazy capture: stop at the next literal character if any, else segment end
      const nextLit = j < seg.length ? seg[j].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : "";
      re += nextLit ? `(?<${name}>.*?)` : `(?<${name}>.+)`;
      i = j;
    } else if (ch === "*") {
      re += "[^/]*";
      i++;
    } else {
      re += ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      i++;
    }
  }
  const compiled = new RegExp("^" + re + "$");
  segmentCache.set(seg, compiled);
  return compiled;
}

function globMatcher(glob) {
  const patternSegments = glob.split("/");
  const names = [];
  const compiledSegments = [];
  let doubleStar = false;
  for (const seg of patternSegments) {
    if (seg === "**") {
      if (seg !== patternSegments[patternSegments.length - 1]) {
        throw new Error(`globMatcher: "**" must be the last segment in "${glob}"`);
      }
      doubleStar = true;
      break;
    }
    compiledSegments.push(segmentMatcher(seg, names));
  }
  return function match(pathSegments) {
    const captures = {};
    if (doubleStar) {
      if (pathSegments.length < compiledSegments.length) return null;
    } else if (pathSegments.length !== compiledSegments.length) {
      return null;
    }
    for (let s = 0; s < compiledSegments.length; s++) {
      const m = compiledSegments[s].exec(pathSegments[s]);
      if (!m) return null;
      Object.assign(captures, m.groups ?? {});
    }
    return captures; // `**` (if present) already implies the remaining segments matched
  };
}

export const _internals = { globMatcher, segmentMatcher };

/* ---------- rule matching + manifest validation ---------- */

function matchRule(path, rule, manifest) {
  const match = globMatcher(rule.glob);
  const m = match(path.replace(/^\//, "").split("/"));
  if (!m) return null;
  const captures = m;
  const moduleIds = new Set(manifest.moduleIds);
  const conceptById = new Map(manifest.concepts.map((c) => [c.id, c]));

  if (rule.scope === "module") {
    const mod = rule.capture ? captures[rule.capture] : rule.module;
    if (!mod || !moduleIds.has(mod)) return null; // unknown module → rule does not match (fail-open later)
    return { scope: "module", module: mod, captures };
  }
  if (rule.scope === "concept") {
    const id = rule.capture ? captures[rule.capture] : rule.concept;
    const c = id ? conceptById.get(id) : null;
    if (!c) return null; // unknown concept → rule does not match (fail-open later)
    // cross-check: a rule that also captured a module must agree with the manifest
    const modCap = rule.capture === "module" ? null : rule.module ?? captures.module ?? (captures.id ? conceptById.get(captures.id)?.module : null);
    const pathModule = captures.module ?? null;
    if (pathModule && pathModule !== c.module) return null; // lie in the path → not a match
    if (modCap && modCap !== c.module) return null;
    return { scope: "concept", concept: c.id, captures };
  }
  return { scope: rule.scope, captures };
}

/* ---------- public API ---------- */

export function mapPaths(paths, { mapPath = MAP_PATH, manifestPath = MANIFEST_PATH } = {}) {
  const map = loadMap(mapPath);
  const manifest = loadManifest(manifestPath);
  const matches = [];
  const unknownPaths = [];
  const hitScopes = [];

  for (const raw of paths) {
    const path = String(raw).trim().replace(/^\.\//, "");
    if (!path) continue;
    let hit = null;
    for (const rule of map.rules) {
      const hit2 = matchRule(path, rule, manifest);
      if (hit2) {
        hit = { path, glob: rule.glob, scope: hit2.scope, reason: rule.reason, detail: hit2 };
        break; // first match wins
      }
    }
    if (!hit) {
      unknownPaths.push(path);
      continue;
    }
    matches.push(hit);
    hitScopes.push(hit);
  }

  const allIds = manifest.concepts.map((c) => c.id);
  const byModule = (mod) => manifest.concepts.filter((c) => c.module === mod).map((c) => c.id);

  // escalation: any scope "all" match, or ANY unknown path, → FULL catalog (fail-open, S149)
  const escalate = unknownPaths.length > 0 || hitScopes.some((h) => h.scope === "all");
  let mode, concepts;
  if (escalate) {
    mode = "full";
    concepts = allIds;
  } else if (hitScopes.length === 0) {
    mode = "none";
    concepts = [];
  } else {
    const set = new Set();
    for (const h of hitScopes) {
      if (h.scope === "module") byModule(h.detail.module).forEach((id) => set.add(id));
      else if (h.scope === "concept") set.add(h.detail.concept);
    }
    mode = set.size ? "slice" : "none";
    concepts = [...set].sort();
  }

  const estimatedStates = concepts.length
    ? expectedStates(manifest, { concepts }).total
    : 0;

  return {
    mode,
    concepts,
    catalogSize: allIds.length, // S149: the anchor for coverage meta + sampling math
    estimatedStates,
    matches: matches.map((m) => ({ path: m.path, glob: m.glob, scope: m.scope, reason: m.reason })),
    unknownPaths,
  };
}

/* ---------- CLI ---------- */

function cli() {
  const argv = process.argv.slice(2);
  const getFlag = (name) => {
    const vals = [];
    for (let i = 0; i < argv.length; i++) {
      if (argv[i] === name) vals.push(argv[++i]);
      else if (argv[i].startsWith(name + "=")) vals.push(argv[i].slice(name.length + 1));
    }
    return vals;
  };
  let paths = getFlag("--paths");
  const file = getFlag("--paths-file")[0];
  if (file) {
    if (!existsSync(file)) {
      console.error(`concept-of-path: paths-file not found: ${file}`);
      process.exit(2);
    }
    paths = paths.concat(readFileSync(file, "utf8").split("\n"));
  }
  if (!paths.length) {
    console.error("usage: concept-of-path.mjs --paths <path> [--paths <path> ... | --paths-file <file>]");
    process.exit(2);
  }
  const result = mapPaths(paths);
  console.log(JSON.stringify(result, null, 2));
  // exit code: 0 always — the DECISION is the output; enforcement belongs to the caller (S149)
  process.exit(0);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  cli();
}
