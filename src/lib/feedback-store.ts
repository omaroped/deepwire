/* ============================================================
   P2 (PRODUCT.md §3 N3, §7): the ONE pluggable storage seam for
   /api/feedback. The route validates + shapes a record, then
   hands it to `storeFeedback`. The default sink is today's
   structured console line (the beta sink) — swap the sink (NOT
   the route) when Omar picks GitHub issues or KV (PRODUCT.md §7).
   No personal data beyond what the widget already sends.
   ============================================================ */

export interface FeedbackRecord {
  type: string;
  id: string;
  category: string;
  message: string;
  lang: string;
  theme: string;
  context: Record<string, unknown>;
  clientTs: string | null;
  serverTs: string;
}

export type FeedbackSink = (record: FeedbackRecord) => void | Promise<void>;

/** The beta default: one structured JSON line with the [api/feedback]
 *  prefix convention (log scrapers key on it). */
export const consoleSink: FeedbackSink = (record) => {
  console.info(`[api/feedback] ${JSON.stringify(record)}`);
};

let sink: FeedbackSink = consoleSink;

/** Swap the storage implementation (GitHub issues / KV) — route untouched. */
export function setFeedbackSink(next: FeedbackSink): void {
  sink = next;
}

export function getFeedbackSink(): FeedbackSink {
  return sink;
}

/* ============================================================
   P2b (PRODUCT.md §7, ORDERS 16:47/16:51): the Upstash Redis sink.
   Omar connected the Free store (Vercel → Storage, all envs); Vercel
   injects KV_REST_API_URL / KV_REST_API_TOKEN (the UPSTASH_REDIS_REST_*
   pair is accepted too). Creds come ONLY from env — never hardcoded,
   logged or committed. With no env the sink is null and the console
   beta default keeps serving (dev + previews stay working).
   ============================================================ */
import { Redis } from "@upstash/redis";

export interface SinkEnv {
  KV_REST_API_URL?: string;
  KV_REST_API_TOKEN?: string;
  UPSTASH_REDIS_REST_URL?: string;
  UPSTASH_REDIS_REST_TOKEN?: string;
}

/** Build the Upstash sink from the env pair Vercel injects — either name
 *  pair is accepted. Returns null with no creds (caller keeps consoleSink). */
export function upstashSinkFromEnv(env: SinkEnv = process.env as SinkEnv): FeedbackSink | null {
  const url = env.KV_REST_API_URL ?? env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN ?? env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const redis = new Redis({ url, token });
  /* one list fb:v1, LPUSH the exact record JSON ( newest first ) */
  return async (record) => {
    await redis.lpush("fb:v1", JSON.stringify(record));
  };
}

/* sink selection at module init: env-configured Upstash when creds exist,
   else the console beta default. The route stays untouched (it calls
   storeFeedback only). */
const configured = upstashSinkFromEnv();
if (configured) sink = configured;

/** The single storage seam. Throws on sink failure so the route can
 *  fail closed (500) instead of silently dropping a learner message. */
export async function storeFeedback(record: FeedbackRecord): Promise<void> {
  await sink(record);
}
