import { NextResponse } from "next/server";

/* The disciplined CSP report sink.
 *
 * Browsers POST violation reports here when the policy (Report-Only now, enforced later) fires. The sink is deliberately BORING:
 *   · same basic shape-validation as /api/feedback (a public endpoint is an attack surface even when it only "logs")
 *   · size caps BEFORE parsing (body ≤ 8 KB — a report is small)
 *   · bounded fields only: the 8 fields that matter, everything else dropped
 *   · no PII: the report contains the blocked URI and the policy — never
 *     cookies, never user data
 *   · respond 204 with NO body (report-uri semantics; browsers retry on 500)
 *
 * When enforcement flips, this sink is how the week of Report-Only
 * becomes a triage table instead of a chat screenshot.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8 * 1024;

type CspReport = {
  "document-uri"?: unknown;
  "violated-directive"?: unknown;
  "effective-directive"?: unknown;
  "original-policy"?: unknown;
  "blocked-uri"?: unknown;
  "status-code"?: unknown;
  "source-file"?: unknown;
  "line-number"?: unknown;
};

function clip(v: unknown, n: number): string | null {
  if (typeof v !== "string") return null;
  return v.slice(0, n);
}

export async function POST(req: Request): Promise<Response> {
  const declared = req.headers.get("content-length");
  if (declared && Number(declared) > MAX_BODY_BYTES) {
    return new Response(null, { status: 413 });
  }
  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return new Response(null, { status: 400 });
  }
  if (raw.length > MAX_BODY_BYTES) return new Response(null, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 204 }); // garbage report: drop silently, never 5xx (retry storm)
  }

  /* browsers emit {"csp-report":{…}}; tolerate a wrapped array form too */
  const inner = (body as { "csp-report"?: CspReport | CspReport[] })?.["csp-report"];
  const report: CspReport | undefined = Array.isArray(inner) ? inner[0] : inner;

  if (!report) return new Response(null, { status: 204 });

  const record = {
    t: new Date().toISOString(),
    directive: clip(report["effective-directive"] ?? report["violated-directive"], 64),
    blocked: clip(report["blocked-uri"], 256),
    document: clip(report["document-uri"], 256),
    source: clip(report["source-file"], 256),
    line: typeof report["line-number"] === "number" ? report["line-number"] : null,
    statusCode: typeof report["status-code"] === "number" ? report["status-code"] : null,
    policy: clip(report["original-policy"], 512),
  };
  console.info(JSON.stringify({ kind: "csp-report", route: "/api/csp-report", ...record }));
  return new Response(null, { status: 204 });
}
