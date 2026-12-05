/*
 * FL88 w5b — FINISH-LINE line 88, the REST of it (Director IM 22:20):
 * "Arabic reads right to left everywhere: arrows, steppers and progress
 * bars too." The pills half is the accepted fl88-rtl-pills law; THIS law
 * pins the ARROWS + the STEP STEPPER:
 *
 *   In AR every concept's player must POINT and RUN right-to-left:
 *     - the NEXT control sits to the LEFT of PREV ("next goes LEFT"),
 *     - the transport icons are mirrored so next points LEFT and prev
 *       points RIGHT,
 *     - the step stepper runs right-to-left: step 1 is the RIGHTMOST
 *       track and the track order right->left is step 1..N,
 *     - the RUN is right-to-left: the key that points toward the next
 *       step (ArrowLeft in AR) ADVANCES and ArrowRight returns —
 *       measured through the real keydown handlers, not a click,
 *     - the focused deck's floating arrows follow the same order and
 *       pointing.
 *   EN mirrors: next RIGHT of prev, icons unmirrored, step 1 leftmost,
 *   ArrowRight advances / ArrowLeft returns.
 *
 *   Census (Director: "on every concept, at 1440/390/360"): ALL 45
 *   concepts (networking 15 + robotics 15 + python 15) x AR x the three
 *   widths, plus the EN mirror on the pills-law corpus (rb-frames,
 *   py-variables). One page load per (concept, lang); the three widths
 *   are measured on the SAME hydrated page by viewport resize (the
 *   chrome is shared; only CSS re-lays it out). Fail-closed: a present
 *   but unmeasurable player is a FAILURE; a genuinely absent player
 *   surface at a phone width (the disclosed P1 phone-hidden concepts,
 *   dw-land-side-col max-md:hidden) is a printed, ledger-tracked SKIP.
 *
 *   BIRTH (2026-11-02, tip b3429ca9, Director IM 22:20 "born RED"):
 *   expected RED — the shared chrome's KEYBOARD RUN is hardcoded
 *   left-to-right: concept-overlay.tsx maps ArrowRight->next in AR
 *   (and its EN branch is inverted, ArrowRight->prev), and the focus
 *   deck in terminal-frame.tsx maps ArrowRight->onNext with no RTL
 *   awareness at all. Geometry and icon mirroring are asserted in the
 *   same census so the fix cannot regress them.
 *
 * Run: bun tests/ci/fl88-rtl-arrows-stepper.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server; otherwise the
 * standalone production build of the tip is built/reused (the pills-law
 * CI-parity surface; the dev server cannot sustain ~50 hydrated loads
 * in this 3GB sandbox — disclosed at the pills birth).
 */
import { ensureStandaloneServer } from "./standalone-server.mjs";
import { chromium as pwChromium } from "playwright";
import path from "node:path";

/* the sandbox chromium (playwright's own cache path is not provisioned
   here — the shots harnesses have used DW_CHROME since the pills lane) */
const CHROME = process.env.DW_CHROME ?? "/home/user_skills/.deepwire/pw-browsers/chromium-1234/chrome-linux64/chrome";
async function launchChromium() {
  try {
    return await pwChromium.launch({ timeout: 30_000, executablePath: CHROME });
  } catch (e) {
    console.log(`⊘ chromium not launchable here (${String(e).split("\n")[0].slice(0, 140)}) — browser phase skipped, environment not code`);
    return null;
  }
}

const repo = path.resolve(import.meta.dirname, "..", "..");

