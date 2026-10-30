/*
 * D18 — THE PHONE law (FINISH-LINE §5 box 1; ORDERS 07:55 re-pointed the
 * lane to w7 after w0 went silent; claim docs/team/claims/D18-w7.md).
 *
 *   Run: bun tests/ci/d18-phone.test.mjs   (browser law; env-skip without chromium)
 *
 * EVERY concept from the generated manifest, at BOTH 390×844 and 360×740,
 * AR pages (EN mirrors the same layout), real standalone build:
 *
 *   1. NO HORIZONTAL SCROLL — documentElement AND the overlay dialog root
 *      (a fixed overflow-y-auto root can pan internally where the document
 *      does not, e.g. an unbreakable URL pill).
 *   2. RENDERED TEXT ≥ 12 px EFFECTIVE — HTML: computed font-size; SVG
 *      text: font-size × the getScreenCTM scale (the authored ≥ 16 u
 *      convention lands ≈ 13.5 px @360; the 960-lane 36–40 u ≈ 12.3–13.7 px).
 *      Not-rendered text is skipped (display:none, visibility:hidden — the
 *      crawler brief hides itself, sr-only clippings, zero-size rects).
 *   3. TAP TARGETS ≥ 44 px — every visible interactive element (button,
 *      a[href], input, select, textarea, [role=button], [tabindex="0"],
 *      SVG role=button included) must be ≥ 44 px in BOTH dimensions
 *      (0.5 px sub-pixel tolerance). Contexts emulate touch (isMobile +
 *      hasTouch → coarse pointer), matching a finger.
 *   4. STEPPER IN THUMB REACH — the step-advance control
 *      (aria-label «الخطوة التالية») must be on-screen at scroll 0 with
 *      its center in the bottom 45 % of the viewport (the D18 wording:
 *      «within thumb reach at the bottom of the screen»). phoneHidden
 *      concepts render the phone-note (no transport) — the note page
 *      still gets checks 1–3.
 *
 * BORN RED (ORDERS 07:55: law test red first): run 1 catalogs the true
 * failing list ranked worst-first; the list is frozen into D18_RED and
 * may only shrink. NOT wired into test:ci until the list is empty
 * (w6 precedent, ORDERS 07:35).
 */
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";

/* Frozen birth catalog (run 1, true reds after the phone-note fix):
 * key `${course}/${id}@${w}:${check}` → max failing rows observed.
 * Counts may only shrink; a NEW key fails the ratchet. */
