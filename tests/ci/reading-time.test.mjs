/*
 * Q8.5 unit tests — the reading-time model (pure, no DOM).
 * src/lib/reading-time.ts powers the dwell-time claims everywhere
 * (scene steps and concept "X min read" chips), so its counting and
 * rounding laws are load-bearing. Laws pinned here:
 *  1. wordCount is WHITESPACE-token counting, script-agnostic: Arabic
 *     and Latin words are counted by the same law (the AR/EN reading
 *     speed difference lives in the dwell constants, not the counter).
 *  2. Empty/whitespace-only → 0 words; a 1000-char token is still ONE
 *     word (token-based, never character-based).
 *  3. dwellSeconds: floor 2 s (a flash is not reading), ceiling 14 s
 *     (the 8–14 s narration window law).
 *  4. Rounding to one decimal (Math.round(raw*10)/10) with exact
 *     pinned values computed from the shipped constants
 *     (ar: ÷2.2 +1.5 s, en: ÷3.3 +1.2 s).
 *  5. Arabic is modeled slower: same unclamped text → dwell(ar) > dwell(en).
 *  6. Monotonicity: more words never shortens the dwell.
 * Run: bun tests/ci/reading-time.test.mjs
 */
import { strictEq, ok, failures } from "./assert.mjs";
import { wordCount, dwellSeconds } from "../../src/lib/reading-time.ts";

/* ---------- 1-2 — wordCount laws ---------- */
strictEq("empty string → 0 words", wordCount(""), 0);
strictEq("whitespace-only → 0 words", wordCount("   \n\t  "), 0);
strictEq("single Latin word → 1", wordCount("DNS"), 1);
strictEq("single Arabic word → 1 (same law)", wordCount("سلام"), 1);
strictEq("multi-space collapse → 3", wordCount("one  two   three"), 3);
strictEq("newlines/tabs collapse → 3", wordCount("one\ntwo\tthree\n"), 3);
strictEq("Arabic sentence → 3 words", wordCount("سلام عليكم ورحمة"), 3);
strictEq("Latin sentence → 4 words", wordCount("the quick brown fox"), 4);
strictEq("mixed AR+EN tokens → 5", wordCount("بروتوكول DNS يسأل الخادم root"), 5);
strictEq("punctuation rides its token → 2", wordCount("hello, world!"), 2);
ok(
  "token-based, never character-based: 1000-char word == 1 word",
  wordCount("a".repeat(1000)) === 1 && wordCount("a".repeat(1000)) === wordCount("a")
);
ok(
  "leading/trailing whitespace never creates phantom words",
  wordCount("  DNS  ") === wordCount("DNS")
);

/* ---------- 3 — floor & ceiling laws ---------- */
strictEq("floor: 0-word AR → 2 s (never a flash)", dwellSeconds("", "ar"), 2);
strictEq("floor: 0-word EN → 2 s", dwellSeconds("", "en"), 2);
strictEq("floor: 1-word EN (raw 1.5) still floors to 2", dwellSeconds("word", "en"), 2);
strictEq("floor: whitespace-only AR → 2 s", dwellSeconds("   ", "ar"), 2);
strictEq("ceiling: 100-word EN → 14 s", dwellSeconds(new Array(100).fill("w").join(" "), "en"), 14);
strictEq("ceiling: 100-word AR → 14 s", dwellSeconds(new Array(100).fill("كلمة").join(" "), "ar"), 14);
ok(
  "ceiling is a hard cap far above the raw value (100 EN words ≈ 31.5 raw)",
  dwellSeconds(new Array(100).fill("w").join(" "), "en") < 31.5
);

/* ---------- 4 — rounding laws (exact pinned values) ---------- */
/* raw = 10/3.3 + 1.2 = 4.2303… → 4.2 */
strictEq("EN 10 words → 4.2 s (1-decimal rounding)", dwellSeconds("one two three four five six seven eight nine ten", "en"), 4.2);
/* raw = 10/2.2 + 1.5 = 6.0454… → 6.0 */
strictEq(
  "AR 10 words → 6 s",
  dwellSeconds("واحد اثنين ثلاثة أربعة خمسة ستة سبعة ثمانية تسعة عشرة", "ar"),
  6
);
/* raw = 7/3.3 + 1.2 = 3.3212… → 3.3 */
strictEq("EN 7 words → 3.3 s", dwellSeconds("a b c d e f g", "en"), 3.3);
/* raw = 20/3.3 + 1.2 = 7.2606… → 7.3 */
strictEq("EN 20 words → 7.3 s", dwellSeconds("a b c d e f g h i j k l m n o p q r s t", "en"), 7.3);
/* raw = 1/2.2 + 1.5 = 1.9545… → 2.0 (rounded UP to the floor boundary) */
strictEq("AR 1 word rounds to the 2 s floor", dwellSeconds("كلمة", "ar"), 2);
/* rounding never widens: raw 3.3212… must return 3.3, not the raw fraction */
strictEq("rounding truncates to the tenths digit (3.3212… → 3.3)", dwellSeconds("a b c d e f g", "en"), Math.round((7 / 3.3 + 1.2) * 10) / 10);

/* ---------- 5 — Arabic reads slower (conservative model) ---------- */
const AR = "أرسل المتصفح استعلامًا إلى المحلِّل فسأل الجذر وأحال الطلب إلى نطاق أعلى حتى وصل الخادم المرجعي وأجاب بالسجل المطلوب";
const EN = "The browser sent the query to the resolver which asked the root and referred the request to a higher domain until the authoritative server answered with the record";
ok("same text: dwell(ar) > dwell(en) when unclamped", dwellSeconds(AR, "ar") > dwellSeconds(EN, "en"));
ok("ar 10w > en 10w", dwellSeconds("a b c d e f g h i j", "ar") > dwellSeconds("a b c d e f g h i j", "en"));
/* the per-word constants themselves: ar ÷2.2 vs en ÷3.3 — 10 words straddles no clamp */
ok("rate gap visible: ar(10) − en(10) ≈ 1.8 s of rate difference", dwellSeconds("a b c d e f g h i j", "ar") - dwellSeconds("a b c d e f g h i j", "en") > 1.5);

/* ---------- 6 — monotonicity ---------- */
const ten = "a b c d e f g h i j";
const twenty = ten + " k l m n o p q r s t";
ok("20 words ≥ 10 words (en)", dwellSeconds(twenty, "en") >= dwellSeconds(ten, "en"));
ok("20 words ≥ 10 words (ar)", dwellSeconds(twenty, "ar") >= dwellSeconds(ten, "ar"));
ok("doubling words strictly grows unclamped dwell", dwellSeconds(twenty, "en") > dwellSeconds(ten, "en"));

process.exit(failures() === 0 ? 0 : 1);
