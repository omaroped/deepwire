/* D18 final audit — the four phone laws of FINISH-LINE §5, measured LIVE
   for every concept (all 45) at 390×844 and 360×740, AR + EN, first and
   last step:
     L1 no horizontal scroll      (page + every scrollable container)
     L2 rendered text ≥ 12 px     (DOM text = computed size; svg text =
                                   authored units × getScreenCTM scale)
     L3 tap targets ≥ 44 px       (buttons/links/inputs/roles, visible)
     L4 stepper within thumb reach (player controls row: fully visible
                                   without scrolling, in the lower part
                                   of the screen)
   Output: docs/evidence/D/D18/d18-final-audit.json (rows + violations).
   Run: SHOT_BASE_URL=http://localhost:3000 bun scripts/d18-final-audit.mjs
   Env: AUDIT_OUT, AUDIT_LANGS (default "ar,en"), AUDIT_VPS (default
   "390x844,360x740"), AUDIT_STEPS (default "first,last"). */
import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const LANGS = (process.env.AUDIT_LANGS || "ar,en").split(",");
const VPS = (process.env.AUDIT_VPS || "390x844,360x740").split(",").map((s) => {
  const [w, h] = s.split("x").map(Number);
  return { w, h, name: `${w}x${h}` };
});
const STEPS = (process.env.AUDIT_STEPS || "first,last").split(",");
const OUT = process.env.AUDIT_OUT || "docs/evidence/D/D18/d18-final-audit.json";

const { GENERATED_CONCEPTS } = await import("../src/generated/manifest.ts");
const ONLY = (process.env.AUDIT_ONLY || "").split(",").filter(Boolean);
const concepts = GENERATED_CONCEPTS.filter((c) => !ONLY.length || ONLY.includes(c.id)).map((c) => ({ id: c.id, course: c.course, phoneHidden: c.phoneHidden === true }));

/* ---------- measurement, run inside the page ---------- */
async function measure(page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const out = { hScroll: [], smallText: [], smallTaps: [], stepper: null, note: null };

    /* L1 — horizontal scroll: page + every container that can scroll x */
    const de = document.documentElement;
    if (de.scrollWidth > de.clientWidth + 0.5) {
      out.hScroll.push({ el: "html", scrollW: de.scrollWidth, clientW: de.clientWidth });
    }
    for (const el of document.querySelectorAll("*")) {
      const cs = getComputedStyle(el);
      const ox = cs.overflowX;
      if (ox === "visible" || ox === "clip" || ox === "hidden") continue;
      if (el.scrollWidth > el.clientWidth + 0.5 && el.clientWidth > 0) {
        out.hScroll.push({
          el: `${el.tagName.toLowerCase()}${el.getAttribute("data-dw-dock-row") ? "[data-dw-dock-row]" : ""}.${String(el.className).slice(0, 60)}`,
          scrollW: el.scrollWidth,
          clientW: el.clientWidth,
        });
      }
    }

    /* L2 — rendered text ≥ 12 px */
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = node.textContent;
      if (!text || !text.trim()) continue;
      const el = node.parentElement;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 2 || rect.height <= 2) continue; /* sr-only / decorative */
      if (rect.right < -1 || rect.left > vw + 1) continue; /* offscreen x is L1's domain */
      let px = 0;
      const svg = el.closest("svg");
      if (svg) {
        const ctm = el.getScreenCTM ? el.getScreenCTM() : null;
        const fs = parseFloat(cs.fontSize) || 0;
        px = ctm ? fs * Math.abs(ctm.a) : fs;
      } else {
        px = parseFloat(cs.fontSize) || 0;
        /* a css transform scales the painted text too */
        const tr = cs.transform;
        if (tr && tr !== "none") {
          const m = tr.match(/matrix\(([^)]+)\)/);
          if (m) {
            const a = Math.abs(parseFloat(m[1].split(",")[0]));
            if (a > 0 && Math.abs(a - 1) > 0.01) px *= a;
          }
        }
      }
      if (px < 12 - 0.01) {
        out.smallText.push({
          tag: el.tagName.toLowerCase(),
          px: Math.round(px * 100) / 100,
          text: text.trim().slice(0, 40),
          cls: String(el.className?.baseVal ?? el.className).slice(0, 60),
        });
      }
    }

    /* L3 — tap targets ≥ 44 px (visual hit box) */
    const TAP = 'button, a[href], input, select, textarea, summary, [role="button"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="slider"]';
    for (const el of document.querySelectorAll(TAP)) {
      if (el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true") continue;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      if (rect.right < -1 || rect.left > vw + 1) continue;
      const min = Math.min(rect.width, rect.height);
      if (min < 44 - 0.01) {
        out.smallTaps.push({
          tag: el.tagName.toLowerCase(),
          w: Math.round(rect.width * 10) / 10,
          h: Math.round(rect.height * 10) / 10,
          label: (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 40),
          cls: String(el.className?.baseVal ?? el.className).slice(0, 60),
        });
      }
    }

    /* L4 — stepper (player controls row) within thumb reach.
       The prev-step button (dict.player.prevStep) lives only in the
       player controls row — the header PauseButton shares the pause
       label, so match the prev/next labels instead. */
    const prevBtn = [...document.querySelectorAll("button[aria-label]")].find((b) =>
      /(الخطوة السابقة|Previous step)/i.test(b.getAttribute("aria-label") || "")
    );
    if (prevBtn) {
      /* the controls row: nearest flex row ancestor */
      const row = prevBtn.closest('[class*="justify-between"]') || prevBtn.parentElement;
      const rect = row ? row.getBoundingClientRect() : prevBtn.getBoundingClientRect();
      out.stepper = {
        top: Math.round(rect.top),
        bottom: Math.round(rect.bottom),
        vh,
        visibleWithoutScroll: rect.bottom <= vh + 1 && rect.top >= 0,
        lowerHalf: rect.top >= vh * 0.45,
      };
    }

    /* phone-hidden note: presence + text size floor */
    const noteEl = [...document.querySelectorAll("p")].find((p) => p.closest("[class*='md:hidden']") && p.textContent.trim().length > 40);
    if (noteEl) {
      const r = noteEl.getBoundingClientRect();
      out.note = { present: r.width > 0 && r.height > 0, textPx: parseFloat(getComputedStyle(noteEl).fontSize) };
    }
    return out;
  });
}

