/*
 * Phone sweep — every concept, every step, AR and EN, at 390×844 on the
 * production standalone build. Takes one screenshot per step and measures
 * what a person would see as broken:
 *   counter  the visible step counter does not show the step that was opened
 *   hscroll  the document or the overlay root scrolls sideways
 *   small    rendered text under 12 px (SVG: font-size × screen scale)
 *   clip     text whose box leaves the nearest clipping ancestor (> 2 px)
 *   overlap  two stage labels whose boxes cover each other (> 20 % of the smaller)
 *   latin    Latin words in the AR narration card (D17), reported for review
 *
 *   Run: DW_CHROME=<chrome> bun scripts/phone-sweep.mjs [outDir]
 *   Env: SWEEP_ONLY=<id,id>  SWEEP_LOCALES=ar,en  SWEEP_W=390 SWEEP_H=844
 *
 * Writes <outDir>/<course>-<id>-<locale>-s<N>.png, <outDir>/sheets/*.png
 * (one row of steps per concept and locale) and <outDir>/findings.json.
 * Exit 1 when the browser or the server cannot start; findings never change
 * the exit code: this is an audit tool, the laws in tests/ci decide.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../src/generated/manifest.ts";

const OUT = resolve(process.argv[2] || "phone-sweep-out");
const W = Number(process.env.SWEEP_W || 390);
const H = Number(process.env.SWEEP_H || 844);
const LOCALES = (process.env.SWEEP_LOCALES || "ar,en").split(",");
const ONLY = new Set((process.env.SWEEP_ONLY || "").split(",").filter(Boolean));
const COURSES = new Set(["networking", "robotics", "python"]);
const SETTLE_MS = Number(process.env.SWEEP_SETTLE || 3200);

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try {
  localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))});
  localStorage.setItem("deepwire-settings-v1", JSON.stringify({ state: { paused: true, cameraHintDismissed: true, tiltHintDismissed: true }, version: 1 }));
} catch (e) { console.warn("seed", e); }`;

const STEP_RE = /^(?:Step|الخطوة) (\S+) (?:of|من) (\S+)$/;

/* In-page measurement. Runs as a string IIFE so it needs no closure. */
const MEASURE = `(() => {
  const out = { hscroll: [], small: [], clip: [], overlap: [], latin: [], counter: "" };
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return null;
    let eff = 1, n = el;
    for (let i = 0; i < 14 && n; i++) {
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.visibility === "hidden") return null;
      eff *= parseFloat(cs.opacity || "1");
      n = n.parentElement;
    }
    return eff < 0.3 ? null : r;
  };
  const doc = document.documentElement;
  if (doc.scrollWidth > doc.clientWidth + 1) out.hscroll.push("document " + doc.scrollWidth);
  const root = document.querySelector(".concept-overlay-dialog");
  if (root && root.scrollWidth > root.clientWidth + 1) out.hscroll.push("overlay " + root.scrollWidth);
  const counter = [...document.querySelectorAll(".dw-land-player *")]
    .find((e) => e.children.length === 0 && /^[0-9٠-٩]+\\s*\\/\\s*[0-9٠-٩]+$/.test(e.textContent.trim()));
  out.counter = counter ? counter.textContent.trim() : "";
  const stage = document.querySelector("svg.dw-stage-svg");
  const texts = [];
  const seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!el || seen.has(el) || !walker.currentNode.textContent.trim()) continue;
    seen.add(el);
    if (el.closest(".sr-only, [aria-hidden=true] .sr-only, script, style, noscript")) continue;
    if (!vis(el)) continue;
    const range = document.createRange();
    range.selectNodeContents(walker.currentNode);
    const r = el.closest("svg") ? el.getBoundingClientRect() : range.getBoundingClientRect();
    if (r.width < 1 || r.bottom < 0 || r.top > innerHeight) continue;
    const label = el.textContent.trim().replace(/\\s+/g, " ").slice(0, 32);
    const svg = el.closest("svg");
    const cs = getComputedStyle(el);
    let px = parseFloat(cs.fontSize);
    if (svg) { const m = el.getScreenCTM(); if (!m) continue; px *= Math.hypot(m.a, m.b); }
    if (px < 11.95) out.small.push(px.toFixed(1) + "px " + label);
    let a = svg ? svg.parentElement : el.parentElement;
    for (let n = el; n && n !== a; n = n.parentElement) if (getComputedStyle(n).position === "fixed") { a = null; break; }
    for (let i = 0; a && i < 25; i++, a = a.parentElement) {
      const o = getComputedStyle(a);
      if (o.overflow !== "visible" || o.overflowX !== "visible" || o.overflowY !== "visible") break;
      if (o.position === "fixed") { a = null; break; }
    }
    const box = svg ? svg.getBoundingClientRect() : null;
    const clipR = a && a !== document.body && a !== doc ? a.getBoundingClientRect() : null;
    const inside = (c) => r.left >= c.left - 2 && r.right <= c.right + 2 && r.top >= c.top - 2 && r.bottom <= c.bottom + 2;
    const meets = (c) => r.right > c.left + 2 && r.left < c.right - 2 && r.bottom > c.top + 2 && r.top < c.bottom - 2;
    const scrolls = a && (a.scrollHeight > a.clientHeight + 2) && /auto|scroll/.test(getComputedStyle(a).overflowY);
    const ellipsis = (() => { for (let n = el; n; n = n.parentElement) if (getComputedStyle(n).textOverflow === "ellipsis") return true; return false; })();
    if (ellipsis) { /* a designed truncation (header title): the visible part ends in an ellipsis */ }
    else if (r.left < -2 || r.right > innerWidth + 2) out.clip.push("viewport " + label);
    else if (box && svg.getAttribute("overflow") !== "visible" && meets(box) && !inside(box)) out.clip.push("svg " + label);
    else if (clipR && !scrolls && meets(clipR) && !inside(clipR)) out.clip.push("box " + label);
    if (stage && stage.contains(el)) texts.push({ r, label, el });
    if (root && document.documentElement.lang === "ar" && el.closest("[data-narration], .dw-narration, article, section p") && !svg) {
      const words = el.textContent.match(/[A-Za-z]{3,}/g);
      if (words) out.latin.push(words.slice(0, 6).join(" "));
    }
  }
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const A = texts[i], B = texts[j];
    if (A.el.contains(B.el) || B.el.contains(A.el)) continue;
    const ta = A.el.closest("text"), tb = B.el.closest("text");
    if (ta && ta === tb) continue;
    const ix = Math.min(A.r.right, B.r.right) - Math.max(A.r.left, B.r.left);
    const iy = Math.min(A.r.bottom, B.r.bottom) - Math.max(A.r.top, B.r.top);
    if (ix <= 0 || iy <= 0) continue;
    const small = Math.min(A.r.width * A.r.height, B.r.width * B.r.height);
    if (ix * iy > 0.2 * small) out.overlap.push(A.label + " × " + B.label);
  }
  out.latin = [...new Set(out.latin)];
  return out;
})()`;