const D18_RED = {
  "networking/dhcp@360:tap<44": 11,
  "networking/dhcp@390:tap<44": 11,
  "networking/dns@360:tap<44": 11,
  "networking/dns@360:thumb": 1,
  "networking/dns@390:tap<44": 11,
  "networking/firewall@360:tap<44": 11,
  "networking/firewall@390:tap<44": 11,
  "networking/http-https@360:tap<44": 11,
  "networking/http-https@390:tap<44": 11,
  "networking/ip-address@360:tap<44": 11,
  "networking/ip-address@390:tap<44": 11,
  "networking/mac-address@360:tap<44": 11,
  "networking/mac-address@390:tap<44": 11,
  "networking/nat@360:tap<44": 11,
  "networking/nat@390:tap<44": 11,
  "networking/osi@360:tap<44": 11,
  "networking/osi@390:tap<44": 11,
  "networking/packets@360:tap<44": 11,
  "networking/packets@390:tap<44": 11,
  "networking/ports@360:tap<44": 11,
  "networking/ports@390:tap<44": 11,
  "networking/router-switch@360:tap<44": 11,
  "networking/router-switch@390:tap<44": 11,
  "networking/subnetting@360:tap<44": 11,
  "networking/subnetting@390:tap<44": 11,
  "networking/tcp-udp@360:tap<44": 11,
  "networking/tcp-udp@390:tap<44": 11,
  "networking/tls@360:tap<44": 11,
  "networking/tls@390:tap<44": 11,
  "networking/vpn@360:tap<44": 11,
  "networking/vpn@390:tap<44": 11,
  "python/py-conditions@360:tap<44": 11,
  "python/py-conditions@360:thumb": 1,
  "python/py-conditions@390:tap<44": 11,
  "python/py-conditions@390:thumb": 1,
  "python/py-dicts@360:tap<44": 11,
  "python/py-dicts@360:thumb": 1,
  "python/py-dicts@390:tap<44": 11,
  "python/py-dicts@390:thumb": 1,
  "python/py-exceptions@360:tap<44": 11,
  "python/py-exceptions@360:thumb": 1,
  "python/py-exceptions@390:tap<44": 11,
  "python/py-exceptions@390:thumb": 1,
  "python/py-files@360:tap<44": 11,
  "python/py-files@360:thumb": 1,
  "python/py-files@390:tap<44": 11,
  "python/py-files@390:thumb": 1,
  "python/py-functions@360:tap<44": 11,
  "python/py-functions@360:text<12": 2,
  "python/py-functions@360:thumb": 1,
  "python/py-functions@390:tap<44": 11,
  "python/py-functions@390:text<12": 2,
  "python/py-functions@390:thumb": 1,
  "python/py-libraries@360:tap<44": 11,
  "python/py-libraries@360:thumb": 1,
  "python/py-libraries@390:tap<44": 11,
  "python/py-libraries@390:thumb": 1,
  "python/py-lists@360:tap<44": 11,
  "python/py-lists@360:text<12": 4,
  "python/py-lists@360:thumb": 1,
  "python/py-lists@390:tap<44": 11,
  "python/py-lists@390:text<12": 2,
  "python/py-lists@390:thumb": 1,
  "python/py-loops@360:tap<44": 11,
  "python/py-loops@360:thumb": 1,
  "python/py-loops@390:tap<44": 11,
  "python/py-loops@390:thumb": 1,
  "python/py-modules@360:tap<44": 11,
  "python/py-modules@360:thumb": 1,
  "python/py-modules@390:tap<44": 11,
  "python/py-modules@390:thumb": 1,
  "python/py-oop@360:tap<44": 11,
  "python/py-oop@360:thumb": 1,
  "python/py-oop@390:tap<44": 11,
  "python/py-oop@390:thumb": 1,
  "python/py-operators@360:tap<44": 11,
  "python/py-operators@360:text<12": 6,
  "python/py-operators@360:thumb": 1,
  "python/py-operators@390:tap<44": 11,
  "python/py-operators@390:text<12": 9,
  "python/py-operators@390:thumb": 1,
  "python/py-sets@360:tap<44": 11,
  "python/py-sets@360:text<12": 2,
  "python/py-sets@360:thumb": 1,
  "python/py-sets@390:tap<44": 11,
  "python/py-sets@390:text<12": 2,
  "python/py-sets@390:thumb": 1,
  "python/py-tuples@360:tap<44": 11,
  "python/py-tuples@360:thumb": 1,
  "python/py-tuples@390:tap<44": 11,
  "python/py-tuples@390:thumb": 1,
  "python/py-types@360:tap<44": 11,
  "python/py-types@360:thumb": 1,
  "python/py-types@390:tap<44": 11,
  "python/py-types@390:thumb": 1,
  "python/py-variables@360:tap<44": 11,
  "python/py-variables@360:thumb": 1,
  "python/py-variables@390:tap<44": 11,
  "python/py-variables@390:thumb": 1,
  "robotics/rb-actuators@360:tap<44": 11,
  "robotics/rb-actuators@360:text<12": 9,
  "robotics/rb-actuators@360:thumb": 1,
  "robotics/rb-actuators@390:tap<44": 11,
  "robotics/rb-actuators@390:thumb": 1,
  "robotics/rb-ai@360:tap<44": 11,
  "robotics/rb-ai@360:thumb": 1,
  "robotics/rb-ai@390:tap<44": 11,
  "robotics/rb-ai@390:thumb": 1,
  "robotics/rb-frames@360:tap<44": 11,
  "robotics/rb-frames@360:text<12": 9,
  "robotics/rb-frames@360:thumb": 1,
  "robotics/rb-frames@390:tap<44": 11,
  "robotics/rb-frames@390:thumb": 1,
  "robotics/rb-fsm@360:tap<44": 11,
  "robotics/rb-fsm@390:tap<44": 11,
  "robotics/rb-ik@360:tap<44": 11,
  "robotics/rb-ik@360:thumb": 1,
  "robotics/rb-ik@390:tap<44": 11,
  "robotics/rb-ik@390:thumb": 1,
  "robotics/rb-kinematics@360:tap<44": 11,
  "robotics/rb-kinematics@360:thumb": 1,
  "robotics/rb-kinematics@390:tap<44": 11,
  "robotics/rb-kinematics@390:thumb": 1,
  "robotics/rb-localization@360:tap<44": 11,
  "robotics/rb-localization@360:thumb": 1,
  "robotics/rb-localization@390:tap<44": 11,
  "robotics/rb-localization@390:thumb": 1,
  "robotics/rb-pid@360:tap<44": 11,
  "robotics/rb-pid@360:text<12": 9,
  "robotics/rb-pid@360:thumb": 1,
  "robotics/rb-pid@390:tap<44": 11,
  "robotics/rb-pid@390:thumb": 1,
  "robotics/rb-planning@360:tap<44": 11,
  "robotics/rb-planning@360:text<12": 8,
  "robotics/rb-planning@360:thumb": 1,
  "robotics/rb-planning@390:tap<44": 11,
  "robotics/rb-planning@390:thumb": 1,
  "robotics/rb-ros@360:tap<44": 11,
  "robotics/rb-ros@360:thumb": 1,
  "robotics/rb-ros@390:tap<44": 11,
  "robotics/rb-ros@390:thumb": 1,
  "robotics/rb-safety@360:tap<44": 11,
  "robotics/rb-safety@360:thumb": 1,
  "robotics/rb-safety@390:tap<44": 11,
  "robotics/rb-safety@390:thumb": 1,
  "robotics/rb-see-think-act@360:tap<44": 11,
  "robotics/rb-see-think-act@390:tap<44": 11,
  "robotics/rb-sensors@360:tap<44": 11,
  "robotics/rb-sensors@360:text<12": 9,
  "robotics/rb-sensors@360:thumb": 1,
  "robotics/rb-sensors@390:tap<44": 11,
  "robotics/rb-slam@360:tap<44": 11,
  "robotics/rb-slam@360:text<12": 4,
  "robotics/rb-slam@390:tap<44": 11,
  "robotics/rb-vision@360:tap<44": 11,
  "robotics/rb-vision@360:thumb": 1,
  "robotics/rb-vision@390:tap<44": 11,
  "robotics/rb-vision@390:thumb": 1
};

