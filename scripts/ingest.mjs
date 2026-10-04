#!/usr/bin/env bun
/* ============================================================
   Q7.7 — source-document ingest CLI (ADR-0017 course packages).

   bun run ingest <source.md> --course <id> [--phase <id>]
                  [--write] [--root <dir>] [--staging <dir>]
                  [--minutes N] [--difficulty N]

   Turns ONE structured Markdown source into course-package
   SKELETONS: <root>/courses/<course>/concepts/<slug>/
   {meta,content,citations}.yaml + the phase assignment appended
   to course.yaml. Dependency-free per the S051-S056 diet law:
   the parser below is hand-rolled (zod stays banned; `yaml` —
   already installed for ADR-0017 D3 — emits the files).

   Source convention (living example:
   tests/fixtures/ingest-source-sample.md, AR-first per law):
     ## <AR title> (id: kebab-slug)  H2 = concept start; the kebab
                                     id MUST come from the marker —
                                     Arabic titles do not slugify
     > tagline                       blockquote = AR tagline
     paragraphs ...                  AR body paragraphs (first 3 kept, M12)
     ### analogy — <AR title>        the next paragraph = the analogy
     ### key terms                   list/table: Term | gloss | definition
     ### real world                  list items = real-world facts
     [^id] / (source: URL)           citation markers on any claim
     [^id]: https://...              footnote definitions (anywhere)

   CITATIONS LAW: every extracted claim lands in citations.yaml as
   {id, text, source, line} — source = the footnote/inline URL,
   or "UNVERIFIED" when the claim carries no marker; `line` is the
   source-document anchor for human verification. The CLI prints a
   WARNING summary (count of unverified claims) — uncited content
   never ships silently — and a concept with ZERO claims is an
   ingest error (the law needs >=1 citation entry per concept).

   SKELETON CONTRACT: meta/content are law-shaped but scene-less.
   Every `en: ""` placeholder is marked TODO-TRANSLATE in the file
   header and FAILS courses:validate by design (empty strings fail
   the validator — fail-closed until translated). scene.yaml and
   quiz.yaml are authored later (Q7.8/Q7.9), never ingested.

   DRY-RUN default: everything lands in a temp staging dir (mirror
   of the package layout) and the tree is printed. Staging copies
   the course's EXISTING concept folders too, so the preview
   assembles + validates as a whole package — the only validator
   errors left are the by-design skeleton gaps (en:"" + scene).
   --write lands it in courses/<course> — and REFUSES (exit 1) if
   any target concept folder already exists. Ingest is not
   idempotent by design: rerunning on the same source must fail
   loudly, not silently overwrite a folder that may carry hand edits.
   ============================================================ */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";

/* ---------- CLI ---------- */
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : undefined;
};
const has = (name) => args.includes(name);
const USAGE = `usage: bun run ingest <source.md> --course <id> [--phase <id>] [--write]
                 [--root <dir>] [--staging <dir>] [--minutes N] [--difficulty N]`;

const SOURCE = args.find((a) => !a.startsWith("--"));
const COURSE = flag("--course");
const PHASE = flag("--phase");
const ROOT = flag("--root") ? path.resolve(flag("--root")) : path.resolve(import.meta.dir, "..");
const WRITE = has("--write");
const MINUTES = Number(flag("--minutes") ?? 6);
const DIFFICULTY = Number(flag("--difficulty") ?? 1);

if (has("--help") || has("-h") || !SOURCE || !COURSE) {
  console.error(USAGE);
  console.error("  (dry-run by default — add --write to land in courses/<course>)");
  process.exit(1);
}
if (!Number.isInteger(MINUTES) || MINUTES < 1 || MINUTES > 30) {
  console.error(`✗ --minutes must be an integer in [1, 30] (meta.minutes law), got ${flag("--minutes")}`);
  process.exit(1);
}
if (!Number.isInteger(DIFFICULTY) || DIFFICULTY < 1 || DIFFICULTY > 3) {
  console.error(`✗ --difficulty must be an integer in [1, 3], got ${flag("--difficulty")}`);
  process.exit(1);
}
if (!fs.existsSync(SOURCE)) {
  console.error(`✗ source file not found: ${SOURCE}`);
  process.exit(1);
}
const courseDir = path.join(ROOT, "courses", COURSE);
if (!fs.existsSync(path.join(courseDir, "course.yaml"))) {
  console.error(`✗ course "${COURSE}" has no package at ${courseDir}/course.yaml — ingest fills EXISTING courses only.`);
  process.exit(1);
}

