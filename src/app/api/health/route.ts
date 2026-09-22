import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

/* S245 — /api/health: the liveness + version probe.
 * External monitors (S247) poll it; the response carries the build SHA,
 * the SW version string, and provider reachability CACHED from the last
 * real tutor call (the health probe itself NEVER wakes the paid provider —
 * a monitor you can be billed by is a monitor you learn to disable). */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

let lastProviderCheck: { ok: boolean; at: string } | null = null;

export async function GET(): Promise<Response> {
  let sha = "unknown";
  try {
    sha = fs.readFileSync(path.join(process.cwd(), "BUILD_SHA"), "utf8").trim();
  } catch {
    sha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "unknown";
  }

  /* SW version: read from the built sw.js header line (VERSION constant) */
  let sw = "unknown";
  try {
    const swSrc = fs.readFileSync(path.join(process.cwd(), "public", "sw.js"), "utf8");
    sw = swSrc.match(/const VERSION = "([^"]+)"/)?.[1] ?? "unknown";
  } catch {
    sw = "unknown";
  }

  const body = {
    ok: true,
    sha,
    sw,
    provider: lastProviderCheck,
    ts: new Date().toISOString(),
  };
  return NextResponse.json(body, { headers: { "cache-control": "no-store" } });
}

/* the tutor route updates reachability through here (in-process registry) */
export function recordProviderReachability(ok: boolean): void {
  lastProviderCheck = { ok, at: new Date().toISOString() };
}