/* ---------- driver ---------- */
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: VPS[0].w, height: VPS[0].h },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 1,
  locale: "ar",
});
const page = await ctx.newPage();
const rows = [];
const violations = [];
const ref = (r) => ({ concept: r.concept, course: r.course, lang: r.lang, vp: r.vp, step: r.step, phoneHidden: r.phoneHidden });

for (const vp of VPS) {
  await page.setViewportSize({ width: vp.w, height: vp.h });
  for (const lang of LANGS) {
    for (const c of concepts) {
      /* first (deep link ?step=1) and last (?step=999 — usePlayer clamps) */
      const stepNums = STEPS.map((s) => (s === "first" ? 1 : 999));
      for (const sn of stepNums) {
        const url = `${BASE}/${lang}/${c.course}/${c.id}?step=${sn}`;
        const stepName = sn === 1 ? "first" : "last";
        try {
          await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
          const accept = page.locator(".terms-accept");
          if (await accept.isVisible().catch(() => false)) {
            await accept.click();
            await page.waitForTimeout(150);
          }
          await page
            .waitForFunction(
              () => [...document.querySelectorAll("svg")].some((s) => s.getAttribute("viewBox")) || document.querySelector("[role='dialog']"),
              { timeout: 8000 }
            )
            .catch(() => {});
          await page.waitForTimeout(900);
          const m = await measure(page);
          const row = { concept: c.id, course: c.course, lang, vp: vp.name, step: stepName, phoneHidden: c.phoneHidden, ...m };
          rows.push(row);
          for (const h of m.hScroll) violations.push({ ...ref(row), kind: "h-scroll", detail: h });
          for (const t of m.smallText) violations.push({ ...ref(row), kind: "text<12px", detail: t });
          for (const t of m.smallTaps) violations.push({ ...ref(row), kind: "tap<44px", detail: t });
          if (m.stepper && !(m.stepper.visibleWithoutScroll && m.stepper.lowerHalf)) {
            violations.push({ ...ref(row), kind: "stepper-reach", detail: m.stepper });
          }
        } catch (e) {
          rows.push({ concept: c.id, course: c.course, lang, vp: vp.name, step: stepName, error: String(e).slice(0, 120) });
        }
      }
    }
  }
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), base: BASE, vps: VPS.map((v) => v.name), langs: LANGS, steps: STEPS, rows, violations }, null, 2));
console.log(`rows: ${rows.length}, violations recorded: ${violations.length} → ${OUT}`);
await browser.close();
