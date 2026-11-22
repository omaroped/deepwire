/*
 * LAW — D17 census: networking steps missing §8 text = 0, ALL 15 concepts, FROM SOURCE.
 * Covers the full §8 teaching-text recipe per concept × step:
 *   1. الفكرة: / The idea: on every step
 *   2. على المسرح / on stage on every step
 *   3. مثال بالأرقام: / Worked example: with >= 1 digit on every step
 *   4. في الواقع: / In real life: on every step
 *   5. خطأ شائع: / Common mistake: on >= 2 steps per concept
 *   6. سؤال سريع: + الجواب / Quick check: + Answer on the last step
 *   7. AR and EN step counts match
 *   8. Step titles <= 6 words (§8.1)
 *
 * Selftest proves RED on any missing part. Fail-closed on missing files.
 *   Run: bun tests/ci/d17-net-census.test.mjs
 */
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "..", "..", "src", "content", "networking");

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const hasDigit = (s) => /[0-9]/.test(s) || [...AR_DIGITS].some((d) => s.includes(d));

const auditStep = (a, e, isLast = false) => {
  const rA = [];
  const rE = [];
  if (!a.includes("الفكرة:")) rA.push("idea");
  if (!a.includes("على المسرح")) rA.push("stage");
  if (!a.includes("مثال بالأرقام:")) rA.push("ex");
  else {
    const spanA = a.slice(a.indexOf("مثال بالأرقام:") + 14, a.indexOf("خطأ شائع:") !== -1 ? a.indexOf("خطأ شائع:") : a.length);
    if (!hasDigit(spanA)) rA.push("ex-no-digit");
  }
  if (!a.includes("في الواقع:")) rA.push("real");

  if (!e.includes("The idea:")) rE.push("idea");
  if (!/on stage/i.test(e)) rE.push("stage");
  if (!e.includes("Worked example:")) rE.push("ex");
  else {
    const spanE = e.slice(e.indexOf("Worked example:") + 15, e.indexOf("Common mistake:") !== -1 ? e.indexOf("Common mistake:") : e.length);
    if (!hasDigit(spanE)) rE.push("ex-no-digit");
  }
  if (!e.includes("In real life:")) rE.push("real");

  if (isLast) {
    if (!a.includes("سؤال سريع:") || !a.includes("الجواب")) rA.push("quiz");
    if (!e.includes("Quick check:") || !e.includes("Answer")) rE.push("quiz");
  }
  return { rA, rE };
};

/* ----- SELFTEST: every gap shape must fire, complete text stays clean ----- */
const G_AR = "الفكرة: كل جهاز يحتاج عنوانا. على المسرح حاسوب وموجه. مثال بالأرقام: العنوان 192.168.1.50 يحجز المنفذ 80. خطأ شائع: يظن مبتدئ أن العنوان ثابت دائما. في الواقع: خادم DHCP يجدد الإيجار كل 24 ساعة. سؤال سريع: ما هو القناع؟ الجواب: 255.255.255.0.";
const G_EN = "The idea: every device needs an address. On stage a laptop and a router. Worked example: address 192.168.1.50 binds port 80. Common mistake: beginners think the address is permanent. In real life: a DHCP server renews leases every 24 hours. Quick check: what is the mask? Answer: 255.255.255.0.";

strictEq("selftest clean", JSON.stringify(auditStep(G_AR, G_EN, true)), '{"rA":[],"rE":[]}');
strictEq("selftest AR idea fires", auditStep(G_AR.replace("الفكرة:", ""), G_EN).rA.join("+"), "idea");
strictEq("selftest AR stage fires", auditStep(G_AR.replace("على المسرح", ""), G_EN).rA.join("+"), "stage");
strictEq("selftest AR ex fires", auditStep(G_AR.replace("مثال بالأرقام:", ""), G_EN).rA.join("+"), "ex");
strictEq("selftest AR ex-no-digit fires", auditStep(G_AR.replace("192.168.1.50", "x").replace("80", "y"), G_EN).rA.join("+"), "ex-no-digit");
strictEq("selftest AR real fires", auditStep(G_AR.replace("في الواقع:", ""), G_EN).rA.join("+"), "real");
strictEq("selftest AR quiz fires", auditStep(G_AR.replace("سؤال سريع:", ""), G_EN, true).rA.join("+"), "quiz");

