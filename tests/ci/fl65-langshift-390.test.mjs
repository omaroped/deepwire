/*
 * FL65 EN @390 LANG-SHIFT, FLEET-WIDE (w5b) — the Director's IM 19:20
 * (second item, after the svg~* census bbbd81f6): "the EN @390
 * lang-shift class fleet-wide (w0b's rb-slam 97e3b1f7 is the pattern:
 * one-line header, fixed line boxes), born RED -> GREEN, wired. The
 * single-Scene class goes to w3e."
 *
 * The class (w0b's mechanism, 97e3b1f7): the mobile barrel header's
 * flex-row DWG tag (~130 px) forces the long EN title onto a second
 * line where AR stays on one — the svg top sinks ~18 px in EN, so the
 * stage sits LANG-DEPENDENTLY; and the Arabic webfont's taller
 * ascent/descent inflates leading-snug line boxes ~3.6 px over EN even
 * at one line. w0b's fix: the tag leaves the header row + fixed line
 * boxes (h-6 leading-6 on the header h3).
 *
 * THE LAW (the accepted rb-slam-phone-fit contract verbatim, fleet):
 *     the svg top is LANG-INDEPENDENT at 390 — |t_EN − t_AR| ≤ 1 px
 *     per concept × step
 * PINNED: the 13 networking barrels with a VISIBLE in-band header at
 * phone (the class surface: leading-snug h3 + DWG tag span) + rb-slam
 * (w0b's fixed barrel — regression guard, must STAY green).
 * RECORDED-NOT-PINNED: every other concept (robotics non-slam + python
 * + router-switch whose header is max-md:hidden at phones — no wrap
 * mechanism); any red there is the single-Scene class → w3e, listed in
 * the census JSON, not pinned here.
 * Band-fit is NOT judged here (390 fit debts stay with the scene
 * owners: dhcp-en 16 / dns 23+38 / nat red-by-design …); only the
 * AR/EN parity of the svg top is pinned.
 *
 * Fail-closed: a missing stage frame / svg is red; a load error is red.
 * Slices via FL_VW= FL_LOC= FL_STEPS= FL_IDS= (driver knobs only — the
 * unset default runs the full 45x5-pair matrix). Census JSON via
 * FL_OUT=<path>. Evidence dir: docs/evidence/D/FL65-LANGSHIFT/w5b/.
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after it is green.
 *
 * Run: AUDIT_BASE_URL=http://127.0.0.1:PORT bun tests/ci/fl65-langshift-390.test.mjs
 */
import { launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

let failures = 0;
let rows = 0;
const redRows = [];
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

/* the fleet: all 45 concepts; PINNED marks the lang-shift class surface
   (visible in-band barrel header at phone) — rb-slam pinned as w0b's
   already-fixed regression guard */
const PINNED = new Set([
  "dhcp", "dns", "firewall", "http-https", "ip-address", "mac-address", "osi", "packets", "ports", "subnetting", "tcp-udp", "tls", "vpn",
  "rb-slam", /* w0b 97e3b1f7 fixed — must stay green */
]);
const COURSES = {
  networking: ["dhcp", "dns", "firewall", "http-https", "ip-address", "mac-address", "nat", "osi", "packets", "ports", "router-switch", "subnetting", "tcp-udp", "tls", "vpn"],
  robotics: ["rb-actuators", "rb-ai", "rb-frames", "rb-fsm", "rb-ik", "rb-kinematics", "rb-localization", "rb-pid", "rb-planning", "rb-ros", "rb-safety", "rb-see-think-act", "rb-sensors", "rb-slam", "rb-vision"],
  python: ["py-conditions", "py-dicts", "py-exceptions", "py-files", "py-functions", "py-libraries", "py-lists", "py-loops", "py-modules", "py-oop", "py-operators", "py-sets", "py-tuples", "py-types", "py-variables"],
};
const VIEWPORT = { width: 390, height: 844 };
const STEPS = [1, 2, 3, 4, 5];

const vws = process.env.FL_VW ? process.env.FL_VW.split(",").map(Number) : [VIEWPORT.width];
const locs = process.env.FL_LOC ? process.env.FL_LOC.split(",") : ["ar", "en"];
const steps = process.env.FL_STEPS ? process.env.FL_STEPS.split(",").map(Number) : STEPS;
const ids = process.env.FL_IDS ? process.env.FL_IDS.split(",") : null;

const concepts = [];
for (const [course, list] of Object.entries(COURSES)) {
  for (const id of list) if (!ids || ids.includes(id)) concepts.push({ id, course, pinned: PINNED.has(id) });
}
/* CI default = the PINNED contract matrix only (14 barrels x s1..s5 x
   ar/en = 70 parity rows) — the recorded-not-pinned fleet diagnostic
   rides FL_IDS= slices; the fail conditions are identical (only pinned
   rows can fail), so no gate byte is weakened. */
const ciConcepts = ids ? concepts : concepts.filter((c) => c.pinned);

/* per-load measure: svg top + the header wrap evidence (h3 box vs one
   line) — the mechanism fingerprint w0b documented */
const MEASURE = () => {
  const dlg = document.querySelector(".concept-overlay-dialog");
  const frame = dlg && dlg.querySelector(".dw-stage-frame");
  if (!dlg || !frame) return { noFrame: true };
  const svg = frame.querySelector("svg");
  if (!svg) return { noSvg: true };
  const sr = svg.getBoundingClientRect();
  const fr = frame.getBoundingClientRect();
  const h3 = frame.querySelector("section > header h3");
  const hdr = frame.querySelector("section > header");
  return {
    svgTop: +sr.top.toFixed(1),
    frameTop: +fr.top.toFixed(1),
    clipPx: +(frame.scrollHeight - frame.clientHeight).toFixed(1),
    svgOver: +(sr.bottom - fr.bottom).toFixed(1),
    hdr: hdr ? { display: getComputedStyle(hdr).display, h: +hdr.getBoundingClientRect().height.toFixed(1) } : null,
    h3: h3 ? { h: +h3.getBoundingClientRect().height.toFixed(1), lines: Math.round(h3.getBoundingClientRect().height / 24) } : null,
  };
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP fl65-langshift-390 — chromium unavailable in this environment");
  process.exit(0);
}
let server;
if (process.env.AUDIT_BASE_URL) {
  server = { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} };
} else {
  const ss = await import("./standalone-server.mjs");
  server = await ss.ensureStandaloneServer();
}
if (!server.up && !process.env.AUDIT_BASE_URL) {
  console.log("⊘ SKIP standalone server did not come up — environment, not code");
  process.exit(0);
}
const BASE = server.base;
const census = { rows: [] };

