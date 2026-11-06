/*
 * FL65 CONDITION CENSUS (w5b) — ORDERS a60918a4 (19:00 Berlin): the
 * accepted 45886fa5 rule `.dw-stage-frame svg ~ * { display:none }`
 * (inside the 740-class scope) must be censused across ALL 45
 * concepts x s1..s5 x AR+EN at 360x740. Every element the selector
 * hides must be shown elsewhere on screen (docked or duplicated);
 * otherwise the rule gets scoped narrower. This script only
 * MEASURES (read-only) — the verdict table rides in the commit.
 *
 * Per row: every `svg ~ *` match inside the overlay's .dw-stage-frame
 * is collected; hidden ones (computed display:none at 360x740) are
 * classified:
 *   duplicated-ok    — its text renders elsewhere in the dialog
 *                      (innerText of the visible DOM excludes
 *                      display:none subtrees, so a hit = the same
 *                      content is docked/duplicated on screen)
 *   duplicated-ctl   — interactive element whose aria-label is on a
 *                      visible element too = duplicated control
 *   decorative-ok    — no text, no svg, no interactive descendant
 *   LOST-text        — text renders NOWHERE visible = content loss
 *   LOST-control     — interactive element, label nowhere visible
 *   REVIEW-diagram   — textless but carries its own svg (diagram)
 * The scope engagement is proven per row by the sibling rule (the
 * in-band section>header collapses on the same scope).
 *
 * Run: node scripts/w5b-fl65-svgstar-census.mjs   (FL_IDS= FL_LOC=
 * FL_STEPS= FL_OUT= slices; unset = full 45x5x2 matrix)
 */
import { launchChromium, ensureStandaloneServer } from "../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..");
const COURSES = {
  networking: ["dhcp", "dns", "firewall", "http-https", "ip-address", "mac-address", "nat", "osi", "packets", "ports", "router-switch", "subnetting", "tcp-udp", "tls", "vpn"],
  robotics: ["rb-actuators", "rb-ai", "rb-frames", "rb-fsm", "rb-ik", "rb-kinematics", "rb-localization", "rb-pid", "rb-planning", "rb-ros", "rb-safety", "rb-see-think-act", "rb-sensors", "rb-slam", "rb-vision"],
  python: ["py-conditions", "py-dicts", "py-exceptions", "py-files", "py-functions", "py-libraries", "py-lists", "py-loops", "py-modules", "py-oop", "py-operators", "py-sets", "py-tuples", "py-types", "py-variables"],
};
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const ids = process.env.FL_IDS ? process.env.FL_IDS.split(",") : null;
const locs = process.env.FL_LOC ? process.env.FL_LOC.split(",") : LOCALES;
const steps = process.env.FL_STEPS ? process.env.FL_STEPS.split(",").map(Number) : STEPS;

const concepts = [];
for (const [course, list] of Object.entries(COURSES)) {
  for (const id of list) if (!ids || ids.includes(id)) concepts.push({ id, course });
}

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

/* in-page collector: every `svg ~ *` match inside the overlay's stage
   frame, its computed display, and for the hidden ones whether their
   content renders elsewhere in the VISIBLE dialog DOM (innerText of
   the dialog excludes display:none subtrees, so a hit = the same
   content is docked/duplicated on screen) */