const warnings = [];
const warn = (m) => warnings.push(m);

/* ---------- citation helpers ----------
 * A claim's source = first COVERAGE marker: an inline (source: URL)
 * or a defined [^id] footnote; several markers join with " ; ".
 * No marker at all => "UNVERIFIED" (the citations law). */
const FOOTNOTE_DEF = /^\[\^([A-Za-z0-9-]+)\]:\s*(.+)$/;
const FOOTNOTE_USE = /\[\^([A-Za-z0-9-]+)\]/g;
const INLINE_SOURCE = /\((?:source|sources):\s*([^)]+)\)/g;

function collectFootnotes(lines) {
  const map = new Map();
  let inComment = false;
  for (const l of lines) {
    const t = l.trim();
    /* comment banners may DEMO the "[^id]: url" syntax — never collect those */
    if (inComment) {
      if (t.includes("-->")) inComment = false;
      continue;
    }
    if (t.startsWith("<!--")) {
      if (!t.includes("-->")) inComment = true;
      continue;
    }
    const m = t.match(FOOTNOTE_DEF);
    if (m) map.set(m[1], m[2].trim());
  }
  return map;
}

function resolveCitation(rawText, footnotes) {
  const found = [];
  for (const m of rawText.matchAll(INLINE_SOURCE)) found.push(m[1].trim());
  for (const m of rawText.matchAll(FOOTNOTE_USE)) {
    const def = footnotes.get(m[1]);
    if (def) found.push(def);
    else warn(`unknown footnote [^${m[1]}] — claim treated as UNVERIFIED (add "[^${m[1]}]: <url>" to the source)`);
  }
  const clean = rawText
    .replaceAll(INLINE_SOURCE, "")
    .replaceAll(FOOTNOTE_USE, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([.،؛:!؟])/g, "$1")
    .trim();
  return { text: clean, source: found.length ? found.join(" ; ") : "UNVERIFIED" };
}

/* ---------- markdown parser (the light convention) ---------- */
const H2 = /^##\s+(?!#)(.+)$/;
const H3 = /^###\s+(.+)$/;
const QUOTE = /^>\s?(.*)$/;
const LIST = /^[-*]\s+(.+)$/;
const TABLE = /^\s*\|(.+)\s*$/;
const ID_MARKER = /\(id:\s*([a-z][a-z0-9-]*)\)/;
const KEBAB = /^[a-z][a-z0-9-]*$/;

function h3Section(label) {
  const s = label.toLowerCase().replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
  if (s === "analogy") return "analogy";
  if (s === "keyterms" || s === "key terms") return "keyterms";
  if (s === "realworld" || s === "real world") return "realworld";
  return "other";
}

