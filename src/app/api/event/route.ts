import { NextResponse } from "next/server";
import { hit } from "@/lib/api-guard";
import { recordConceptComplete } from "@/lib/event-store";
import { GENERATED_CONCEPT_IDS } from "@/generated/manifest";

/* ============================================================
   /api/event (P2b, ORDERS 16:47): the ONE accepted event is
   concept_complete { conceptId, firstTry, score, lang }.
   Vercel Hobby drops custom analytics events, so the overlay
   also posts here; the counter lives in Upstash (ev:v1:*).
   Hardened like /api/feedback: rate limit first, strict shape
   (unknown ids and extra fields are 400s), bounded numbers,
   no IP or personal data stored (the IP exists only in the
   platform logs and the in-memory rate-limit key).
   ============================================================ */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KNOWN_IDS: ReadonlySet<string> = new Set(GENERATED_CONCEPT_IDS);

interface EventBody {
  conceptId?: unknown;
  firstTry?: unknown;
  score?: unknown;
  lang?: unknown;
}

/** Exact-shape validation: the four keys, nothing else (a tracker
 *  is not an open proxy). Returns the typed body or null. */
function validate(body: Record<string, unknown>): {
  conceptId: string;
  firstTry: boolean;
  score: number;
  lang: "ar" | "en";
} | null {
  const allowed = new Set(["conceptId", "firstTry", "score", "lang"]);
  for (const k of Object.keys(body)) if (!allowed.has(k)) return null;

  const conceptId = body.conceptId;
  if (typeof conceptId !== "string" || conceptId.length === 0 || conceptId.length > 64) return null;
  if (!KNOWN_IDS.has(conceptId)) return null;

  const firstTry = body.firstTry;
  if (typeof firstTry !== "boolean") return null;

  const score = body.score;
  if (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 1) return null;

  const lang = body.lang;
  if (lang !== "ar" && lang !== "en") return null;

  return { conceptId, firstTry, score, lang };
}

export async function POST(req: Request) {
  /* same hardening shape as /api/feedback: limit BEFORE parse.
     10 completions / 10 min / IP / instance — a spend brake, not a
     limit on honest learners (a concept takes minutes). */
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = hit(`event:${ip}`, 10 * 60 * 1000, 10);
  if (!rl.ok) {
    return NextResponse.json({ ok: false, error: "rate-limited" }, { status: 429, headers: { "retry-after": String(rl.retryAfterSec) } });
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return NextResponse.json({ ok: false, error: "unreadable" }, { status: 400 });
  }
  if (raw.length > 1024) {
    return NextResponse.json({ ok: false, error: "too-large" }, { status: 413 });
  }

  let body: EventBody & Record<string, unknown>;
  try {
    body = JSON.parse(raw) as EventBody & Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }

  const parsed = validate(body);
  if (!parsed) {
    return NextResponse.json({ ok: false, error: "invalid-event" }, { status: 400 });
  }

  /* the ONE accepted event; storage is aggregate counters only */
  let stored: boolean;
  try {
    stored = await recordConceptComplete(parsed.conceptId, parsed.firstTry);
    if (!stored) {
      /* no-op fallback (no env): dev + previews keep working, the
         console line carries the same aggregate fields — never an IP */
      console.info(`[api/event] concept_complete ${parsed.conceptId} firstTry=${parsed.firstTry} score=${parsed.score} lang=${parsed.lang}`);
    }
  } catch {
    return NextResponse.json({ ok: false, error: "store-failed" }, { status: 500 });
  }

  /* honest response: stored=false says the counter ran as a no-op */
  return NextResponse.json({ ok: true, stored });
}
