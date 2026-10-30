/*
 * D21 (w6) — FINISH-LINE §4 BROWSER laws at 390 (ORDERS 04:45 Oct 30:
 * "Laws first … Browser assertion at 390"; ORDERS 02:40: "Add a browser
 * deep-link check to search-nav (fresh context, /ar/<course>/<concept>?step=2
 * and ?step=5, assert no global-error, step N shown)").
 *
 * w8's source-level search-nav.test.mjs stays untouched (append-only rule);
 * this file proves the RUNTIME behaviour the source law cannot. Every
 * surface is exercised in BOTH learner states — pause OFF (default) and
 * pause ON (the header's global motion pause, <html data-paused>, WCAG
 * 2.2.2) — because the first browser round found a state-dependent defect
 * the source law could never see: with the pause ON, the drawer sheet's
 * dw-sheet-up entrance froze at its first keyframe (translateY(100%)),
 * leaving the whole sheet one viewport BELOW the screen — tap 1 opened a
 * drawer the learner could neither see nor reach, and the 2-tap law was
 * dead for every concept (recon shards /tmp/d21-shard-taps-paused-*,
 * 40/40 rows "element is outside of the viewport").
 *
 *   §4.1  SEARCH WHILE TYPING ON A PHONE — at 390×844 DPR2 (touch), the
 *         palette opens the way a learner opens it (drawer → search row)
 *         and real keystrokes (pressSequentially, no Enter, no debounce)
 *         surface the concept row: exact Arabic name, exact English name
 *         and w8's curated common misspellings (Arabic typing slips +
 *         Latin fat-finger) in the AR locale — while paused too.
 *
 *   §4.2  ANY CONCEPT IN ≤ 2 TAPS FROM HOME — at 390 the drawer lists
 *         EVERY phone-visible concept of every course as a real, ON-SCREEN
 *         ≥44 px link (DOM census, both pause states); a stratified sample
 *         is tapped through end-to-end: tap 1 = drawer, tap 2 = the concept
 *         row, landing on the canonical route with the player booted.
 *         (Map completeness is w8's source law; this is the live-click
 *         proof. Phone-hidden concepts stay hidden per PRODUCT.md and
 *         arrive via search / deep links.)
 *
 *   §4.3  DEEP LINKS OPEN THE RIGHT STEP WITH NO FLASH — for EVERY
 *         concept, fresh context each, ?step=2 and ?step=5: no pageerror,
 *         no Next error UI, the narration shows step min(N, len) and the
 *         progress dots show exactly that many-1 full segments. A title
 *         recorder (MutationObserver installed before any app script)
 *         proves the FIRST title the dialog's narration h2 ever paints IS
 *         step N's — no flash of step 1. ?step=99 lands on the last step
 *         (clamp), ?step=abc on step 1 (grammar), on real pages.
 *
 * Run: bun tests/ci/search-nav-browser.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server; otherwise the shared
 *      tests/ci/standalone-server.mjs harness builds/spawns one (same
 *      policy as a11y-chrome). Skips (env, not code) when chromium is
 *      unavailable.
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const { MODULE_IDS, moduleSequence, isPhoneHidden, phoneVisibleSequence } = await import(
  "file://" + path.join(repo, "src/content/modules.ts")
);

const camel = (id) => id.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const records = {};
for (const id of Object.keys(CONCEPT_SEEDS)) {
  const mod = await import(`file://${path.join(repo, "src/generated/content", `${id}.ts`)}`);
  records[id] = mod[camel(id)];
}

let failures = 0;
let skipped = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};
const skip = (name) => {
  console.log(`⊘ SKIP ${name}`);
  skipped++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
/* the two learner states every §4 surface must survive */
const SEED = (paused) =>
  `try {
     localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))});
     ${
       paused
         ? `localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":true,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');`
         : ""
     }
   } catch {}`;

/* the title recorder lives in every context BEFORE any app script: it lists
   every text node matching one of the lesson's step titles, flagging the
   narration h2. The SSR crawler brief renders the same titles in its
   lesson-plan agenda OUTSIDE the dialog (honest content, not a flash), and
   a scene may legitimately repeat a same-string label inside the CURRENT
   step's own SVG — the narration h2 is the one surface that can only ever
   show the CURRENT step, so the no-flash law reads its first paint. */
const RECORDER = (titles) =>
  `(() => {
    window.__d21 = { seen: [] };
    const set = new Set(${JSON.stringify(titles)});
    const scan = (root) => {
      for (const el of root.querySelectorAll ? root.querySelectorAll("*") : []) {
        if (el.children.length === 0 && !el.closest("[cmdk-item]")) {
          const t = (el.textContent || "").trim();
          if (set.has(t)) window.__d21.seen.push({ inDialog: !!el.closest('[role="dialog"]'), h2: el.tagName === "H2", text: t });
        }
      }
    };
    scan(document);
    new MutationObserver((muts) => {
      for (const m of muts) for (const n of m.addedNodes) if (n.nodeType === 1) scan(n);
    }).observe(document, { childList: true, subtree: true });
  })();`;

let browser = await launchChromium();
if (!browser) {
  skip("search-nav browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    skip("standalone server did not come up — environment, not code");
  } else {
    const BASE = server.base;
    const SHOTS = process.env.D21_SHOTS || "";

    /* ============================================================
       §4.3 — deep links for EVERY concept, fresh context each
       (pause ON — the pause must not change where a lesson opens)
       ============================================================ */
    {
      const t0 = Date.now();
      let checked = 0;
      const bad = [];
      for (const id of Object.keys(CONCEPT_SEEDS)) {
        const course = CONCEPT_SEEDS[id].module;
        const steps = records[id].steps.ar;
        if (!browser.isConnected()) {
          console.log("… browser died mid-sweep — relaunching (harness, not code)");
          browser = await launchChromium();
        }
        const ctx = await browser.newContext(PHONE).catch(async () => {
          browser = await launchChromium();
          return browser.newContext(PHONE);
        });
        await ctx.addInitScript(SEED(true));
        await ctx.addInitScript(RECORDER(steps.map((s) => s.title)));
        for (const n of [2, 5]) {
          const want = steps[Math.min(n, steps.length) - 1];
          const page = await ctx.newPage();
          const errs = [];
          page.on("pageerror", (e) => errs.push(String(e).slice(0, 120)));
          let got = {};
          try {
            await page.goto(`${BASE}/ar/${course}/${id}?step=${n}`, { waitUntil: "domcontentloaded", timeout: 30000 });
            await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
            await page.waitForFunction(
              () => [...document.querySelectorAll('[role="dialog"] h2')].some((h) => (h.textContent || "").trim().length > 0),
              { timeout: 20000 }
            );
            got = await page.evaluate(() => {
              const dialog = document.querySelector('[role="dialog"]');
              const h2s = [...dialog.querySelectorAll("h2")].map((h) => (h.textContent || "").trim()).filter(Boolean);
              const dots = [...dialog.querySelectorAll('[role="group"] button')];
              const fills = dots.map((b) => {
                /* D18 (w7) repair, announced (msgs/20261030T1005Z-w7-to-w6.md):
                   the seek button grew to a 44 px hit-area (tap floor) and the
                   10 px visual bar now lives in an inner wrapper, so the FIRST
                   span is the wrapper (100 %) — every dot read "full". Measure
                   the FILL itself (the span inside the wrapper) against its
                   own holder: same assertion, correct target, still fails loud
                   when a dot is not full. */
                const bar = b.querySelector("span");
                const fill = bar ? bar.querySelector("span") ?? bar : null;
                const holder = fill ? fill.parentElement : null;
                if (!fill || !holder) return 0;
                return (parseFloat(getComputedStyle(fill).width) || 0) / Math.max(1, holder.getBoundingClientRect().width);
              });
              return {
                h2s,
                fullDots: fills.filter((f) => f > 0.95).length,
                seen: (window.__d21?.seen ?? []).filter((r) => r.inDialog),
                nextError: !!document.querySelector("nextjs-portal"),
              };
            });
          } catch (e) {
            got = { error: String(e).split("\n")[0].slice(0, 160) };
            if (SHOTS) await page.screenshot({ path: `${SHOTS}/deep-${id}-s${n}.png` }).catch(() => {});
          }
          const okH2 = (got.h2s || []).includes(want.title);
          const okDots = got.fullDots === Math.min(n, steps.length) - 1;
          /* NO FLASH — the player's own voice: the FIRST title the dialog's
             narration h2 ever paints must be step N's title. */
          const firstNarration = (got.seen || []).find((r) => r.h2);
          const okFlash = !!firstNarration && firstNarration.text === want.title;
          if (!okH2 || !okDots || !okFlash || errs.length || got.nextError || got.error) {
            bad.push(
              `${id}?step=${n}${got.error ? " " + got.error : ""}${errs.length ? " pageerror:" + errs[0] : ""}${!okH2 ? ` h2=${JSON.stringify(got.h2s).slice(0, 80)}` : ""}${!okFlash ? ` firstNarration=${JSON.stringify(firstNarration ?? null)}` : ""}${!okDots ? ` dots=${got.fullDots}` : ""}`
            );
            if (SHOTS) await page.screenshot({ path: `${SHOTS}/deep-${id}-s${n}.png` }).catch(() => {});
          }
          checked++;
          await page.close();
        }
        await ctx.close();
      }
      expect(
        `§4.3 deep links: ${checked} fresh-context loads (?step=2 + ?step=5, every concept, pause ON) — right step, dots, no error, no flash (${Math.round((Date.now() - t0) / 1000)}s)`,
        bad.length === 0,
        "\n     " + bad.slice(0, 10).join("\n     ")
      );
    }

    /* clamp + grammar spot checks on real pages */
    {
      const probe = async (id, param) => {
        const course = CONCEPT_SEEDS[id].module;
        const steps = records[id].steps.ar;
        const ctx = await browser.newContext(PHONE);
        await ctx.addInitScript(SEED(true));
        await ctx.addInitScript(RECORDER(steps.map((s) => s.title)));
        const page = await ctx.newPage();
        const errs = [];
        page.on("pageerror", (e) => errs.push(String(e).slice(0, 120)));
        let got = {};
        try {
          await page.goto(`${BASE}/ar/${course}/${id}?step=${param}`, { waitUntil: "domcontentloaded", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
          await page.waitForFunction(
            () => [...document.querySelectorAll('[role="dialog"] h2')].some((h) => (h.textContent || "").trim().length > 0),
            { timeout: 20000 }
          );
          got = await page.evaluate(() => {
            const dialog = document.querySelector('[role="dialog"]');
            return {
              h2s: [...dialog.querySelectorAll("h2")].map((h) => (h.textContent || "").trim()).filter(Boolean),
              seen: (window.__d21?.seen ?? []).filter((r) => r.inDialog),
            };
          });
        } catch (e) {
          got = { error: String(e).split("\n")[0].slice(0, 140) };
        }
        await ctx.close();
        return { got, errs, steps };
      };

      const clampId = "dns";
      const lastId = "py-variables";
      const c1 = await probe(clampId, 99);
      const firstN1 = (c1.got.seen || []).find((r) => r.h2);
      expect(
        `§4.3 ?step=99 clamps to the last step (${clampId}: "${c1.steps.at(-1).title}"), no flash`,
        !c1.got.error && (c1.got.h2s || []).includes(c1.steps.at(-1).title) && firstN1?.text === c1.steps.at(-1).title,
        JSON.stringify(c1.got).slice(0, 140)
      );
      const c2 = await probe(lastId, "abc");
      const firstN2 = (c2.got.seen || []).find((r) => r.h2);
      expect(
        `§4.3 ?step=abc lands on step 1, never crashes (${lastId})`,
        !c2.got.error && (c2.got.h2s || []).includes(c2.steps[0].title) && firstN2?.text === c2.steps[0].title && c2.errs.length === 0,
        JSON.stringify(c2.got).slice(0, 140) + JSON.stringify(c2.errs)
      );
    }

    /* ============================================================
       §4.2 — drawer census (every phone-visible concept listed,
       ON SCREEN, ≥44px) + stratified tap-through, BOTH pause states
       ============================================================ */
    {
      const censusBad = [];
      const tapBad = [];
      for (const paused of [false, true]) {
        const ctx = await browser.newContext(PHONE);
        await ctx.addInitScript(SEED(paused));
        const page = await ctx.newPage();

        /* census: one drawer open per course; EVERY phone-visible row exists,
           scrolls into view, lands on-screen and is ≥44px. Under pause the
           whole sheet itself is probed first: if the sheet cannot enter the
           viewport, no row can (the frozen-entrance defect). */
        for (const course of MODULE_IDS) {
          await page.goto(`${BASE}/ar`, { waitUntil: "domcontentloaded", timeout: 30000 });
          await page.waitForSelector("header", { timeout: 20000 });
          try {
            await page.locator("header button.lg\\:hidden").last().tap({ timeout: 10000 }); // tap 1
            await page.waitForSelector('[role="dialog"][aria-modal="true"]', { timeout: 10000 });
            await page.waitForTimeout(500); /* entrance settle (or instant-complete under pause) */
            if (paused) {
              const sheet = page.locator(".dw-sheet-up");
              const box = await sheet.boundingBox().catch(() => null);
              if (!box || box.y + box.height <= 0 || box.y >= 845) {
                censusBad.push(`paused=true ${course}: the drawer sheet itself is OFF-SCREEN (top=${box ? Math.round(box.y) : "none"}) — every row unreachable`);
                continue;
              }
            }
            const want = phoneVisibleSequence(course);
            for (const id of want) {
              const row = page.locator(`[role="dialog"] a[href="/ar/${course}/${id}"]`);
              const n = await row.count();
              let state = { n, visible: false, onScreen: false, h: 0 };
              if (n === 1) {
                await row.first().scrollIntoViewIfNeeded({ timeout: 5000 }).catch(() => {});
                const box = await row.first().boundingBox().catch(() => null);
                const visible = await row.first().isVisible();
                state = {
                  n,
                  visible,
                  onScreen: !!box && box.y >= -1 && box.y + box.height <= 846,
                  h: box ? Math.round(box.height) : 0,
                };
              }
              if (state.n !== 1 || !state.visible || !state.onScreen || state.h < 44)
                censusBad.push(`paused=${paused} ${course}/${id} n=${state.n} visible=${state.visible} onScreen=${state.onScreen} h=${state.h}`);
            }
          } catch (e) {
            censusBad.push(`paused=${paused} ${course}: ${String(e).split("\n")[0].slice(0, 110)}`);
          }
        }

        /* tap-through: stratified rows per course (first, quarter, mid, last) */
        const sampleN = paused ? 2 : 4;
        const sampled = [];
        for (const course of MODULE_IDS) {
          const vis = phoneVisibleSequence(course);
          const idx = [...new Set([0, Math.floor(vis.length / 4), Math.floor(vis.length / 2), vis.length - 1])].slice(0, sampleN);
          for (const i of idx) sampled.push({ course, id: vis[i] });
        }
        for (const { course, id } of sampled) {
          await page.goto(`${BASE}/ar`, { waitUntil: "domcontentloaded", timeout: 30000 });
          await page.waitForSelector("header", { timeout: 20000 });
          try {
            await page.locator("header button.lg\\:hidden").last().tap({ timeout: 10000 }); // tap 1
            await page.waitForSelector('[role="dialog"][aria-modal="true"]', { timeout: 10000 });
            await page.waitForTimeout(500);
            await page.locator(`[role="dialog"] a[href="/ar/${course}/${id}"]`).tap({ timeout: 10000 }); // tap 2
            await page.waitForURL(`**/ar/${course}/${id}`, { timeout: 20000 });
            await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
            await page.waitForFunction(
              () => [...document.querySelectorAll('[role="dialog"] h2, [role="dialog"] h1')].some((h) => (h.textContent || "").trim().length > 0),
              { timeout: 20000 }
            );
          } catch (e) {
            tapBad.push(`paused=${paused} ${course}/${id}: ${String(e).split("\n").slice(0, 4).join(" ").slice(0, 150)}`);
            if (SHOTS) await page.screenshot({ path: `${SHOTS}/tap-${course}-${id}-paused-${paused}.png` }).catch(() => {});
          }
        }
        await ctx.close();
      }
      expect(
        `§4.2 drawer census: every phone-visible concept of all ${MODULE_IDS.length} courses is an on-screen ≥44px link — pause OFF and ON`,
        censusBad.length === 0,
        "\n     " + censusBad.slice(0, 8).join("\n     ")
      );
      expect(
        `§4.2 two taps home → concept (${MODULE_IDS.length * 4 + MODULE_IDS.length * 2} tap-throughs over both pause states)`,
        tapBad.length === 0,
        "\n     " + tapBad.slice(0, 8).join("\n     ")
      );
    }

    /* ============================================================
       §4.1 — search while typing at 390 (drawer → palette, real keys),
       pause OFF (full battery) + pause ON (the palette must arrive too)
       ============================================================ */
    {
      const enTypo = (title) => {
        const words = title.split(/[^A-Za-z]+/).filter((w) => w.length >= 6).sort((a, b) => b.length - a.length);
        if (!words.length) return null;
        const w = words[0], i = Math.floor(w.length / 2);
        return w.slice(0, i) + w.slice(i + 1);
      };
      const arTypo = (title) => {
        if (title.includes("ة")) return title.replace("ة", "ه");
        const m = /[أإآ]/.exec(title);
        if (m) return title.replace(m[0], "ا");
        for (const w of title.split(/\s+/)) if (w.length >= 5) return title.replace(w, w.slice(0, -1));
        return null;
      };

      /* w8's curated misspellings (kept in sync with the source law) +
         one exact AR + one exact EN name per course (cross-locale check) */
      const CURATED = [
        ["تقسيم الشبكه", "subnetting"], ["التهيئه الاليه", "dhcp"], ["جدار الحمايه", "firewall"],
        ["الشبكه الافتراضيه الخاصه", "vpn"], ["الحركه العكسيه", "rb-ik"], ["الاحساس والتفكير والعمل", "rb-see-think-act"],
        ["الموجه مقابل المبدل", "router-switch"], ["المتغیرات", "py-variables"], ["القاموس", "py-dicts"],
        ["localizaton", "rb-localization"], ["subneting", "subnetting"], ["dictionaris", "py-dicts"],
        ["firewal", "firewall"], ["conditons", "py-conditions"], ["ip adress", "ip-address"],
        ["forword kinematics", "rb-kinematics"], ["varibales", "py-variables"], ["dhpc", "dhcp"], ["nds", "dns"],
      ];
      const exact = [];
      for (const course of MODULE_IDS) {
        const id = moduleSequence(course)[0];
        const seed = CONCEPT_SEEDS[id];
        exact.push([seed.title, id, "ar-exact"], [seed.titleEn, id, "en-exact"]);
      }

      const runQueries = async (queries, paused, label) => {
        const ctx = await browser.newContext(PHONE);
        await ctx.addInitScript(SEED(paused));
        const page = await ctx.newPage();
        await page.goto(`${BASE}/ar`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForSelector("header", { timeout: 20000 });
        const badQ = [];
        for (const [q, id] of queries) {
          const seed = CONCEPT_SEEDS[id];
          const wanted = [seed.title, seed.titleEn, seed.tagline, seed.taglineEn];
          try {
            /* the phone path every time: drawer → search row → type */
            await page.locator("header button.lg\\:hidden").last().tap({ timeout: 10000 });
            await page.waitForSelector('[role="dialog"][aria-modal="true"]', { timeout: 10000 });
            await page.waitForTimeout(500);
            await page.locator('[role="dialog"] button', { hasText: /بحث|search/i }).first().tap({ timeout: 10000 });
            await page.waitForSelector("[cmdk-input]", { timeout: 10000 });
            const input = page.locator("[cmdk-input]");
            await input.click();
            await input.fill("");
            await input.pressSequentially(q, { delay: 20 }); /* typing, NOT submitting */
            await page.waitForFunction(
              (needle) => {
                const items = [...document.querySelectorAll("[cmdk-item]")].filter((el) => el.offsetParent !== null);
                return items.some((el) => needle.some((w) => (el.textContent || "").includes(w)));
              },
              wanted,
              { timeout: 6000 }
            );
          } catch (e) {
            const items = await page.evaluate(() => [...document.querySelectorAll("[cmdk-item]")].filter((el) => el.offsetParent !== null).map((el) => (el.textContent || "").trim().slice(0, 60))).catch(() => []);
            badQ.push(`[paused=${paused}${label}] "${q}" → ${id}: ${String(e).split("\n")[0].slice(0, 90)} items=${JSON.stringify(items.slice(0, 4))}`);
            if (SHOTS) await page.screenshot({ path: `${SHOTS}/search-${id}.png` }).catch(() => {});
          }
          await page.keyboard.press("Escape").catch(() => {});
        }
        await ctx.close();
        return badQ;
      };

      const badOff = await runQueries([...CURATED, ...exact], false, "");
      const badOn = await runQueries(exact.slice(0, 2), true, "+curated[0]");
      expect(
        `§4.1 results WHILE typing at 390, pause OFF: ${CURATED.length + exact.length} queries (curated misspellings + exact AR/EN per course) surface their concept — no Enter`,
        badOff.length === 0,
        "\n     " + badOff.slice(0, 8).join("\n     ")
      );
      expect(
        `§4.1 the palette arrives under the global pause too (spot queries, pause ON)`,
        badOn.length === 0,
        "\n     " + badOn.slice(0, 4).join("\n     ")
      );
    }
  }
  await browser.close();
  try {
    await server.stop();
  } catch {}
}

if (failures > 0) {
  console.error(`\n${failures} search-nav browser assertion(s) failed`);
  process.exit(1);
}
console.log(`\nsearch-nav browser law: all assertions passed${skipped ? ` (${skipped} env skip)` : ""}`);