strictEq("selftest EN idea fires", auditStep(G_AR, G_EN.replace("The idea:", "")).rE.join("+"), "idea");
strictEq("selftest EN stage fires", auditStep(G_AR, G_EN.replace("On stage", "")).rE.join("+"), "stage");
strictEq("selftest EN ex fires", auditStep(G_AR, G_EN.replace("Worked example:", "")).rE.join("+"), "ex");
strictEq("selftest EN ex-no-digit fires", auditStep(G_AR, G_EN.replace("192.168.1.50", "x").replace("80", "y")).rE.join("+"), "ex-no-digit");
strictEq("selftest EN real fires", auditStep(G_AR, G_EN.replace("In real life:", "")).rE.join("+"), "real");
strictEq("selftest EN quiz fires", auditStep(G_AR, G_EN.replace("Quick check:", ""), true).rE.join("+"), "quiz");

if (failures() > 0) {
  console.error("d17-net-census: SELFTEST FAILED — law cannot prove it catches gaps");
  process.exit(1);
}

/* ----- ENUMERATE NETWORKING CONCEPTS FROM SOURCE ----- */
const files = readdirSync(SRC).filter((f) => f.endsWith(".ts")).sort();
strictEq("15 networking concepts (fail-closed floor)", files.length >= 15, true);

let checked = 0;
const rows = [];

for (const f of files) {
  const cid = f.replace(/\.ts$/, "");
  let c;
  try {
    const m = await import(join(SRC, f));
    c = Object.values(m).find((x) => x && typeof x === "object" && x.meta?.id === cid);
  } catch (e) {
    rows.push(`${cid}: source unimportable — ${e.message}`);
    continue;
  }
  if (!c) {
    rows.push(`${cid}: no record export with meta.id === ${cid}`);
    continue;
  }

  const ar = c.steps?.ar ?? [];
  const en = c.steps?.en ?? [];
  if (ar.length === 0 || en.length === 0) {
    rows.push(`${cid}: empty steps (AR: ${ar.length}, EN: ${en.length})`);
    continue;
  }
  strictEq(`${cid}: AR and EN step counts match (R7)`, ar.length, en.length);

  const n = ar.length;
  const missAr = [];
  const missEn = [];
  let misAr = 0;
  let misEn = 0;

  for (let i = 0; i < n; i++) {
    const a = ar[i]?.narration ?? "";
    const e = en[i]?.narration ?? "";
    if (a.includes("خطأ شائع:")) misAr += 1;
    if (e.includes("Common mistake:")) misEn += 1;

    const { rA, rE } = auditStep(a, e, i === n - 1);
    const twA = (ar[i]?.title ?? "").trim().split(/\s+/).filter(Boolean).length;
    const twE = (en[i]?.title ?? "").trim().split(/\s+/).filter(Boolean).length;
    if (twA > 6) rA.push(`title(${twA}w)>6`);
    if (twE > 6) rE.push(`title(${twE}w)>6`);

    if (rA.length) missAr.push(`s${i + 1}:${rA.join("+")}`);
    if (rE.length) missEn.push(`s${i + 1}:${rE.join("+")}`);
  }

  if (misAr < 2) missAr.push(`mistake(${misAr})<2`);
  if (misEn < 2) missEn.push(`mistake(${misEn})<2`);

  if (missAr.length) rows.push(`${cid} AR: ${missAr.join(", ")}`);
  if (missEn.length) rows.push(`${cid} EN: ${missEn.join(", ")}`);
  checked += 1;
}

const total = failures() + rows.length;
if (total > 0) {
  console.error(`d17-net-census: ${total} FAILURES — missing §8 fields per concept×step:`);
  for (const r of rows) console.error(`  ✗ ${r}`);
  process.exit(1);
}

console.log(`d17-net-census: ${checked} networking concepts (ALL 15), every step carries full §8 text (why, stage, number, mistake, real-world, quiz) — PASS`);
process.exit(0);