const concepts = GENERATED_CONCEPTS.filter((c) => COURSES.has(c.course) && (ONLY.size === 0 || ONLY.has(c.id)));
mkdirSync(join(OUT, "sheets"), { recursive: true });

const server = await ensureStandaloneServer();
if (!server.up) { console.log("✗ server did not start"); process.exit(1); }
const browser = await launchChromium();
if (!browser) { await server.stop(); console.log("✗ no browser (set DW_CHROME)"); process.exit(1); }

const findings = [];
const shots = new Map(); // `${course}-${id}-${locale}` -> [paths]
try {
  for (const c of concepts) {
    for (const loc of LOCALES) {
      const ctx = await browser.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, locale: loc });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
      const key = `${c.course}-${c.id}-${loc}`;
      const list = [];
      shots.set(key, list);
      const rec = (step, kind, detail) => findings.push({ course: c.course, id: c.id, loc, step, kind, detail });
      try {
        await page.goto(`${server.base}/${loc}/${c.course}/${c.id}`, { waitUntil: "load", timeout: 60_000 });
        await page.waitForSelector(".dw-land-player button", { state: "attached", timeout: 30_000 });
      } catch (e) {
        rec(0, "load", String(e).split("\n")[0].slice(0, 160));
        await ctx.close();
        continue;
      }
      const tabs = await page.$$eval("button[aria-label]", (bs) => bs.map((b) => b.getAttribute("aria-label")));
      const stepLabels = tabs.filter((t) => STEP_RE.test(t));
      const total = stepLabels.length;
      if (total === 0) rec(0, "steps", "no step buttons (phone-hidden or broken player)");
      for (let s = 0; s < Math.max(total, 1); s++) {
        if (total > 0) {
          const btn = page.locator(`button[aria-label="${stepLabels[s]}"]`).first();
          try {
            await btn.click({ timeout: 8_000 });
          } catch (e) {
            rec(s + 1, "control", `step button not clickable: ${String(e).split("\n")[0].slice(0, 120)}`);
          }
        }
        await page.waitForTimeout(SETTLE_MS);
        const m = await page.evaluate(MEASURE);
        const want = String(s + 1);
        const digits = (m.counter || "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).split("/")[0].trim();
        if (total > 0 && digits !== want) rec(s + 1, "counter", `shows "${m.counter}"`);
        for (const k of ["hscroll", "small", "clip", "overlap", "latin"]) for (const d of m[k].slice(0, 12)) rec(s + 1, k, d);
        const p = join(OUT, `${key}-s${s + 1}.png`);
        await page.screenshot({ path: p });
        const frame = await page.$("svg.dw-stage-svg");
        const sp = p.replace(/\.png$/, "-stage.png");
        if (frame) await frame.screenshot({ path: sp }).catch(() => rec(s + 1, "shot", "stage screenshot failed"));
        list.push(p);
      }
      for (const e of errors) rec(0, "pageerror", e);
      await ctx.close();
      process.stdout.write(`· ${key} steps=${total}\n`);
    }
  }

  /* contact sheets: one per concept, AR row over EN row */
  const sheetCtx = await browser.newContext({ viewport: { width: 400, height: 400 }, deviceScaleFactor: 1 });
  const sp = await sheetCtx.newPage();
  for (const c of concepts) {
    const rows = LOCALES.map((loc) => shots.get(`${c.course}-${c.id}-${loc}`) || []);
    const cols = Math.max(...rows.map((r) => r.length), 1);
    const html = `<body style="margin:0;background:#222;display:grid;gap:6px;grid-template-columns:repeat(${cols},${W}px)">${rows
      .map((r) => r.map((p) => `<img src="file://${p}" width="${W}" height="${H}">`).join("") + "<span></span>".repeat(cols - r.length))
      .join("")}</body>`;
    const hp = join(OUT, "sheets", `${c.course}-${c.id}.html`);
    writeFileSync(hp, html);
    await sp.setViewportSize({ width: cols * (W + 6), height: rows.length * (H + 6) });
    await sp.goto(`file://${hp}`);
    await sp.screenshot({ path: join(OUT, "sheets", `${c.course}-${c.id}.png`) });
    /* stage sheet: AR column beside EN column, one row per step, at 2x */
    const n = Math.max(...rows.map((r) => r.length), 1);
    const cells = [];
    for (let i = 0; i < n; i++) for (const r of rows) cells.push(r[i] ? `<img src="file://${r[i].replace(/\.png$/, "-stage.png")}" style="width:780px">` : "<span></span>");
    const sh = join(OUT, "sheets", `${c.course}-${c.id}-stage.html`);
    writeFileSync(sh, `<body style="margin:0;background:#222;display:grid;gap:8px;grid-template-columns:repeat(${rows.length},780px)">${cells.join("")}</body>`);
    await sp.setViewportSize({ width: rows.length * 788, height: 600 });
    await sp.goto(`file://${sh}`);
    await sp.screenshot({ path: join(OUT, "sheets", `${c.course}-${c.id}-stage.png`), fullPage: true });
  }
  await sheetCtx.close();
} finally {
  writeFileSync(join(OUT, "findings.json"), JSON.stringify(findings, null, 1));
  await browser.close();
  await server.stop();
}

const byKind = {};
for (const f of findings) byKind[f.kind] = (byKind[f.kind] || 0) + 1;
console.log(`phone sweep: ${concepts.length} concepts × ${LOCALES.join("+")} @${W}×${H} — findings ${JSON.stringify(byKind)}`);
console.log(`out: ${OUT}`);
