/*
 * FL88 w5b — FINISH-LINE line 88: "Arabic reads right to left
 * everywhere: arrows, steppers and progress bars too" — the player's
 * SEGMENT PILLS (the PlayerBar seek row, terminal-frame.tsx):
 *
 *   For every AR step N, exactly the N−1 completed pills are filled,
 *   they are the RIGHTMOST pills of the row, and every fill hugs the
 *   RIGHT edge of its pill — also while the current step is PLAYING
 *   (the current pill's inner fill grows from the pill's right edge,
 *   frac ∈ (0, 0.9) at the probe). EN mirrors: leftmost + left edge.
 *
 *   BIRTH (2026-11-02, tip c5ba73cb, Director ORDERS 18:40): the order
 *   expected BORN RED from rb-frames-s3-ar-390 "two LEFTMOST pills
 *   filled". Measured before any code change: BOTH shipped versions of
 *   that file (ed39119a r3, 18dd7720 r4) draw the two filled pills at
 *   the two RIGHTMOST positions (9x crops in docs/evidence/D/FL88/),
 *   and the live served tip (dev 3200, playwright DOM rects) draws AR
 *   right-anchored / EN left-anchored on rb-frames AND py-variables,
 *   paused AND played. The player markup is structurally correct
 *   (rtl flex + inset-inline-start fill). This law therefore ships as
 *   a born-GREEN ratchet pin over already-correct chrome — the SAME
 *   model as rtl-progress-stepper L77 (born green, watcher-accepted
 *   06:58). No red→green is claimed that the pixels do not show; the
 *   birth log (docs/evidence/D/FL88/law-born.txt) is the record and
 *   rows may only ever grow.
 *
 *   Rows (fail-closed — a missing player group, <3 pills or a missing
 *   fill span fails the cell):
 *     A dir pin — ar → rtl, en → ltr on the concept page.
 *     B mirror pin — AR: the RIGHTMOST track is step 1; EN: the
 *       LEFTMOST track is step 1.
 *     C paused counts — at ?step=N born-paused: exactly the first N−1
 *       pills are full (frac==1), every later pill < 0.02.
 *     D edge anchoring — every filled pill's fill hugs the locale
 *       edge of its own track (AR right / EN left, ≤ 1.5 px).
 *     E no-crossing — the filled set is the RIGHTMOST (AR) / LEFTMOST
 *       (EN) block: no filled pill sits locale-start of an empty one.
 *     F played — after the player's own Play then Pause mid-step-3:
 *       the current pill 0.02 < frac < 0.9 and its fill hugs the
 *       locale edge; completed pills still full; later pills empty.
 *
 * Run: bun tests/ci/fl88-rtl-pills.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server (the birth run used
 * the disclosed dev -p 3200; CI builds the standalone).
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

let failures = 0;
let skipped = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " — " + extra}`);
  if (!cond) failures++;
};
const skip = (name) => {
  console.log(`⊘ SKIP ${name}`);
  skipped++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

/* the in-page measurement — per pill: aria-label, track rect, fill rect,
   frac; plus document.dir. Fail-closed shapes return { err }. */
const MEASURE = `(function () {
  const dir = document.documentElement.getAttribute("dir") || "none";
  const bar = document.querySelector(".dw-land-player");
  if (!bar) return { dir, err: "no-player" };
  const group = bar.querySelector('[role="group"]');
  if (!group) return { dir, err: "no-group" };
  const btns = [...group.querySelectorAll(":scope > button")];
  if (btns.length < 3) return { dir, err: "pills<3" };
  const pills = btns.map((b, i) => {
    const track = b.querySelector(":scope > span");
    const fill = track ? track.querySelector(":scope > span") : null;
    if (!track) return { i, err: "no-track" };
    if (!fill) return { i, err: "no-fill" };
    const tr = track.getBoundingClientRect();
    const fr = fill.getBoundingClientRect();
    return {
      i,
      label: (b.getAttribute("aria-label") || "").trim(),
      trackLeft: +tr.left.toFixed(1), trackRight: +tr.right.toFixed(1), trackW: +tr.width.toFixed(1),
      fillLeft: +fr.left.toFixed(1), fillRight: +fr.right.toFixed(1),
      frac: tr.width > 0 ? +(fr.width / tr.width).toFixed(3) : 0,
    };
  });
  if (pills.some((p) => p.err)) return { dir, err: pills.find((p) => p.err).err };
  return { dir, pills };
})()`;

const CONCEPTS = ["rb-frames", "py-variables"];
/* the course each concept lives in — the URL is /{locale}/{course}/{concept} */
const COURSE_OF = { "rb-frames": "robotics", "py-variables": "python" };
const STEPS = [1, 2, 3, 4, 5];
const PLAYED_STEP = 3;

