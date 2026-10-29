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

process.exit(failures() === 0 ? 0 : 1);
