/* ============================================================
   Q7.7 — ingest CLI contract test (scripts/ingest.mjs).
   Runs the CLI on tests/fixtures/ingest-source-sample.md and pins:
     1. DRY-RUN default — staging output only, courses/** untouched
        (both the sandbox root AND the real repo tree).
     2. 2 concepts created, slugs correct, meta ids match folders.
     3. CITATIONS LAW — the cited concept's claims carry the
        footnote/inline URL (0 UNVERIFIED); the uncited concept's
        claims are all "UNVERIFIED" and the WARNING fires on stderr.
     4. Phase assignment appended to (staged) course.yaml.
     5. --write lands the skeletons in the sandbox course package.
     6. Idempotency error — a second --write refuses (exit 1).
   Run: bun tests/ci/ingest.test.mjs   (wired: test:ci)
   ============================================================ */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";

const REPO = path.resolve(import.meta.dir, "..", "..");
const INGEST = path.join(REPO, "scripts", "ingest.mjs");
const FIXTURE = path.join(REPO, "tests", "fixtures", "ingest-source-sample.md");
const COURSE = "ingest-demo";
const PHASE = "ingested";
const SLUGS = ["ingest-demo-cache", "ingest-demo-ttl"]; /* sorted */

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

/* ---------- sandbox root with a minimal course package ---------- */
const root = fs.mkdtempSync(path.join(os.tmpdir(), "dw-ingest-"));
fs.mkdirSync(path.join(root, "courses", COURSE), { recursive: true });
const COURSE_YAML = [
  "id: ingest-demo",
  "title:",
  "  ar: تجربة",
  "  en: Ingest Demo",
  "tagline:",
  "  ar: وصف",
  "  en: desc",
  "accent:",
  '  light: "#3E7CB1"',
  '  dark: "#3E7CB1"',
  "icon: network",
  "order: 9",
  "status: coming-soon",
  "phases:",
  "  - id: basics",
  "    title:",
  "      ar: الأساسيات",
  "      en: Basics",
  "    order: 1",
  "    conceptIds:",
  "      - seed-concept",
].join("\n");
const rootCoursePath = path.join(root, "courses", COURSE, "course.yaml");
fs.writeFileSync(rootCoursePath, COURSE_YAML);
/* one EXISTING concept folder — staging must mirror it for whole-package preview */
fs.mkdirSync(path.join(root, "courses", COURSE, "concepts", "seed-concept"), { recursive: true });
fs.writeFileSync(
  path.join(root, "courses", COURSE, "concepts", "seed-concept", "meta.yaml"),
  "id: seed-concept\ncourse: ingest-demo\n"
);

const spawn = (extra) =>
  spawnSync("bun", [INGEST, FIXTURE, "--course", COURSE, "--phase", PHASE, ...extra], {
    cwd: REPO,
    encoding: "utf8",
  });

/* ---------- 1 — staging (dry-run default) ---------- */
const staging = fs.mkdtempSync(path.join(os.tmpdir(), "dw-ingest-stage-"));
const r1 = spawn(["--root", root, "--staging", staging]);
expect("staging run exits 0", r1.status === 0);
expect("dry-run mentions --write", (r1.stdout ?? "").includes("DRY-RUN"));
expect("UNVERIFIED WARNING fired on stderr", /WARNING: 8 unverified claim/.test(r1.stderr ?? ""));
expect("uncited concept named in warning", (r1.stderr ?? "").includes("ingest-demo-ttl: 8/8 claims UNVERIFIED"));

const conceptsDir = path.join(staging, COURSE, "concepts");
const stagedDirs = fs.existsSync(conceptsDir) ? fs.readdirSync(conceptsDir).sort() : [];
expect("both new concepts staged with correct slugs", SLUGS.every((s) => stagedDirs.includes(s)));
expect(
  "existing concept folder mirrored into staging (+1 summary line)",
  stagedDirs.includes("seed-concept") && (r1.stdout ?? "").includes("(+1 existing concept folder(s) mirrored")
);
expect(
  "each concept has meta/content/citations",
  SLUGS.every((s) =>
    ["meta.yaml", "content.yaml", "citations.yaml"].every((f) => fs.existsSync(path.join(conceptsDir, s, f)))
  )
);