function parseSource(md) {
  const lines = md.split("\n");
  const footnotes = collectFootnotes(lines);
  const concepts = [];
  let cur = null;
  let section = null;
  let para = null; /* {buf, line} */
  let inComment = false;

  const flushPara = () => {
    if (!cur || !para || !para.buf.length) {
      para = null;
      return;
    }
    const text = para.buf.join(" ").trim();
    if (text) {
      if (section === "analogy" && cur.analogy.text === null) {
        cur.analogy.text = text;
        cur.analogy.line = para.line;
      } else cur.paragraphs.push({ text, line: para.line });
    }
    para = null;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const no = i + 1;
    const trimmed = line.trim();
    /* HTML comment blocks (like a fixture/convention banner) never parse */
    if (inComment) {
      if (trimmed.includes("-->")) inComment = false;
      continue;
    }
    if (trimmed.startsWith("<!--")) {
      if (!trimmed.includes("-->")) inComment = true;
      continue;
    }
    if (!trimmed || FOOTNOTE_DEF.test(trimmed)) {
      flushPara();
      continue;
    }
    const h2 = trimmed.match(H2);
    if (h2) {
      flushPara();
      const idM = h2[1].match(ID_MARKER);
      const slug = idM?.[1];
      if (!slug || !KEBAB.test(slug)) {
        console.error(`✗ line ${no}: H2 concept needs a kebab "(id: slug)" marker — Arabic titles do not slugify: "${h2[1]}"`);
        process.exit(1);
      }
      if (concepts.some((c) => c.slug === slug)) {
        console.error(`✗ line ${no}: duplicate concept id "${slug}" in source`);
        process.exit(1);
      }
      cur = {
        slug,
        titleAr: h2[1].replace(ID_MARKER, "").trim(),
        tagline: null,
        paragraphs: [],
        analogy: { title: null, text: null, line: null },
        keyTerms: [],
        realWorld: [],
      };
      concepts.push(cur);
      section = null;
      continue;
    }
    if (!cur) continue; /* front matter (H1 etc.) before the first H2 */
    const h3 = trimmed.match(H3);
    if (h3) {
      flushPara();
      section = h3Section(h3[1]);
      if (section === "analogy") {
        const t = h3[1].split(/[—–:]/).slice(1).join("—").trim();
        cur.analogy.title = t || null;
      }
      continue;
    }
    if (QUOTE.test(trimmed) && !cur.tagline && section === null && !para) {
      cur.tagline = trimmed.replace(QUOTE, "$1").trim();
      continue;
    }
    const table = trimmed.match(TABLE);
    const list = !table && trimmed.match(LIST);
    if (table || list) {
      flushPara();
      let cells;
      if (table) {
        cells = table[1].split("|").map((c) => c.trim());
        if (cells.length && cells[0] === "") cells.shift();
        if (cells.length && cells[cells.length - 1] === "") cells.pop();
        if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue; /* separator row */
        if (section === "keyterms" && cells[0]?.toLowerCase() === "term") continue; /* header row */
      } else cells = list[1].split("|").map((c) => c.trim());
      if (section === "keyterms") {
        const [term, gloss, def] = cells;
        cur.keyTerms.push({ term, gloss: gloss ?? null, definition: def ?? null, line: no });
      } else if (section === "realworld") {
        cur.realWorld.push({ text: cells.join(" | "), line: no });
      } else {
        cur.paragraphs.push({ text: cells.join(" | "), line: no });
      }
      continue;
    }
    if (!para) para = { buf: [], line: no };
    para.buf.push(trimmed.replace(/^>\s?/, ""));
  }
  flushPara();
  return { concepts, footnotes };
}

/* ---------- skeleton builders (law-shaped, fail-closed) ---------- */
const TODO = (w) => `TODO-${w}`;

function pad(arr, target, fill) {
  while (arr.length < target) arr.push(fill());
  return arr;
}

function buildConcept(c, footnotes, ctx) {
  /* resolve once per raw text — the same claim is emitted into
   * content.yaml AND citations.yaml (and warnings stay deduped) */
  const citeCache = new Map();
  const cite = (raw) => {
    if (!citeCache.has(raw)) citeCache.set(raw, resolveCitation(raw, footnotes));
    return citeCache.get(raw);
  };
  const paras = c.paragraphs.slice(0, 3);
  if (c.paragraphs.length > 3) warn(`${c.slug}: ${c.paragraphs.length} paragraphs in source, kept the first 3 (M12 law) — move the rest to key terms / real world`);
  const terms = c.keyTerms.slice(0, 6);
  if (c.keyTerms.length > 6) warn(`${c.slug}: ${c.keyTerms.length} key terms in source, kept the first 6 (validator cap)`);
  const real = c.realWorld.slice(0, 3);
  if (c.realWorld.length > 3) warn(`${c.slug}: ${c.realWorld.length} real-world items in source, kept the first 3 (validator cap)`);

  const arParas = paras.map((p) => cite(p.text).text);
  const arAnalogy = {
    title: c.analogy.title ?? TODO("ANALOGY"),
    text: c.analogy.text ? cite(c.analogy.text).text : TODO("ANALOGY"),
  };
  const arTerms = terms.map((t) => ({
    term: t.term,
    gloss: t.gloss ?? TODO("GLOSS"),
    definition: t.definition ? cite(t.definition).text : TODO("DEFINITION"),
  }));
  const arReal = real.map((r) => cite(r.text).text);

  const emptyBody = {
    paragraphs: ["", "", ""],
    analogy: { title: "", text: "" },
    keyTerms: Array.from({ length: Math.max(arTerms.length, 4) }, () => ({ term: "", gloss: "", definition: "" })),
    realWorld: ["", "", ""],
  };

  const content = {
    ar: {
      title: c.titleAr,
      tagline: c.tagline ?? TODO("TAGLINE"),
      body: {
        paragraphs: pad([...arParas], 3, () => TODO("PARAGRAPH")),
        analogy: arAnalogy,
        keyTerms: pad([...arTerms], 4, () => ({ term: TODO("TERM"), gloss: TODO("GLOSS"), definition: TODO("DEFINITION") })),
        realWorld: pad([...arReal], 3, () => TODO("REALWORLD")),
      },
    },
    en: {
      title: "",
      tagline: "",
      body: emptyBody,
    },
  };

  const meta = {
    id: c.slug,
    course: COURSE,
    minutes: MINUTES,
    difficulty: DIFFICULTY,
    phase: ctx.phase,
    order: ctx.order++,
    title: { ar: c.titleAr, en: "" },
    tagline: { ar: c.tagline ?? TODO("TAGLINE"), en: "" },
  };

  /* citations law: one claim entry per extracted fact, >=1 per concept */
  const claims = [];
  paras.forEach((p, i) => claims.push({ id: `para-${i + 1}`, ...cite(p.text), line: p.line }));
  if (c.analogy.text) claims.push({ id: "analogy", ...cite(c.analogy.text), line: c.analogy.line });
  terms.forEach((t, i) => {
    if (t.definition) claims.push({ id: `term-${i + 1}`, ...cite(t.definition), line: t.line });
  });
  real.forEach((r, i) => claims.push({ id: `real-${i + 1}`, ...cite(r.text), line: r.line }));
  if (claims.length === 0) {
    console.error(`✗ concept "${c.slug}": no claims extracted — the citations law needs >=1 citation entry per concept`);
    process.exit(1);
  }
  const unverified = claims.filter((x) => x.source === "UNVERIFIED").length;
  const citations = {
    concept: c.slug,
    source: path.basename(SOURCE),
    unverifiedCount: unverified,
    claims,
  };
  return { meta, content, citations, unverified };
}

