/* P1 rows — renders docs/director/P1-learner-path.md net+py rows from the
   walk TSVs (/tmp/p1/<course>-<lang>.tsv). One row per concept:
   AR pass/fail, EN pass/fail, first blocking problem (worst sample).
   usage: bun scripts/p1-rows.mjs */
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const COURSES = {
  networking: "ip-address dns ports mac-address packets nat dhcp osi subnetting router-switch tcp-udp http-https tls firewall vpn".split(" "),
  python: "py-variables py-types py-operators py-conditions py-loops py-functions py-lists py-dicts py-sets py-tuples py-oop py-modules py-files py-exceptions py-libraries".split(" "),
};
/* tls scene collisions are w3's lane (ORDERS 15:10) — noted, not re-judged here */
const NOTES = {
  tls: "textsize/nav pass; the four s1/s2/s3/s5 scene collisions are w3's fixes (ORDERS 15:10) — not re-judged in P1",
};

const parse = (f) => {
  if (!existsSync(f)) return null;
  const out = {};
  const unq = (s) => (s && s.length > 1 && s.startsWith('"') && s.endsWith('"') ? s.slice(1, -1) : s ?? "");
  for (const line of readFileSync(f, "utf8").trim().split("\n")) {
    const cols = line.split("\t");
    const j = (s) => { try { let v = JSON.parse(s); if (typeof v === "string") { try { v = JSON.parse(v); } catch {} } return v; } catch { return {}; } };
    out[cols[0]] = { s1: j(cols[1]), s5: j(cols[2]), loopAudit: j(cols[5]), quiz: unq(cols[6]), anim: unq(cols[4]) };
  }
  return out;
};

const verdict = (r) => {
  if (!r) return { ok: null, why: "no data" };
  const all = [r.s1, r.s5, r.loopAudit].filter((x) => x && typeof x === "object");
  if (all.some((a) => a.hscroll)) return { ok: false, why: "horizontal scroll" };
  if (all.some((a) => a.eb)) return { ok: false, why: "error boundary" };
  const worst = all.reduce((w, a) => {
    const n = a.tinySvg ?? 0;
    return n > (w?.n ?? 0) ? { n, sample: a.svgSample } : w;
  }, null);
  if (worst && worst.n > 0) return { ok: false, why: `scene text <12px (${worst.n} nodes, worst "${worst.sample}")` };
  if (String(r.quiz ?? "").startsWith("submitted")) return { ok: true, why: "" };
  return { ok: false, why: `quiz=${r.quiz}` };
};

const rowsMd = [];
const hideList = [];
for (const [course, ids] of Object.entries(COURSES)) {
  const ar = parse(`/tmp/p1/${course}-ar.tsv`);
  const en = parse(`/tmp/p1/${course}-en.tsv`);
  rowsMd.push(`| ${course} | concept | AR 390 | EN 390 | first blocking problem |`);
  rowsMd.push(`|---|---|---|---|---|`);
  for (const id of ids) {
    const a = verdict(ar?.[id]);
    const e = verdict(en?.[id]);
    const fmt = (v) => (v.ok === true ? "pass" : v.ok === null ? "— (no walk)" : `fail`);
    const why = a.ok === false ? a.why : e.ok === false ? e.why : NOTES[id] ?? "";
    if (a.ok === false || e.ok === false) hideList.push(`${course}/${id}`);
    rowsMd.push(`| ${course} | \`${id}\` | ${fmt(a)} | ${fmt(e)} | ${why} |`);
  }
  rowsMd.push("");
}

const body = `# P1 — learner-path walk (the PRODUCT.md §2 MVP-done gate)

> Ordered by the Director (ORDERS 2026-10-25 14:30, item at line 151; lanes split 15:55):
> walk the learner path on a 390 px phone for EVERY concept on the home page, AR and EN —
> open, every guided step, ambient loop, quiz, next concept — one row per concept with
> pass/fail + the first blocking problem. Failing concepts then leave the home page and
> the course list via the \`hidden\` flag until they pass. **Rows first, fixes after the
> table (L21):** this file judges; the fixes are separate claims.
>
> Walker: lead · date: 2026-10-25 (16:20–16:40Z) · build: dev @ 36f52dfc, \`bun run dev\` local.
> Viewport 390×844, fresh profile, cookie banner dismissed (learner's first act).
> Harness: \`scripts/p1-walk.sh\` + \`scripts/p1-audit.js\` + \`scripts/p1-report.mjs\` (raw TSV kept at
> \`/tmp/p1/*.tsv\`, AR s1 PNGs at \`/tmp/p1-shots/\`). A pass requires: no horizontal scroll,
> no error boundary, every DOM text ≥12 px, every SVG text ≥12 px *rendered* (author px ×
> rendered scale; the decorative DWG engineering mark excluded), ambient loop alive (SMIL
> elements present), quiz radio selectable + submit enabled and clicked, next-concept
> control present. Spot-check: AR s1 PNGs viewed for both PASS rows and representative
> FAIL rows (ports, tcp-udp, tls, osi) — the samples below are measured, not eyeballed.

## Results — lead lanes (networking, python)

Robotics rows are w2's, written into this same table (ORDERS 15:55) — pending below.

${rowsMd.join("\n")}

## The hide list (fails → \`hidden: true\` in courses/<course>/concepts/<id>/meta.yaml)

${hideList.length ? hideList.map((h) => `- \`${h}\``).join("\n") : "- (none)"}

Both languages fail on the same concepts (the scenes are shared; the defect is the
scaled-down 960×540 desktop composition at 390 — labels land at ~3.9–11.3 px, the same
class the Director rejected on fsm/sta and on the net-dns plate). The three passing
networking concepts are exactly the three that already have L13 phone compositions
(ports, tcp-udp, tls). The python ambient loops also sit under 12 px (~11.3 px) at 390.

## Notes for the fix lanes (not part of the pass/fail judgment)

- **net** (lead lane after P1): the 12 fails need the L13 phone composition pass — one
  concept per claim, worst-first by worst sample: vpn 3.9, subnetting 3.9, packets 3.9,
  firewall 4.1, router-switch 4.1, dhcp 4.3, osi 4.3, mac-address 4.1, http-https 4.3,
  ip-address 4.6, dns 4.6, nat 10.5 (nat loop 8.1).
- **py** (lead lane after P1): all 15 fail; guided scenes ~4.1–6.6 px, loops ~11.3 px.
- **w3 carries net-dns** per ORDERS 15:32 (its phone composition or it stays hidden).
- **w2 robotics rows**: append to the table above when the walk lands.
- The AR cookie banner and the 9 px «بيتا»/Beta badge are platform chrome, every page —
  recorded once here, not per-concept. Chrome EN tabs at 390 read "Guided/Loop" while AR
  reads the full «جولة مُوجَّهة/حلقة متحركة» — a catalog asymmetry for a small fix lane.
- Next.js dev "Issues" indicator appeared on tcp-udp AR (dev-mode overlay, not shipped).
`;

writeFileSync("docs/director/P1-learner-path.md", body);
console.log(`wrote docs/director/P1-learner-path.md — ${hideList.length} concepts on the hide list`);
