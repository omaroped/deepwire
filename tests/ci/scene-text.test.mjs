/*
 * Q3.4 unit tests: the SceneText anchor/direction/fit laws, as pure
 * functions (R4-adjacent — the done-when is "unit tests for anchor
 * mapping: AR start = right, EN start = left").
 * Run: bun tests/ci/scene-text.test.mjs   (bun imports TS natively)
 */
import { strictEq, failures, ok } from "./assert.mjs";
import {
  textDir,
  anchorFor,
  resolveAnchor,
  shrinkSize,
  splitCodeTokens,
  SCENE_TYPOGRAPHY,
  MIN_EFFECTIVE_TEXT_PX,
} from "../../src/components/animations/typography.ts";

/* ---------- textDir: per-string direction ---------- */
strictEq("textDir pure Arabic → rtl", textDir("أين أنا؟"), "rtl");
strictEq("textDir pure Latin → ltr", textDir("DWG PY-07 · LISTS"), "ltr");
strictEq("textDir numerals → ltr", textDir("192.168.1.1"), "ltr");
strictEq(
  "textDir Latin-leading mixed with Arabic → rtl (containment law)",
  textDir("— DNS هو المترجم بينهما."),
  "rtl"
);
strictEq("textDir empty → ltr", textDir(""), "ltr");
strictEq("textDir punctuation-only → ltr", textDir("· · ·"), "ltr");

/* ---------- anchorFor: logical → physical ---------- */
strictEq("anchorFor AR start → end (right edge)", anchorFor("start", "rtl"), "end");
strictEq("anchorFor AR end → start (left edge)", anchorFor("end", "rtl"), "start");
strictEq("anchorFor EN start → start (left edge)", anchorFor("start", "ltr"), "start");
strictEq("anchorFor EN end → end (right edge)", anchorFor("end", "ltr"), "end");
strictEq("anchorFor AR center → middle", anchorFor("center", "rtl"), "middle");
strictEq("anchorFor EN center → middle", anchorFor("center", "ltr"), "middle");

/* ---------- resolveAnchor: the composite SceneText uses ---------- */
strictEq(
  "resolveAnchor('start', 'أين أنا؟') → end",
  resolveAnchor("start", "أين أنا؟"),
  "end"
);
strictEq(
  "resolveAnchor('start', 'example.com') → start",
  resolveAnchor("start", "example.com"),
  "start"
);
strictEq(
  "resolveAnchor('end', 'ما هو الروبوت؟') → start",
  resolveAnchor("end", "ما هو الروبوت؟"),
  "start"
);
strictEq(
  "resolveAnchor('center', any) → middle",
  resolveAnchor("center", "مثال"),
  "middle"
);

/* ---------- shrinkSize: fit="shrink" floor law ---------- */
strictEq("shrinkSize fits → base unchanged", shrinkSize(15, 100, 120), 15);
strictEq(
  "shrinkSize overflow scales down proportionally",
  shrinkSize(15, 200, 100),
  7.5 > MIN_EFFECTIVE_TEXT_PX ? 7.5 : MIN_EFFECTIVE_TEXT_PX
);
strictEq(
  "shrinkSize never crosses the 12px floor",
  shrinkSize(15, 400, 100),
  MIN_EFFECTIVE_TEXT_PX
);
strictEq(
  "shrinkSize respects explicit floor",
  shrinkSize(20, 400, 100, 14),
  5 > 0 ? Math.max(14, 20 * (100 / 400)) : 14
);
strictEq("shrinkSize zero budget → base (no fit requested)", shrinkSize(15, 300, 0), 15);

/* ---------- splitCodeTokens: protocol-token isolation (Q3.5) ---------- */
{
  const parts = splitCodeTokens("إحالة إلى خادم .com");
  strictEq("split: Arabic prose + .com token → 2 parts", parts.length, 2);
  strictEq("split: token flagged code", parts[1].code, true);
  strictEq("split: token text", parts[1].text, ".com");
}
{
  const parts = splitCodeTokens("من يعرف example.com ؟");
  strictEq("split: example.com isolated", parts.some((p) => p.code && p.text === "example.com"), true);
}
strictEq(
  "split: IPv4 isolated",
  JSON.stringify(splitCodeTokens("→ 93.184.216.34")),
  JSON.stringify([{ text: "→ ", code: false }, { text: "93.184.216.34", code: true }])
);
{
  const parts = splitCodeTokens("مسرحية R.U.R. تُقدِّم كلمة روبوت");
  strictEq("split: R.U.R. stays prose (single-letter segments)", parts.some((p) => p.code), false);
}
strictEq("split: TTL stays prose", splitCodeTokens("قبل انتهاء مدة TTL").some((p) => p.code), false);
strictEq("split: prose number 41 stays prose", splitCodeTokens("41 عامًا").some((p) => p.code), false);
strictEq("split: version 3.5 stays prose", splitCodeTokens("أصدار 3.5").some((p) => p.code), false);
strictEq("split: pure Arabic → single prose part", splitCodeTokens("أين أنا؟").length, 1);

/* ---------- SCENE_TYPOGRAPHY: role table sanity ---------- */
strictEq("roles exist with sizes", Object.keys(SCENE_TYPOGRAPHY).length >= 7, true);
strictEq("code role is mono", SCENE_TYPOGRAPHY.code.family, "mono");
strictEq("numeric role is mono", SCENE_TYPOGRAPHY.numeric.family, "mono");
strictEq(
  "prose roles are inherit (text families via svg-lbl)",
  SCENE_TYPOGRAPHY.body.family,
  "inherit"
);

const n = failures();
console.log(n === 0 ? "scene-text laws: PASS" : `scene-text laws: ${n} FAILURES`);
process.exit(n === 0 ? 0 : 1);
