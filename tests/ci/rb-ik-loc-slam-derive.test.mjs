/*
 * LAW — DIRECTOR.md §11 finish line (w7c, FL40, Director ORDERS 15:2x
 * 2026-11-03): "a second-year Arabic-speaking engineering student can
 * learn IK, localization and SLAM from these pages alone". This law pins
 * the DERIVATION chain a student must be able to follow IN THE NARRATION
 * TEXT, with the real numbers the concepts' own modules compute:
 *
 *   rb-ik           — src/components/animations/robotics/rb-kit/ik.ts +
 *                     rb-ik-scene-parts GEO (the s2 law panel's own source)
 *   rb-localization — src/lib/localization/scenario buildGuidedRun
 *                     (ranges 2.95/5.26/5.44/3.55, weights, r60 = 0.28)
 *   rb-slam         — src/lib/slam/slam.ts (PATH_LEN 15 m, DRIFT 0.34,
 *                     LOOP_ERROR 0.32, relaxError 0.07, coverage 19->81%)
 *
 * Every digit below was extracted live from those modules
 * (scripts/fl40-truth-extract.ts) — the same modules the scenes render.
 *
 * Rows = the §11 gap census, one row per gap (claim FL40-derive-w7c):
 *   rb-ik s2          — G1+G2: the pinned-triangle chain (G1 the worked
 *                       example must carry the STAGE's pinned numbers the
 *                       panel really shows; G2 the derivation of BOTH
 *                       joint angles, θ2 as the supplement of γ and θ1
 *                       as bearing + base angle)
 *   rb-ik s3          — G3: the two-solutions step must cite ITS OWN
 *                       pinned target (0.36, 0.22 -> d 0.42), not s1's
 *                       drag example
 *   rb-ik s4          — G4: the inner hole is the |l1−l2| RADIUS (scene
 *                       label |l2 − l1| = 0.10 m), never "diameter"
 *   rb-localization s3— G5: the weighting RULE with a real particle:
 *                       near-particle predicts landmark 1 at 2.93 vs
 *                       measured 2.95 -> among the heaviest; far particle
 *                       4.51 vs 2.95 -> weight ~0; weight falls with the
 *                       sum of SQUARED range errors over all four
 *   rb-localization s4— G6: the resampling ARITHMETIC: the top particle
 *                       holds 57% of the cloud's weight -> expected 113
 *                       of the 200 slots (weight share x 200)
 *   rb-slam s3        — G7: 0.34 m is a THIRD of a metre (never "half"),
 *                       on the 15 m patrol, ~2 cm of drift per metre,
 *                       and 5.2 m is the map's length
 *
 * Reads the AUTHORED SOURCE (src/content/robotics/*.ts); the parity law
 * pins those records byte-for-byte to the yaml packages and the
 * generated registry, so policing the source polices every mirror.
 * Arabic-Indic digits are asserted for rb-ik (its steps' style) and
 * Western digits for rb-localization/rb-slam (their steps' style).
 *
 * SELFTEST: for every row a fabricated complete narration stays clean,
 * dropping any one required member fires, and inserting a forbidden
 * phrase fires — a born-GREEN run means the census is closed, never
 * that the law is blind. Fail-closed: an unimportable source, a missing
 * record or a step-count drift is a row, not a skip.
 * BORN RED 2026-11-03 at dev tip a28a5190: all six rows red, AR and EN —
 * evidence docs/evidence/D/FL40/w7c/derive-red.txt. UNWIRED until GREEN.
 * The law never edits anything.
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "..", "..", "src", "content", "robotics");

const span = (s, head, tail) => {
  const i = s.indexOf(head);
  if (i === -1) return "";
  const j = s.indexOf(tail);
  return s.slice(i + head.length, j === -1 ? s.length : j);
};
const spanAr = (s) => span(s, "مثال بالأرقام:", "خطأ شائع:");
const spanEn = (s) => span(s, "Worked example:", "Common mistake:");

/* row: { id, cid, step (1-based), ar: {span?, need[], not[]?, strip?, notAfterStrip?}, en: same } */
const ROWS = [
  {
    id: "G1+G2 rb-ik s2 — pinned-triangle chain (panel truth: l1 0.50 + l2 0.40, d 0.41, cos γ 0.60, γ 52.8°, θ2 127.2°, θ1 80.2° via 29° + 51°)",
    cid: "rb-ik", step: 2,
    ar: { span: true, need: ["٠٫٥٠", "٠٫٤٠", "٠٫٣٦", "٠٫٢٠", "٠٫٤١", "٠٫٦٠", "٥٢٫٨", "١٢٧٫٢", "٨٠٫٢", "٢٩", "٥١", "θ2", "θ1", "قانون جيوب التمام الثاني"] },
    en: { span: true, need: ["0.50", "0.40", "0.36", "0.20", "0.41", "0.60", "52.8", "127.2", "80.2", "29", "51", "θ2", "θ1", "second law-of-cosines"] },
  },
  {
    id: "G3 rb-ik s3 — its own pinned target (0.36, 0.22 -> d 0.42), not s1's drag example",
    cid: "rb-ik", step: 3,
    ar: { span: true, need: ["٠٫٣٦", "٠٫٢٢", "٠٫٤٢"] },
    en: { span: true, need: ["0.36", "0.22", "0.42"] },
  },
  {
    id: "G4 rb-ik s4 — the inner hole is the |l1−l2| radius (scene: |l2 − l1| = 0.10 m), never a diameter",
    cid: "rb-ik", step: 4,
    ar: { span: false, need: ["نصف قطره ٠٫١٠"], strip: "نصف قطره", notAfterStrip: "قطره ٠٫١٠" },
    en: { span: false, need: ["radius 0.10"], strip: "radius", notAfterStrip: "diameter 0.10" },
  },
  {
    id: "G5 rb-localization s3 — the weight rule with real particles (2.93 vs 2.95 heavy; 4.51 vs 2.95 dead; sum of squared errors over the four)",
    cid: "rb-localization", step: 3,
    ar: { span: true, need: ["2.93", "4.51", "مجموع مربعات"] },
    en: { span: true, need: ["2.93", "4.51", "sum of squared"] },
  },
  {
    id: "G6 rb-localization s4 — resampling arithmetic: top particle 57% of the weight -> ~113 of the 200 slots",
    cid: "rb-localization", step: 4,
    ar: { span: true, need: ["57%", "113", "200"] },
    en: { span: true, need: ["57%", "113", "200"] },
  },
  {
    id: "G7 rb-slam s3 — 0.34 m is a third of a metre on the 15 m patrol (~2 cm per metre), 5.2 m the map's length — never half a metre",
    cid: "rb-slam", step: 3,
    ar: { span: false, need: ["ثلث", "2 سم", "15 م"], not: ["نصف متر"] },
    en: { span: false, need: ["a third of", "2 cm", "15 m"], not: ["half a metre"] },
  },
];

