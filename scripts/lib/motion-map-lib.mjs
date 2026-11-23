/* ============================================================
   motion-map shared library (S303/S304) — ONE parser for the gate
   and the table generator, so the law and its report cannot drift.
   Exports: REGISTRY, REGISTRY_FILES, checkRegistry(), scanScene(),
   parseMotionIdeas(), ambientScanFiles(), SMIL, ID_RE.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";

/* shared files live at the REPO root regardless of scan root */
export const REGISTRY_ROOT = process.cwd();
const REPO = REGISTRY_ROOT;
/* ---------- the capability registry (self-verified below) ---------- */

export const REGISTRY_FILES = {
  "animations/ambient/shared": "src/components/animations/ambient/shared.tsx",
  /* W6-P6.1 — shared.tsx and kit.tsx are now pure barrels; the gate reads
     the sibling modules that hold the real bodies (Q8.2 split). */
  "animations/shared/devices": "src/components/animations/devices.tsx",
  "animations/shared/marks": "src/components/animations/marks.tsx",
};

/* key = resolved file path; mode = "always" | "prop:NAME@DEFAULT" */
export const REGISTRY = {
  "animations/ambient/shared": {
    Wire2: "always",
    FlowDot: "always",
    GlowNode: "always",
    PhaseDot: "always",
    Timed: "always",
    Ripple: "always",
  },
  "animations/shared/devices": {
    Wire: "prop:flow@false",
  },
  "animations/shared/marks": {
    Aura: "prop:pulse@true",
    Bearing: "prop:active@false",
  },
};
/* registry keys → absolute paths of the shared files (no extension) */
export const REGISTRY_ABS = new Map(
  Object.entries(REGISTRY_FILES).map(([key, rel]) => [path.join(REPO, rel).replace(/\.tsx$/, ""), key])
);

export const ANIM_IN_BODY = /<animate[\s>]|<animateTransform[\s>]|<animateMotion[\s>]|<set[\s>]|motion\.[a-z]/;

/* per-component body redirects (W6-P6.1 splits): a registered component
   whose BODY moved to a sibling barrel module. Key "module/Component",
   value = the file that now holds the real body. The registration itself
   stays under the module id scenes import from, so the capability
   detector keeps seeing every usage. (D8 lead — GlowNode split.) */
export const REGISTRY_BODY_REDIRECT = {
  "animations/ambient/shared/GlowNode": "src/components/animations/ambient/shared-glow.tsx",
  "animations/ambient/shared/Timed": "src/components/animations/ambient/shared-timing.tsx",
  "animations/ambient/shared/Ripple": "src/components/animations/ambient/shared-timing.tsx",
};

/* self-check: split each shared file on export boundaries and compare
   against the registry — instrument truth, never baselined */
