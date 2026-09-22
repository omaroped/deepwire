#!/usr/bin/env node
/* ============================================================
   S303 — Gate D: motion-map — Law #3 machine-checked
   "NO MEANINGLESS MOTION — every moving element maps to a named
   concept" (LAWS.md #3) stops being an assertion and becomes data:

     · content declares the concept's pedagogical vocabulary:
       motionIdeas: [{ id, ar, en, steps }]          (src/content/*)
     · every moving element claims one idea:
       data-motion-map="{elementId}:{ideaId[+ideaId…]}"

   Findings (ratchet, tests/motion/motion-map-baseline.json):
     unmapped    — a motion source with no claim (the decorative mover)
     tombstone   — a claim on an element that never moves (asserts a falsehood)
     dead-idea   — a declared idea no element ever visualizes (dead pedagogy)
     unknown-idea— a claim referencing an undeclared idea (ungoverned vocabulary)

   Motion sources (static, over-approximating on purpose):
     · raw SMIL: <animate|animateTransform|animateMotion|set> — claim
       lives on the immediate JSX parent
     · framer: <motion.*> — claim on the element itself
     · shared/kit components that animate internally — claim on the
       component tag (the CAPABILITY registry below, keyed by import
       path suffix; conditional components list their prop:
       prop:flow@false = motion only when the prop is truthy)

   Instrument truth (the L7 discipline): the registry self-verifies
   against the real shared files on EVERY run — an "always" entry
   whose body lost its animation, an unregistered export that grew
   one, or a "never" body that gained one, fails the gate itself.
   The registry cannot drift silently.

   Identity scheme: occurrence-indexed per file ({tag}:{n}), the
   gate-seam house convention. Any mapping fix batch shifts indices
   downstream — recount in full and regenerate the baseline in the
   same commit; never trust the fresh delta alone (MISTAKES.md L7).

   Fixture mode: `node scripts/gate-motion-map.mjs <root>` scans a
   self-contained fixture tree (its own manifest + src/) with the
   baseline bypassed — the S290 must-fail contract lives in
   tests/motion-map-fixture.test.mjs.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();
const POSITIONAL = process.argv.slice(2).filter((a) => !a.startsWith("--"))[0];
const ROOT = path.resolve(POSITIONAL ?? "."); /* fixture-root override */
const UPDATE = process.argv.includes("--update-baseline");
const BASELINE = path.join(REPO, "tests", "motion", "motion-map-baseline.json");

/* ---------- the capability registry (self-verified below) ---------- */

const REGISTRY_FILES = {
  "animations/ambient/shared": "src/components/animations/ambient/shared.tsx",
  "animations/shared": "src/components/animations/shared.tsx",
  "animations/drones/kit": "src/components/animations/drones/kit.tsx",
};

/* key = resolved file path; mode = "always" | "prop:NAME@DEFAULT" */
const REGISTRY = {
  "animations/ambient/shared": {
    Wire2: "always",
    FlowDot: "always",
    GlowNode: "always",
    PhaseDot: "always",
    Timed: "always",
    Ripple: "always",
  },
  "animations/shared": {
    Wire: "prop:flow@false",
    Aura: "prop:pulse@true",
    Bearing: "prop:active@false",
  },
  "animations/drones/kit": {
    Rotor: "prop:spin@true",
    QuadTop: "always",
    PlaneSide: "always",
    MotorGlyph: "always",
    AntennaGlyph: "always",
    ServoGlyph: "always",
  },
};
/* registry keys → absolute paths of the shared files (no extension) */
const REGISTRY_ABS = new Map(
  Object.entries(REGISTRY_FILES).map(([key, rel]) => [path.join(REPO, rel).replace(/\.tsx$/, ""), key])
);

const ANIM_IN_BODY = /<animate[\s>]|<animateTransform[\s>]|<animateMotion[\s>]|<set[\s>]|motion\.[a-z]/;

/* self-check: split each shared file on export boundaries and compare
   against the registry — instrument truth, never baselined */