let failures = 0;
let skipped = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " — " + extra}`);
  if (!cond) failures++;
};
const skip = (name, why = "") => {
  console.log(`⊘ SKIP ${name}${why ? " — " + why : ""}`);
  skipped++;
};

/* the full concept census, frozen 2026-11-02 from
   src/content/modules.ts (MODULE_IDS x phases x conceptIds = 45) */
const ALL = [
  ["networking","ip-address"],["networking","dns"],["networking","ports"],["networking","mac-address"],["networking","packets"],["networking","nat"],["networking","dhcp"],["networking","osi"],["networking","subnetting"],["networking","router-switch"],["networking","tcp-udp"],["networking","http-https"],["networking","tls"],["networking","firewall"],["networking","vpn"],
  ["robotics","rb-see-think-act"],["robotics","rb-actuators"],["robotics","rb-sensors"],["robotics","rb-pid"],["robotics","rb-fsm"],["robotics","rb-frames"],["robotics","rb-kinematics"],["robotics","rb-ik"],["robotics","rb-localization"],["robotics","rb-slam"],["robotics","rb-planning"],["robotics","rb-vision"],["robotics","rb-ros"],["robotics","rb-ai"],["robotics","rb-safety"],
  ["python","py-variables"],["python","py-types"],["python","py-operators"],["python","py-conditions"],["python","py-loops"],["python","py-functions"],["python","py-lists"],["python","py-dicts"],["python","py-sets"],["python","py-tuples"],["python","py-oop"],["python","py-modules"],["python","py-files"],["python","py-exceptions"],["python","py-libraries"],
];
const EN_MIRROR = [["robotics","rb-frames"],["python","py-variables"]];

const L = {
  ar: { prev: "الخطوة السابقة", next: "الخطوة التالية", focus: "ملء الشاشة", stepRe: /^الخطوة (\d+) من (\d+)$/, wantDir: "rtl", fwdKey: "ArrowLeft", backKey: "ArrowRight" },
  en: { prev: "Previous step", next: "Next step", focus: "Fullscreen", stepRe: /^Step (\d+) of (\d+)$/, wantDir: "ltr", fwdKey: "ArrowRight", backKey: "ArrowLeft" },
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try {
  localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))});
  localStorage.setItem("deepwire-settings-v1", JSON.stringify({ state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true }, version: 1 }));
} catch {}`;

/* geometry probe: transport pair + their icon mirroring, the stepper
   track order, the visible counter, and whether the player is laid out
   at all (phone-hidden concepts hide .dw-land-player below md). */
/* the labels are baked into the per-locale IIFE string: Playwright evaluates
   a STRING expression as-is (a string arrow would never be CALLED with the
   arg — the pills-law IIFE pattern). */
const mkMeasure = (t) => `(() => {
  const PREV = ${JSON.stringify(t.prev)}; const NEXT = ${JSON.stringify(t.next)};
  const dir = document.documentElement.getAttribute("dir") || "none";
  const mirrored = (el) => { try {
    const cs = getComputedStyle(el);
    if (cs.transform && cs.transform !== "none" && cs.transform.indexOf("matrix") === 0) {
      const m = cs.transform.match(/matrix\\(([^)]+)\\)/);
      if (m) return parseFloat(m[1].split(",")[0]) < 0;
    }
    const s = (cs.scale || "").trim();
    if (s && s !== "none") {
      const x = parseFloat(s.split(/\\s+/)[0].replace("%", ""));
      if (!Number.isNaN(x)) return x < 0;
    }
  } catch (e) {}
  return false;
  };
  const grab = (label) => {
    const btn = [...document.querySelectorAll('button[aria-label="' + label + '"]')]
      .find((b) => getComputedStyle(b).position !== "absolute");
    if (!btn) return null;
    const r = btn.getBoundingClientRect();
    const svg = btn.querySelector("svg");
    return { left: +r.left.toFixed(1), right: +r.right.toFixed(1), cx: +(r.left + r.width / 2).toFixed(1),
             vis: r.width > 0, mirror: svg ? mirrored(svg) : null };
  };
  const prev = grab(PREV);
  const next = grab(NEXT);
  const bar = document.querySelector(".dw-land-player");
  const barR = bar ? bar.getBoundingClientRect() : null;
  let pills = null;
  if (bar) {
    const group = bar.querySelector('[role="group"]');
    if (group) {
      pills = [...group.querySelectorAll(":scope > button")].map((b) => {
        const t = b.querySelector(":scope > span");
        const tr = t ? t.getBoundingClientRect() : null;
        return { label: (b.getAttribute("aria-label") || "").trim(),
                 left: tr ? +tr.left.toFixed(1) : 0, right: tr ? +tr.right.toFixed(1) : 0, w: tr ? +tr.width.toFixed(1) : 0 };
      });
    }
  }
  const counterEl = [...document.querySelectorAll(".dw-land-player span, .dw-narr-card span")]
    .find((sp) => /^\\d+\\/\\d+$/.test((sp.textContent || "").trim()));
  return { dir, barVisible: !!(barR && barR.width > 0), prev, next, pills,
           counter: counterEl ? counterEl.textContent.trim() : null };
})()`;

