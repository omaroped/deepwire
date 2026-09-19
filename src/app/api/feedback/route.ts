import { NextResponse } from "next/server";

/* ============================================================
   M95 — /api/feedback : beta feedback sink.
   Validates + console.logs a structured record (the beta ships
   with server logs as the sink — swap in a database/table by
   replacing ONLY the persist() function below).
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
  let body: FeedbackBody;
  try {
    body = (await req.json()) as FeedbackBody;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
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

  /* ---- beta sink: structured console log (swap for a DB here) ---- */
  console.log(`[feedback] ${JSON.stringify(record)}`);

  return NextResponse.json({ ok: true, id: record.id });
}