const registryErrors = [];
for (const [key, rel] of Object.entries(REGISTRY_FILES)) {
  const abs = path.join(REPO, rel);
  if (!fs.existsSync(abs)) {
    registryErrors.push(`registry: shared file missing: ${rel}`);
    continue;
  }
  const src = fs.readFileSync(abs, "utf8");
  const segments = src.split(/^export /m).slice(1);
  const animating = new Set();
  for (const seg of segments) {
    const m = seg.match(/^(?:async )?function ([A-Za-z0-9_]+)/);
    if (!m) continue;
    if (ANIM_IN_BODY.test(seg)) animating.add(m[1]);
  }
  for (const [name, mode] of Object.entries(REGISTRY[key] ?? {})) {
    const has = animating.has(name);
    if (mode === "always" && !has) registryErrors.push(`registry: ${key}/${name} is "always" but its body no longer animates`);
    if (mode.startsWith("prop:") && !has) registryErrors.push(`registry: ${key}/${name} is conditional but its body no longer animates`);
    animating.delete(name);
  }
  for (const name of animating) {
    registryErrors.push(`registry: ${key}/${name} animates internally but is not registered (add it, or the law is blind here)`);
  }
}

/* ---------- the JSX walker ---------- */

const SMIL = /^(animate|animateTransform|animateMotion|set)$/;
const ID_RE = /^[a-z][a-z0-9-]*$/;

/**
 * Scan one TSX scene file. Returns { records, imports } where records
 * is one entry per JSX open tag: { name, claim, selfMotion, hasSmilChild,
 * capKind } — capKind names the motion channel for identity strings.
 */
