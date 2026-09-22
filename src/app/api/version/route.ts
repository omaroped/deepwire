import { NextResponse } from "next/server";
import { resolveFlags } from "@/lib/flags";
import fs from "node:fs";
import path from "node:path";

/* S267 — /api/version: the build identity, one JSON.
 * Shown in About (S258 wiring) and attached to every feedback record
 * (the widget fetches it once per session). A learner report that says
 * "the tutor was broken" with a SHA is a report; without one it is a mood. */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  let sha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "unknown";
  try {
    sha = fs.readFileSync(path.join(process.cwd(), "BUILD_SHA"), "utf8").trim() || sha;
  } catch { /* keep the env fallback */ }

  let sw = "unknown";
  try {
    const swSrc = fs.readFileSync(path.join(process.cwd(), "public", "sw.js"), "utf8");
    sw = swSrc.match(/const VERSION = "([^"]+)"/)?.[1] ?? "unknown";
  } catch { /* keep unknown */ }

  return NextResponse.json(
    {
      version: "0.9.1",
      sha,
      sw,
      flags: resolveFlags(),
      ts: new Date().toISOString(),
    },
    { headers: { "cache-control": "no-store" } }
  );
}
