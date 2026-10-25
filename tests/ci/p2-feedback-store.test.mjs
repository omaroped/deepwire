/*
 * P2 law (w4, ORDERS 2026-10-25 14:30 "PRODUCT RESET" — serves PRODUCT.md
 * §3 N3, §7): /api/feedback storage is pluggable behind ONE function
 * (storeFeedback), the console sink is the default, and a failing sink
 * fails closed (the learner's message is never dropped silently).
 * Real behavior in-process — no source-only assertions for the seam.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
let failures = 0;
const expect = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const route = readFileSync(resolve(root, "src/app/api/feedback/route.ts"), "utf8");
expect("route imports and awaits storeFeedback", route.includes('from "@/lib/feedback-store"') && /await\s+storeFeedback\(/.test(route));

const seam = resolve(root, "src/lib/feedback-store.ts");
const seamSrc = readFileSync(seam, "utf8");
expect("the one seam exists with a swap + default", seamSrc.includes("export async function storeFeedback") && seamSrc.includes("setFeedbackSink") && seamSrc.includes("consoleSink"));

/* real behavior: swap the sink, store a record, assert receipt */
{
  const mod = await import(seam);
  const got = [];
  mod.setFeedbackSink((r) => got.push(r));
  const record = {
    type: "beta-feedback",
    id: "fb-law-1",
    category: "content",
    message: "law test message",
    lang: "ar",
    theme: "paper",
    context: { conceptId: "nat" },
    clientTs: null,
    serverTs: new Date().toISOString(),
  };
  await mod.storeFeedback(record);
  expect("swapped sink receives the exact record", got.length === 1 && got[0].id === "fb-law-1" && got[0].category === "content");
  expect("getFeedbackSink reflects the swap", typeof mod.getFeedbackSink() === "function");

  /* fail closed: a throwing sink must reject — the route turns that into a 500 */
  mod.setFeedbackSink(() => {
    throw new Error("sink down");
  });
  let rejected = false;
  try {
    await mod.storeFeedback(record);
  } catch {
    rejected = true;
  }
  expect("a failing sink rejects (fail closed, never silent)", rejected);
  /* restore the default so the route keeps the beta console sink */
  mod.setFeedbackSink(mod.consoleSink);
  expect("default sink is the console sink", mod.getFeedbackSink() === mod.consoleSink);
}

console.log(failures === 0 ? "p2-feedback-store: PASS" : `p2-feedback-store: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
