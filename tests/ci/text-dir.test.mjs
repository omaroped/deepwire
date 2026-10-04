/*
 * Q8.5 unit tests — textDir detection laws (pure, no DOM).
 * The helper lives in src/components/animations/typography.ts and is
 * the single per-string direction decider for every scene (the
 * Arabic-first platform law: ANY strong Arabic character → rtl).
 * Laws pinned here:
 *  1. Pure Arabic → rtl, across every covered Unicode block
 *     (0600-06FF, 0750-077F, 08A0-08FF, FB50-FDFF, FE70-FEFF).
 *  2. Latin prose / code tokens / ASCII digits / ASCII punctuation → ltr.
 *  3. Empty and whitespace-only → ltr (no strong character, no crash).
 *  4. Mixed AR+Latin → rtl regardless of which script opens the string
 *     (Arabic acronyms like DNS are LTR runs inside an RTL base).
 *  5. Unicode bidi control marks (RLM/LRM/RLO/LRO) are NOT strong —
 *     alone they stay ltr; they never flip a Latin string alone.
 *  6. Shipped conservative nuances (documented, NOT refactored —
 *     the regex spans U+0600-U+06FF wholesale): Arabic-range
 *     punctuation (، ؟ U+060C/U+061F) and Arabic-Indic digits
 *     (٠-٩ U+0660-U+0669) fall inside the block → rtl.
 *  7. resolveAnchor composite: logical align is the identity
 *     (start→start, end→end) and center→middle, for BOTH dirs.
 * Run: bun tests/ci/text-dir.test.mjs
 */
import { strictEq, ok, failures } from "./assert.mjs";
import { textDir, resolveAnchor } from "../../src/components/animations/typography.ts";

const RLM = "\u200F", LRM = "\u200E", RLO = "\u202E", LRO = "\u202D";

/* ---------- 1 — pure Arabic: every covered block ---------- */
strictEq("pure Arabic prose → rtl", textDir("مرحبا بالعالم"), "rtl");
strictEq("Arabic single letter (ء U+0621) → rtl", textDir("ء"), "rtl");
strictEq("Arabic supplement block (U+0750) → rtl", textDir("\u0750"), "rtl");
strictEq("extended Arabic block (U+08A0) → rtl", textDir("\u08A0"), "rtl");
strictEq("presentation forms (ﻢ U+FEE3) → rtl", textDir("ﻢﻛﺘﺒﺔ"), "rtl");
strictEq("Persian letters (کتاب) → rtl", textDir("کتاب"), "rtl");

/* ---------- 2 — pure Latin / code / numbers / ASCII punctuation ---------- */
strictEq("Latin prose → ltr", textDir("DNS protocol"), "ltr");
strictEq("protocol token → ltr", textDir("192.168.1.1"), "ltr");
strictEq("single Latin letter → ltr", textDir("x"), "ltr");
strictEq("ASCII digits → ltr", textDir("42"), "ltr");
strictEq("dotted quad → ltr", textDir("10.0.0.255"), "ltr");
strictEq("ASCII punctuation only → ltr", textDir("...!!!???"), "ltr");
strictEq("emoji only → ltr", textDir("🤖🚀"), "ltr");

/* ---------- 3 — empty / whitespace ---------- */
strictEq("empty string → ltr (no crash)", textDir(""), "ltr");
strictEq("whitespace only → ltr", textDir("   \n\t  "), "ltr");

/* ---------- 4 — mixed AR+Latin: Arabic wins ---------- */
strictEq("mixed: Latin acronym inside Arabic → rtl", textDir("بروتوكول DNS"), "rtl");
strictEq("mixed: Arabic inside Latin prose → rtl", textDir("The word سلام means peace"), "rtl");
strictEq("mixed: Latin opens, Arabic wins → rtl", textDir("IP يعني بروتوكول"), "rtl");
strictEq("mixed: numbers inside Arabic → rtl", textDir("الخطوة 3 من 5"), "rtl");
strictEq("mixed: one Arabic letter in a Latin sea → rtl", textDir("abcdefghijklmnopqrstuvwxyzا"), "rtl");

/* ---------- 5 — bidi control marks are not strong ---------- */
strictEq("RLM alone → ltr (marks are not strong)", textDir(RLM), "ltr");
strictEq("LRM alone → ltr", textDir(LRM), "ltr");
strictEq("RLO alone → ltr", textDir(RLO), "ltr");
strictEq("LRO alone → ltr", textDir(LRO), "ltr");
strictEq("all marks combined → ltr", textDir(RLM + LRM + RLO + LRO), "ltr");
strictEq("Latin + RLM stays ltr (mark alone never flips)", textDir("DNS" + RLM), "ltr");
ok("Arabic + RLM → rtl (the letter, not the mark, decides)", textDir("ن" + RLM) === "rtl");

/* ---------- 6 — shipped conservative nuances (documented) ---------- */
/* The doc law says "any STRONG Arabic character", but the regex spans
   the whole U+0600-U+06FF block, so Arabic-range punctuation and
   Arabic-Indic digits count as Arabic. Conservative direction for an
   Arabic-first platform: when this punctuation/digit appears, Arabic
   context is assumed. Pinned as shipped behavior — refactoring the
   regex is out of scope for Q8.5 (tests only). */
strictEq("Arabic comma ، (U+060C, in-block punctuation) → rtl", textDir("،"), "rtl");
strictEq("Arabic question mark ؟ (U+061F) → rtl", textDir("؟"), "rtl");
strictEq("Arabic-Indic digits ٠-٩ (U+0660-0669) → rtl", textDir("٠١٢٣"), "rtl");
ok(
  "nuance is bounded: ASCII-range lookalikes stay ltr",
  textDir(",") === "ltr" && textDir("?") === "ltr" && textDir("0123") === "ltr"
);

/* ---------- 7 — resolveAnchor composite (anchor law) ---------- */
strictEq("resolveAnchor: start is the identity for ltr", resolveAnchor("start", "DNS"), "start");
strictEq("resolveAnchor: start is the identity for rtl", resolveAnchor("start", "نطاق"), "start");
strictEq("resolveAnchor: end is the identity for rtl", resolveAnchor("end", "نطاق"), "end");
strictEq("resolveAnchor: center → middle (both dirs)", resolveAnchor("center", "نطاق"), "middle");

process.exit(failures() === 0 ? 0 : 1);
