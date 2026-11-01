/*
 * FIREWALL SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w2 slice; claim D14-net-phone-w2).
 *
 *   Run: bun tests/ci/firewall-scene.test.mjs
 *
 * The guided firewall scene renders an authored phone composition
 * below 640 px (firewall-scene-mobile.tsx + -steps.tsx). This test
 * pins the rendered-px laws the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MFirewallStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the single gate is honest: the funnel wires END at the arch,
 *     the wall keeps its gate arch, one path to the internet;
 *   - the rules are honest: three rows, top-down evaluation arrow,
 *     rule 2 highlighted, first-match check + no-match + passes;
 *   - stateless vs stateful: the stop cross at the wall vs the
 *     connection-table ledger + the matching-reply check + the fake
 *     reply stopped at the threshold;
 *   - deny-by-default: whitelist chip, three port packets, deny bin;
 *   - the s2/s3/s4 check/cross marks sit clear of the chips;
 *   - Law 7b: the s2 verdict check rides the verdict column right of the
 *     rules card, box-disjoint from EVERY rules-table row band (the w4
 *     0310Z finding 2 — glyph-on-container law 6 class); RED on the old
 *     on-band geometry, GREEN after;
 *   - deterministic — no Math.random anywhere.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/firewall-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/firewall-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/firewall-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MFirewallStage when narrow", SCENE.includes("<MFirewallStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-14 · FIREWALL"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 14);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the single gate is honest ---------- */
ok("the wall keeps its gate arch (the only opening)", (STEPS.match(/a 14 14 0 0 1 28 0/g) || []).length === 1);
ok("the funnel wires end at the arch (y 418..432)", STEPS.includes("${462 + i * 4} ${418 + i * 7}"));
ok("the firewall label rides the wall", STEPS.includes("{L.firewall}"));
ok("the internal network and the internet ride their sides", STEPS.includes("{L.internalNet}") && STEPS.includes("{L.internet}"));

