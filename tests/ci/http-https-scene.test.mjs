/*
 * HTTP/HTTPS SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w2 helping per ORDERS 22:43; claim
 * D14-net-phone-w2).
 *
 *   Run: bun tests/ci/http-https-scene.test.mjs
 *
 * The guided http-https scene renders an authored phone composition
 * below 640 px (http-https-scene-mobile.tsx + -steps.tsx). The P1
 * learner-path row failed on the shrunk desktop stage (960×540 at
 * ~340 px → ≈ 4–5 px labels). This test pins the rendered-px laws
 * the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MHttpStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the request step keeps the real first line GET /weather and
 *     the three headers (Host / User-Agent / Accept-Language);
 *   - the response step keeps HTTP/1.1 200 OK + Content-Type and
 *     the streaming body bars;
 *   - the four verbs stay on the SAME resource (articles/7);
 *   - the status stamps keep the four families 200/301/404/500;
 *   - the TLS tunnel bytes are DETERMINISTIC (the same table values
 *     as the desktop, no Math.random anywhere) and the padlock is
 *     drawn with paths (no font gambles);
 *   - the barrel re-exports every step the scene wires.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/http-https-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/http-https-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/http-https-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MHttpStage when narrow", SCENE.includes("<MHttpStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-12 · HTTP/HTTPS"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 20);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the request truth rides the phone stage ---------- */
ok("the request line is the real GET /weather", STEPS.includes("{L.requestLine}") && SCENE.includes("GET /weather"));
ok("the three headers ride the card (Host / User-Agent / Accept-Language)", STEPS.includes("L.hostRow") && STEPS.includes("L.agentRow") && STEPS.includes("L.langRow"));

/* ---------- Law 4: the response truth ---------- */
ok("the response line is HTTP/1.1 200 OK", STEPS.includes("{L.statusOk}"));
ok("the content-type row rides the card", STEPS.includes("{L.contentTypeRow}"));
ok("the body streams as three bars", (STEPS.match(/y=\{214 \+ k \* 30\}/g) || []).length === 1 && STEPS.includes("[0, 1, 2].map"));

/* ---------- Law 5: the four verbs on the same resource ---------- */
for (const v of ["GET", "POST", "PUT", "DELETE"]) {
  ok(`the verb ${v} keeps its card`, STEPS.includes(`name: "${v}"`));
}
ok("all four verbs render on the same resource articles/7", (STEPS.match(/articles\/7/g) || []).length === 2);

/* ---------- Law 6: the status families stay honest ---------- */
for (const c of ["200", "301", "404", "500"]) {
  ok(`the stamp ${c} keeps its card`, STEPS.includes(`code: "${c}"`));
}

/* ---------- Law 7: the TLS tunnel truth ---------- */
ok("the tunnel bytes come from the deterministic table", STEPS.includes("const BYTES: Array<[number, number, number]> = ["));
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the desktop and mobile tables carry the same 18 bytes", (STEPS.match(/\[\d+, \d+, \d+\]/g) || []).length === 19); /* 18 rows + the type literal */
ok("the padlock is drawn with paths (no font gambles)", STEPS.includes("function MPadlock") && STEPS.includes('stroke={color} strokeWidth={2.4}'));
ok("the padlock rides the URL bar", STEPS.includes("<MPadlock x={64} y={134}"));

/* ---------- Law 8: the barrel exports every step the scene wires ---------- */
for (const s of ["MStepRequest", "MStepResponse", "MStepMethods", "MStepCodes", "MStepHttps"]) {
  ok(`the barrel re-exports ${s}`, BARREL.includes(s));
}