function scanScene(src, scenePath) {
  /* import map: local name → { path, orig } */
  const imports = new Map();
  const imp = /import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*["']([^"']+)["']/g;
  for (const m of src.matchAll(imp)) {
    for (const part of m[1].split(",")) {
      const t = part.trim();
      if (!t) continue;
      const as = t.match(/^(\S+)\s+as\s+(\S+)$/);
      const orig = as ? as[1] : t;
      const local = as ? as[2] : t;
      imports.set(local, { path: m[2], orig });
    }
  }

  const registryKeyOf = (importPath) => {
    /* resolve against the scene's own directory; in fixture mode the
       fixture tree may not carry the shared files — fall back to the
       same relative position in the real repo (fixtures import the
       REAL components — that is the point of their claims) */
    for (const base of [path.dirname(scenePath), path.join(REPO, path.relative(ROOT, path.dirname(scenePath)))]) {
      const key = REGISTRY_ABS.get(path.resolve(base, importPath).replace(/\.tsx$/, ""));
      if (key) return key;
    }
    return null;
  };

  const capability = (name) => {
    if (name.startsWith("motion.")) return { motion: true, kind: name };
    const info = imports.get(name);
    if (!info) return { motion: false, kind: name };
    const key = registryKeyOf(info.path);
    if (!key) return { motion: false, kind: name };
    const mode = REGISTRY[key][info.orig];
    if (!mode) return { motion: false, kind: name };
    return { motion: true, mode, kind: name, registry: key };
  };

  const records = [];
  const stack = []; /* { name, rec } */
  const occ = new Map(); /* per-file motion-source occurrence counters */
  let i = 0;
  const n = src.length;
  let line = 1;
  const lineAt = (pos) => {
    let l = line;
    for (let k = i; k < pos && k < n; k++) if (src[k] === "\n") l++;
    return l;
  };

  function skipString(q) {
    /* i at the quote; returns past the close (template-aware) */
    if (q === "`") {
      i++;
      while (i < n) {
        if (src[i] === "\\") { i += 2; continue; }
        if (src[i] === "$" && src[i + 1] === "{") {
          i += 2;
          let d = 1;
          while (i < n && d) {
            if (src[i] === "`") { skipString("`"); continue; }
            if (src[i] === "'" || src[i] === '"') { skipString(src[i]); continue; }
            if (src[i] === "{") d++;
            else if (src[i] === "}") d--;
            i++;
          }
          continue;
        }
        if (src[i] === "`") { i++; return; }
        i++;
      }
      return;
    }
    i++;
    while (i < n) {
      if (src[i] === "\\") { i += 2; continue; }
      if (src[i] === q) { i++; return; }
      i++;
    }
  }

  function skipComment() {
    if (src[i] === "/" && src[i + 1] === "/") { while (i < n && src[i] !== "\n") i++; return; }
    if (src[i] === "/" && src[i + 1] === "*") { i += 2; while (i < n && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; return; }
    if (src.startsWith("<!--", i)) { i += 4; while (i < n && !src.startsWith("-->", i)) i++; i += 3; return; }
  }

  /* parse attrs from i (after the name) to '>' or '/>'; null on any
     non-JSX shape (comparison false-positives) */
  function parseAttrs() {
    const attrs = new Map();
    for (;;) {
      while (i < n && /\s/.test(src[i])) { if (src[i] === "\n") line++; i++; }
      if (i >= n) return null;
      if (src[i] === ">") { i++; return { attrs, selfClose: false }; }
      if (src[i] === "/" && src[i + 1] === ">") { i += 2; return { attrs, selfClose: true }; }
      const am = /^[A-Za-z_][\w:.-]*/.exec(src.slice(i, i + 64));
      if (!am) return null;
      const name = am[0];
      i += name.length;
      while (i < n && /\s/.test(src[i])) { if (src[i] === "\n") line++; i++; }
      if (src[i] === "=") {
        i++;
        while (i < n && /\s/.test(src[i])) { if (src[i] === "\n") line++; i++; }
        const q = src[i];
        if (q === '"' || q === "'") {
          const start = i;
          skipString(q);
          attrs.set(name, { v: src.slice(start + 1, i - 1), quoted: true });
        } else if (src[i] === "{") {
          const start = i;
          i++;
          let d = 1;
          while (i < n && d) {
            const ch = src[i];
            if (ch === "'" || ch === '"') { skipString(ch); continue; }
            if (ch === "`") { skipString("`"); continue; }
            if (ch === "{" ) d++;
            else if (ch === "}") d--;
            i++;
          }
          attrs.set(name, { v: src.slice(start + 1, i - 1).trim(), quoted: false });
        } else {
          const bm = /^[^\s>/{}]+/.exec(src.slice(i, i + 64));
          if (!bm) return null;
          attrs.set(name, { v: bm[0], quoted: false });
          i += bm[0].length;
        }
      } else {
        attrs.set(name, { v: "true", quoted: false, bare: true });
      }
    }
  }

  function handleOpen() {
    const startLine = line;
    let name = "";
    if (src[i + 1] === ">") { /* fragment <>, no attrs */
      i += 2;
      const rec = { name: "fragment", claim: null, selfMotion: false, hasSmilChild: false, capKind: "fragment", line: startLine };
      records.push(rec);
      stack.push({ name: "", rec });
      return;
    }
    const nm = /^[A-Za-z][\w.]*/.exec(src.slice(i + 1, i + 80));
    if (!nm) { i++; return; } /* comparison or noise */
    name = nm[0];
    i += 1 + name.length;
    const parsed = parseAttrs();
    if (!parsed) { i++; return; } /* not JSX after all */
    const { attrs, selfClose } = parsed;

    const claimAttr = attrs.get("data-motion-map");
    const claim = claimAttr && claimAttr.quoted ? claimAttr.v : claimAttr ? claimAttr.v.trim() : null;

    let selfMotion = false;
    let capKind = name;
    if (SMIL.test(name)) {
      /* claim carrier = immediate JSX parent */
      const parent = stack[stack.length - 1];
      if (parent?.rec) {
        parent.rec.hasSmilChild = true;
        capKind = `${parent.rec.name}>${name}`;
        if (!parent.rec.claim) {
          const k = name;
          occ.set(k, (occ.get(k) ?? 0) + 1);
          records.push({ name: parent.rec.name, claim: null, selfMotion: true, hasSmilChild: true, capKind: `${name}#${occ.get(k)}`, line: startLine, unmapped: `${name}:${occ.get(k)}` });
        }
      }
    } else {
      const cap = capability(name);
      if (cap.motion) {
        let truthy = true;
        if (cap.mode?.startsWith("prop:")) {
          const [pname, def] = cap.mode.slice(5).split(/[@]/); /* "spin@true" → pname=spin, def=true */
          const a = attrs.get(pname);
          truthy = a ? (a.bare || a.v === "true" || !a.quoted ? true : a.v === "false" ? false : true) : def === "true";
        }
        if (truthy) {
          selfMotion = true;
          occ.set(name, (occ.get(name) ?? 0) + 1);
          capKind = `${name}#${occ.get(name)}`;
        }
      }
    }

    const rec = { name: name || "fragment", claim, selfMotion, hasSmilChild: false, capKind, line: startLine };
    records.push(rec);
    if (selfMotion && !claim) rec.unmapped = capKind; /* open or self-closing */
    if (!selfClose && name) stack.push({ name, rec });
  }

  function handleClose() {
    i += 2;
    const nm = /^[\w.]*>?/.exec(src.slice(i, i + 80));
    const name = nm ? nm[0].replace(/>$/, "") : "";
    i += nm ? nm[0].length : 1;
    if (name === "") { stack.pop(); return; } /* </> */
    for (let k = stack.length - 1; k >= 0; k--) {
      if (stack[k].name === name) { stack.length = k; return; }
    }
    /* stray close — ignore */
  }

  function scanUntil(depthGuard) {
    /* expression-level brace depth (children braces recurse freely) */
    let braceDepth = 0;
    while (i < n) {
      const c = src[i];
      if (c === "\n") { line++; i++; continue; }
      if (c === '"' || c === "'") { skipString(c); continue; }
      if (c === "`") { skipString("`"); continue; }
      if (c === "/" && (src[i + 1] === "/" || src[i + 1] === "*")) { skipComment(); continue; }
      if (src.startsWith("<!--", i)) { skipComment(); continue; }
      if (c === "<") {
        if (src[i + 1] === "/") { handleClose(); continue; }
        if (i + 1 < n && /[A-Za-z>]/.test(src[i + 1])) { handleOpen(); continue; }
        i++;
        continue;
      }
      if (c === "{") {
        if (braceDepth === 0 && depthGuard && depthGuard()) return;
        braceDepth++;
        i++;
        continue;
      }
      if (c === "}") {
        if (braceDepth === 0) return; /* closes the expression we were scanned from */
        braceDepth--;
        i++;
        continue;
      }
      i++;
    }
  }

  scanUntil(null);
  return records;
}

/* ---------- content parsing ---------- */

function parseMotionIdeas(contentPath) {
  if (!fs.existsSync(contentPath)) return { ideas: [], schemaErrors: [], exists: false };
  const src = fs.readFileSync(contentPath, "utf8");
  const key = src.match(/motionIdeas\s*:\s*\[/);
  if (!key) return { ideas: [], schemaErrors: [], exists: true };
  /* bracket-match the array, string-aware */
  let d = 1;
  let k = key.index + key[0].length;
  while (k < src.length && d) {
    const ch = src[k];
    if (ch === '"' || ch === "'" || ch === "`") {
      const q = ch;
      k++;
      while (k < src.length) {
        if (src[k] === "\\") { k += 2; continue; }
        if (src[k] === q) break;
        k++;
      }
    } else if (ch === "[") d++;
    else if (ch === "]") d--;
    k++;
  }
  const block = src.slice(key.index + key[0].length, k - 1);
  const schemaErrors = [];
  const ids = [...block.matchAll(/\bid\s*:\s*"([a-z][a-z0-9-]*)"/g)].map((m) => m[1]);
  const stepsLists = [...block.matchAll(/\bsteps\s*:\s*\[([^\]]*)\]/g)].map((m) =>
    m[1].split(",").map((s) => s.trim()).filter(Boolean).map(Number)
  );
  if (!ids.length) schemaErrors.push(`motionIdeas declared but no parsable ids in ${path.relative(REPO, contentPath)}`);
  if (stepsLists.length && stepsLists.length !== ids.length) {
    schemaErrors.push(`motionIdeas: ${ids.length} ids vs ${stepsLists.length} steps lists in ${path.relative(REPO, contentPath)}`);
  }
  const ideas = ids.map((id, idx) => ({ id, steps: stepsLists[idx] ?? [] }));
  const seen = new Set();
  for (const idea of ideas) {
    if (seen.has(idea.id)) schemaErrors.push(`motionIdeas: duplicate id "${idea.id}" in ${path.relative(REPO, contentPath)}`);
    seen.add(idea.id);
  }
  return { ideas, schemaErrors, exists: true };
}

/* ---------- the gate over every concept ---------- */

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));
const findings = []; /* ratchetable */
const hard = []; /* never baselined: schema/claim-format errors */
let filesScanned = 0;
let sources = 0;
let mapped = 0;

