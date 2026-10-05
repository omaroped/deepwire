import { NextResponse } from "next/server";
import { hit } from "@/lib/api-guard";

/* ============================================================
   /api/feedback: beta feedback sink.
   Validates + logs a structured record (the beta ships with server logs as the sink — swap in a database/table by replacing ONLY the console.info call below).
   ============================================================ */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CATEGORIES = ["animation", "overlap", "translation", "content", "praise", "other"] as const;
type Category = (typeof CATEGORIES)[number];

const MAX_MESSAGE = 2000;

interface FeedbackBody {
  category?: unknown;
  message?: unknown;
  lang?: unknown;
  theme?: unknown;
  context?: unknown;
  clientTs?: unknown;
}

function isCategory(v: unknown): v is Category {
  return typeof v === "string" && (CATEGORIES as readonly string[]).includes(v);
}

function cleanStr(v: unknown, max: number): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export async function POST(req: Request) {
  /* Hardening: rate limit, size cap BEFORE parse, honeypot, dedupe,
     no full IP in the record (the IP exists only in the platform logs). */
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = hit(`feedback:${ip}`, 10 * 60 * 1000, 8); // 8 / 10 min / instance
  if (!rl.ok) {
    return NextResponse.json({ ok: false, error: "rate-limited" }, { status: 429, headers: { "retry-after": String(rl.retryAfterSec) } });
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return NextResponse.json({ ok: false, error: "unreadable" }, { status: 400 });
  }
  if (raw.length > 16 * 1024) {
    return NextResponse.json({ ok: false, error: "too-large" }, { status: 413 });
  }

  let body: FeedbackBody;
  try {
    body = JSON.parse(raw) as FeedbackBody;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }

  /* honeypot: real widgets never fill `company`; bots do. Silently accept
     and DROP (a 200 tells the bot it worked; the record never exists). */
  if (typeof (body as Record<string, unknown>).company === "string") {
    return NextResponse.json({ ok: true, id: "fb-dropped" });
  }

  /* dedupe: identical (category+message+concept) inside 10 min = duplicate send */
  const dedupeKey = `${body.category}|${typeof body.message === "string" ? body.message.slice(0, 64) : ""}|`;
  const rl2 = hit(`dedupe:${dedupeKey}:${ip}`, 10 * 60 * 1000, 1);
  if (!rl2.ok) {
    return NextResponse.json({ ok: true, id: "fb-duplicate" });
  }

  if (!isCategory(body.category)) {
    return NextResponse.json({ ok: false, error: "invalid-category" }, { status: 400 });
  }

  const message = cleanStr(body.message, MAX_MESSAGE);
  const lang = body.lang === "en" ? "en" : "ar";
  const theme = body.theme === "terminal" ? "terminal" : "paper";

  /* context is pass-through but bounded — a beta widget, not an open proxy */
  const ctx = (body.context && typeof body.context === "object" ? body.context : {}) as Record<string, unknown>;
  const context = {
    conceptId: cleanStr(ctx.conceptId, 64) || null,
    step: typeof ctx.step === "number" ? Math.max(0, Math.min(99, Math.round(ctx.step))) : null,
    mode: ctx.mode === "loop" ? "loop" : ctx.mode === "guided" ? "guided" : null,
    surface: cleanStr(ctx.surface, 16) || "landing",
    viewport: cleanStr(ctx.viewport, 24) || null,
    url: cleanStr(ctx.url, 300) || null,
    userAgent: cleanStr(ctx.userAgent, 300) || null,
  };

  const record = {
    type: "beta-feedback",
    id: `fb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    category: body.category,
    message,
    lang,
    theme,
    context,
    clientTs: cleanStr(body.clientTs, 40) || null,
    serverTs: new Date().toISOString(),
  };

  /* ---- beta sink: structured JSON with the [api/*] prefix convention (swap for a DB by replacing ONLY this call) ---- */
  console.info(`[api/feedback] ${JSON.stringify(record)}`);

  return NextResponse.json({ ok: true, id: record.id });
}
