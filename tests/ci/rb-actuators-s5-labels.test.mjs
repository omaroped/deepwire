/*
 * RB-ACTUATORS s5 on-stage family labels (w5c) — the Director's 19:40
 * follow-up on the ACCEPTED b7ffbda3/5a44fd5b lane: the s5 caption and
 * the panel chips CLAIM the mix («a real robot mixes all three» /
 * «لا عائلة تتفوّق دائمًا — الروبوت الحقيقي يمزج الثلاثة»), and the
 * DESKTOP StepChoose draws the three job chips with leaders onto the
 * rover (jobDc → wheels, jobServo → camera joint, jobStepper → mast
 * axis) — but the MOBILE composition (the 390/360 surfaces this lane
 * owns) carries the families only as HTML pills in the MPanel BELOW
 * the band: the claim is not visible ON the stage robot there.
 *
 * The law pins, per lang × vw at ?step=5 (the mobile composition),
 * fail-closed on the FIRST view:
 *
 *     each of the three corpus job labels (RB_ACTUATORS_SCENE_LABELS
 *     jobDc / jobServo / jobStepper, the EXACT strings the panel pills
 *     already carry) must be drawn INSIDE the stage svg as a 40 u
 *     on-stage text whose fill carries the family's colour key
 *     (cyan / amber / green) — the same MCutLabelM idiom the mobile
 *     s2/s3/s4 cutaways already use for part labels.
 *
 * Text-only checks stay red even if a chip exists in the panel (the
 * panel is HTML outside the stage svg). A missing stage frame / svg
 * is red. BORN RED, UNWIRED (this commit): the scene has no such
 * labels yet; package.json untouched — wires pure-append only once
 * green (the b6562eab promise, the lane's own precedent).
 *
 * Run: bun tests/ci/rb-actuators-s5-labels.test.mjs (AUDIT_BASE_URL optional)
 */
import { launchChromium, ensureStandaloneServer } from "./standalone-server.mjs";
import { RB_ACTUATORS_SCENE_LABELS } from "../../src/components/animations/robotics/rb-actuators-scene-labels.ts";

/* own server: AUDIT_BASE_URL when given, else the shared standalone helper.
   A server that does not come up is RED (fail-closed), never a skip. */
const server = process.env.AUDIT_BASE_URL
  ? { up: true, base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
  : await ensureStandaloneServer();
if (!server.up) {
  console.log("✗ standalone server did not come up (fail-closed)");
  process.exit(1);
}
const BASE = server.base;
let failuresN = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failuresN++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const FAMILIES = [
  { key: "dc", fill: "net-cyan", label: (L) => L.jobDc },
  { key: "servo", fill: "net-amber", label: (L) => L.jobServo },
  { key: "stepper", fill: "net-green", label: (L) => L.jobStepper },
];

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];
const LOCALES = ["ar", "en"];

const browser = await launchChromium();
if (!browser) { console.log("⊘ chromium not launchable here — browser phase skipped, environment not code"); console.log("⊘ SKIP rb-actuators-s5-labels — chromium unavailable in this environment"); process.exit(0); }

for (const vp of VIEWPORTS) {
  for (const loc of LOCALES) {
    const L = RB_ACTUATORS_SCENE_LABELS[loc];
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    try {
      await page.goto(`${BASE}/${loc}/robotics/rb-actuators?step=5`, { waitUntil: "load", timeout: 45000 });
      await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(2200);
      const stage = await page.evaluate(() => {
        const frame = document.querySelector(".dw-stage-frame");
        const svg = frame?.querySelector("svg");
        if (!frame || !svg) return null;
        const texts = [...svg.querySelectorAll("text")].map((t) => ({
          s: (t.textContent || "").trim(),
          fill: t.getAttribute("fill") || "",
        }));
        return { texts, frameScroll: +(frame.scrollHeight - frame.clientHeight).toFixed(1) };
      });
      const name = `s5-labels ${loc} @${vp.width}`;
      if (!stage) {
        expect(name, false, "no .dw-stage-frame/svg on the first view (fail-closed)");
      } else if (stage.frameScroll > 1) {
        expect(name, false, `stage frame overflows at rest (scroll ${stage.frameScroll} px) — the s5 band must hold its first view`);
      } else {
        for (const f of FAMILIES) {
          const want = f.label(L);
          const hit = stage.texts.find((t) => t.s === want && t.fill.includes(f.fill));
          expect(`${name}: «${want}» on stage in ${f.fill}`, !!hit,
            hit ? "" : `stage texts: ${JSON.stringify(stage.texts.slice(0, 6))}${stage.texts.length > 6 ? ` …(+${stage.texts.length - 6})` : ""}`);
        }
      }
    } catch (e) {
      expect(`s5-labels ${loc} @${vp.width}`, false, `load error: ${String(e).split("\n")[0].slice(0, 120)} (fail-closed)`);
    }
    await ctx.close();
  }
}
await browser.close();
await server.stop();
console.log(`\nrb-actuators-s5-labels: ${failuresN} red row(s) — ${LOCALES.length * VIEWPORTS.length} expected`);
process.exit(failuresN === 0 ? 0 : 1);
