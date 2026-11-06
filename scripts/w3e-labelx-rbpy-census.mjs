/*
 * w3e LABELX RB+PY ALL-STEPS CENSUS DRIVER (Director IM 03:58, read-only)
 *
 * FINISH-LINE §1 box, verbatim: "No label crosses a line or another label,
 * at 1440, 390 and 360 (`bbox ∩ polyline = ∅`)."
 *
 * Scope: every robotics and Python concept (30), s1..s5 × 1440/390/360 ×
 * ar/en = 900 pages. Networking is w2c5's lane (Director: skip it).
 *
 * THE PROBE IS NOT RE-AUTHORED: each shard is a child-process run of the
 * fleet's banked runner docs/evidence/D/LABELX/w5c/labelx-census.mjs
 * (the w5c census, byte-verbatim, the fl18 detector chain) driven ONLY by
 * its documented env knobs (CONCEPTS / LABELX_WIDTHS / LABELX_LANG /
 * LABELX_OUT / LABELX_SHOTS). This file owns zero detector math — it is
 * the shard table, the per-shard spawn with a STREAMING progress log and
 * an in-driver deadline that kills the whole child process GROUP (the
 * runner + its spawned standalone server + chromium — no orphans on the
 * shared box), and the merge that joins the shard JSONs and post-hoc
 * annotates the claims-table owner per row (the w5c OWNERSHIP.md
 * convention: the runner stays pure measurement).
 *
 * Sharding: every (course × width × lang) pass is split into concept
 * halves (8+7) — 24 shards of 40/35 pages, each measured ≤ ~330 s on the
 * 1440 calibration (75 pages @1440 exceeded the 600 s cap: the desktop
 * stages sample more), well under the cap everywhere.
 *
 * Owner table (docs/team/claims/ + Director 03:58 "rb → w6d/w0b,
 * py → w7c/w8b/w1i"):
 *   rb-ros                 → w0b (FL65-RBFIT born-RED fix in flight, 50a8efdd)
 *   other rb-*             → w6d (FL65-rb-rest-w6d claim)
 *   py-files, py-libraries → w1i
 *   py-lists               → w8b (skip list)
 *   py-loops/-modules/-operators s1|s3 → w8b (FL65-py-phone-fit-w8b landed fits)
 *   py-loops/-modules/-operators s2|s4|s5 → w7c (FL52-rows-w7c outstanding table)
 *   other py-*             → w7c (FL52-rows-w7c program)
 *
 * Modes:
 *   SHARD=<n> bun scripts/w3e-labelx-rbpy-census.mjs run    (one shard)
 *   bun scripts/w3e-labelx-rbpy-census.mjs plan             (print table)
 *   bun scripts/w3e-labelx-rbpy-census.mjs merge            (bank JSON + RED rows)
 *
 * Read-only on src/: zero src/ bytes, zero law bytes, zero test:ci bytes.
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RUNNER = path.join(REPO, "docs/evidence/D/LABELX/w5c/labelx-census.mjs");
const BANK = path.join(REPO, "docs/evidence/D/LABELX/w3e");
const SHARDS_DIR = path.join(BANK, "shards");
const DEADLINE_MS = 540_000; // in-driver kill line, < the 590 s shell cap

const RBA = ["rb-actuators","rb-ai","rb-frames","rb-fsm","rb-ik","rb-kinematics","rb-localization","rb-pid"];
const RBB = ["rb-planning","rb-ros","rb-safety","rb-see-think-act","rb-sensors","rb-slam","rb-vision"];
const PYA = ["py-conditions","py-dicts","py-exceptions","py-files","py-functions","py-libraries","py-lists","py-loops"];
const PYB = ["py-modules","py-oop","py-operators","py-sets","py-tuples","py-types","py-variables"];

const W8B_S13 = new Set(["py-loops", "py-modules", "py-operators"]);
const ownerOf = (course, id, step) => {
  if (course === "robotics") return id === "rb-ros" ? "w0b" : "w6d";
  if (id === "py-files" || id === "py-libraries") return "w1i";
  if (id === "py-lists") return "w8b";
  if (W8B_S13.has(id) && (step === 1 || step === 3)) return "w8b";
  return "w7c";
};
const ownerBasis = (owner) => ({
  w0b: "FL65-RBFIT in-flight born-RED fix (50a8efdd) — Director 03:58 table rb->w6d/w0b",
  w6d: "docs/team/claims/FL65-rb-rest-w6d.md — Director 03:58 table rb->w6d/w0b",
  w1i: "py-files/py-libraries lane (w1i) — Director 03:58 table py->w7c/w8b/w1i",
  w8b: "py-lists skip list / FL65-py-phone-fit-w8b s1+s3 landed fits — Director 03:58 table",
  w7c: "docs/team/claims/FL52-rows-w7c.md program — Director 03:58 table py->w7c/w8b/w1i",
}[owner]);

const SHARDS = [];
for (const [course, halves] of [["robotics", [RBA, RBB]], ["python", [PYA, PYB]]]) {
  for (const [half, ids] of [["a", halves[0]], ["b", halves[1]]]) {
    for (const w of [1440, 390, 360]) {
      for (const lang of ["ar", "en"]) {
        SHARDS.push({ course, ids, w, lang, half });
      }
    }
  }
}
const shardDir = (n) => path.join(SHARDS_DIR, "shard-" + String(n).padStart(2, "0"));
const pagesOf = (s) => s.ids.length * 5;

function buildId() {
  try { return fs.readFileSync(path.join(REPO, ".next", "BUILD_ID"), "utf8").trim(); } catch { return "none"; }
}

/* ---------- plan ---------- */
if (process.argv[2] === "plan") {
  SHARDS.forEach((s, i) => console.log("shard " + String(i + 1).padStart(2, "0") + ": " + s.course + "-" + s.half + " " + s.lang + "@" + s.w + " — " + s.ids.length + " concepts × 5 = " + pagesOf(s) + " pages"));
  console.log("total: " + SHARDS.length + " shards · " + SHARDS.reduce((a, s) => a + pagesOf(s), 0) + " pages · runner: " + path.relative(REPO, RUNNER));
  process.exit(0);
}

