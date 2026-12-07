/*
 * FIRST-LOAD FONTS — the behaviour law for the 2026-12 first-load pass.
 *
 * The defects it pins (measured on main ca4d46a2, /ar at 390 px):
 *   1. FAUX BOLD. --font-sans led with a 400-only family ("plexArabicBody").
 *      CSS font matching picks the first family that exists and then the
 *      nearest weight INSIDE it, so every bold/semibold Arabic line in the
 *      chrome (home CTA, badges, cards, header) painted the Regular face
 *      with synthetic bold: an Arabic string measured 281.8 px at weight
 *      400 AND at 700 (the real Bold measures 300.3 px).
 *   2. WASTED CRITICAL-PATH BYTES. Home preloaded the same Plex Arabic 400
 *      bytes under two URLs (.p. and plain, 60 KB each), preloaded a 700
 *      file nothing used, and every page preloaded Tajawal 400 (19 KB),
 *      which no first viewport sets (all Tajawal sites are bold).
 *
 * The law, two phases (fetch first, then browser):
 *   1. SERVED TRUTH (no browser). On /ar, /en and one lesson, every
 *      <link rel=preload as=font> URL answers 200, no URL is preloaded
 *      twice, and every hard-coded /_next/static/media/*.woff2 URL in src/
 *      exists in the build — a hashed URL that drifts would otherwise 404
 *      silently and the text would sit invisible (display: block).
 *   2. BROWSER TRUTH. (a) In var(--font-sans), an Arabic string at weight
 *      700 is measurably wider than at 400 (real Bold face, not synthetic).
 *      (b) Every font URL the page preloads is actually used by a loaded
 *      FontFace on that page after first paint (no preload is dead weight).
 *      Skipped (not failed) when chromium is absent: environment, not code.
 *
 * Red-before: on ca4d46a2 phase 2a measures 281.8 == 281.8 (FAIL) and 2b
 * lists the plain-URL Plex 400 duplicate on /ar and Tajawal 400 on every
 * route (FAIL). Forced-defect proof is in the PR description.
 *
 *   Run: node tests/ci/font-first-load.test.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const REPO = path.resolve(import.meta.dirname, "..", "..");
const ROUTES = ["/ar", "/en", "/ar/python/py-loops"];
let failures = 0;
const ok = (name, cond, detail = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!cond) failures++;
};

function fontPreloads(html) {
  const out = [];
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    if (!/rel=["']preload["']/i.test(tag) || !/as=["']font["']/i.test(tag)) continue;
    const m = tag.match(/href=["']([^"']+)["']/i);
    if (m) out.push(m[1]);
  }
  return out;
}

function hardCodedMediaFonts() {
  const urls = new Set();
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(tsx?|css|mjs)$/.test(e.name)) {
        for (const m of fs.readFileSync(p, "utf8").matchAll(/\/_next\/static\/media\/[A-Za-z0-9_.-]+\.woff2/g)) urls.add(m[0]);
      }
    }
  };
  walk(path.join(REPO, "src"));
  return [...urls];
}

const srv = await ensureStandaloneServer(REPO);
if (!srv.up) {
  console.log("✗ standalone server did not come up");
  console.log(srv.logs.join("").slice(-2000));
  await srv.stop();
  process.exit(1);
}

try {
  /* ---- phase 1: served truth ---- */
  const preloadsByRoute = {};
  for (const route of ROUTES) {
    const html = await (await fetch(srv.base + route)).text();
    const pre = fontPreloads(html);
    preloadsByRoute[route] = [...new Set(pre)];
    ok(`${route}: no font URL preloaded twice`, pre.length === new Set(pre).size, pre.join(", "));
    for (const u of new Set(pre)) {
      const r = await fetch(srv.base + u, { method: "HEAD" });
      ok(`${route}: preload ${u.replace(/.*\//, "")} answers 200`, r.status === 200, `status ${r.status}`);
    }
  }
  for (const u of hardCodedMediaFonts()) {
    const r = await fetch(srv.base + u, { method: "HEAD" });
    ok(`src hard-codes ${u.replace(/.*\//, "")} and the build serves it`, r.status === 200, `status ${r.status}`);
  }

  /* ---- phase 2: browser truth ---- */
  const browser = await launchChromium();
  if (!browser) {
    console.log("⊘ browser phase skipped (chromium unavailable) — environment, not code");
  } else {
    for (const route of ROUTES) {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      await page.goto(srv.base + route, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(800);
      const used = await page.evaluate(() => {
        /* resolve each loaded FontFace back to its URL through the CSSOM */
        const loaded = new Set();
        for (const sheet of document.styleSheets) {
          let rules;
          try { rules = sheet.cssRules; } catch { continue; }
          for (const r of rules) {
            if (r.constructor.name !== "CSSFontFaceRule") continue;
            const fam = r.style.getPropertyValue("font-family").replace(/["']/g, "").trim();
            const w = r.style.getPropertyValue("font-weight").trim() || "400";
            const src = (r.style.getPropertyValue("src").match(/url\(["']?([^"')]+)/) || [])[1];
            if (!src) continue;
            const face = [...document.fonts].find((f) => f.family.replace(/["']/g, "") === fam && String(f.weight) === w);
            if (face && face.status === "loaded") loaded.add(new URL(src, sheet.href || location.href).pathname);
          }
        }
        return [...loaded];
      });
      for (const u of preloadsByRoute[route]) {
        const pathOnly = new URL(u, srv.base).pathname;
        ok(`${route}: preloaded ${pathOnly.replace(/.*\//, "")} is used by a loaded face`, used.includes(pathOnly));
      }
      if (route === "/ar") {
        const widths = await page.evaluate(async () => {
          const mk = (w) => {
            const s = document.createElement("span");
            s.textContent = "ابدأ التعلُّم الآن مع الشبكات";
            s.style.cssText = `font-family:var(--font-sans);font-weight:${w};font-size:28px;position:absolute;white-space:nowrap;visibility:hidden`;
            document.body.appendChild(s);
            return s;
          };
          const a = mk(400), b = mk(700);
          await document.fonts.load("700 28px " + getComputedStyle(b).fontFamily.split(",")[0]);
          await document.fonts.ready;
          await new Promise((r) => setTimeout(r, 300));
          return [a.getBoundingClientRect().width, b.getBoundingClientRect().width];
        });
        ok(
          "/ar: bold Arabic in --font-sans uses a real Bold face (wider than 400, not synthetic)",
          widths[1] > widths[0] * 1.02,
          `400 → ${widths[0].toFixed(1)} px, 700 → ${widths[1].toFixed(1)} px`
        );
      }
      await ctx.close();
    }
    await browser.close();
  }
} finally {
  await srv.stop();
}

console.log(failures === 0 ? "\nFONT FIRST-LOAD: PASS" : `\nFONT FIRST-LOAD: FAIL (${failures})`);
process.exit(failures === 0 ? 0 : 1);
