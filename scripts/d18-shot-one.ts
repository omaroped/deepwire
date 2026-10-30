#!/usr/bin/env bun
/* quick after-shot for one concept viewport (D18 round 2) — NO assertions */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
const [course, id, w, h, out] = process.argv.slice(2);
const server = await ensureStandaloneServer();
const browser = await launchChromium();
if (!browser) { console.error("no chromium"); process.exit(1); }
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, isMobile: true, hasTouch: true });
const p = await ctx.newPage();
await p.goto(`${server.base}/ar/${course}/${id}`, { waitUntil: "load", timeout: 45000 });
await p.waitForSelector("svg.dw-stage-svg, [role=dialog]", { timeout: 20000 }).catch(() => {});
await p.waitForTimeout(3200);
await p.screenshot({ path: out });
console.log("shot:", out);
await browser.close(); await server.stop();
