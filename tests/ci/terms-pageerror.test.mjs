/*
 * P0 TERMS PAGEERROR — the behaviour law for the live-site SyntaxError
 * (ORDERS 2026-10-25 17:25 + 18:15: "a Playwright test with 0 pageerror
 * on /ar and /en … red before the fix and green after").
 *
 * The bug: the locale layout (a SERVER component) imported
 * TERMS_VERSION/TERMS_HASH from `terms-banner.tsx`, a "use client"
 * module. Every page was served the client-reference poison instead of
 * the literal — production served
 *   terms.version === "function(){throw Error("Attempted to call
 *   TERMS_VERSION() from the server…
 * and threw a SyntaxError on load. Deepwire.audit saw it on every route
 * of deepwire.vercel.app.
 *
 * The fix: the constants moved to `src/lib/terms.ts` (NO directive);
 * layout + banner import from there.
 *
 * The law, three phases:
 *   0. STRUCTURE — src/lib/terms.ts exists with no "use client"
 *      directive; the banner no longer exports the constants (the trap
 *      is physically gone, not merely avoided once).
 *   1. SERVER TRUTH over real HTTP — the served page's pre-paint
 *      bootstrap script interpolates the LITERAL "beta-1" and carries
 *      NO "Attempted to call TERMS_VERSION" poison. Runs with zero
 *      browser dependencies: plain fetch against the standalone
 *      production server. This is the red-before/green-after core.
 *   2. BROWSER TRUTH (Playwright) — /ar and /en load with ZERO
 *      pageerror; a stored acceptance sets html[data-terms-accepted]
 *      pre-paint; without one the banner renders. Skipped (not
 *      failed) when chromium is absent on the machine — same tolerance
 *      as visual-truth-fixture (ORDERS 16:57: "environment, not code").
 *
 * Build policy: reuses .next/standalone unless a file under src/ is
 * newer than the build stamp (then rebuilds once, the same `bun run
 * build` the deploy uses — never a bespoke weaker pipeline).
 *
 *   Run: bun tests/ci/terms-pageerror.test.mjs
 */
import net from "node:net";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dir, "..", "..");
const read = (p) => fs.readFileSync(path.join(repo, p), "utf8");

let failures = 0;
let skipped = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};
const skip = (name) => {
  console.log(`⊘ SKIP ${name}`);
  skipped++;
};

/* ---------- phase 0 — structure: the trap is gone ---------- */

const termsSrc = fs.existsSync(path.join(repo, "src/lib/terms.ts")) ? read("src/lib/terms.ts") : "";
expect("src/lib/terms.ts exists (the server-safe constants module)", termsSrc.length > 0);
/* a REAL directive — line-anchored, so prose in comments cannot satisfy it */
const hasClientDirective = (src) => /^\s*["']use client["']\s*;?/m.test(src);
expect("src/lib/terms.ts carries NO \"use client\" directive", !hasClientDirective(termsSrc));
expect('src/lib/terms.ts exports TERMS_VERSION = "beta-1"', /export const TERMS_VERSION = "beta-1"/.test(termsSrc));
expect("src/lib/terms.ts exports TERMS_HASH", /export const TERMS_HASH = /.test(termsSrc));

const bannerSrc = read("src/components/platform/terms-banner.tsx");
expect("the banner no longer EXPORTS the constants (no client-module re-export trap)", !/export const TERMS_(VERSION|HASH)/.test(bannerSrc));
expect("the banner imports them from @/lib/terms", /import \{ TERMS_VERSION, TERMS_HASH \} from "@\/lib\/terms"/.test(bannerSrc));

const layoutSrc = read("src/app/[locale]/layout.tsx");
expect("the layout imports the constants from @/lib/terms (server-safe)", /import \{ TERMS_VERSION, TERMS_HASH \} from "@\/lib\/terms"/.test(layoutSrc));

/* ---------- build (reuse unless src/ is newer than the stamp) ---------- */

const standalone = path.join(repo, ".next", "standalone", "server.js");
const stamp = path.join(repo, ".next", "BUILD_ID");
const buildId = fs.existsSync(stamp) ? fs.statSync(stamp).mtimeMs : 0;
let srcNewest = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else srcNewest = Math.max(srcNewest, fs.statSync(p).mtimeMs);
  }
};
walk(path.join(repo, "src"));
const needsBuild = !fs.existsSync(standalone) || srcNewest > buildId;
if (needsBuild) {
  console.log("… building (standalone missing or stale — src/ newer than BUILD_ID)");
  const b = spawnSync("bun", ["run", "build"], { cwd: repo, encoding: "utf8", timeout: 600_000 });
  if (b.status !== 0 || !fs.existsSync(standalone)) {
    console.log("✗ the production build failed — cannot serve pages for the law");
    console.log((b.stdout || "").split("\n").slice(-25).join("\n"));
    console.log((b.stderr || "").split("\n").slice(-25).join("\n"));
    process.exit(1);
  }
} else {
  console.log("… reusing the current standalone build");
}

