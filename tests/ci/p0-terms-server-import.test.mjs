/*
 * P0 law (w4, ORDERS 2026-10-25 17:25 — L24): the director verified LIVE
 * that every production page served
 *   terms.version === "function(){throw Error("Attempted to call
 *   TERMS_VERSION() from the server…"
 * and threw a SyntaxError on load. Root cause: TERMS_VERSION/TERMS_HASH
 * lived in terms-banner.tsx (a "use client" module); the [locale] layout
 * (server component) read them through the client boundary and got the
 * client-reference STUBS, so the pre-paint bootstrap script was garbage.
 *
 * This law pins BOTH layers:
 *   A. structure — the constants live in src/lib/terms.ts (no directive),
 *      imported by the banner AND the layout; the banner no longer
 *      exports them through the client boundary.
 *   B. behavior — a production build served on :3107 and loaded in
 *      Playwright: /ar and /en/networking/dns throw ZERO pageerror, the
 *      served HTML carries no stub text, and html[data-terms-accepted]
 *      is set exactly when a stored acceptance exists.
 * The build is refreshed when any terms-touching source is newer than
 * the standalone server (honest, not stale); skip only with P0_SKIP_BUILD=1.
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
let failures = 0;
const expect = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

/* ---------- A. structure ---------- */
const termsSrc = readFileSync(resolve(root, "src/lib/terms.ts"), "utf8");
expect("src/lib/terms.ts exists with no directive", !/^\s*["']use (client|server)["']/m.test(termsSrc));
expect("src/lib/terms.ts exports TERMS_VERSION as a string", /export const TERMS_VERSION = "[^"]+"/.test(termsSrc));
expect("src/lib/terms.ts exports TERMS_HASH as a string", /export const TERMS_HASH = "[^"]+"/.test(termsSrc));

const bannerSrc = readFileSync(resolve(root, "src/components/platform/terms-banner.tsx"), "utf8");
expect(
  "terms-banner no longer exports TERMS_VERSION/TERMS_HASH through the client boundary",
  !/export const TERMS_(VERSION|HASH)/.test(bannerSrc) && bannerSrc.includes('"@/lib/terms"'),
);
const layoutSrc = readFileSync(resolve(root, "src/app/[locale]/layout.tsx"), "utf8");
expect(
  "the layout imports TERMS_* from @/lib/terms, not from the client banner",
  layoutSrc.includes('"@/lib/terms"') && !/import\s*\{[^}]*TERMS_[A-Z]+[^}]*\}\s*from\s*"@\/components\/platform\/terms-banner"/.test(layoutSrc),
);

/* ---------- B. behavior: build → serve → playwright ---------- */
const standalone = resolve(root, ".next/standalone/server.js");
const sources = ["src/lib/terms.ts", "src/app/[locale]/layout.tsx", "src/components/platform/terms-banner.tsx"]
  .map((p) => resolve(root, p));
const stale = existsSync(standalone)
  ? sources.some((p) => statSync(p).mtimeMs > statSync(standalone).mtimeMs)
  : true;

if (!existsSync(standalone) || (stale && process.env.P0_SKIP_BUILD !== "1")) {
  console.log("p0: building the production bundle (standalone missing or stale)…");
  const build = spawnSync("bun", ["run", "build"], { cwd: root, encoding: "utf8", timeout: 15 * 60 * 1000 });
  if (build.status !== 0) {
    console.log((build.stdout ?? "").split("\n").slice(-15).join("\n"));
    console.log((build.stderr ?? "").split("\n").slice(-15).join("\n"));
  }
  expect("production build succeeds", build.status === 0 && existsSync(standalone));
} else {
  console.log("p0: standalone bundle is fresh — reusing it");
}

if (existsSync(standalone)) {
  const { chromium } = await import("playwright");
  const PORT = 3107;
  const BASE = `http://127.0.0.1:${PORT}`;
  /* bun serves the standalone build (the repo's own start script uses bun) */
  const proc = spawn("bun", [standalone], {
    cwd: root,
    env: { ...process.env, NODE_ENV: "production", PORT: String(PORT), HOSTNAME: "127.0.0.1" },
    stdio: "ignore",
  });

  const waitUp = async () => {
    for (let i = 0; i < 120; i++) {
      try {
        const r = await fetch(`${BASE}/ar`);
        if (r.ok) return true;
      } catch {}
      await new Promise((r) => setTimeout(r, 500));
    }
    return false;
  };

  const readTerms = () => ({
    version: termsSrc.match(/TERMS_VERSION = "([^"]+)"/)[1],
    hash: termsSrc.match(/TERMS_HASH = "([^"]+)"/)[1],
    acceptedAt: new Date().toISOString(),
  });

  try {
    const up = await waitUp();
    expect("standalone server answers on :3107", up);

    if (up) {
      const browser = await chromium.launch();
      try {
        /* 1. /ar clean load, no stored acceptance */
        let pageErrors = [];
        let ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
        let page = await ctx.newPage();
        page.on("pageerror", (e) => pageErrors.push(String(e)));
        let res = await page.goto(`${BASE}/ar`, { waitUntil: "load", timeout: 60_000 });
        expect("/ar serves 200", Boolean(res?.ok()), String(res?.status()));
        expect("/ar throws ZERO pageerror", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 120));
        const html = await res.text();
        expect("served HTML carries no client-stub text", !html.includes("Attempted to call") && !html.includes('terms.version === "function'));
        const accepted = await page.evaluate(() => document.documentElement.getAttribute("data-terms-accepted"));
        expect("no stored acceptance → data-terms-accepted absent", accepted === null, String(accepted));
        await ctx.close();

        /* 2. /en/networking/dns clean load (the order's route, real path shape /{locale}/{course}/{concept}) */
        pageErrors = [];
        ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
        page = await ctx.newPage();
        page.on("pageerror", (e) => pageErrors.push(String(e)));
        res = await page.goto(`${BASE}/en/networking/dns`, { waitUntil: "load", timeout: 60_000 });
        expect("/en/networking/dns serves 200", Boolean(res?.ok()), String(res?.status()));
        expect("/en/networking/dns throws ZERO pageerror", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 120));
        await ctx.close();

        /* 3. stored acceptance → pre-paint hide check fires */
        ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
        await ctx.addInitScript((record) => {
          window.localStorage.setItem("deepwire-terms-v1", JSON.stringify(record));
        }, readTerms());
        page = await ctx.newPage();
        pageErrors = [];
        page.on("pageerror", (e) => pageErrors.push(String(e)));
        await page.goto(`${BASE}/ar`, { waitUntil: "load", timeout: 60_000 });
        const accepted2 = await page.evaluate(() => document.documentElement.getAttribute("data-terms-accepted"));
        expect("stored acceptance → html[data-terms-accepted] set pre-paint", accepted2 === "1" && pageErrors.length === 0, String(accepted2));
        await ctx.close();
      } finally {
        await browser.close();
      }
    }
  } finally {
    proc.kill("SIGTERM");
  }
}

console.log(failures === 0 ? "p0-terms-server-import: PASS" : `p0-terms-server-import: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