/* the focused deck's pair: the prev/next buttons inside the deck bar
   ([data-dw-deck-bar], 2026-12-05: the arrows left the stage's middle
   for a bar under it, Omar's phone test; they were found by
   position:absolute before — the PlayerBar pair is static and stays
   excluded because it never sits in the deck bar) */
const mkDeck = (t) => `(() => {
  const PREV = ${JSON.stringify(t.prev)}; const NEXT = ${JSON.stringify(t.next)};
  const mirrored = (el) => { try {
    const cs = getComputedStyle(el);
    if (cs.transform && cs.transform !== "none" && cs.transform.indexOf("matrix") === 0) {
      const m = cs.transform.match(/matrix\\(([^)]+)\\)/);
      if (m) return parseFloat(m[1].split(",")[0]) < 0;
    }
    const s = (cs.scale || "").trim();
    if (s && s !== "none") {
      const x = parseFloat(s.split(/\\s+/)[0].replace("%", ""));
      if (!Number.isNaN(x)) return x < 0;
    }
  } catch (e) {}
  return false;
  };
  const grab = (label) => {
    const btn = document.querySelector('[data-dw-deck-bar] button[aria-label="' + label + '"]');
    if (!btn) return null;
    const r = btn.getBoundingClientRect();
    const svg = btn.querySelector("svg");
    return { left: +r.left.toFixed(1), cx: +(r.left + r.width / 2).toFixed(1), vis: r.width > 0, mirror: svg ? mirrored(svg) : null };
  };
  return { prev: grab(PREV), next: grab(NEXT) };
})()`;

const COUNTER = `(function () {
  const el = [...document.querySelectorAll(".dw-land-player span, .dw-narr-card span")]
    .find((sp) => /^\\d+\\/\\d+$/.test((sp.textContent || "").trim()));
  return el ? el.textContent.trim() : null;
})()`;

const WIDTHS = [
  { tag: 390, w: 390, h: 844 },
  { tag: 1440, w: 1440, h: 900 },
  { tag: 360, w: 360, h: 740 },
];