const VIEWPORTS = [[390, 844], [360, 740]];
const TEXT_FLOOR = 12;
const TAP_FLOOR = 44;
const TAP_TOL = 0.5;
const THUMB_ZONE = 0.55; // center must be at/under 55 % of the viewport height

const server = await ensureStandaloneServer();
const shotsDir = mkdtempSync(join(tmpdir(), "dw-d18-shots-"));

let browser = null;
let skipped = false;
const rows = []; // { key, course, id, w, check, detail }
const shotPaths = [];

/* ---------- in-page measurement helpers ---------- */
const measure = () => {
  const vw = window.innerWidth, vh = window.innerHeight;
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return null;
    if (cs.clip === "rect(0px, 0px, 0px, 0px)") return null;
    return r;
  };
  const inSvg = (el) => !!el.closest("svg");

  /* 1. horizontal scroll: document + the overlay dialog root */
  const doc = document.documentElement;
  const hScroll = [];
  if (doc.scrollWidth > doc.clientWidth + 1)
    hScroll.push(`document ${doc.scrollWidth}>${doc.clientWidth}`);
  const root = document.querySelector(".concept-overlay-dialog");
  if (root && root.scrollWidth > root.clientWidth + 1)
    hScroll.push(`overlay-root ${root.scrollWidth}>${root.clientWidth}`);

  /* 2. rendered text < 12 px effective */
  const smallText = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const t = walker.currentNode;
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    const r = visible(el);
    if (!r) continue;
    const cs = getComputedStyle(el);
    let px;
    if (inSvg(el)) {
      const ctm = el.getScreenCTM();
      if (!ctm) continue;
      px = parseFloat(cs.fontSize) * Math.abs(ctm.a);
    } else {
      px = parseFloat(cs.fontSize);
    }
    if (px < 12 - 0.01) smallText.push(`${px.toFixed(1)}px "${t.textContent.trim().slice(0, 24)}"`);
  }

  /* 3. tap targets ≥ 44 px */
  const sel = 'button, a[href], input, select, textarea, [role="button"], [tabindex="0"]';
  const smallTaps = [];
  for (const el of document.querySelectorAll(sel)) {
    const r = visible(el);
    if (!r) continue;
    if (r.width < 44 - 0.5 || r.height < 44 - 0.5)
      smallTaps.push(`${Math.round(r.width)}x${Math.round(r.height)} ${el.tagName.toLowerCase()}${el.getAttribute("aria-label") ? `[${el.getAttribute("aria-label").slice(0, 18)}]` : ""}`);
  }

  /* 4. stepper thumb reach — only when a VISIBLE transport exists
     (phone-note pages hide the PlayerBar by design; a display:none
     button measures 0×0 at y=0 and must not count as a red) */
  let thumb = null;
  const next = document.querySelector('button[aria-label="الخطوة التالية"]');
  if (next) {
    const r = next.getBoundingClientRect();
    if (r.width >= 2 && r.height >= 2) {
      const cy = r.y + r.height / 2;
      if (r.y < -1 || r.bottom > vh + 1) thumb = `off-screen y=${Math.round(r.y)}..${Math.round(r.bottom)}`;
      else if (cy < vh * 0.55) thumb = `center ${Math.round(cy)}/${vh} above thumb zone`;
    }
  }
  return { vw, vh, hScroll, smallText, smallTaps, thumb };
};