/* ---------- run one shard ---------- */
if (process.argv[2] === "run") {
  const n = parseInt(process.env.SHARD || "0", 10);
  const s = SHARDS[n - 1];
  if (!s) { console.error("no such shard " + n); process.exit(1); }
  const out = shardDir(n);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  const t0 = Date.now();
  const env = {
    ...process.env,
    CONCEPTS: s.ids.join(","),
    LABELX_LANG: s.lang,
    LABELX_WIDTHS: String(s.w),
    LABELX_OUT: out,
    LABELX_SHOTS: path.join(out, "shots"),
    LABELX_SHOT_CAP: "40",
  };
  const logPath = path.join(out, "shard.log");
  const stream = fs.createWriteStream(logPath, { flags: "w" });
  stream.write("shard " + n + " " + s.course + "-" + s.half + " " + s.lang + "@" + s.w + " start " + new Date(t0).toISOString() + "\n");
  stream.write("knobs: CONCEPTS=" + env.CONCEPTS + " LABELX_LANG=" + s.lang + " LABELX_WIDTHS=" + s.w + "\n");
  stream.write("runner: " + path.relative(REPO, RUNNER) + " (byte-verbatim, env-driven)\n");
  stream.write("build: " + buildId() + "\n\n");
  /* detached → own process group, so the deadline can kill the runner AND
     its server/chromium children with one group signal (no orphans). */
  const child = spawn("bun", [RUNNER], { cwd: REPO, env, stdio: ["ignore", "pipe", "pipe"], detached: true });
  child.stdout.on("data", (d) => stream.write(d));
  child.stderr.on("data", (d) => stream.write(d));
  let killed = false;
  const killGroup = (sig) => { try { process.kill(-child.pid, sig); } catch {} };
  const timer = setTimeout(() => { killed = true; stream.write("\n[driver] deadline " + DEADLINE_MS / 1000 + "s hit — SIGKILL the shard group (fail-closed, no silent partial)\n"); killGroup("SIGKILL"); }, DEADLINE_MS);
  const done = new Promise((res) => child.on("exit", (code, sig) => res({ code, sig })));
  const { code, sig } = await done;
  clearTimeout(timer);
  killGroup("SIGKILL"); // sweep the orphaned standalone server + chromium of the runner's group
  const secs = Math.round((Date.now() - t0) / 1000);
  const jsons = fs.existsSync(out) ? fs.readdirSync(out).filter((f) => f.startsWith("labelx-census") && f.endsWith(".json")) : [];
  const ok = !killed && jsons.length === 1;
  stream.write("\n[driver] end " + new Date().toISOString() + " elapsed " + secs + "s childExit " + code + "/" + sig + (killed ? " DEADLINE-KILLED" : "") + " json=" + (jsons.join(",") || "none") + "\n");
  stream.end();
  console.log("shard " + n + ": " + (ok ? "OK " + jsons[0] : killed ? "DEADLINE-KILLED" : "NO-JSON") + " (" + secs + "s, exit " + code + ")");
  process.exit(ok ? 0 : 2);
}