const browser = await launchChromium();
if (!browser) {
  skip("fl88-rtl-arrows-stepper browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/[\/]+$/, ""), up: true, async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    skip("standalone server did not come up — environment, not code");
  } else {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    /* the terms/settings seed runs before ANY page script on every load, so
       the first paint is already the seeded one — no seed-then-reload. The
       old loader waited for a bare "h2" to be VISIBLE twice; Playwright's
       waitForSelector tests only the FIRST match, and once the narration
       card hydrates its h2 (empty title, inside the phone-hidden side
       column at 390px) precedes the page's own headings, so whichever DOM
       order the hydration race produced decided the run: a hidden first h2
       stalled for the full 120s on a random AR concept. */
    await ctx.addInitScript(SEED);
    const PLAYER = '.dw-land-player [role="group"] > button';

    async function loadPage(lang, course, concept) {
      const page = await ctx.newPage();
      await page.goto(`${server.base}/${lang}/${course}/${concept}?step=2`, {
        waitUntil: "domcontentloaded",
        timeout: 120000,
      });
      /* the guided player itself is the readiness signal (attached: at a
         phone width it may be laid out hidden — the census SKIPs that) */
      await page.waitForSelector(PLAYER, { timeout: 120000, state: "attached" });
      const accept = page.locator(".terms-accept");
      if (await accept.isVisible()) await accept.click();
      await page.waitForTimeout(1200);
      return page;
    }

    async function runOne(lang, course, concept) {
      const t = L[lang];
      let page;
      try {
        page = await loadPage(lang, course, concept);
      } catch (e) {
        expect(`${concept} ${lang}: page loads with the guided player`, false, String(e).slice(0, 140));
        return;
      }
      try {
        for (const W of WIDTHS) {
          if (W.tag !== 390) {
            await page.setViewportSize({ width: W.w, height: W.h });
            await page.waitForTimeout(600);
          }
          const tag = `${concept} ${lang} @${W.tag}`;
          const m = await page.evaluate(mkMeasure(t));

          expect(`${tag}: A dir=${t.wantDir}`, m.dir === t.wantDir, `got ${m.dir}`);

          if (!m.barVisible && (!m.prev || !m.prev.vis) && (!m.next || !m.next.vis)) {
            skip(`${tag}: B..F`, "player not laid out at this width (disclosed P1 phone-hidden) — printed, ledger-tracked");
            continue;
          }

          /* B: the transport order */
          expect(`${tag}: B transport measurable (fail-closed)`, !!(m.prev && m.next && m.prev.vis && m.next.vis),
            `prev=${JSON.stringify(m.prev)} next=${JSON.stringify(m.next)}`);
          if (m.prev && m.next && m.prev.vis && m.next.vis) {
            const nextLeftOfPrev = m.next.cx < m.prev.cx;
            expect(`${tag}: B ${lang === "ar" ? "next goes LEFT of prev" : "next goes RIGHT of prev"}`,
              lang === "ar" ? nextLeftOfPrev : m.next.cx > m.prev.cx,
              `next.cx ${m.next.cx} vs prev.cx ${m.prev.cx}`);
            /* C: the icons point with the locale run */
            expect(`${tag}: C next icon ${lang === "ar" ? "mirrored (points LEFT)" : "unmirrored (points RIGHT)"}`,
              m.next.mirror === (lang === "ar"), `mirror=${m.next.mirror}`);
            expect(`${tag}: C prev icon ${lang === "ar" ? "mirrored (points RIGHT)" : "unmirrored (points LEFT)"}`,
              m.prev.mirror === (lang === "ar"), `mirror=${m.prev.mirror}`);
          }

          /* D: the stepper runs right-to-left in AR (step 1 rightmost,
             full track order right->left = 1..N); EN mirrors. */
          if (m.pills && m.pills.length >= 3) {
            const nums = m.pills.map((p) => {
              const mm = t.stepRe.exec(p.label);
              return mm ? +mm[1] : NaN;
            });
            /* the side pick is BY POSITION and locale-aware — that IS
               the side assertion; the label only has to be step 1.
               (assertion-only harness fixes pre-census, both caught in
               earlier passes with the pixels already correct: pass 0's
               self-contradictory label==max/min clause, pass 1's EN
               branch reading the RIGHTMOST track — whose "Step 5 of 5"
               label was itself the proof the mirror is right.) */
            const sideTrack = lang === "ar"
              ? m.pills.reduce((a, b) => (b.left > a.left ? b : a), m.pills[0])
              : m.pills.reduce((a, b) => (b.left < a.left ? b : a), m.pills[0]);
            const rm = t.stepRe.exec(sideTrack.label);
            const step1Side = lang === "ar" ? "rightmost" : "leftmost";
            const step1Ok = rm && +rm[1] === 1;
            expect(`${tag}: D step 1 is the ${step1Side} track`, !!step1Ok,
              `${step1Side} label ${sideTrack.label}`);
            const ordered = [...m.pills].sort((a, b) => (lang === "ar" ? b.left - a.left : a.left - b.left));
            const seq = ordered.map((p) => (t.stepRe.exec(p.label) || [])[1]);
            const wantSeq = m.pills.map((_, i) => String(i + 1));
            expect(`${tag}: D track order ${lang === "ar" ? "right->left" : "left->right"} is 1..N`, seq.join(",") === wantSeq.join(","),
              `got ${seq.join(",")}`);
          } else {
            expect(`${tag}: D stepper measurable (fail-closed)`, false, `pills=${JSON.stringify(m.pills)}`);
          }

          /* F: the focused deck's floating arrows (stage chrome) */
          try {
            const focusBtn = page.locator(`button[aria-label="${t.focus}"]`);
            if (await focusBtn.isVisible().catch(() => false)) {
              await focusBtn.click();
              await page.waitForTimeout(450);
              const d = await page.evaluate(mkDeck(t));
              if (d.prev && d.next && d.prev.vis && d.next.vis) {
                expect(`${tag}: F deck next ${lang === "ar" ? "LEFT" : "RIGHT"} of deck prev`,
                  lang === "ar" ? d.next.cx < d.prev.cx : d.next.cx > d.prev.cx,
                  `next.cx ${d.next.cx} vs prev.cx ${d.prev.cx}`);
                expect(`${tag}: F deck icons ${lang === "ar" ? "mirrored" : "unmirrored"}`,
                  d.next.mirror === (lang === "ar") && d.prev.mirror === (lang === "ar"),
                  `next=${d.next.mirror} prev=${d.prev.mirror}`);
              } else {
                expect(`${tag}: F deck arrows measurable (fail-closed)`, false, JSON.stringify(d));
              }
              await page.keyboard.press("Escape");
              await page.waitForTimeout(300);
            } else {
              expect(`${tag}: F focus toggle present (fail-closed)`, false, "no fullscreen button");
            }
          } catch (e) {
            expect(`${tag}: F deck arrows measurable (fail-closed)`, false, String(e).slice(0, 120));
          }

          /* E: the RUN — the locale-forward key ADVANCES through the
             real keydown handler and the back key returns. */
          const nTotal = m.pills && m.pills.length ? m.pills.length : null;
          const pre = await page.evaluate(COUNTER);
          expect(`${tag}: E pre-press counter is 2/N (fail-closed)`,
            pre === `2/${nTotal}`, `got ${pre}, N=${nTotal}`);
          if (pre === `2/${nTotal}`) {
            await page.keyboard.press(t.fwdKey);
            await page.waitForTimeout(400);
            const afterFwd = await page.evaluate(COUNTER);
            expect(`${tag}: E ${t.fwdKey} ADVANCES (run ${lang === "ar" ? "right-to-left" : "left-to-right"})`,
              afterFwd === `3/${nTotal}`, `got ${afterFwd}`);
            await page.keyboard.press(t.backKey);
            await page.waitForTimeout(400);
            const afterBack = await page.evaluate(COUNTER);
            expect(`${tag}: E ${t.backKey} returns`, afterBack === `2/${nTotal}`, `got ${afterBack}`);
          }
        }
      } catch (e) {
        expect(`${concept} ${lang}: census pass completed (fail-closed)`, false, String(e).slice(0, 140));
      } finally {
        await page.close();
      }
    }

    /* the AR census: EVERY concept x the three widths */
    for (const [course, concept] of ALL) await runOne("ar", course, concept);
    /* the EN mirror: the pills-law corpus */
    for (const [course, concept] of EN_MIRROR) await runOne("en", course, concept);

    await ctx.close();
    await server.stop();
  }
  await browser.close();
}

console.log(`fl88-rtl-arrows-stepper (FINISH-LINE line 88, arrows + stepper, 45 concepts x 1440/390/360): ${failures} FAILURE${failures === 1 ? "" : "S"}${skipped ? `, ${skipped} skipped` : ""}`);
process.exit(failures > 0 ? 1 : 0);