/* ---- the per-row checker (shared by selftest and corpus) ---- */
const checkRow = (row, arText, enText) => {
  const rA = [];
  const rE = [];
  const spec = (txt, side) => {
    const cfg = side === "ar" ? row.ar : row.en;
    const body = cfg.span ? (side === "ar" ? spanAr(txt) : spanEn(txt)) : txt;
    const out = [];
    for (const n of cfg.need) if (!body.includes(n)) out.push(`missing:${n}`);
    if (cfg.not) for (const n of cfg.not) if (txt.includes(n)) out.push(`forbidden:${n}`);
    if (cfg.strip) {
      const stripped = txt.split(cfg.strip).join("");
      if (stripped.includes(cfg.notAfterStrip)) out.push(`forbidden:${cfg.notAfterStrip}`);
    }
    return out;
  };
  rA.push(...spec(arText ?? "", "ar"));
  rE.push(...spec(enText ?? "", "en"));
  return { rA, rE };
};

/* ---- SELFTEST: every row proven red-capable ---- */
const mkText = (need, side) => {
  const joiner = side === "ar" ? " و" : " + ";
  const body = need.join(joiner);
  return side === "ar"
    ? `الفكرة: س. على المسرح ص. مثال بالأرقام: ${body}. خطأ شائع: خ.`
    : `The idea: x. On stage y. Worked example: ${body}. Common mistake: z.`;
};
for (const row of ROWS) {
  const okAr = mkText(row.ar.need, "ar");
  const okEn = mkText(row.en.need, "en");
  const clean = checkRow(row, okAr, okEn);
  strictEq(`selftest ${row.cid} s${row.step}: complete AR+EN stays clean`, JSON.stringify(clean), '{"rA":[],"rE":[]}');
  const dropAr = mkText(row.ar.need.slice(1), "ar");
  const fireAr = checkRow(row, dropAr, okEn);
  if (fireAr.rA.length === 0) { console.error(`selftest: dropping an AR member of ${row.cid} s${row.step} did NOT fire`); process.exit(1); }
  strictEq(`selftest ${row.cid} s${row.step}: AR fires on a dropped member`, fireAr.rA.length >= 1, true);
  if (row.ar.not) {
    const badAr = okAr.replace("خطأ شائع", `${row.ar.not[0]} خطأ شائع`);
    const fire = checkRow(row, badAr, okEn);
    strictEq(`selftest ${row.cid} s${row.step}: AR forbidden phrase fires`, fire.rA.some((r) => r.startsWith("forbidden:")), true);
  }
  if (row.ar.notAfterStrip) {
    const badAr = `${okAr} ${row.ar.notAfterStrip}`;
    const fire = checkRow(row, badAr, okEn);
    strictEq(`selftest ${row.cid} s${row.step}: AR forbidden-after-strip fires`, fire.rA.some((r) => r.startsWith("forbidden:")), true);
  }
  const dropEn = mkText(row.en.need.slice(1), "en");
  const fireEn = checkRow(row, okAr, dropEn);
  strictEq(`selftest ${row.cid} s${row.step}: EN fires on a dropped member`, fireEn.rE.length >= 1, true);
  if (row.en.not) {
    const badEn = `${okEn} ${row.en.not[0]}`;
    const fire = checkRow(row, okAr, badEn);
    strictEq(`selftest ${row.cid} s${row.step}: EN forbidden phrase fires`, fire.rE.some((r) => r.startsWith("forbidden:")), true);
  }
  if (row.en.notAfterStrip) {
    const badEn = `${okEn} ${row.en.notAfterStrip}`;
    const fire = checkRow(row, okAr, badEn);
    strictEq(`selftest ${row.cid} s${row.step}: EN forbidden-after-strip fires`, fire.rE.some((r) => r.startsWith("forbidden:")), true);
  }
}
if (failures() > 0) {
  console.error("rb-ik-loc-slam-derive: SELFTEST FAILED — a row cannot prove it goes RED");
  process.exit(1);
}

