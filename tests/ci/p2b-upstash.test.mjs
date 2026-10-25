/*
 * P2b law (w4, ORDERS 2026-10-25 16:47 + 16:51 — PRODUCT.md §3 N1/N2 + §7):
 * Vercel Hobby drops custom analytics events, so concept_complete lands in
 * the Upstash Redis Omar connected. This law pins:
 *   1. @upstash/redis is a real dependency, wired into test:ci.
 *   2. Sink selection: creds come ONLY from env (either injected pair);
 *      no env → null → the console beta sink stays default.
 *   3. The Upstash sink LPUSHes the exact record JSON to the ONE list
 *      fb:v1 (client mocked via a stubbed fetch — the real store is
 *      NEVER touched; the URL is a fake host).
 *   4. /api/event accepts ONLY concept_complete {conceptId, firstTry,
 *      score, lang}: unknown concept ids, extra fields, missing fields,
 *      unbounded numbers and wrong types are all 400s; rate limited
 *      like /api/feedback; no IP or personal data stored or returned.
 *   5. The durable counters: HINCRBY ev:v1:complete <conceptId> 1 and
 *      ev:v1:firsttry:pass|fail (client mocked).
 *   6. scripts/team/numbers.mjs is READ-ONLY (no HINCRBY/LPUSH/SET in its
 *      source, uses the READ-ONLY token) and exits 1 with no env.
 * Offline + in-process; the live store is Omar's env.
 */
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
let failures = 0;
const expect = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

/* 1 — dependency + wiring */
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
expect("@upstash/redis is a dependency", Boolean(pkg.dependencies?.["@upstash/redis"]));
expect("p2b-upstash.test is wired into test:ci", pkg.scripts["test:ci"].includes("p2b-upstash.test.mjs"));

/* env hygiene for the in-process behavioral parts: the sandbox must not
   accidentally hold real Upstash creds (and the no-op path needs no env) */
for (const k of ["KV_REST_API_URL", "KV_REST_API_TOKEN", "KV_REST_API_READ_ONLY_TOKEN", "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"]) {
  delete process.env[k];
}

/* 2/3 — feedback-store sink selection + LPUSH via a stubbed fetch client */
const store = await import(pathToFileURL(resolve(root, "src/lib/feedback-store.ts")).href);
{
  expect("no env → no Upstash sink (null)", store.upstashSinkFromEnv({}) === null);
  expect("half pair (url only) → null", store.upstashSinkFromEnv({ KV_REST_API_URL: "https://example.upstash.io" }) === null);
  const kv = store.upstashSinkFromEnv({ KV_REST_API_URL: "https://example.upstash.io", KV_REST_API_TOKEN: "test-token-from-env" });
  const up = store.upstashSinkFromEnv({ UPSTASH_REDIS_REST_URL: "https://example.upstash.io", UPSTASH_REDIS_REST_TOKEN: "test-token-from-env" });
  expect("KV_REST_API_* pair → sink", typeof kv === "function");
  expect("UPSTASH_REDIS_REST_* pair → sink", typeof up === "function");
  expect("default sink stays the console sink until swapped", store.getFeedbackSink() === store.consoleSink);

  /* LPUSH fb:v1 the exact record JSON — client mocked, fake host */
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    const bodyText = String(init?.body ?? "");
    calls.push({ url: String(url), body: bodyText });
    /* the client single-commands send ["cmd", ...args]; auto-pipelines
       send [["cmd",...],...] — answer both shapes */
    let parsed;
    try { parsed = JSON.parse(bodyText); } catch { parsed = []; }
    const isPipeline = Array.isArray(parsed) && parsed.length > 0 && Array.isArray(parsed[0]);
    return new Response(
      JSON.stringify(isPipeline ? parsed.map(() => 1) : { result: 1 }),
      { status: 200 }
    );
  };
  try {
    store.setFeedbackSink(kv);
    const record = {
      type: "beta-feedback", id: "fb-test", category: "praise", message: "m",
      lang: "ar", theme: "paper", context: {}, clientTs: null, serverTs: "2026-10-25T00:00:00Z",
    };
    await store.storeFeedback(record);
    expect("the sink made exactly one REST call", calls.length === 1, `${calls.length}`);
    const raw = calls.length ? JSON.parse(calls[0].body) : [];
    const body = Array.isArray(raw[0]) ? raw.flat() : raw; /* auto-pipeline wraps single commands */
    expect("the command is LPUSH on the ONE list fb:v1", Array.isArray(body) && body[0] === "lpush" && body[1] === "fb:v1", body.join(" ").slice(0, 60));
    expect("the payload is the exact record JSON", body[2] === JSON.stringify(record));
  } finally {
    store.setFeedbackSink(store.consoleSink);
    globalThis.fetch = realFetch;
  }
}