for (const c of manifest.concepts) {
  const guided = path.join(ROOT, "src", "components", "animations", c.module, `${c.id}-scene.tsx`);
  const ambient = path.join(ROOT, "src", "components", "animations", "ambient", c.module, `${c.id}-loop.tsx`);
  const content = path.join(ROOT, "src", "content", c.module, `${c.id}.ts`);

  const { ideas, schemaErrors } = parseMotionIdeas(content);
  const declared = new Set(ideas.map((x) => x.id));
  for (const e of schemaErrors) hard.push(`${c.id}: ${e}`);
  for (const idea of ideas) {
    for (const s of idea.steps) {
      if (!Number.isInteger(s) || s < 0 || s > 5) hard.push(`${c.id}: motionIdeas/${idea.id} step ${s} outside 0–5`);
    }
  }

  const claimed = new Set();
  for (const [kind, p] of [["guided", guided], ["ambient", ambient]]) {
    if (!fs.existsSync(p)) continue;
    filesScanned++;
    const records = scanScene(fs.readFileSync(p, "utf8"), p);
    for (const rec of records) {
      const isMotion = rec.selfMotion || rec.hasSmilChild;
      if (rec.unmapped) {
        sources++;
        findings.push(`${kind}/${c.id}: unmapped ${rec.unmapped}`);
        continue;
      }
      if (isMotion) sources++;
      if (!rec.claim) continue;
      /* the claim format: elementId:ideaId[+ideaId…] */
      const cm = /^([a-z][a-z0-9-]*)\s*:\s*([a-z0-9+\-]+)$/.exec(rec.claim.trim());
      if (!cm) {
        hard.push(`${kind}/${c.id}: malformed data-motion-map "${rec.claim}" on ${rec.name} (want elementId:ideaId[+ideaId])`);
        continue;
      }
      const [, elementId, ideaList] = cm;
      const ideaIds = ideaList.split("+");
      if (isMotion) mapped++;
      for (const ideaId of ideaIds) {
        claimed.add(ideaId);
        if (!declared.has(ideaId)) {
          findings.push(`${kind}/${c.id}: unknown-idea ${ideaId} on ${elementId}`);
        }
      }
      if (!isMotion) {
        findings.push(`${kind}/${c.id}: tombstone ${elementId} (${rec.name} never moves)`);
      }
    }
  }

  if (declared.size) {
    for (const idea of ideas) {
      if (!claimed.has(idea.id)) findings.push(`${c.id}: dead-idea ${idea.id} (declared, never visualized)`);
    }
  }
}