/* ---- CORPUS: the three concepts from the authored source ---- */
const CONCEPTS = ["rb-ik", "rb-localization", "rb-slam"];
const rows = [];
let stepsChecked = 0;
for (const cid of CONCEPTS) {
  let c;
  try {
    const m = await import(join(SRC, `${cid}.ts`));
    c = Object.values(m).find((x) => x && typeof x === "object" && x.meta?.id === cid);
  } catch (e) {
    rows.push(`${cid}: source unimportable — ${String(e.message).slice(0, 90)}`);
    continue;
  }
  if (!c) { rows.push(`${cid}: no record export with meta.id === ${cid}`); continue; }
  if (c.meta?.module !== "robotics") { rows.push(`${cid}: meta.module is ${c.meta?.module}, expected robotics`); continue; }
  const ar = c.steps?.ar ?? [];
  const en = c.steps?.en ?? [];
  if (ar.length !== 5 || en.length !== 5) { rows.push(`${cid}: expected 5 AR + 5 EN steps, found ${ar.length}/${en.length} — FAIL-CLOSED`); continue; }
  for (const row of ROWS) {
    if (row.cid !== cid) continue;
    stepsChecked += 1;
    const { rA, rE } = checkRow(row, ar[row.step - 1]?.narration ?? "", en[row.step - 1]?.narration ?? "");
    if (rA.length) rows.push(`${cid} s${row.step} AR: ${rA.join(", ")}`);
    if (rE.length) rows.push(`${cid} s${row.step} EN: ${rE.join(", ")}`);
  }
}
strictEq("rb-ik-loc-slam-derive: all six corpus rows evaluated (fail-closed)", stepsChecked, 6);

const total = failures() + rows.length;
if (total > 0) {
  console.error(`rb-ik-loc-slam-derive (DIRECTOR.md §11 finish line — what a student still cannot derive): ${total} FAILURES:`);
  for (const r of rows) console.error(`  ✗ ${r}`);
  process.exit(1);
}
console.log(`rb-ik-loc-slam-derive: rb-ik, rb-localization, rb-slam read from src/content/robotics — 6 derivation rows green (pinned-triangle chain, own-target citation, |l1−l2| radius, weight rule with real particles, resampling arithmetic, third-of-a-metre drift rate) — the §11 census is CLOSED — PASS`);
process.exit(0);