/* ---------- course.yaml mutation (phase find-or-append + listing) ---------- */
function assignPhase(course) {
  const phases = course.phases;
  if (!Array.isArray(phases) || phases.length === 0) {
    console.error(`✗ course.yaml has no phases — cannot assign concepts`);
    process.exit(1);
  }
  let target = PHASE ? phases.find((p) => p.id === PHASE) : undefined;
  let appended = false;
  if (PHASE && !target) {
    const maxOrder = Math.max(...phases.map((p) => p.order ?? 0));
    target = { id: PHASE, title: { ar: PHASE, en: PHASE }, order: maxOrder + 1, conceptIds: [] };
    phases.push(target);
    appended = true;
  }
  if (!target) target = phases.reduce((a, b) => ((a.order ?? 0) >= (b.order ?? 0) ? a : b));
  return { target, appended };
}

/* ---------- output ---------- */
function header(comment) {
  return `# ${comment}\n# TODO-TRANSLATE — every \`en: ""\` / TODO-* value below is a placeholder.\n# Empty EN strings FAIL \`bun run courses:validate\` by design (fail-closed\n# until a human translates); scene.yaml/quiz.yaml are authored later.\n`;
}

const emit = (obj) => YAML.stringify(obj, { lineWidth: 0 });

function printTree(dir, skip) {
  const walk = (d, prefix) => {
    const all = fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    const visible = skip ? all.filter((e) => !(e.isDirectory() && skip.has(e.name))) : all;
    visible.forEach((e, i) => {
      const last = i === visible.length - 1;
      console.log(`${prefix}${last ? "└── " : "├── "}${e.name}${e.isDirectory() ? "/" : ""}`);
      if (e.isDirectory()) walk(path.join(d, e.name), `${prefix}${last ? "    " : "│   "}`);
    });
  };
  console.log(path.basename(dir) + "/");
  walk(dir, "");
}

/* ---------- main ---------- */
const course = YAML.parse(fs.readFileSync(path.join(courseDir, "course.yaml"), "utf8"));
const { concepts, footnotes } = parseSource(fs.readFileSync(SOURCE, "utf8"));
if (concepts.length === 0) {
  console.error(`✗ no "## <title> (id: slug)" concepts found in ${SOURCE}`);
  process.exit(1);
}

const { target: phase, appended: phaseAppended } = assignPhase(course);
const built = concepts.map((c, i) =>
  buildConcept(c, footnotes, { phase: phase.id, order: phase.conceptIds.length + 1 + i })
);

