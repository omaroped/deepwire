/*
 * PY CODE-LTR SWEEP — the Q3.5 data-dw-code contract for every code
 * line in the fifteen py-*-loop files (Director ORDERS 17:21, defect 1).
 *
 *   Run: bun tests/ci/py-code-ltr.test.mjs
 *
 * The defect: a Latin-led code line that carries Arabic data
 * (f.write("السطر الأول")) went through MixedLbl's textDir —
 * "Latin-leading mixed with Arabic → rtl" — and the WHOLE line
 * rendered RTL, reordering the call around its own argument
 * (the learner copies ("السطر الأول")f.write — wrong Python).
 *
 * The fix: ALbl's `code` prop forwards to MixedLbl's code mode —
 * forced direction:ltr + unicodeBidi:isolate + data-dw-code="true"
 * (the exact exemption the vt bidi check grants the guided Code
 * primitive), with Arabic fragments inside rendered as rtl-isolated
 * tspans (codeLtrChildren) so the UBA cannot reorder the call.
 *
 * This law pins, per loop, EVERY code-line call site that must carry
 * `code` (the table below is the sweep's own inventory), plus the
 * shared machinery that makes the contract real.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const loopDir = "../../src/components/animations/ambient/python/";

/* ---------- the shared machinery ---------- */
const sharedSrc = readFileSync(new URL("../../src/components/animations/ambient/shared.tsx", import.meta.url), "utf8");
const sceneTextSrc = readFileSync(new URL("../../src/components/animations/scene-text.tsx", import.meta.url), "utf8");
ok("ALbl forwards the code prop to MixedLbl", /code=\{code\}/.test(sharedSrc) && /code\?: boolean/.test(sharedSrc));
ok("MixedLbl's code mode forces the LTR isolate direction", /const dir = code \? "ltr" : textDir\(text\)/.test(sceneTextSrc));
ok("MixedLbl's code mode stamps data-dw-code (the vt exemption contract)", /\{\.\.\.\(code \? \{ "data-dw-code": "true" \} : \{\}\)\}/.test(sceneTextSrc));
ok("MixedLbl's code mode builds codeLtrChildren (Arabic stays rtl islands inside)", /const children = code \? codeLtrChildren\(text\) : codeAwareChildren\(text\)/.test(sceneTextSrc));
ok("codeLtrChildren renders Arabic fragments as rtl-isolated tspans", /direction: "rtl", unicodeBidi: "isolate"/.test(sceneTextSrc) && /codeLtrChildren/.test(sceneTextSrc));

/* ---------- the sweep inventory (per loop: the code-line keys) ----------
   Every entry = one ALbl call site that MUST carry `code`. Derived
   from the 17:21 sweep (the two sub-agents' marked-site reports). */
const SWEEP = {
  "py-files-loop.tsx": ["PY_FILES_LOOP_WITH", "PY_FILES_LOOP_WRITE", "PY_FILES_LOOP_READ", "PY_FILES_LOOP_FILE", "PY_FILES_LOOP_RETURN"],
  "py-loops-loop.tsx": ["item = \"${b}\"", "L.printCode"],
  "py-libraries-loop.tsx": ["L.needLine", "L.importLine", "L.callLine", "L.answerLine"],
  "py-variables-loop.tsx": ["L.bindLbl", "Y_NAME", "X_NAME", "L.readout", "L.stmt5", "L.stmt7", "L.stmtY"],
  "py-dicts-loop.tsx": ["hash(", "user["],
  "py-lists-loop.tsx": ["fruits[${NEW_INDEX}]", "PY_LISTS_LOOP_APPEND", "PY_LISTS_LOOP_POP", "len(fruits)"],
  "py-conditions-loop.tsx": ["PY_CONDITIONS_LOOP_COND", "PY_CONDITIONS_LOOP_IF", "PY_CONDITIONS_LOOP_BODY_T", "PY_CONDITIONS_LOOP_BODY_F", "PY_CONDITIONS_LOOP_SCORE_1", "PY_CONDITIONS_LOOP_SCORE_2"],
  "py-exceptions-loop.tsx": ["L.tryKw", "L.stmtRisky", "L.ballLbl", "L.exceptCaught", "L.stmtNext", "L.tryExec", "L.resultValue", "L.finallyCall", "L.handlerRuns"],
  "py-functions-loop.tsx": ["PY_FUNCTIONS_LOOP_FN", "PY_FUNCTIONS_LOOP_X1", "PY_FUNCTIONS_LOOP_BODY"],
  "py-modules-loop.tsx": ["PY_MODULES_LOOP_STMT", "PY_MODULES_LOOP_CALL", "PY_MODULES_LOOP_RES", "PY_MODULES_LOOP_MODULE", "PY_MODULES_LOOP_GATE", "{s}", "{n}", "{s}"],
  "py-tuples-loop.tsx": ["{v}", "{nm}", "{v}", "TUPLE_VALS[i]"],
  "py-operators-loop.tsx": ["e.op", "= ${e.result}"],
  "py-sets-loop.tsx": ["for v in [", "\"my_set\"", "${v}", "${v}", "completeSet[", "DUP.value", "s.add(", "my_set = {${grownSet.join", "my_set = {${completeSet.join", "in my_set → "],
  "py-types-loop.tsx": ["\n        x\n", "{sp.v}", "{sp.t}", "type(x)"],
  "py-oop-loop.tsx": ["L.klass", "L.attrsLine", "L.objName", "L.attrName", "L.attrBatteryCard", "L.attrBatteryNewCard", "L.callLine"],
};

/* the key match is structural: the key fragment must appear inside an
   ALbl block whose OPENING tag carries ` code` */
const alblBlocks = (src) => src.match(/<ALbl\b[^>]*>[\s\S]*?<\/ALbl>/g) || [];
const siteMarked = (src, keyFragment) => {
  const blocks = alblBlocks(src);
  for (const b of blocks) {
    if (!b.includes(keyFragment)) continue;
    const openTag = b.slice(0, b.indexOf(">") + 1);
    return /<ALbl\b/.test(openTag) && /\bcode\b/.test(openTag);
  }
  return null; /* the key fragment does not exist — the entry is wrong */
};

let total = 0;
for (const [file, keys] of Object.entries(SWEEP)) {
  const src = readFileSync(new URL(loopDir + file, import.meta.url), "utf8");
  const blocks = alblBlocks(src);
  for (const key of keys) {
    total++;
    const marked = siteMarked(src, key);
    ok(`${file}: the code line "${key.slice(0, 28)}" carries the Q3.5 code contract`, marked === true);
  }
  /* the file carries no OTHER stray marks than the table (the contract
     is exactly the sweep — no decorative code props) */
  const marks = blocks.filter((b) => /\bcode\b/.test(b.slice(0, b.indexOf(">") + 1))).length;
  ok(`${file}: exactly ${keys.length} code-line site(s) marked (found ${marks})`, marks === keys.length);
}
ok(`the sweep inventories ${total} code lines across ${Object.keys(SWEEP).length} loops`, total >= 70);

const f = failures();
if (f) {
  console.error(`✗ py-code-ltr: ${f} law(s) broken`);
  process.exit(1);
}
console.log(`✓ py-code-ltr: all ${total}+ code lines LTR-isolated across the 15 py loops`);
