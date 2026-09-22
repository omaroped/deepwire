#!/usr/bin/env node
/**
 * scan-smil-law0.mjs — S293: Law 0 as a static check.
 *
 * Law 0: the browser is the ONLY renderer of SMIL arithmetic — and it
 * silently IGNORES malformed timing. So every <animate>/<animateTransform>/
 * <animateMotion>/<set> must be ARITHMETICALLY COHERENT at source:
 *   · values / keyTimes: same length when both present
 *   · values / keySplines: keySplines count = segments = values-1
 *   · keyTimes: starts at 0, ends at 1, strictly monotonic
 *   · calcMode=linear|spline ⇒ values present (from/to are the 2-value form)
 * Overlays (calcMode="discrete") follow the same length law.
 *
 * Coverage: every .tsx/.svg source under src/ + public/. Wired into
 * gates:fast (static, no browser, budget ≈2 s).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
/* optional argv root narrows the scan (the S290 fixture/must-fail harness) */
const SRC_DIRS = process.argv[2] ? [path.resolve(ROOT, process.argv[2])] : ["src", "public"];
const TAG_RE = /<(animate|animateTransform|animateMotion|set)\b([\s\S]*?)\/?>/g;
const ATTR = (tag, name) => tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`));

function checkTag(tagBody, file, idx, findings) {
  const values = ATTR(tagBody, "values");
  const keyTimes = ATTR(tagBody, "keyTimes");
  const keySplines = ATTR(tagBody, "keySplines");
  const calcMode = ATTR(tagBody, "calcMode");
  const dur = ATTR(tagBody, "dur");
  if (!values && !keyTimes && !keySplines) return; // from/to forms without splines are coherent

  const v = values ? values[1].split(";").map((s) => s.trim()).filter((s) => s.length) : null;
  const kt = keyTimes ? keyTimes[1].split(";").map((s) => s.trim()).filter((s) => s.length) : null;
  const ks = keySplines ? keySplines[1].split(";").map((s) => s.trim()).filter((s) => s.length) : null;

  if (v && kt && v.length !== kt.length) {
    findings.push(`${file}:${idx} values(${v.length}) ≠ keyTimes(${kt.length}) — the browser IGNORES keyTimes`);
  }
  if (v && ks && calcMode?.[1] === "spline" && ks.length !== Math.max(1, v.length - 1)) {
    findings.push(`${file}:${idx} keySplines(${ks.length}) ≠ segments(${Math.max(1, v.length - 1)})`);
  }
  if (kt) {
    const nums = kt.map(Number);
    if (nums[0] !== 0) findings.push(`${file}:${idx} keyTimes must start at 0 (got ${nums[0]})`);
    if (nums[nums.length - 1] !== 1) findings.push(`${file}:${idx} keyTimes must end at 1 (got ${nums[nums.length - 1]})`);
    for (let i = 1; i < nums.length; i++) {
      if (!(nums[i] > nums[i - 1])) {
        findings.push(`${file}:${idx} keyTimes not strictly monotonic at ${i} (${nums[i - 1]} → ${nums[i]})`);
        break;
      }
    }
  }
  if (calcMode?.[1] === "spline" && !ks) {
    findings.push(`${file}:${idx} calcMode=spline without keySplines`);
  }
  if (dur && !/^\d+(\.\d+)?(s|ms)$/.test(dur[1]) && !/^indefinite$/.test(dur[1])) {
    findings.push(`${file}:${idx} dur="${dur[1]}" is not a plain s/ms duration`);
  }
}

const findings = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (/node_modules|\.next|goldens|reports/.test(p)) continue;
      walk(p);
    } else if (/\.(tsx|ts|svg)$/.test(e.name)) {
      const text = fs.readFileSync(p, "utf8");
      let m;
      const re = new RegExp(TAG_RE.source, "g");
      while ((m = re.exec(text))) {
        const line = text.slice(0, m.index).split("\n").length;
        checkTag(m[0], path.relative(ROOT, p), line, findings);
      }
    }
  }
}
for (const d of SRC_DIRS) if (fs.existsSync(d)) walk(d);

if (findings.length) {
  console.error(`✗ Law-0: ${findings.length} incoherent SMIL timing block(s):`);
  for (const f of findings) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log("✓ Law-0 static check: SMIL timing coherent across src/ + public/");