const stagingDir = WRITE ? null : path.resolve(flag("--staging") ?? fs.mkdtempSync(path.join(os.tmpdir(), "dw-ingest-")));
const targetRoot = WRITE ? courseDir : path.join(stagingDir, COURSE);

/* never overwrites / never duplicates: precheck ALL slugs before ANY
 * write OR mutation — a slug that already has a folder, or is already
 * listed in any phase, collides (ingest is not idempotent by design) */
const collisions = built.filter(
  (b) =>
    fs.existsSync(path.join(courseDir, "concepts", b.meta.id)) ||
    course.phases.some((p) => Array.isArray(p.conceptIds) && p.conceptIds.includes(b.meta.id))
);
if (WRITE && collisions.length) {
  console.error(`✗ refusing to overwrite existing concept folder(s) in courses/${COURSE}/concepts: ${collisions.map((b) => b.meta.id).join(", ")}`);
  console.error("  ingest is not idempotent by design — remove the folder(s) or use new (id: ...) markers.");
  process.exit(1);
}
if (!WRITE && collisions.length) {
  console.error(`⚠ slug(s) already exist in courses/${COURSE}: ${collisions.map((b) => b.meta.id).join(", ")} — staging a duplicate skeleton for review`);
} else if (!WRITE && fs.existsSync(path.join(stagingDir, COURSE))) {
  console.error(`✗ staging dir not empty: ${stagingDir}/${COURSE} — pass a fresh --staging dir`);
  process.exit(1);
}

for (const b of built) phase.conceptIds.push(b.meta.id);

for (const b of built) {
  const dir = path.join(targetRoot, "concepts", b.meta.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "meta.yaml"), header(`meta skeleton for ${b.meta.id} (ingested from ${path.basename(SOURCE)})`) + emit(b.meta));
  fs.writeFileSync(path.join(dir, "content.yaml"), header(`content skeleton for ${b.meta.id} — AR extracted, EN to translate`) + emit(b.content));
  fs.writeFileSync(path.join(dir, "citations.yaml"), emit(b.citations));
}
fs.writeFileSync(path.join(targetRoot, "course.yaml"), emit(course));

/* staging previews the WHOLE package: mirror the course's existing
 * concept folders so the staged output assembles + validates like
 * the real course will after --write (skeleton gaps aside) */
let mirrored = [];
if (!WRITE) {
  const live = path.join(courseDir, "concepts");
  mirrored = fs.existsSync(live)
    ? fs.readdirSync(live).filter((d) => !built.some((b) => b.meta.id === d))
    : [];
  for (const d of mirrored) fs.cpSync(path.join(live, d), path.join(targetRoot, "concepts", d), { recursive: true });
}

/* ---------- report ---------- */
console.log(`ingest: ${built.length} concept skeleton(s) from ${path.basename(SOURCE)} → course "${COURSE}"`);
console.log(`  phase: ${phase.id} (${phaseAppended ? "appended to course.yaml" : "existing"}), minutes ${MINUTES}, difficulty ${DIFFICULTY}`);
console.log(`  slugs: ${built.map((b) => b.meta.id).join(", ")}`);
if (WRITE) {
  console.log(`wrote courses/${COURSE}/course.yaml + ${built.length} concept folder(s)`);
} else {
  console.log(`staged at: ${stagingDir}`);
  printTree(stagingDir, new Set(mirrored));
  if (mirrored.length) console.log(`  (+${mirrored.length} existing concept folder(s) mirrored — the preview validates as a whole package)`);
  console.log(`DRY-RUN — nothing landed in courses/**. Rerun with --write to land in courses/${COURSE}.`);
}

const unverifiedTotal = built.reduce((n, b) => n + b.unverified, 0);
if (unverifiedTotal > 0) {
  console.error("");
  for (const b of built)
    if (b.unverified > 0)
      console.error(`⚠ ${b.meta.id}: ${b.unverified}/${b.citations.claims.length} claims UNVERIFIED (see citations.yaml)`);
  console.error(`WARNING: ${unverifiedTotal} unverified claim(s) across ${built.filter((b) => b.unverified > 0).length} concept(s) — do not ship uncited content; fill every "UNVERIFIED" source in citations.yaml.`);
} else {
  console.log(`citations: all ${built.reduce((n, b) => n + b.citations.claims.length, 0)} claims carry a source (0 UNVERIFIED)`);
}
process.exit(0);