/* ---------- phase 1 — server truth over real HTTP ---------- */

const freePort = await new Promise((res) => {
  const s = net.createServer();
  s.listen(0, "127.0.0.1", () => {
    const p = s.address().port;
    s.close(() => res(p));
  });
});
const serverLogs = [];
const server = spawn("bun", [standalone], {
  cwd: path.dirname(standalone),
  env: { ...process.env, PORT: String(freePort), HOSTNAME: "127.0.0.1", NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1" },
  stdio: ["ignore", "pipe", "pipe"],
});
server.stdout.on("data", (d) => serverLogs.push(String(d)));
server.stderr.on("data", (d) => serverLogs.push(String(d)));
const base = `http://127.0.0.1:${freePort}`;

let up = false;
for (let i = 0; i < 120 && !up; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try {
    const h = await fetch(`${base}/ar`, { signal: AbortSignal.timeout(4000) });
    if (h.status === 200) up = true;
  } catch {}
}
try {
  expect("the standalone production server is up", up);
  if (!up) {
    console.log("SERVER LOG TAIL:", serverLogs.join("").split("\n").slice(-20).join("\n"));
  } else {
    /* the routes are /[locale]/[course]/[concept] (src/app/[locale]/[course]/[concept])
     * — the dns concept page the ORDERS 17:25 spec names (its /learn/ spelling
     * does not exist in the router; /en/networking/dns is the live URL). */
    const routes = ["/ar", "/en", "/en/networking/dns", "/ar/networking/dns"];
    for (const route of routes) {
      const res = await fetch(base + route, { signal: AbortSignal.timeout(20_000) });
      const html = await res.text();
      expect(`${route}: HTTP 200`, res.status === 200);
      expect(`${route}: the pre-paint terms check interpolates the LITERAL "beta-1"`, html.includes('terms.version === "beta-1"'));
      expect(`${route}: NO client-reference poison in the served HTML`, !html.includes("Attempted to call TERMS_VERSION"));
      expect(`${route}: the terms-accepted bootstrap path is present`, html.includes("data-terms-accepted"));
    }
  }

  /* ---------- phase 2 — browser truth (Playwright, chromium) ---------- */

  if (up) {
    let chromium = null;
    try {
      ({ chromium } = await import("playwright"));
    } catch {
      chromium = null;
    }
    if (!chromium) {
      skip("playwright not importable in this environment");
    } else {
      let browser = null;
      try {
        browser = await chromium.launch({ timeout: 30_000 });
      } catch (e) {
        browser = null;
        console.log(`⊘ chromium not launchable here (${String(e).split("\n")[0].slice(0, 140)}) — browser phase skipped, environment not code`);
        skipped++;
      }
      if (browser) {
        const acceptedRecord = JSON.stringify({
          version: "beta-1",
          hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
          acceptedAt: new Date().toISOString(),
        });
        for (const route of ["/ar", "/en"]) {
          for (const withAcceptance of [true, false]) {
            const context = await browser.newContext();
            if (withAcceptance) {
              await context.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(acceptedRecord)}); } catch (e) {}`);
            }
            const page = await context.newPage();
            const errors = [];
            page.on("pageerror", (e) => errors.push(String(e)));
            await page.goto(base + route, { waitUntil: "load", timeout: 45_000 });
            await page.waitForTimeout(1200);
            expect(`${route}${withAcceptance ? " (accepted)" : " (fresh)"}: ZERO pageerror`, errors.length === 0);
            if (errors.length) console.log("   pageerrors:", errors.slice(0, 3).join(" | ").slice(0, 400));
            const accepted = await page.evaluate(() => document.documentElement.getAttribute("data-terms-accepted"));
            if (withAcceptance) {
              expect(`${route}: a stored acceptance sets html[data-terms-accepted] pre-paint`, accepted === "1");
            } else {
              const bannerCount = await page.evaluate(() => document.querySelectorAll("body [class*='terms'], body [data-terms]").length);
              expect(`${route}: fresh visit renders the terms banner (acceptance flow intact)`, bannerCount >= 1);
            }
            await context.close();
          }
        }
        await browser.close();
      }
    }
  }
} finally {
  server.kill("SIGTERM");
  await new Promise((r) => setTimeout(r, 300));
  try {
    server.kill("SIGKILL");
  } catch {}
}

/* ---------- verdict ---------- */

const label = `terms pageerror law: ${failures === 0 ? "PASS" : `${failures} FAILURES`}${skipped ? ` (${skipped} env-skip)` : ""}`;
console.log(label);
process.exit(failures === 0 ? 0 : 1);
