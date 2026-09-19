#!/usr/bin/env node

/* ============================================================
   Step 8 — Deterministic SMIL lint scanner.
   Catches the defect classes that break loop fidelity, source-wide:
     1. COUNT   — values vs keyTimes count mismatch (the Ripple bug:
                  mismatched keyTimes is silently IGNORED by SMIL)
     2. SPAN    — keyTimes must start at 0 and end at 1 (platform law)
     3. MONO    — keyTimes strictly monotonically increasing
     4. SEAM    — repeatCount="indefinite" where values[0] != values[last]
                  (visible jump at loop restart) — dashoffset exempt
                  (wraps modulo the dash period)
     5. SPLINES — calcMode="spline" requires keyTimes-1 keySplines
   Handles string-literal attributes; dynamic template-literal
   attributes (${...}) are tallied as "dynamic-skipped" (not failed).
   Usage: node scripts/scan-smil.mjs [paths...]
   ============================================================ */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const roots = args.length
  ? args
  : ["src/components/animations"];

const files = [];
function walk(p) {
  const st = fs.statSync(p);
  if (st.isDirectory()) {
    for (const e of fs.readdirSync(p)) walk(path.join(p, e));
  } else if (/\.(tsx|ts)$/.test(p)) {
    files.push(p);
  }
}
for (const r of roots) walk(r);