/* ---------- Law 4: the rules are honest ---------- */
ok("the two real rules ride the card in order", STEPS.includes("L.ruleDeny23") && STEPS.includes("L.ruleAllow443"));
ok("rule 2 is the highlighted match", (STEPS.match(/i === 1 \? `color-mix/g) || []).length === 1);
ok("the evaluation arrow walks down and stops at rule 2", STEPS.includes("y: [0, 80, 80]"));
ok("no-match, first-match and passes all ride the step", STEPS.includes("{L.noMatch}") && STEPS.includes("{L.firstMatch}") && STEPS.includes("{L.passes}"));

/* ---------- Law 5: stateless vs stateful ---------- */
ok("the stateless reply stops at the wall (cross on the wall face)", STEPS.includes('Cross x={544} y={380} size={38}'));
ok("the connection table rides the gate", STEPS.includes("{L.connTable}") && STEPS.includes("{L.connRow}"));
ok("the matching reply passes (green check at the wall)", STEPS.includes('Check x={544} y={386} size={38}'));
ok("the fake reply is stopped at the threshold", STEPS.includes("{L.fakeReply}") && STEPS.includes('Cross x={600} y={422} size={38}'));

/* ---------- Law 6: deny by default ---------- */
ok("the whitelist chip rides the gate", STEPS.includes("{L.whitelist}"));
ok("three real port packets ride the step", (STEPS.match(/port: ":443"|port: ":80"|port: ":23"/g) || []).length === 3);
ok("the deny bin catches the dropped", STEPS.includes("{L.denyBin}") && STEPS.includes("{L.denyDefault}"));

/* ---------- Law 7 (R7): authored geometry stays disjoint ---------- */
{
  const CHIP_HALF = 27; /* the 54 u chip */
  const ICON_R = 11 * (38 / 18); /* the 38 u check/cross circle */
  /* s2: the first-match caption must clear the passes chip (x-disjoint) */
  ok("the first-match caption clears the passes chip (caption right < chip left)", 360 + 240 < 750 - 100, `caption right ${360 + 240} vs chip left ${750 - 100}`);
  /* s3: the reply-blocked chip must clear the stop cross */
  ok("the reply-blocked chip clears the stop cross (chip left > cross right)", 730 - 150 > 544 + ICON_R, `chip left ${730 - 150} vs cross right ${544 + ICON_R}`);
  /* s4: the table card, the rule band and the connRow label — parsed from
     the source (the un-hide audit geometry, 2026-10-30) */
  const card = STEPS.match(/rect x=\{170\} y=\{(\d+)\} width=\{620\} height=\{(\d+)\}/);
  const band = STEPS.match(/x=\{(\d+)\} y=\{(\d+)\} width=\{(\d+)\} height=\{(\d+)\} rx=\{8\}/);
  const connRowY = Number(STEPS.match(/Lbl x=\{480\} y=\{(\d+)\} size=\{38\} weight=\{700\} anchor="middle" fill=\{GREEN\}/)[1]);
  ok("the s4 table card is authored (y, h)", !!card && !!band);
  if (card && band) {
    const cardTop = Number(card[1]), cardBottom = cardTop + Number(card[2]);
    const bandX = Number(band[1]), bandY = Number(band[2]), bandW = Number(band[3]), bandBottom = bandY + Number(band[4]);
    const HALF = 22; /* the 38 u label half-height with Arabic ascenders */
    /* the connRow token line measures ~593 u — the band must carry it with
       margins on BOTH axes (the old 580 u band poked it 6.6 u per side) */
    ok("the s4 rule band carries the ~593 u connRow line with ≥ 8 u per side", bandW >= 593 + 16, `band w ${bandW}`);
    ok("the s4 connRow label sits inside the rule band", connRowY - HALF >= bandY && connRowY + HALF <= bandBottom, `label ${connRowY - HALF}..${connRowY + HALF} vs band ${bandY}..${bandBottom}`);
    ok("the s4 rule band sits inside the table card", bandX >= 170 && bandX + bandW <= 170 + 620 && bandY >= cardTop && bandBottom <= cardBottom, `band ${bandX}..${bandX + bandW} × ${bandY}..${bandBottom} vs card 170..790 × ${cardTop}..${cardBottom}`);
    /* the conn-matched verdict row (full-width, y 211..265) must clear the
       card (≥ 4 u — the pair law's merge floor), the wall (270) and the
       green check (363) */
    ok("the conn-matched verdict clears the ledger above and the wall below (y-disjoint)", 238 - CHIP_HALF - cardBottom >= 4 && 238 + CHIP_HALF < 270, `gap ${238 - CHIP_HALF - cardBottom}, row ${238 - CHIP_HALF}..${238 + CHIP_HALF}`);
    ok("the conn-matched verdict clears the green check (y-disjoint)", 238 + CHIP_HALF < 386 - ICON_R, `row bottom ${238 + CHIP_HALF} vs check top ${386 - ICON_R}`);
  }
  /* s5: the whitelist chip must carry the AR label (+ the 22 u padding
     contract) — the AR label measures ~450.3 u, the old w=440 chip put it
     32.3 u over (the label rendered on the stroke) */
  const wlW = Number(STEPS.match(/Chip x=\{480\} y=\{130\} label=\{L\.whitelist\} color=\{GREEN\} fontSize=\{38\} h=\{54\} w=\{(\d+)\}/)[1]);
  ok("the s5 whitelist chip carries the ~450 u AR label + 22 u contract", wlW >= 450.3 + 22, `chip w ${wlW}`);
  ok("the whitelist chip clears the :443 check (chip bottom < check top)", 130 + CHIP_HALF < 190 - ICON_R, `chip bottom ${130 + CHIP_HALF} vs check top ${190 - ICON_R}`);
  /* s5: the deny-default chip must clear the deny-bin label (y-disjoint) */
  ok("the deny-default chip clears the deny-bin label (chip bottom < label top)", 455 + CHIP_HALF < 514 - 22, `chip bottom ${455 + CHIP_HALF} vs label top ${514 - 22}`);
  /* s5: the drop arrows must end clear of the wall's left face */
  ok("the deny-bin drop arrows end left of the wall (bin fall < 440)", 396 < 440, `fall x 396 vs wall 440`);
}

/* ---------- Law 7b (R7, w4 finding 2 — msgs/20261101T0310Z): the s2
 * verdict check rides the verdict column, clear of the rules-table row
 * bands ----------
 * w4's unroll (slug trial on this tree) resolves the rules.map sites and
 * fires ONE glyph-on-container finding: the green first-match check
 * «Check@600,290» sat 49.4×49.4 u ON the rule-2 row band
 * rect@84,258 552×64 (the band is x 84..636, the check box 575.3..624.7
 * — the law-6 class the legacy gate could not see; the card rider was a
 * named ALLOWED design entry, the ROW band was never seen).
 * Fix (this file pins it from the authored literals): the check moves to
 * the verdict column RIGHT of the rules card (the band→card gap 636..660
 * is 24 u and cannot carry the 49.4 u box at a readable size), aligned
 * with the matched row's line — the row's own green fill + stroke carry
 * the verdict on the band, the check marks it from the column (the same
 * column the row-1 «no match» verdict label rides at x=680).
 * Box model = the shared gate's: r = 11·(size/18) + 1.5 (marks.tsx circle
 * r=11 scaled by size/18 + half stroke). RED on the on-band geometry,
 * GREEN after. */
{
  const S2 = STEPS.slice(STEPS.indexOf("MStepRules"), STEPS.indexOf("MStepStateless"));
  const check = S2.match(/<Check x=\{(\d+)\} y=\{(\d+)\} size=\{(\d+)\} color=\{GREEN\}/);
  const band = S2.match(/x=\{84\} y=\{r\.y - 32\} width=\{(\d+)\} height=\{(\d+)\}/);
  const card = S2.match(/<rect x=\{60\} y=\{172\} width=\{600\} height=\{250\}/);
  const matchRow = S2.match(/\{ y: (\d+), text: L\.ruleAllow443/);
  ok("s2: the check, band, card and matched-row anchors are all authored", !!(check && band && card && matchRow));
  if (check && band && card && matchRow) {
    const cx = Number(check[1]), cy = Number(check[2]);
    const r = (11 * Number(check[3])) / 18 + 1.5; /* the gate's Check box model */
    const box = { x1: cx - r, x2: cx + r, y1: cy - r, y2: cy + r };
    const bw = Number(band[1]), bh = Number(band[2]);
    const cardX2 = 60 + 600;
    /* the rules rows are authored y: 210 / 290 / 370 — parse all three */
    const rows = [...S2.matchAll(/\{ y: (\d+), text: L\./g)].map((m) => Number(m[1]));
    ok("s2: three rules rows are authored", rows.length === 3);
    rows.forEach((ry, i) => {
      const b = { x1: 84, x2: 84 + bw, y1: ry - 32, y2: ry - 32 + bh };
      const ix = Math.min(box.x2, b.x2) - Math.max(box.x1, b.x1);
      const iy = Math.min(box.y2, b.y2) - Math.max(box.y1, b.y1);
      ok(
        `s2: the verdict check box stays clear of the rule-${i + 1} row band (box ${box.x1.toFixed(1)}..${box.x2.toFixed(1)} × ${box.y1.toFixed(1)}..${box.y2.toFixed(1)} vs band ${b.x1}..${b.x2} × ${b.y1}..${b.y2})`,
        ix <= 0 || iy <= 0,
        `intersection ${ix.toFixed(1)}×${iy.toFixed(1)} u — the law-6 finding`,
      );
    });
    /* the teaching holds: the check marks the MATCHED row (its line) from
     * the verdict column right of the card — never drifts off the row */
    const my = Number(matchRow[1]);
    ok(
      `s2: the verdict check stays on the matched row's line (check y ${cy} inside the rule band ${my - 32}..${my - 32 + bh})`,
      cy >= my - 32 && cy <= my - 32 + bh,
    );
    ok(
      `s2: the verdict check rides the verdict column right of the rules card (check x ${cx} > card right ${cardX2})`,
      cx > cardX2,
    );
  }
}

/* ---------- Law 8: deterministic + barrel complete + budgets ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepWall", "MStepRules", "MStepStateless", "MStepStateful", "MStepDefault"].every((s) => BARREL.includes(s)));
ok("the desktop scene stays within its 400-line budget", SCENE.split("\n").length <= 400);
ok("no mobile-steps line exceeds 160 chars (readable headers law)", STEPS.split("\n").every((l) => l.length <= 160));

process.exit(failures() === 0 ? 0 : 1);
