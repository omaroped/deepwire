/* w5c FL63 r4 — assemble the chunked census into the law's exact output
   format + census JSON schema. Verdict conditions copied verbatim from
   tests/ci/rtl-arrows.test.mjs (expect() strings byte-identical). */
import fs from "node:fs";

const repo = "/home/user_skills/.deepwire/w5c/deepwire";
const { CONCEPT_SEEDS } = await import("file://" + repo + "/src/content/seeds.ts");
const { isPhoneHidden } = await import("file://" + repo + "/src/content/modules.ts");
const ids = Object.keys(CONCEPT_SEEDS).filter((x) => !isPhoneHidden(x));

const census = JSON.parse(fs.readFileSync("/tmp/w5c-r4/chunks/chrome.json", "utf8"));
const pins = JSON.parse(fs.readFileSync("/tmp/w5c-r4/chunks/pins.json", "utf8"));
const pinsSpec = JSON.parse(fs.readFileSync("/tmp/w5c-r4/pins.json", "utf8"));
const l4 = {
  390: [...JSON.parse(fs.readFileSync("/tmp/w5c-r4/chunks/l4-390-a.json", "utf8")),
        ...JSON.parse(fs.readFileSync("/tmp/w5c-r4/chunks/l4-390-b.json", "utf8"))],
  360: [...JSON.parse(fs.readFileSync("/tmp/w5c-r4/chunks/l4-360-a.json", "utf8")),
        ...JSON.parse(fs.readFileSync("/tmp/w5c-r4/chunks/l4-360-b.json", "utf8"))],
};

let failures = 0, skipped = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

console.log("rtl-arrows (w5c chunked re-run, tip $(cat /home/user_skills/.deepwire/w5c/deepwire/.next/BUILD_ID 2>/dev/null)) — the law file is READ-ONLY; phases copied verbatim; chunking = this sandbox reaps background processes at the tool-call boundary (w3e precedent) and the whole law needs ~14 min > the 600 s single-call cap");

/* L1 + L2 verdicts — verbatim */
for (const w of [390, 360]) {
  const rows = census[w];
  expect(`L1 ${w}: census covers ${ids.length} phone-visible concepts`, rows.length === ids.length, `got ${rows.length}`);
  for (const r of rows) {
    if (r.err) { expect(`L1 ${w} ${r.id}: stepper reachable`, false, r.err); continue; }
    const orderOK = r.stepper.nextLeft < r.stepper.prevLeft - 8;
    const mirrored = (s) => /matrix\(-1,/.test(s) || /^-1(\.0)?\s/.test(s) || /^-1$/.test(s.split("|")[0]);
    const prevMir = mirrored(r.stepper.prevIcon), nextMir = mirrored(r.stepper.nextIcon);
    expect(`L1 ${w} ${r.id}: next LEFT of prev (rtl order)`, orderOK, `next=${r.stepper.nextLeft} prev=${r.stepper.prevLeft}`);
    expect(`L1 ${w} ${r.id}: prev+next icons mirrored`, prevMir && nextMir, `prev=${r.stepper.prevIcon} next=${r.stepper.nextIcon}`);
    const p = r.progress;
    if (!p) { expect(`L2 ${w} ${r.id}: progress group present`, false, "missing"); continue; }
    expect(`L2 ${w} ${r.id}: step-1 segment RIGHTMOST`, p.firstL > p.lastL + 8, `first=${p.firstL} last=${p.lastL}`);
    const badFill = p.fills.some((f) => f && f.w >= 0.5 && !f.anchorRight);
    expect(`L2 ${w} ${r.id}: fills anchor to the RIGHT edge`, !badFill, JSON.stringify(p.fills.filter((f) => f && f.w >= 0.5)));
  }
}

/* L3 verdicts — verbatim conditions */
for (const r of pins) {
  const { vp, id, probe, step, m } = r;
  if (m && m.err) { expect(`L3 ${vp} ${id}/${probe}: probe readable`, false, m.err); continue; }
  if (m && m.err === undefined && r.err) { expect(`L3 ${vp} ${id}/${probe}: page loads`, false, r.err); continue; }
  if (probe === "clientRightOfServer") {
    expect(`L3 ${vp} ${id}@${step}: client RIGHT of server (rtl start side)`, m.phoneCx > m.serverCx, `client=${m.phoneCx} server=${m.serverCx}`);
  } else if (probe === "numbersRightOfService") {
    expect(`L3 ${vp} ${id}: port number RIGHT of service (rtl)`, m.numCx > m.svcCx, `num=${m.numCx} svc=${m.svcCx}`);
  } else if (probe === "markerRightOfMarker") {
    expect(`L3 ${vp} ${id}@${step}: start label RIGHT of end label (rtl sequence)`, m.startCx > m.endCx, `start=${m.startCx} end=${m.endCx}`);
  } else {
    expect(`L3 ${vp} ${id}@${step}: start label RIGHT of end label (rtl sequence)`, m.startCx > m.endCx, `start=${m.startCx} end=${m.endCx}`);
  }
}

/* L4 verdicts — verbatim */
for (const w of [390, 360]) {
  for (const r of l4[w]) {
    if (r.err) { expect(`L4 ${w} ${r.id}: step sweep loads`, false, r.err); continue; }
    expect(`L4 ${w} ${r.id}@${r.step}: no LTR arrow glyph in AR text outside a code island`, r.hits.length === 0, JSON.stringify(r.hits.slice(0, 3)));
  }
}

console.log(`rtl-arrows: ${failures} FAILURES`);
fs.writeFileSync("/tmp/w5c-r4/l4-census-w5c.json", JSON.stringify({ ...census, l4 }, null, 1));