/* 4/5 — /api/event: validation, rate limit, no personal data, counters */
const route = await import(pathToFileURL(resolve(root, "src/app/api/event/route.ts")).href);
{
  const post = (bodyObj, ip = "203.0.113.7") =>
    route.POST(new Request("https://deepwire.test/api/event", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body: JSON.stringify(bodyObj),
    }));

  /* no-env no-op fallback first (fresh IP) */
  let res = await post({ conceptId: "dns", firstTry: true, score: 1, lang: "ar" }, "198.51.100.1");
  let json = await res.json();
  expect("valid concept_complete → 200", res.status === 200, String(res.status));
  expect("no env → honest no-op (stored:false)", json.ok === true && json.stored === false, JSON.stringify(json));
  expect("the response carries no personal data", !("ip" in json) && !("conceptId" in json));

  /* validation: unknown ids, extra fields, missing fields, bounds, types */
  const bad = [
    ["unknown conceptId", { conceptId: "not-a-concept", firstTry: true, score: 1, lang: "ar" }],
    ["extra field", { conceptId: "dns", firstTry: true, score: 1, lang: "ar", extra: 1 }],
    ["missing lang", { conceptId: "dns", firstTry: true, score: 1 }],
    ["score > 1", { conceptId: "dns", firstTry: true, score: 1.5, lang: "ar" }],
    ["score not finite-safe type", { conceptId: "dns", firstTry: true, score: "1", lang: "ar" }],
    ["firstTry not boolean", { conceptId: "dns", firstTry: "yes", score: 1, lang: "ar" }],
    ["bad lang", { conceptId: "dns", firstTry: true, score: 1, lang: "fr" }],
  ];
  for (const [name, bodyObj] of bad) {
    res = await post(bodyObj, "198.51.100.2");
    expect(`rejects: ${name} (400)`, res.status === 400, String(res.status));
  }

  /* rate limited like /api/feedback: same IP hammered past the cap */
  let saw429 = false;
  for (let i = 0; i < 12; i++) {
    res = await post({ conceptId: "dns", firstTry: true, score: 1, lang: "en" }, "198.51.100.3");
    if (res.status === 429) { saw429 = true; break; }
    await res.json();
  }
  expect("rate limit fires (429 with retry-after)", saw429 && res.headers.get("retry-after") !== null);

  /* 5 — the durable counters via a stubbed fetch client (fake host) */
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    const bodyText = String(init?.body ?? "");
    calls.push({ url: String(url), body: bodyText });
    /* the client single-commands send ["cmd", ...args]; auto-pipelines
       send [["cmd",...],...] — answer both shapes */
    let parsed;
    try { parsed = JSON.parse(bodyText); } catch { parsed = []; }
    const isPipeline = Array.isArray(parsed) && parsed.length > 0 && Array.isArray(parsed[0]);
    return new Response(
      JSON.stringify(isPipeline ? parsed.map(() => 1) : { result: 1 }),
      { status: 200 }
    );
  };
  process.env.KV_REST_API_URL = "https://example.upstash.io";
  process.env.KV_REST_API_TOKEN = "test-token-from-env";
  try {
    res = await post({ conceptId: "rb-ik", firstTry: true, score: 0.8, lang: "en" }, "198.51.100.4");
    json = await res.json();
    expect("with env → stored:true", res.status === 200 && json.ok === true && json.stored === true, JSON.stringify(json));
    const cmds = calls.map((c) => {
      const p = JSON.parse(c.body);
      return Array.isArray(p[0]) ? p.flat() : p; /* flatten pipelines */
    });
    expect("HINCRBY ev:v1:complete <conceptId> 1", cmds.some((c) => c[0] === "hincrby" && c[1] === "ev:v1:complete" && c[2] === "rb-ik" && c[3] === 1), JSON.stringify(cmds[0] ?? []));
    expect("firstTry → HINCRBY ev:v1:firsttry:pass", cmds.some((c) => c[0] === "hincrby" && c[1] === "ev:v1:firsttry:pass"));
    expect("the REST calls never carry an IP or personal data", calls.every((c) => !c.body.includes("198.51.100") && !/email|userAgent/i.test(c.body)));
  } finally {
    delete process.env.KV_REST_API_URL;
    delete process.env.KV_REST_API_TOKEN;
    globalThis.fetch = realFetch;
  }
}

/* 6 — numbers.mjs is read-only and honest with no env */
{
  const src = readFileSync(resolve(root, "scripts/team/numbers.mjs"), "utf8");
  expect("numbers.mjs uses only reads (no hincrby/lpush/set)", !/\bhincrby\b|\blpush\b|\bset\b/i.test(src));
  expect("numbers.mjs uses the READ-ONLY token", src.includes("KV_REST_API_READ_ONLY_TOKEN"));
  const r = spawnSync(process.execPath, [resolve(root, "scripts/team/numbers.mjs")], {
    env: { PATH: process.env.PATH ?? "" },
    encoding: "utf8",
  });
  expect("numbers.mjs with no env → exit 1 + message (never a fake 0)", r.status === 1 && /no Upstash env/.test(r.stderr));
}

console.log(failures === 0 ? "p2b-upstash: PASS" : `p2b-upstash: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
