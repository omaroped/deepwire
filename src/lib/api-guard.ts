/* ============================================================
   The API defense module (single-instance tier).

   HONEST SCOPE: the sliding window is IN-MEMORY — correct for
   one function instance; the distributed store (Upstash) is a
   provisioning step (WAITING-HUMAN) that swaps ONE function
   (`hit()`), not a redesign. Until then the limit is per-instance
   (weaker than per-global, still a spend brake).

   · hit(key, window, cap) — sliding-window counter, no deps.
   · spendGuard() — the daily LLM token budget: over budget ⇒ the
     route answers with the deterministic fallback instead of the
     provider. The counter lives in memory too; a real counter
     persists via the same store.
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

/* ---------- The spend guard ---------- */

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
