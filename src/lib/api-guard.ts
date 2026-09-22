import { NextResponse } from "next/server";

/* ============================================================
   S226/S227/S228 — the API defense module (single-instance tier).

   HONEST SCOPE (S274): the sliding window is IN-MEMORY — correct for
   one function instance; the distributed store (Upstash) is a
   provisioning step (WAITING-HUMAN) that swaps ONE function
   (`hit()`), not a redesign. Until then the limit is per-instance
   (weaker than per-global, still a spend brake).

   · hit(key, window, cap) — sliding-window counter, no deps.
   · spendGuard() — the daily LLM token budget: over budget ⇒ the
     route answers with the deterministic fallback instead of the
     provider. The counter lives in memory too; a real counter
     persists via the same S274 store.
   · assertJsonBody(req, maxBytes) — size cap BEFORE parsing (S228).
   ============================================================ */

type Window = { hits: number[]; };

const windows = new Map<string, Window>();
const UNBOUNDED_KEYS = 10_000; // memory bound: prune beyond this

export function hit(key: string, windowMs: number, cap: number): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (windows.size > UNBOUNDED_KEYS) {
    // cheap sweep: drop empty/stale windows
    for (const [k, w] of windows) {
      w.hits = w.hits.filter((t) => now - t < windowMs);
      if (w.hits.length === 0) windows.delete(k);
    }
  }
  const w = windows.get(key) ?? { hits: [] };
  w.hits = w.hits.filter((t) => now - t < windowMs);
  if (w.hits.length >= cap) {
    windows.set(key, w);
    const oldest = w.hits[0] ?? now;
    return { ok: false, retryAfterSec: Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000)) };
  }
  w.hits.push(now);
  windows.set(key, w);
  return { ok: true, retryAfterSec: 0 };
}

/* ---------- S227: the spend guard ---------- */

const DAY_MS = 24 * 60 * 60 * 1000;
const dailyBudget = { dayStart: Date.now(), tokens: 0 };
/* DEFAULT BUDGET: 400k tokens/day ≈ a hard ceiling a leaked key on an
   open URL cannot blow past. Tune down in production env. */
const DAILY_TOKEN_CAP = Number(process.env.TUTOR_DAILY_TOKEN_CAP ?? 400_000);

export function recordSpend(tokens: number): void {
  const now = Date.now();
  if (now - dailyBudget.dayStart >= DAY_MS) {
    dailyBudget.dayStart = now;
    dailyBudget.tokens = 0;
  }
  dailyBudget.tokens += Math.max(0, tokens);
}

export function overBudget(): boolean {
  if (Date.now() - dailyBudget.dayStart >= DAY_MS) return false; // new day, counter resets lazily
  return dailyBudget.tokens >= DAILY_TOKEN_CAP;
}

/* ---------- S228: input hardening ---------- */

export async function assertJsonBody<T>(
  req: Request,
  maxBytes: number,
  validate: (body: unknown) => { ok: true; value: T } | { ok: false; error: string }
): Promise<{ ok: true; value: T; respond: null } | { ok: false; value: null; respond: Response }> {
  const declared = req.headers.get("content-length");
  if (declared && Number(declared) > maxBytes) {
    return { ok: false, value: null, respond: new Response(null, { status: 413 }) };
  }
  const raw = await req.text();
  if (raw.length > maxBytes) {
    return { ok: false, value: null, respond: new Response(null, { status: 413 }) };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, value: null, respond: NextResponse.json({ error: "invalid JSON" }, { status: 400 }) };
  }
  const v = validate(parsed);
  if (!v.ok) {
    return { ok: false, value: null, respond: NextResponse.json({ error: v.error }, { status: 400 }) };
  }
  return { ok: true, value: v.value, respond: null };
}

/* ---------- S244: the one structured-log shape ----------
 * Every server surface logs ONE JSON shape: { kind, route, status, ms, …ctx }.
 * Grep-able, drain-ready (S275), and the dashboards (S246) read the same shape.
 */
export function logEvent(fields: {
  kind: string;
  route: string;
  status: number;
  ms?: number;
  provider?: string;
  fallback?: boolean;
  extra?: Record<string, unknown>;
}): void {
  console.log(
    JSON.stringify({
      t: new Date().toISOString(),
      kind: fields.kind,
      route: fields.route,
      status: fields.status,
      ms: fields.ms ?? null,
      provider: fields.provider ?? null,
      fallback: fields.fallback ?? null,
      ...(fields.extra ?? {}),
    })
  );
}