export function checkRegistry() {
  const registryErrors = [];
  for (const [key, rel] of Object.entries(REGISTRY_FILES)) {
  const abs = path.join(REPO, rel);
  if (!fs.existsSync(abs)) {
    registryErrors.push(`registry: shared file missing: ${rel}`);
    continue;
  }
  const filesToScan = [rel];
  for (const [rk, rv] of Object.entries(REGISTRY_BODY_REDIRECT)) {
    if (rk.startsWith(`${key}/`)) filesToScan.push(rv);
  }
  const animating = new Set();
  for (const relFile of filesToScan) {
    const absFile = path.join(REPO, relFile);
    if (!fs.existsSync(absFile)) {
      registryErrors.push(`registry: shared file missing: ${relFile}`);
      continue;
    }
    const src = fs.readFileSync(absFile, "utf8");
    const segments = src.split(/^export /m).slice(1);
    for (const seg of segments) {
      const m = seg.match(/^(?:async )?function ([A-Za-z0-9_]+)/);
      if (!m) continue;
      if (ANIM_IN_BODY.test(seg)) animating.add(m[1]);
    }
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
  return registryErrors;
}

/* ---------- the JSX walker ---------- */

export const SMIL = /^(animate|animateTransform|animateMotion|set)$/;
export const ID_RE = /^[a-z][a-z0-9-]*$/;

/**
 * Scan one TSX scene file. Returns { records, imports } where records
 * is one entry per JSX open tag: { name, claim, selfMotion, hasSmilChild,
 * capKind } — capKind names the motion channel for identity strings.
 */
/** fallbackBase: repo-mirror dir for fixture scans (scenes whose
    shared-file imports resolve outside the scan root) */
export function scanScene(src, scenePath, fallbackBase) {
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
    for (const base of [path.dirname(scenePath), fallbackBase].filter(Boolean)) {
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

    const claimAttr = attrs.get("data-motion-map") ?? attrs.get("motionMap"); /* motionMap prop alias (D8, lead) */
    const claim = claimAttr && claimAttr.quoted ? claimAttr.v : claimAttr ? claimAttr.v.trim() : null;

    let selfMotion = false;
    let capKind = name;
    if (SMIL.test(name)) {
      /* claim carrier = immediate JSX parent */
      const parent = stack[stack.length - 1];
      if (parent?.rec) {
        parent.rec.hasSmilChild = true;
        /* FL29-w8b: a claimed carrier ABOVE the immediate parent also moves
           when a descendant animates — the base-pulse class, where the claim
           rides a wrapper <g data-motion-map> while the animates sit on
           grandchildren (g > circle > animate). Without this the generator
           filters the carrier out (selfMotion/hasSmilChild both false) and
           DROPS its row on regen (the row w5c 1d29375f lost), while the gate
           mis-files the live carrier as a tombstone. Nearest claimed
           ancestor only — precise, no blanket recursion. */
        for (let s = stack.length - 2; s >= 0; s--) {
          const anc = stack[s]?.rec;
          if (!anc) continue;
          if (anc.claim) { anc.hasSmilChild = true; break; }
        }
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

/* ---------- the ambient scan list (RB3-w5 — GAPS §1.1) ----------
   A loop's real bodies may live in sibling sub-modules (the W6-P6.1
   split precedent: "the gate reads the sibling modules that hold the
   real bodies"). The ambient scan is therefore <id>-loop.tsx PLUS the
   sorted <id>-loop-*.tsx siblings — deterministic, concept-scoped
   (the `<id>-loop-` prefix cannot match another concept), ONE
   implementation for the gate AND the table generator so the law and
   its report cannot drift. */
export function ambientScanFiles(root, module, id) {
  const dir = path.join(root, "src", "components", "animations", "ambient", module);
  const main = path.join(dir, `${id}-loop.tsx`);
  const files = fs.existsSync(main) ? [main] : [];
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir).sort()) {
      if (f.startsWith(`${id}-loop-`) && f.endsWith(".tsx")) {
        const p = path.join(dir, f);
        if (!files.includes(p)) files.push(p);
      }
    }
  }
  return files;
}

/* ---------- content parsing ---------- */

export function parseMotionIdeas(contentPath) {
  if (!fs.existsSync(contentPath)) return { ideas: [], schemaErrors: [], exists: false };
  const src = fs.readFileSync(contentPath, "utf8");
  /* keys arrive quoted ("motionIdeas": [) from the JSON-style emitters and
     unquoted from hand-written yaml/ts — accept both (D5, lead). */
  const key = src.match(/"?motionIdeas"?\s*:\s*\[/);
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
  const ids = [...block.matchAll(/\b"?id"?\s*:\s*"([a-z][a-z0-9-]*)"/g)].map((m) => m[1]);
  const ars = [...block.matchAll(/\b"?ar"?\s*:\s*"([^"]*)"/g)].map((m) => m[1]);
  const ens = [...block.matchAll(/\b"?en"?\s*:\s*"([^"]*)"/g)].map((m) => m[1]);
  const stepsLists = [...block.matchAll(/\b"?steps"?\s*:\s*\[([^\]]*)\]/g)].map((m) =>
    m[1].split(",").map((s) => s.trim()).filter(Boolean).map(Number)
  );
  if (!ids.length) schemaErrors.push(`motionIdeas declared but no parsable ids in ${path.relative(REPO, contentPath)}`);
  if (stepsLists.length && stepsLists.length !== ids.length) {
    schemaErrors.push(`motionIdeas: ${ids.length} ids vs ${stepsLists.length} steps lists in ${path.relative(REPO, contentPath)}`);
  }
  const ideas = ids.map((id, idx) => ({ id, ar: ars[idx] ?? "", en: ens[idx] ?? "", steps: stepsLists[idx] ?? [] }));
  const seen = new Set();
  for (const idea of ideas) {
    if (seen.has(idea.id)) schemaErrors.push(`motionIdeas: duplicate id "${idea.id}" in ${path.relative(REPO, contentPath)}`);
    seen.add(idea.id);
  }
  return { ideas, schemaErrors, exists: true };
}


/** S304 — shared claim grammar: "elementId:ideaId[+ideaId…]" */
export const CLAIM_RE = /^([a-z][a-z0-9-]*)\s*:\s*([a-z0-9+\-]+)$/;
export function parseClaim(claim) {
  const m = CLAIM_RE.exec((claim ?? "").trim());
  if (!m) return null;
  return { elementId: m[1], ideaIds: m[2].split("+") };
}