/* ---------- verdict ---------- */

const FIXTURE = path.resolve(ROOT) !== path.resolve(REPO);
if (registryErrors.length) {
  console.error("✗ gate-motion-map: registry self-check FAILED (instrument truth)");
  for (const e of registryErrors) console.error("  ✗ " + e);
  process.exit(1);
}

if (UPDATE && !FIXTURE) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ generatedAt: "ratchet", count: findings.length, entries: findings }, null, 2) + "\n");
  console.log(`gate-motion-map: baseline updated — ${findings.length} finding(s)`);
  process.exit(0);
}

let baseline = { entries: [] };
try { baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")); } catch {}
const known = new Set(baseline.entries ?? []);
if (FIXTURE) known.clear(); /* the must-fail contract is always fresh */

const fresh = findings.filter((f) => !known.has(f));
if (fresh.length) {
  console.error(`✗ gate-motion-map: ${fresh.length} NEW finding(s) (baseline ${known.size})`);
  for (const f of fresh.slice(0, 12)) console.error("  ✗ " + f);
  if (fresh.length > 12) console.error(`  … and ${fresh.length - 12} more`);
  process.exit(1);
}
if (hard.length) {
  console.error(`✗ gate-motion-map: ${hard.length} schema/format error(s) — never baselined`);
  for (const h of hard.slice(0, 12)) console.error("  ✗ " + h);
  process.exit(1);
}
if (FIXTURE) {
  if (findings.length) {
    console.log(`gate-motion-map[fixture]: ${findings.length} finding(s):`);
    for (const f of findings) console.log("  · " + f);
  } else {
    console.log("gate-motion-map[fixture]: clean");
  }
  process.exit(0);
}
console.log(`✓ gate-motion-map: ${filesScanned} scene files — ${sources} motion sources, ${mapped} mapped; ${findings.length} known, 0 new; registry verified`);
