/* ============================================================
   P2b (PRODUCT.md §3 N1/N2, ORDERS 16:47): the durable counter
   behind POST /api/event. Vercel Hobby has no custom events, so
   concept_complete lands in the Upstash Redis Omar connected:

     HINCRBY ev:v1:complete <conceptId> 1        — every completion
     HINCRBY ev:v1:firsttry:pass 1               — passed on 1st attempt
     HINCRBY ev:v1:firsttry:fail 1               — passed on a retake

   Creds ONLY from env (either pair Vercel injects). No env → null
   and the caller runs the no-op fallback (console line, still 200)
   so dev and previews keep working. Counters are aggregate keys —
   no IP, no personal data, nothing per-learner.
   ============================================================ */
import { Redis } from "@upstash/redis";

export interface EventEnv {
  KV_REST_API_URL?: string;
  KV_REST_API_TOKEN?: string;
  UPSTASH_REDIS_REST_URL?: string;
  UPSTASH_REDIS_REST_TOKEN?: string;
}

/** Redis client from the injected env pair, or null with no creds.
 *  Read per call: env is static per instance, and tests can set it. */
export function eventRedisFromEnv(env: EventEnv = process.env as EventEnv): Redis | null {
  const url = env.KV_REST_API_URL ?? env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN ?? env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

/** Write the completion counters. Returns false when no env is set
 *  (no-op fallback) and throws on store failure (route fails closed). */
export async function recordConceptComplete(
  conceptId: string,
  firstTry: boolean
): Promise<boolean> {
  const redis = eventRedisFromEnv();
  if (!redis) return false;
  await redis.hincrby("ev:v1:complete", conceptId, 1);
  await redis.hincrby(firstTry ? "ev:v1:firsttry:pass" : "ev:v1:firsttry:fail", "all", 1);
  return true;
}