const COLLECT = () => {
  const dlg = document.querySelector(".concept-overlay-dialog");
  const frame = dlg && dlg.querySelector(".dw-stage-frame");
  if (!dlg) return { noDialog: true };
  if (!frame) return { noFrame: true };
  const svg = frame.querySelector("svg");
  if (!svg) return { noSvg: true };

  const matches = [];
  const walk = (el) => {
    for (const c of el.children) {
      let p = c.previousElementSibling;
      while (p) {
        if (p.tagName.toLowerCase() === "svg") { matches.push(c); break; }
        p = p.previousElementSibling;
      }
      walk(c);
    }
  };
  walk(frame);

  const visNorm = (dlg.innerText || "").replace(/\s+/g, " ").trim();
  const visibleLabels = new Set(
    [...dlg.querySelectorAll("[aria-label]")]
      .filter((el) => el.offsetParent !== null)
      .map((el) => (el.getAttribute("aria-label") || "").trim())
  );

  const hidden = [];
  for (const el of matches) {
    if (getComputedStyle(el).display !== "none") continue;
    /* top-most hidden match only — its descendants are covered by it */
    let covered = false;
    for (const other of matches) {
      if (other !== el && other.contains(el) && getComputedStyle(other).display === "none") { covered = true; break; }
    }
    if (covered) continue;
    const text = (el.textContent || "").replace(/\s+/g, " ").trim();
    const hasSvg = !!el.querySelector("svg");
    const isCtl = ["button", "a", "input", "select", "textarea"].includes(el.tagName.toLowerCase()) || !!el.querySelector("button, a, input, select, textarea");
    const label = el.getAttribute("aria-label") || (el.querySelector("[aria-label]") ? el.querySelector("[aria-label]").getAttribute("aria-label") : null);
    let kind;
    if (text && visNorm.includes(text.slice(0, Math.min(60, text.length)))) kind = "duplicated-ok";
    else if (isCtl && label && visibleLabels.has(label.trim())) kind = "duplicated-ctl";
    else if (!text && !hasSvg && !isCtl) kind = "decorative-ok";
    else if (text) kind = "LOST-text";
    else if (isCtl) kind = "LOST-control";
    else kind = "REVIEW-diagram";
    hidden.push({
      tag: el.tagName.toLowerCase(),
      cls: (el.getAttribute("class") || "").slice(0, 110),
      text: text.slice(0, 140),
      textLen: text.length,
      hasSvg,
      ctl: isCtl,
      label,
      kind,
    });
  }

  const hdr = frame.querySelector("section > header");
  return {
    matches: matches.length,
    hiddenCount: hidden.length,
    hidden: hidden.slice(0, 10),
    scopeProof: hdr ? (getComputedStyle(hdr).display === "none" ? "header-collapsed" : "header-visible") : "no-inband-header",
  };
};

console.log(`census: ${concepts.length} concepts x ${locs.length} langs x ${steps.length} steps = ${concepts.length * locs.length * steps.length} rows @360x740`);

const browser = await launchChromium();
if (!browser) { console.log("chromium unavailable"); process.exit(1); }
const server = await ensureStandaloneServer();
if (!server.up) { console.log("standalone server did not come up"); await browser.close(); process.exit(1); }
console.log("server:", server.base);

const rows = [];
let n = 0;
const t0 = Date.now();

for (const loc of locs) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  for (const c of concepts) {
    for (const step of steps) {
      n++;
      const key = `svgstar-${c.id}-${loc}-360-s${step}`;
      const row = { key, concept: c.id, course: c.course, loc, step };
      try {
        await page.goto(`${server.base}/${loc}/${c.course}/${c.id}?step=${step}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(600);
        row.m = await page.evaluate(COLLECT);
      } catch (e) {
        row.error = String(e).split("\n")[0].slice(0, 140);
      }
      rows.push(row);
      if (n % 50 === 0) console.log(`  ${n}/${concepts.length * locs.length * steps.length} rows  ${Math.round((Date.now() - t0) / 1000)}s`);
    }
  }
  await ctx.close();
}

await browser.close();
await server.stop();

const out = { counted: rows.length, generatedAt: new Date().toISOString(), rows };
const outPath = process.env.FL_OUT || path.join(repo, "docs/evidence/D/FL65/w5b/census-svgstar-360.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(out, null, 1) + "\n");

const sum = {};
for (const r of rows) {
  const m = r.m || {};
  let bucket = r.error ? "ERROR" : m.noDialog ? "no-dialog" : m.noFrame ? "no-frame" : m.noSvg ? "no-svg" : m.hiddenCount === 0 ? (m.matches === 0 ? "clean-no-matches" : "matches-all-visible") : null;
  if (bucket) { sum[bucket] = (sum[bucket] || 0) + 1; continue; }
  const bad = m.hidden.map((h) => h.kind).filter((k) => k.startsWith("LOST") || k.startsWith("REVIEW"));
  bucket = bad.length ? "HAS-" + [...new Set(bad)].join("+") : "all-hidden-ok";
  sum[bucket] = (sum[bucket] || 0) + 1;
}
console.log("\n=== census summary (rows) ===");
for (const [k, v] of Object.entries(sum).sort((a, b) => b[1] - a[1])) console.log(`${String(v).padStart(4)}  ${k}`);
console.log(`\njson -> ${outPath}  (${rows.length} rows, ${Math.round((Date.now() - t0) / 1000)}s)`);