/* ---------- 2 — meta skeletons: ids, course, en placeholders ---------- */
const metas = Object.fromEntries(
  SLUGS.map((s) => [s, YAML.parse(fs.readFileSync(path.join(conceptsDir, s, "meta.yaml"), "utf8"))])
);
expect("meta.id matches folder slug", SLUGS.every((s) => metas[s].id === s));
expect("meta.course bound", SLUGS.every((s) => metas[s].course === COURSE));
expect("meta.phase assigned", SLUGS.every((s) => metas[s].phase === PHASE));
expect("meta orders 1,2", metas[SLUGS[0]].order === 1 && metas[SLUGS[1]].order === 2);
expect("en title is an empty TODO-TRANSLATE placeholder", SLUGS.every((s) => metas[s].title.en === ""));
expect("AR title extracted", metas[SLUGS[0]].title.ar === "التخزين المؤقت");

/* ---------- 3 — citations law ---------- */
const cite = (s) => YAML.parse(fs.readFileSync(path.join(conceptsDir, s, "citations.yaml"), "utf8"));
const cache = cite("ingest-demo-cache");
const ttl = cite("ingest-demo-ttl");
const para1 = cache.claims.find((c) => c.id === "para-1");
expect("cited claim exists in citations.yaml", Boolean(para1));
expect(
  "cited claim source = the footnote URL, marker stripped",
  para1?.source === "https://example.com/dns-rfc" && !para1.text.includes("[^")
);
expect("fully-cited concept has unverifiedCount 0", cache.unverifiedCount === 0);
expect(
  "uncited concept: every claim UNVERIFIED",
  ttl.claims.length === 8 && ttl.claims.every((c) => c.source === "UNVERIFIED") && ttl.unverifiedCount === 8
);
expect("claims carry line anchors", typeof para1?.line === "number" && ttl.claims.every((c) => typeof c.line === "number"));

/* ---------- 4 — staged course.yaml + untouched sandbox courses/** ---------- */
const stagedCourse = YAML.parse(fs.readFileSync(path.join(staging, COURSE, "course.yaml"), "utf8"));
const stagedPhase = (stagedCourse.phases ?? []).find((p) => p.id === PHASE);
expect("phase appended in staged course.yaml", Boolean(stagedPhase));
expect("both slugs listed in the appended phase", JSON.stringify(stagedPhase?.conceptIds ?? []) === JSON.stringify(SLUGS));
expect("staging left the sandbox course.yaml byte-identical", fs.readFileSync(rootCoursePath, "utf8") === COURSE_YAML);
expect("mirrored folder is a copy, not a move (original intact)", fs.existsSync(path.join(root, "courses", COURSE, "concepts", "seed-concept", "meta.yaml")));

/* staging must not touch the REAL repo tree either */
const realCourse = path.join(REPO, "courses", "networking", "course.yaml");
const realBytes = fs.readFileSync(realCourse, "utf8");
const realConcepts = fs.readdirSync(path.join(REPO, "courses", "networking", "concepts")).sort();
const rReal = spawnSync("bun", [INGEST, FIXTURE, "--course", "networking"], { cwd: REPO, encoding: "utf8" });
expect("staging against the real repo exits 0", rReal.status === 0);
expect("real courses/** untouched by staging (course.yaml bytes)", fs.readFileSync(realCourse, "utf8") === realBytes);
expect(
  "real courses/** untouched by staging (no concept dirs)",
  JSON.stringify(fs.readdirSync(path.join(REPO, "courses", "networking", "concepts")).sort()) === JSON.stringify(realConcepts)
);

/* ---------- 5 — --write lands in the sandbox package ---------- */
const r2 = spawn(["--write", "--root", root]);
expect("write run exits 0", r2.status === 0);
expect(
  "concept folders landed in the sandbox course",
  SLUGS.every((s) => fs.existsSync(path.join(root, "courses", COURSE, "concepts", s, "citations.yaml")))
);
const writtenCourse = YAML.parse(fs.readFileSync(rootCoursePath, "utf8"));
expect("course.yaml phase + conceptIds landed", JSON.stringify(writtenCourse.phases.find((p) => p.id === PHASE)?.conceptIds ?? []) === JSON.stringify(SLUGS));

/* ---------- 6 — idempotency: second --write refuses ---------- */
const r3 = spawn(["--write", "--root", root]);
expect("second --write exits non-zero", r3.status !== 0);
expect(
  "refusal names the existing folder(s)",
  (r3.stderr ?? "").includes("refusing to overwrite existing concept folder(s)") && (r3.stderr ?? "").includes("ingest-demo-cache")
);

/* ---------- cleanup + verdict ---------- */
fs.rmSync(root, { recursive: true, force: true });
console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
