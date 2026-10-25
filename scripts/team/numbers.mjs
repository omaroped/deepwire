#!/usr/bin/env node
/* ============================================================
   P2b (ORDERS 16:47 item 4) — THE learner-metrics read script.
   Omar runs it with env from `vercel env pull`:

       node scripts/team/numbers.mjs

   Prints the PRODUCT.md §3 numbers the Vercel Hobby dashboard
   cannot show (no custom events there):
     N1  completions        = sum(HGETALL ev:v1:complete)
     N2  first-try pass %   = firsttry:pass / (firsttry:pass + firsttry:fail)
     N3  unread feedback    = LLEN fb:v1

   READ-ONLY discipline: uses the READ-ONLY token Vercel injects
   (KV_REST_API_READ_ONLY_TOKEN; UPSTASH_REDIS_REST_TOKEN fallback)
   and only HGETALL/LLEN — the script cannot write even if pointed
   at the write URL. No env → exit 1 with a message, never a fake 0.
   ============================================================ */
import { Redis } from "@upstash/redis";

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token =
  process.env.KV_REST_API_READ_ONLY_TOKEN ??
  process.env.UPSTASH_REDIS_REST_TOKEN ??
  process.env.KV_REST_API_TOKEN;

if (!url || !token) {
  console.error("numbers: no Upstash env found — run `vercel env pull` first (needs KV_REST_API_URL + KV_REST_API_READ_ONLY_TOKEN).");
  process.exit(1);
}

const redis = new Redis({ url, token });

const complete = await redis.hgetall("ev:v1:complete");
const ftPass = await redis.hgetall("ev:v1:firsttry:pass");
const ftFail = await redis.hgetall("ev:v1:firsttry:fail");
const unread = await redis.llen("fb:v1");

const sum = (m) => Object.values(m ?? {}).reduce((a, b) => a + Number(b), 0);
const n1 = sum(complete);
const pass = sum(ftPass);
const fail = sum(ftFail);
const n2 = pass + fail > 0 ? (pass / (pass + fail)) * 100 : null;

console.log(`N1 completions:      ${n1}`);
for (const [id, n] of Object.entries(complete ?? {}).sort((a, b) => Number(b[1]) - Number(a[1])).slice(0, 10)) {
  console.log(`   ${id}: ${n}`);
}
console.log(`N2 first-try pass:   ${n2 === null ? "no data yet" : `${n2.toFixed(1)}% (${pass}/${pass + fail})`}`);
console.log(`N3 unread feedback:  ${unread}`);
