/* rb-sta-kit — the rb-see-think-act single-source law (RB2-w5, ORDERS 02:30 IM).
 *
 * DIRECTOR.md §5 (D13 group note): swap in MobileRobotGlyph / ArmGlyph wherever
 * a robot appears — and LAW §8 (FINISH-LINE §8.2, ticked at allowlist 0 by w8's
 * d282be42): rb-kit is the only robot/drawing code. rb-see-think-act's act
 * node icon (circle + 6 quantized spokes + the 180° command spin) lived as
 * ActMotorGlyph in rb-see-think-act-kit.tsx — the gate's anchor-only ALLOWED
 * tripwire (owner w5) — until w8's 8397a97b moved it VERBATIM into
 * rb-kit/actuator-glyphs.tsx as ActMotorIcon (ACT as a prop, 0310Z msg to w5).
 *
 * This law pins the move so it cannot silently regress (the icon's name does
 * not even match the gate's BANNED_DEF regex — only THIS law guards it):
 *   a. the definition lives in rb-kit/actuator-glyphs.tsx (exported function);
 *   b. the rb-kit barrel exports ActMotorIcon;
 *   c. rb-see-think-act-kit.tsx holds NO local definition — only the
 *      re-export from "./rb-kit" (single source, no copy);
 *   d. the desktop s1 consumer renders the kit icon through that re-export;
 *   e. the mobile CycleNodes rides the same single source;
 *   f. w8's gate carries NO rb-see-think-act ALLOWED entry and its ratchet
 *      pin is 0 (the tripwire is dead, not dormant);
 *   g. the drawing is still the VERBATIM one: the same 6-fold spoke angles,
 *      the r=50 body, the r=11 hub cap and the 180° spin (0.65 s, times
 *      0/0.3/1) — a silent redraw fails here.
 *
 * BORN RED at 9767a5f9 (pre-move: definition in sta-kit, consumers on the
 * local glyph, ratchet pin 4 with the w5 tripwire entry) — proof in
 * docs/evidence/D/RB2/rb-see-think-act/law/. GREEN at the move tip. */

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
let failures = 0;
const ok = (name, cond) => {
  console.log(`${cond ? "✓" : "✗"} ${name}`);
  if (!cond) failures++;
};

const read = (p) => readFileSync(join(ROOT, p), "utf8");

/* a+b: the definition and the barrel export live in the kit */
const kitSrc = read("src/components/animations/robotics/rb-kit/actuator-glyphs.tsx");
ok("a. rb-kit/actuator-glyphs.tsx defines ActMotorIcon (exported function)", /export function ActMotorIcon\s*\(/.test(kitSrc));
const barrel = read("src/components/animations/robotics/rb-kit/index.ts");
ok("b. the rb-kit barrel exports ActMotorIcon", /export\s*\{[^}]*ActMotorIcon[^}]*\}\s*from\s*"\.\/actuator-glyphs"/.test(barrel));

/* c: the concept kit keeps NO local definition — only the re-export */
const staKit = read("src/components/animations/robotics/rb-see-think-act-kit.tsx");
ok("c1. rb-see-think-act-kit.tsx has NO local ActMotor definition", !/export\s+(?:function|const)\s+ActMotor(?:Glyph|Icon)\b/.test(staKit));
ok("c2. rb-see-think-act-kit.tsx re-exports ActMotorIcon from ./rb-kit", /export\s*\{\s*ActMotorIcon\s*\}\s*from\s*"\.\/rb-kit"/.test(staKit));

/* d+e: both compositions render the kit icon through the single source */
const desk = read("src/components/animations/robotics/rb-see-think-act-scene-steps.tsx");
ok("d. desktop s1 renders <ActMotorIcon ACT={ACT} …/> from the kit re-export", /<ActMotorIcon\s+ACT=\{ACT\}\s+spinAt=\{BEAT\.spinAt\}\s*\/>/.test(desk));
const mob = read("src/components/animations/robotics/rb-see-think-act-scene-mobile-steps.tsx");
ok("e. mobile CycleNodes rides the same kit icon (ACT as the node anchor)", /Glyph:\s*\(\)\s*=>\s*<ActMotorIcon\s+ACT=\{ACT\}\s*\/>/.test(mob));

/* f: the tripwire is dead — no sta-kit ALLOWED entry, ratchet pin 0 */
const gate = read("tests/ci/rb-kit-only.test.mjs");
ok("f1. rb-kit-only carries NO rb-see-think-act ALLOWED entry", !/rb-see-think-act-kit\.tsx",\s*name:/.test(gate));
const pin = gate.match(/ALLOWED\.length,\s*(\d+)\)/);
ok("f2. the rb-kit-only ratchet pin is 0 (shrink-only, at the floor)", !!pin && pin[1] === "0");

/* g: the drawing is still the verbatim one (a silent redraw fails here) */
const fn = kitSrc.slice(kitSrc.indexOf("export function ActMotorIcon"));
const fnBody = fn.slice(0, fn.indexOf("\nexport ", 1) === -1 ? fn.length : fn.indexOf("\nexport ", 1));
ok("g1. the 6-fold spoke angles are unchanged [-20,40,100,160,220,280]", fnBody.includes("[-20, 40, 100, 160, 220, 280]"));
ok("g2. the r=50 body + r=11 hub cap are unchanged", /r=\{50\}/.test(fnBody) && /r=\{11\}/.test(fnBody));
ok("g3. the 180° command spin keeps its beat (0.65 s, times 0/0.3/1)", /rotate:\s*\[0,\s*0,\s*180\]/.test(fnBody) && /duration:\s*0\.65/.test(fnBody) && /times:\s*\[0,\s*0\.3,\s*1\]/.test(fnBody));
ok("g4. ACT stays a prop — no kit import statement reaches @/lib/sta", !/^import\b[^\n]*@\/lib\/sta/m.test(kitSrc));

console.log(`\nrb-sta-kit: ${failures === 0 ? "ALL GREEN — the act icon is single-sourced in rb-kit" : `${failures} FAILURES`}`);
process.exit(failures === 0 ? 0 : 1);