/* ---------- merge ---------- */
if (process.argv[2] === "merge") {
  const rows = [];
  const shardMeta = [];
  for (let n = 1; n <= SHARDS.length; n++) {
    const dir = shardDir(n);
    const s = SHARDS[n - 1];
    const jsons = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.startsWith("labelx-census") && f.endsWith(".json")) : [];
    if (jsons.length !== 1) { console.log("shard " + n + ": MISSING/AMBIGUOUS (" + (jsons.join(",") || "none") + ") — skipped from the merge"); shardMeta.push({ shard: n, ...pick(s), status: "missing" }); continue; }
    const data = JSON.parse(fs.readFileSync(path.join(dir, jsons[0]), "utf8"));
    for (const row of data.rows) rows.push({ ...row, shard: n });
    shardMeta.push({ shard: n, ...pick(s), status: "ok", rows: data.rows.length, scope: data.scope });
  }
  for (const row of rows) { row.owner = ownerOf(row.course, row.id, row.step); row.ownerBasis = ownerBasis(row.owner); }

  const isFinding = (r) => r.kind === "label-crosses-line" || r.kind === "label-crosses-label";
  const findings = rows.filter(isFinding);
  const stageMissing = rows.filter((r) => r.kind === "stage-missing");
  const probeErr = rows.filter((r) => r.kind === "probe-error");

  const byOwner = new Map();
  for (const r of findings) byOwner.set(r.owner, (byOwner.get(r.owner) || 0) + 1);

  const meta = {
    order: "Director IM 03:58 — FINISH-LINE §1 'no label crosses a line or another label' — labelx probe on every robotics and Python concept, s1..s5 × 1440/390/360 × ar/en (read-only, no src bytes)",
    box: "No label crosses a line or another label, at 1440, 390 and 360 (bbox ∩ polyline = ∅)",
    runner: "docs/evidence/D/LABELX/w5c/labelx-census.mjs (byte-verbatim, env-driven shards; probe = the fl18 chain, NOT re-authored)",
    probeModel: "tests/ci/fl18-net-3widths-label-crossing.test.mjs (w3e ← rb-label-crossing ← w2c's net law e4a0c030); occlusion-aware, BAND_GRACE 0.75 px, TEXT_TOL 2 px",
    networkingNote: "networking = w2c5's lane per Director 03:58 — skipped (not probed here)",
    tip: process.env.TIP_SHA || "",
    buildId: buildId(),
    pagesPlanned: SHARDS.reduce((a, s) => a + pagesOf(s), 0),
    rowsMeasured: rows.length,
    findingRows: findings.length,
    stageMissingRows: stageMissing.length,
    probeErrorRows: probeErr.length,
    byOwner: Object.fromEntries([...byOwner.entries()].sort()),
    shards: shardMeta,
    ownerTable: {
      "rb-ros": "w0b", "rb-* (rest)": "w6d", "py-files": "w1i", "py-libraries": "w1i", "py-lists": "w8b",
      "py-loops/-modules/-operators s1|s3": "w8b", "py-loops/-modules/-operators s2|s4|s5": "w7c", "py-* (rest)": "w7c",
    },
  };
  fs.mkdirSync(BANK, { recursive: true });
  fs.writeFileSync(path.join(BANK, "census-rbpy.json"), JSON.stringify({ meta, rows }, null, 1));

  const L = [];
  L.push("# LABELX rb+py all-steps census — RED rows with owners (Director 03:58)");
  L.push("");
  L.push("tip `" + (process.env.TIP_SHA || "?") + "` · build `" + buildId() + "` · runner: the w5c census verbatim (env-driven shards; probe = the fl18 chain byte-for-byte)");
  L.push("scope: " + (RB_ALL().length) + " concepts (robotics + python) × s1..s5 × 1440/390/360 × ar/en = " + SHARDS.reduce((a, s) => a + pagesOf(s), 0) + " pages planned · " + rows.length + " rows measured · **" + findings.length + " geometry RED rows** · " + stageMissing.length + " stage-missing · " + probeErr.length + " probe-error");
  L.push("");
  L.push("Owner table (Director 03:58: rb → w6d/w0b, py → w7c/w8b/w1i; joined per docs/team/claims/): rb-ros → w0b · rb-rest → w6d · py-files/py-libraries → w1i · py-lists → w8b · py-loops/-modules/-operators s1|s3 → w8b, s2|s4|s5 → w7c · py-rest → w7c. Networking skipped (w2c5's lane).");
  L.push("");
  if (findings.length === 0) {
    L.push("## RED rows: 0 (honest no-red-found — no rows manufactured, FL119)");
  } else {
    L.push("## RED rows (" + findings.length + ") — each with its claims-table owner");
    L.push("");
    L.push("| course/concept | step | lang | width | kind | sig | detail | owner |");
    L.push("|---|---|---|---|---|---|---|---|");
    for (const r of findings) L.push("| " + r.course + "/" + r.id + " | s" + r.step + " | " + r.lang + " | " + r.vw + " | " + r.kind + " | `" + String(r.sig).replace(/\|/g, "\\|").slice(0, 80) + "` | " + String(r.detail).replace(/\|/g, "\\|").slice(0, 120) + " | " + r.owner + " |");
  }
  L.push("");
  if (byOwner.size) { L.push("RED rows by owner: " + [...byOwner.entries()].sort().map(([k, v]) => k + "=" + v).join(" · ")); L.push(""); }
  if (stageMissing.length) {
    L.push("## stage-missing (instrument blindness, w5c convention: attempts, never findings) — " + stageMissing.length + " row(s)");
    L.push("");
    L.push("The runner's viewBox allow-list (960×540 | 390×680) cannot see the compact 390×230 stages (the landed FL52/FL65 retires) — a phone cell over a compact stage reads stage-missing. Disclosed, owned by nobody; the per-concept stage law owns those pixels.");
    L.push("");
    const sm = new Map();
    for (const r of stageMissing) sm.set(r.course + "/" + r.id + "@" + r.vw, (sm.get(r.course + "/" + r.id + "@" + r.vw) || 0) + 1);
    for (const [k, v] of [...sm.entries()].sort()) L.push("- " + k + ": " + v + " step(s)");
    L.push("");
  }
  if (probeErr.length) {
    L.push("## probe-error / env (disclosed) — " + probeErr.length + " row(s)");
    L.push("");
    for (const r of probeErr) L.push("- " + r.course + "/" + r.id + " s" + r.step + " " + r.lang + "@" + r.vw + ": " + r.detail);
    L.push("");
  }
  L.push("## shards");
  L.push("");
  for (const m of shardMeta) L.push("- shard " + String(m.shard).padStart(2, "0") + " " + m.course + "-" + m.half + " " + m.lang + "@" + m.w + ": " + m.status + (m.rows != null ? " (" + m.rows + " rows)" : ""));
  fs.writeFileSync(path.join(BANK, "RED-ROWS.md"), L.join("\n") + "\n");
  console.log("merged: " + rows.length + " rows, " + findings.length + " RED, " + stageMissing.length + " stage-missing, " + probeErr.length + " probe-error → docs/evidence/D/LABELX/w3e/{census-rbpy.json,RED-ROWS.md}");
  process.exit(0);
}

console.error("usage: SHARD=<n> ... run | plan | merge");
process.exit(1);

function pick(s) { return { course: s.course, half: s.half, lang: s.lang, w: s.w, concepts: s.ids.length }; }
function RB_ALL() { return RBA.concat(RBB, PYA, PYB); }