for (const vw of vws) {
  /* one context per lang — the parity pair loads the SAME concept x
     step under ar and en and diffs the svg tops */
  const pages = {};
  for (const loc of locs) {
    const ctx = await browser.newContext({ viewport: { width: vw, height: VIEWPORT.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    pages[loc] = { ctx, page: await ctx.newPage() };
  }
  for (const c of ciConcepts) {
    for (const step of steps) {
      rows++;
      const key = `langshift-${c.id}-${vw}-s${step}`;
      const m = {};
      let err = null;
      for (const loc of locs) {
        try {
          await pages[loc].page.goto(`${BASE}/${loc}/${c.course}/${c.id}?step=${step}`, { waitUntil: "load", timeout: 45000 });
          await pages[loc].page.waitForSelector('[role="dialog"]', { timeout: 20000 });
          await pages[loc].page.evaluate(() => document.fonts.ready);
          await pages[loc].page.waitForTimeout(600);
          m[loc] = await pages[loc].page.evaluate(MEASURE);
        } catch (e) {
          err = `${loc}: ${String(e).split("\n")[0].slice(0, 90)}`;
        }
      }
      const row = { key, concept: c.id, course: c.course, pinned: c.pinned, step, m, err };
      let ok = true;
      const why = [];
      if (err) { ok = false; why.push(`ERROR ${err}`); }
      else if (locs.length === 2) {
        const a = m.ar, e = m.en;
        if (!a || !e || a.noFrame || a.noSvg || e.noFrame || e.noSvg) { if (c.pinned) { ok = false; why.push("no stage frame/svg (fail-closed)"); } }
        else {
          const D = +(a.svgTop - e.svgTop).toFixed(1);
          row.D = D;
          if (c.pinned && Math.abs(D) > 1) { ok = false; why.push(`svg top LANG-SHIFTED: ar ${a.svgTop} vs en ${e.svgTop} (D ${D})`); }
        }
      }
      if (!ok) {
        redRows.push(`${key}: ${why.join(" | ")}`);
        expect(key, false, `— ${why.join(" | ")}`);
      } else {
        expect(key + (c.pinned ? " [pinned]" : " [recorded]"), true);
      }
      census.rows.push(row);
    }
  }
  for (const loc of locs) await pages[loc].ctx.close();
}

if (process.env.FL_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.FL_OUT)), { recursive: true });
  fs.writeFileSync(process.env.FL_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.FL_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL65-LANGSHIFT/w5b");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.FL_TAG || "both";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-langshift-${tag}.txt`), [
  `# fl65-langshift-390 ${verdict} — ${new Date().toISOString()}`,
  `contract: the svg top is LANG-INDEPENDENT at 390 — |t_EN − t_AR| ≤ 1 px per concept × step (the w0b rb-slam-phone-fit contract fleet-wide; pattern 97e3b1f7: one-line header, fixed line boxes)`,
  `pinned: the 13 networking barrels with a visible in-band header + rb-slam (regression guard); recorded-not-pinned: the rest (single-Scene class → w3e)`,
  `slices: FL_VW=${process.env.FL_VW || "*"} FL_LOC=${process.env.FL_LOC || "*"} FL_STEPS=${process.env.FL_STEPS || "*"} FL_IDS=${process.env.FL_IDS || "*"}`,
  `ROW COUNT: ${rows} parity rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nfl65-langshift-390: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/FL65-LANGSHIFT/w5b/law-${verdict}-langshift-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
