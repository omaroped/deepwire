/*
 * Shared standalone-server harness for the behaviour laws that need a
 * REAL production page over HTTP (terms-pageerror, lang-toggle).
 *
 * Build policy: reuses .next/standalone unless a file under src/ is
 * newer than the build stamp (then rebuilds once, the same `bun run
 * build` the deploy uses — never a bespoke weaker pipeline).
 * Spawn: bun .next/standalone/server.js on a free loopback port, the
 * same shape the repo `start` script runs.
 */
import net from "node:net";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

export async function ensureStandaloneServer(repo = path.resolve(import.meta.dirname, "..", "..")) {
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

  const freePort = await new Promise((res) => {
    const s = net.createServer();
    s.listen(0, "127.0.0.1", () => {
      const p = s.address().port;
      s.close(() => res(p));
    });
  });
  const logs = [];
  const server = spawn("bun", [standalone], {
    cwd: path.dirname(standalone),
    env: { ...process.env, PORT: String(freePort), HOSTNAME: "127.0.0.1", NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  server.stdout.on("data", (d) => logs.push(String(d)));
  server.stderr.on("data", (d) => logs.push(String(d)));
  const base = `http://127.0.0.1:${freePort}`;

  let up = false;
  for (let i = 0; i < 120 && !up; i++) {
    await new Promise((r) => setTimeout(r, 500));
    try {
      const h = await fetch(`${base}/ar`, { signal: AbortSignal.timeout(4000) });
      if (h.status === 200) up = true;
    } catch {}
  }

  return {
    base,
    up,
    logs,
    async stop() {
      server.kill("SIGTERM");
      await new Promise((r) => setTimeout(r, 300));
      try {
        server.kill("SIGKILL");
      } catch {}
    },
  };
}

export async function launchChromium() {
  let chromium = null;
  try {
    ({ chromium } = await import("playwright"));
  } catch {
    return null;
  }
  try {
    return await chromium.launch({ timeout: 30_000 });
  } catch (e) {
    /* environment fallback (the shooter scripts' DW_CHROME convention):
       the default driver/browser pair may not exist in a sandbox — retry
       ONCE with the explicit executable before declaring the browser
       phase unavailable. Never changes a verdict: still fail-closed. */
    const exe = process.env.DW_CHROME;
    if (exe) {
      try {
        return await chromium.launch({ timeout: 30_000, executablePath: exe });
      } catch (e2) {
        console.log(`⊘ DW_CHROME launch failed too (${String(e2).split("\n")[0].slice(0, 140)})`);
      }
    }
    console.log(`⊘ chromium not launchable here (${String(e).split("\n")[0].slice(0, 140)}) — browser phase skipped, environment not code`);
    return null;
  }
}
