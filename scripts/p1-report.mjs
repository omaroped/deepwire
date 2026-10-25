/* P1 walk report — parses /tmp/p1/<course>-<lang>.tsv (p1-walk.sh output)
   into a compact pass/fail table. usage: bun scripts/p1-report.mjs <course> <lang> [orderedIds] */
import { readFileSync } from "node:fs";

const [course, lang, orderedArg] = process.argv.slice(2);
const ordered = (orderedArg ?? "").split(" ").filter(Boolean);
const raw = readFileSync(`/tmp/p1/${course}-${lang}.tsv`, "utf8").trim().split("\n");

const unq = (s) => {
  let v = s ?? "";
  if (v.length > 1 && v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
  return v;
};
const p = (s) => {
  try {
    let v = JSON.parse(s);
    if (typeof v === "string") {
      try { v = JSON.parse(v); } catch { /* keep string */ }
    }
    return v;
  } catch { return { unparsable: String(s ?? "").slice(0, 60) }; }
};

const rows = raw.map((line) => {
  const [c, s1, s5, loop, anim, loopAudit, quiz, qtext, next, errs] = line.split("\t");
  return { c, s1: p(s1), s5: p(s5), loop: unq(loop), anim: unq(anim), loopAudit: p(loopAudit), quiz: unq(quiz), qtext: unq(qtext), next: unq(next), errs: unq(errs) };
});

let fails = 0;
for (const r of rows) {
  const flags = [];
  const all = [r.s1, r.s5, r.loopAudit];
  const isLast = ordered.length > 0 && ordered[ordered.length - 1] === r.c;
  if (all.some((a) => a.hscroll)) flags.push("HSCROLL");
  if (all.some((a) => a.eb)) flags.push("ERRBOUNDARY");
  if (all.some((a) => a.unparsable)) flags.push("UNPARSABLE");
  if (r.s1.tinySvg > 0) flags.push(`s1tiny=${r.s1.tinySvg}(${r.s1.svgSample})`);
  if ((r.s5.tinySvg ?? 0) > (r.s1.tinySvg ?? 0)) flags.push(`s5tiny=${r.s5.tinySvg}(${r.s5.svgSample})`);
  if ((r.loopAudit.tinySvg ?? 0) > 0) flags.push(`loopTiny=${r.loopAudit.tinySvg}(${r.loopAudit.svgSample})`);
  if (!/^\d+a\/\d+s$/.test(r.anim) || r.anim.startsWith("0a/")) flags.push(`anim=${r.anim}`);
  if (r.loop !== "clicked") flags.push(`loopTab=${r.loop}`);
  if (!r.quiz.startsWith("submitted")) flags.push(`quiz=${r.quiz}`);
  if (r.next !== "present" && !(isLast && r.next === "missing")) flags.push(`next=${r.next}`);
  const ok = flags.length === 0;
  if (!ok) fails++;
  console.log(`${ok ? "PASS" : "FAIL"} ${r.c}${flags.length ? "  ← " + flags.join(" | ") : ""}`);
}
console.log(`\n${rows.length - fails}/${rows.length} pass — ${course}/${lang}`);