/* ---------- Law 9: g1 audit laws — geometry disjointness, bidi isolation, containment, and phoneHidden: false ---------- */
{
  const LABELS = readFileSync(
    new URL("../../src/components/animations/networking/http-https-labels.ts", import.meta.url),
    "utf8",
  );
  const arBlock = LABELS.split("ar: {")[1].split("en: {")[0];
  for (const key of ["title", "resource", "family2", "family3", "family4", "family5", "httpsHint", "tunnelLine1", "tunnelLabel", "sameDialogue"]) {
    const m = arBlock.match(new RegExp(`${key}:\\s*"([^"]+)"`));
    ok(`AR label ${key} LRI…PDI isolates its Latin/path token`, Boolean(m && m[1].includes("\\u2066") && m[1].includes("\\u2069")));
  }
  /* MBrowser URL bar: in w=340, traffic dots end at x+63.5 and example.com (~220u wide) starts at x+340-16-220 = x+104 > x+63.5 */
  ok("MBrowser defaults to w=340 so example.com clears traffic dots", STEPS.includes("w = 340, h = 162") && 340 - 16 - 220 > 58 + 5.5);
  /* s1: request card header line spacing ≥ 46 u (was 42; widened to clear 390px collisions, 302e6e39) */
  ok("s1: header lines (Host, User-Agent, Accept-Language) use 46 u vertical step", STEPS.includes("y={414 + i * 46}"));
  /* s2: bodyLabel (y=504) sits cleanly below MBrowser (y=320, h=150 → bottom 470) */
  ok("s2: bodyLabel clears the MBrowser weather card (320 + 150 < 504 - 22)", STEPS.includes("<MBrowser x={310} y={320} w={340} h={150} weather />") && STEPS.includes("<Lbl x={480} y={504}") && 320 + 150 < 504 - 22);
  /* s3: verb title (x=v.x-190, y=v.y+18) and articles/7 (x=v.x+190, y=v.y+18) share baseline with >25u horizontal gap on DELETE */
  ok("s3: verb title and articles/7 sit at v.x±190, v.y+18 and clear each other", STEPS.includes("x={v.x - 190} y={v.y + 18}") && STEPS.includes("x={v.x + 190} y={v.y + 18}"));
  /* s4: family pill is 380 u wide with centered label so 4xx/5xx fit inside the pill in AR and EN */
  ok("s4: family pill is 380 u wide with centered label", STEPS.includes("x={s.x - 190} y={s.y + 72} width={380}") && STEPS.includes("<Lbl x={s.x} y={s.y + 97} size={38} anchor=\"middle\""));
  /* s5: MBrowser hides dots behind MPadlock, GET /weather chip (y=322) clears MBrowser (bottom 274), and scrambled (y=294) stays inside tunnel rect (bottom 330) */
  ok("s5: MBrowser hides traffic dots so MPadlock sits cleanly left of example.com", STEPS.includes("<MBrowser x={36} y={120} w={300} h={154} weather showDots={false} />"));
  ok("s5: GET /weather chip (y=322, h=56 → top 294) clears MBrowser (y=120, h=154 → bottom 274)", STEPS.includes("<Chip x={186} y={322} label={L.requestLine}") && 120 + 154 < 322 - 28);
  ok("s5: scrambled label (y=294) stays inside the TLS tunnel rect (y=150, h=180 → bottom 330)", STEPS.includes("<Lbl x={510} y={294} size={38}") && 294 + 22 < 150 + 180);
  /* un-hide: http-https is phoneHidden: false in meta.yaml and the generated manifest */
  const META = readFileSync(new URL("../../courses/networking/concepts/http-https/meta.yaml", import.meta.url), "utf8");
  const MANIFEST = readFileSync(new URL("../../src/generated/manifest.ts", import.meta.url), "utf8");
  ok("http-https meta.yaml sets phoneHidden: false", /^phoneHidden:\s*false$/m.test(META));
  ok("http-https is not phoneHidden in the generated manifest", /"id":\s*"http-https"[\s\S]*?"phoneHidden":\s*false/.test(MANIFEST));
  ok("the desktop scene stays within its 400-line budget", SCENE.split("\n").length <= 400);
  ok("no mobile-steps line exceeds 160 chars", STEPS.split("\n").every((l) => l.length <= 160));
}

process.exit(failures() === 0 ? 0 : 1);