try {
  browser = await launchChromium();
  ok("the standalone production server is up", server.up);
  if (!server.up) skipped = true;

  if (!skipped) {
    for (const [w, h] of VIEWPORTS) {
      for (const c of GENERATED_CONCEPTS) {
        const ctx = await browser.newContext({
          viewport: { width: w, height: h }, isMobile: true, hasTouch: true,
        });
        const page = await ctx.newPage();
        const url = `${server.base}/ar/${c.course}/${c.id}`;
        try {
          await page.goto(url, { waitUntil: "load", timeout: 45_000 });
        } catch {
          rows.push({ course: c.course, id: c.id, w, check: "load", detail: "navigation timeout" });
          await ctx.close();
          continue;
        }
        /* the stage lazy-loads; phone-note pages never render it */
        await page.waitForSelector("svg.dw-stage-svg, .max-md\\:block, [role=dialog]", { timeout: 20_000 }).catch(() => {});
        await page.waitForTimeout(1400);
        const m = await page.evaluate(measure);
        for (const d of m.hScroll) rows.push({ course: c.course, id: c.id, w, check: "h-scroll", detail: d });
        for (const d of m.smallText.slice(0, 8)) rows.push({ course: c.course, id: c.id, w, check: "text<12", detail: d });
        if (m.smallText.length > 8) rows.push({ course: c.course, id: c.id, w, check: "text<12", detail: `+${m.smallText.length - 8} more` });
        for (const d of m.smallTaps.slice(0, 10)) rows.push({ course: c.course, id: c.id, w, check: "tap<44", detail: d });
        if (m.smallTaps.length > 10) rows.push({ course: c.course, id: c.id, w, check: "tap<44", detail: `+${m.smallTaps.length - 10} more` });
        if (m.thumb) rows.push({ course: c.course, id: c.id, w, check: "thumb", detail: m.thumb });
        if (m.hScroll.length + m.smallText.length + m.smallTaps.length + (m.thumb ? 1 : 0) > 0) {
          const p = join(shotsDir, `d18-${c.course}-${c.id}-${w}.png`);
          await page.screenshot({ path: p });
          shotPaths.push(p);
        }
        await ctx.close();
      }
    }

    /* ranked worst-first work order */
    const perConcept = new Map();
    for (const r of rows) {
      const k = `${r.course}/${r.id}`;
      perConcept.set(k, (perConcept.get(k) || 0) + 1);
    }
    const ranked = [...perConcept.entries()].sort((a, b) => b[1] - a[1]);
    console.log(`D18 catalog: ${rows.length} failing rows across ${perConcept.size} concepts`);
    for (const [k, n] of ranked.slice(0, 20)) console.log(`   ${String(n).padStart(3)}  ${k}`);
    for (const r of rows.slice(0, 60)) console.log(`   ✗ ${r.course}/${r.id}@${r.w} ${r.check}: ${r.detail}`);
    console.log(`shots: ${shotsDir}`);

    /* ratchet: per-key row counts must stay inside the frozen birth map */
    if (D18_RED) {
      const frozen = new Map(Object.entries(D18_RED));
      const now = new Map();
      for (const r of rows) {
        const k = `${r.course}/${r.id}@${r.w}:${r.check}`;
        now.set(k, (now.get(k) || 0) + 1);
      }
      const unknown = [...now.keys()].filter((k) => !frozen.has(k));
      ok(`D18 ratchet: no new failing sites outside the frozen birth list (${frozen.size} keys)`, unknown.length === 0);
      for (const u of unknown.slice(0, 10)) console.log(`   ✗ NEW: ${u}`);
      const grown = [...now.entries()].filter(([k, n]) => n > (frozen.get(k) || 0));
      ok("D18 ratchet: every key's red count only shrank", grown.length === 0);
      for (const [k, n] of grown.slice(0, 10)) console.log(`   ✗ GREW: ${k} ${n} > ${frozen.get(k)}`);
      ok(`D18 red list empty — every concept passes the phone box (birth had ${frozen.size} keys)`, rows.length === 0);
    } else {
      console.log(`birth mode: freeze the ${rows.length}-row catalog into D18_RED next commit`);
    }
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
  try { writeFileSync(join(shotsDir, "rows.json"), JSON.stringify(rows, null, 1)); } catch { /* best effort */ }
}

const label = `D18 phone law: ${rows.length === 0 ? "PASS" : `${rows.length} RED rows (birth catalog / ratchet mode)`}${skipped ? " (env-skip)" : ""}`;
console.log(label);
process.exit(skipped ? 0 : rows.length === 0 ? 0 : 1);