const ANIM_TAGS = /<(animate|animateMotion|animateTransform)\b([^>]*?)\/>/gs;
const ATTR = (attrs, name) => {
  const m = attrs.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`));
  if (m) return { value: m[1], dynamic: false };
  const t = attrs.match(new RegExp(name + "\\s*=\\s*\\{`([^`]*)`\\}"));
  if (t) return { value: t[1], dynamic: /\$\{/.test(t[1]) };
  const b = attrs.match(new RegExp(`${name}\\s*=\\s*\\{([^}]*)\\}`));
  if (b) return { value: b[1], dynamic: true };
  return null;
};

const findings = [];
let dynamicSkipped = 0;
let elementsChecked = 0;

for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  const lines = src.split("\n");
  const lineOf = (idx) => src.slice(0, idx).split("\n").length;
  for (const m of src.matchAll(ANIM_TAGS)) {
    elementsChecked++;
    const tag = m[1];
    const attrs = m[2];
    const ln = lineOf(m.index);
    const where = `${path.relative(process.cwd(), f)}:${ln} <${tag}>`;
    const values = ATTR(attrs, "values");
    const keyTimes = ATTR(attrs, "keyTimes");
    const keySplines = ATTR(attrs, "keySplines");
    const calcMode = ATTR(attrs, "calcMode");
    const repeat = ATTR(attrs, "repeatCount");
    const attrName = ATTR(attrs, "attributeName");
    const dur = ATTR(attrs, "dur");

    if (repeat && repeat.value !== "indefinite" && !dur) {
      findings.push({ where, type: "NO-REPEAT", detail: `repeatCount="${repeat.value}" and no dur — one-shot inside a loop?` });
    }
    if (repeat && repeat.dynamic) dynamicSkipped++;

    /* rule 1 — count match */
    if (values && keyTimes && !values.dynamic && !keyTimes.dynamic) {
      const nv = values.value.split(";").length;
      const nk = keyTimes.value.split(";").length;
      if (nv !== nk) {
        findings.push({ where, type: "COUNT", detail: `values=${nv} vs keyTimes=${nk} — keyTimes will be IGNORED by SMIL` });
      }
    } else if ((values && values.dynamic) || (keyTimes && keyTimes.dynamic)) {
      dynamicSkipped++;
    }

    /* rules 2/3 — span + monotonic */
    if (keyTimes && !keyTimes.dynamic) {
      const kts = keyTimes.value.split(";").map((s) => Number(s.trim()));
      if (kts.some((k) => Number.isNaN(k))) {
        findings.push({ where, type: "PARSE", detail: `keyTimes contains non-numbers: ${keyTimes.value}` });
      } else {
        if (kts[0] !== 0) findings.push({ where, type: "SPAN", detail: `keyTimes starts at ${kts[0]}, must start at 0` });
        if (kts[kts.length - 1] !== 1) findings.push({ where, type: "SPAN", detail: `keyTimes ends at ${kts[kts.length - 1]}, must end at 1` });
        for (let i = 1; i < kts.length; i++) {
          if (kts[i] <= kts[i - 1]) {
            findings.push({ where, type: "MONO", detail: `keyTimes not strictly increasing at #${i}: ${kts[i - 1]} → ${kts[i]} (whole list ignored by SMIL)` });
            break;
          }
        }
      }
    }

    /* rule 4 — seam
     * Law (M-laws): values[0] == values[last] for repeatCount="indefinite",
     * OR the jump hides inside an opacity-0 window,
     * OR the property is rotationally periodic (rotate: Δ ≡ 0 mod 360).
     * The scanner implements ALL THREE clauses — it previously implemented
     * only the first and flagged two lawful scenes (D-010). */
    if (
      values && !values.dynamic &&
      repeat && repeat.value === "indefinite" &&
      attrName && !attrName.dynamic &&
      attrName.value !== "stroke-dashoffset"
    ) {
      const parts = values.value.split(";");
      if (parts.length > 1 && parts[0].trim() !== parts[parts.length - 1].trim()) {
        /* escape A — rotational periodicity: <animateTransform type="rotate">
         * with integer-degree delta ≡ 0 (mod 360) ends where it began.
         * rotate values may carry a center: "deg cx cy" — compare deg only. */
        const t = ATTR(attrs, "type");
        const degOf = (s) => Number(String(s).trim().split(/\s+/)[0]);
        const a = degOf(parts[0]), b = degOf(parts[parts.length - 1]);
        const rotPeriodic = tag === "animateTransform" && t && !t.dynamic && t.value === "rotate"
          && Number.isFinite(a) && Number.isFinite(b) && (b - a) % 360 === 0;
        /* escape B — the law's opacity window: a sibling <animate attributeName="opacity">
         * on the same parent element whose values start AND end at 0 hides any
         * seam jump. Sibling = another <animate .../> close to ours inside the
         * same JSX block (window heuristic: ±900 chars without an intervening
         * element closing tag of a DIFFERENT sub-tree). */
        let opacityWindow = false;
        if (attrName.value !== "opacity") {
          const winStart = Math.max(0, m.index - 900);
          const window = src.slice(winStart, m.index + m[0].length + 300);
          const sibRe = /<animate\b[^>]*attributeName="opacity"[^>]*values="([^"]*)"[^>]*\/>/gs;
          for (const sib of window.matchAll(sibRe)) {
            const sv = sib[1].split(";").map((x) => x.trim());
            if (sv[0] === "0" && sv[sv.length - 1] === "0") { opacityWindow = true; break; }
          }
        }
        if (!rotPeriodic && !opacityWindow) {
          findings.push({ where, type: "SEAM", detail: `values start "${parts[0]}" != end "${parts[parts.length - 1]}" — jump at loop restart` });
        }
      }
    }

    /* rule 5 — splines count */
    if (
      calcMode && calcMode.value === "spline" &&
      keyTimes && !keyTimes.dynamic &&
      keySplines && !keySplines.dynamic
    ) {
      const nk = keyTimes.value.split(";").length;
      const ns = keySplines.value.split(";").length;
      if (ns !== nk - 1) {
        findings.push({ where, type: "SPLINES", detail: `keySplines=${ns} but keyTimes-1=${nk - 1}` });
      }
    }
    /* spline without explicit keyTimes is legal (even spacing) */
  }

  /* dash periodicity: strokeDasharray period must divide offset span */
  for (const m of src.matchAll(/strokeDasharray="(\d+)[ ](\d+)"([^>]*?)>\s*<animate\s+attributeName="stroke-dashoffset"\s+values="([^"]+)"/gs)) {
    const period = Number(m[1]) + Number(m[2]);
    const span = m[4].split(";").map(Number);
    const total = Math.abs(span[span.length - 1] - span[0]);
    if (total % period !== 0) {
      const ln = lineOf(m.index);
      findings.push({
        where: `${path.relative(process.cwd(), f)}:${ln} dashoffset`,
        type: "DASH",
        detail: `offset span ${total} not a multiple of dash period ${period} — dash pattern jumps at restart`,
      });
    }
  }
}

console.log(`SMIL scanner: ${elementsChecked} animation elements across ${files.length} files; ${dynamicSkipped} dynamic attrs skipped.\n`);
if (findings.length) {
  for (const x of findings) console.log(`[${x.type}] ${x.where}\n    ${x.detail}\n`);
  console.log(`${findings.length} FINDINGS`);
  process.exit(1);
} else {
  console.log("0 FINDINGS — all loops lawful.");
}
