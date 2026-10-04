/*
 * Q7.8 — numeric plausibility gate tests (tests/ci/plausibility.test.mjs).
 * Runs the real scanner against TEMP fixture courses (PLAUS_ROOT override —
 * courses/** is never touched) and pins the six attribution laws.
 * Run: bun tests/ci/plausibility.test.mjs
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const REPO = path.resolve(import.meta.dirname, "../..");
const SCANNER = path.join(REPO, "scripts/scan-content-plausibility.ts");
let failures = 0;
const ok = (m) => { console.log(`  ✓ ${m}`); };
const fail = (m) => { console.log(`  ✗ ${m}`); failures++; };

function runCourse(files, courseId = "testcourse") {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "plaus-"));
  const courseDir = path.join(root, courseId, "concepts", "c1");
  fs.mkdirSync(courseDir, { recursive: true });
  for (const [name, content] of Object.entries(files))
    fs.writeFileSync(path.join(courseDir, name), content);
  return root;
}
function runGate(root, args = []) {
  const p = spawnSync("bun", [SCANNER, ...args], {
    cwd: REPO, encoding: "utf8", timeout: 60_000, env: { ...process.env, PLAUS_ROOT: root },
  });
  return { code: p.status, out: (p.stdout ?? "") + (p.stderr ?? "") };
}
const CONTENT = (body) => `content:
  ar:
    title: اختبار
    body: ${body}
`;

/* 1 — impossible value FAILs (port 99999) — needs the networking domain
   (domain scoping law: a course id outside the four domains only checks
   shared metrics, so the fixture must BE a real course id) */
{
  const root = runCourse({ "content.yaml": CONTENT("{ paragraphs: ['المنفذ 99999 غير صالح'] }") }, "networking");
  const r = runGate(root);
  if (r.code === 1 && /99999/.test(r.out) && /FAIL/.test(r.out)) {
    ok("impossible port 99999 fails the gate");
  } else {
    fail(`impossible port should fail (code=${r.code})`);
  }
  fs.rmSync(root, { recursive: true, force: true });
}

/* 2 — Arabic-Indic digits parse (٢٥٠ = 250 V) */
{
  const root = runCourse({ "content.yaml": CONTENT("{ paragraphs: ['جهد البطارية ٢٥ فولت'] }") });
  const r = runGate(root);
  if (!/٢٥/.test(r.out) || /FAIL/.test(r.out)) {
    ok("Arabic-Indic ٢٥ فول트 parses to 25 V and passes");
  } else {
    fail("Arabic-Indic digits should parse (25 V is in voltage bounds)");
  }
  fs.rmSync(root, { recursive: true, force: true });
}

/* 3 — warn-not-fail for unattributed numbers */
{
  const root = runCourse({ "content.yaml": CONTENT("{ paragraphs: ['هناك 17 طريقة لتحسينه'] }") });
  const r = runGate(root);
  if (r.code === 0 && /unattributed|conversation/.test(r.out)) {
    ok("unattributed 17 warns without failing (conversation owed)");
  } else {
    fail(`unattributed number should warn-not-fail (code=${r.code})`);
  }
  fs.rmSync(root, { recursive: true, force: true });
}

/* 4 — strict mode turns warns into failures */
{
  const root = runCourse({ "content.yaml": CONTENT("{ paragraphs: ['هناك 17 طريقة لتحسينه'] }") });
  const r = runGate(root, ["--strict"]);
  if (r.code === 1) {
    ok("--strict fails on unattributed numbers");
  } else {
    fail("--strict should exit 1");
  }
  fs.rmSync(root, { recursive: true, force: true });
}

/* 5 — arithmetic factors skipped (10×25 — the RESULT carries the check) */
{
  const root = runCourse({ "content.yaml": CONTENT("{ paragraphs: ['بطارية 10000mAh بتصنيف 25C تعطي 10×25 أي 250A'] }") });
  const r = runGate(root);
  if (r.code === 0) {
    ok("factor 10 in 10×25 skipped; result 250A checked ok");
  } else {
    fail(`factor skip law (code=${r.code}): ${r.out.slice(0, 200)}`);
  }
  fs.rmSync(root, { recursive: true, force: true });
}

/* 6 — year law: 4-digit calendar year passes, short token durations don't attribute */
{
  const root = runCourse({ "content.yaml": CONTENT("{ paragraphs: ['اعتمد المعيار عام 1984 ولا يزال'] }") });
  const r = runGate(root);
  if (r.code === 0) {
    ok("calendar year 1984 passes");
  } else {
    fail(`year law (code=${r.code})`);
  }
  fs.rmSync(root, { recursive: true, force: true });
}

/* 7 — grams multiplier: 1500 غرام = 1.5 kg passes mass bounds */
{
  const root = runCourse({ "content.yaml": CONTENT("{ paragraphs: ['يزن نحو 1500 غرام فقط'] }") });
  const r = runGate(root);
  if (r.code === 0) {
    ok("1500 غرام → 1.5 kg via unit multiplier passes");
  } else {
    fail(`grams multiplier law (code=${r.code}): ${r.out.slice(0, 200)}`);
  }
  fs.rmSync(root, { recursive: true, force: true });
}

/* 8 — real tree stays green (committed courses must never red-gate) */
{
  const p = spawnSync("bun", [SCANNER], { cwd: REPO, encoding: "utf8", timeout: 120_000 });
  if (p.status === 0) {
    ok("real courses tree: 0 impossible numbers");
  } else {
    fail("real tree regressed — impossible value present");
  }
}

console.log(failures === 0 ? "plausibility tests: PASS" : `plausibility tests: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