const browser = await launchChromium();
if (!browser) {
  skip("fl88-rtl-pills browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), up: true, async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    skip("standalone server did not come up — environment, not code");
  } else {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });

    async function measure(lang, concept, step, play) {
      const page = await ctx.newPage();
      try {
        await page.goto(`${server.base}/${lang}/${COURSE_OF[concept]}/${concept}?step=${step}`, {
          waitUntil: "domcontentloaded",
          timeout: 120000,
        });
        await page.waitForSelector("h2", { timeout: 120000 });
        await page.evaluate(SEED);
        await page.reload({ waitUntil: "domcontentloaded" });
        await page.waitForSelector("h2", { timeout: 120000 });
        const accept = page.locator(".terms-accept");
        if (await accept.isVisible().catch(() => false)) await accept.click().catch(() => {});
        await page.waitForSelector(".dw-land-player [role=\"group\"] > button", { timeout: 60000 });
        await page.waitForTimeout(1200);
        if (play) {
          const clicked = await page.evaluate(() => {
            const bar = document.querySelector(".dw-land-player");
            const play = [...bar.querySelectorAll("button")].find((b) =>
              /^(play|تشغيل)$/i.test((b.getAttribute("aria-label") || "").trim()));
            if (!play) return false;
            play.click();
            return true;
          });
          if (!clicked) return { err: "no-play-toggle" };
          await page.waitForTimeout(1500);
          await page.evaluate(() => {
            const bar = document.querySelector(".dw-land-player");
            const pause = [...bar.querySelectorAll("button")].find((b) =>
              /^(pause|إيقاف مؤقت|إيقاف)$/i.test((b.getAttribute("aria-label") || "").trim()));
            if (pause) pause.click();
          });
          await page.waitForTimeout(400);
        }
        return await page.evaluate(MEASURE);
      } catch (e) {
        return { err: String(e).slice(0, 160) };
      } finally {
        await page.close();
      }
    }

    const edgeGap = (lang, p) =>
      lang === "ar"
        ? Math.abs(p.fillRight - p.trackRight)
        : Math.abs(p.fillLeft - p.trackLeft);

    for (const concept of CONCEPTS) {
      for (const lang of ["ar", "en"]) {
        const wantDir = lang === "ar" ? "rtl" : "ltr";
        /* A + B + C + D + E: the five paused steps */
        let mirrorOk = true;
        for (const step of STEPS) {
          const m = await measure(lang, concept, step, false);
          const tag = `${concept} ${lang} s${step} paused`;
          if (m.err) {
            expect(`${tag}: page measurable (fail-closed)`, false, m.err);
            mirrorOk = false;
            continue;
          }
          expect(`${tag}: A dir=${wantDir}`, m.dir === wantDir, `got ${m.dir}`);
          const filled = m.pills.filter((p) => p.frac >= 0.98);
          const emptied = m.pills.filter((p) => p.frac < 0.02);
          const wantFilled = step - 1;
          expect(`${tag}: C exactly ${wantFilled} full pill(s)`, filled.length === wantFilled, `got ${filled.length}`);
          expect(`${tag}: C the rest empty`, emptied.length === m.pills.length - wantFilled, `got ${emptied.length}`);
          if (lang === "ar") {
            const rightmost = m.pills.reduce((a, b) => (b.trackLeft > a.trackLeft ? b : a), m.pills[0]);
            if (step === 1) expect(`${tag}: B rightmost track is step 1`, /1\s*من|1\s*of/.test(rightmost.label), rightmost.label);
          } else {
            const leftmost = m.pills.reduce((a, b) => (b.trackLeft < a.trackLeft ? b : a), m.pills[0]);
            if (step === 1) expect(`${tag}: B leftmost track is step 1`, /1\s*of|1\s*من/.test(leftmost.label), leftmost.label);
          }
          const edgeBad = filled.filter((p) => edgeGap(lang, p) > 1.5);
          expect(`${tag}: D every fill hugs its locale edge (≤1.5px)`, edgeBad.length === 0,
            edgeBad.map((p) => `pill${p.i} gap ${edgeGap(lang, p).toFixed(1)}px`).join(", "));
          const order = lang === "ar"
            ? [...m.pills].sort((a, b) => b.trackLeft - a.trackLeft)
            : [...m.pills].sort((a, b) => a.trackLeft - b.trackLeft);
          const firstEmpty = order.findIndex((p) => p.frac < 0.02);
          const crossing = firstEmpty >= 0 && order.slice(firstEmpty).some((p) => p.frac >= 0.98);
          expect(`${tag}: E filled block is the locale-start block (no crossing)`, !crossing);
        }
        /* F: the played state at step 3 */
        const mp = await measure(lang, concept, PLAYED_STEP, true);
        const tagP = `${concept} ${lang} s${PLAYED_STEP} played`;
        if (mp.err) {
          expect(`${tagP}: playable + measurable (fail-closed)`, false, mp.err);
        } else {
          const cur = mp.pills[PLAYED_STEP - 1];
          expect(`${tagP}: F current pill is mid-fill (0.02<frac<0.9)`, cur.frac > 0.02 && cur.frac < 0.9, `frac ${cur.frac}`);
          expect(`${tagP}: F current fill hugs the locale edge (≤1.5px)`, edgeGap(lang, cur) <= 1.5,
            `gap ${edgeGap(lang, cur).toFixed(1)}px`);
          const full = mp.pills.filter((p, i) => i < PLAYED_STEP - 1);
          expect(`${tagP}: F completed pills still full`, full.every((p) => p.frac >= 0.98),
            full.map((p) => `pill${p.i}=${p.frac}`).join(","));
          const after = mp.pills.filter((p, i) => i > PLAYED_STEP - 1);
          expect(`${tagP}: F later pills still empty`, after.every((p) => p.frac < 0.02),
            after.map((p) => `pill${p.i}=${p.frac}`).join(","));
        }
      }
    }

    await ctx.close();
    await server.stop();
  }
  await browser.close();
}

console.log(`fl88-rtl-pills (FINISH-LINE line 88, player segment pills): ${failures} FAILURE${failures === 1 ? "" : "S"}${skipped ? `, ${skipped} skipped` : ""}`);
process.exit(failures > 0 ? 1 : 0);
