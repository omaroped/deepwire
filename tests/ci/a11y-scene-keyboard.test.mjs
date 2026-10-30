/*
 * A11Y SOURCE LAW — keyboard-operable scene controls (w7, FINISH-LINE §7,
 * ORDERS 01:05 Berlin Oct 30; AGENT-RULES R10.3).
 *
 * The defect (found by the w7 audit on dev @ dc7c6807): guided scenes carry
 * mouse-only controls — JSX nodes with onClick but no keyboard path:
 *   - ip-address-scene.tsx  BitCell-style bit rects: cursor-pointer + onClick,
 *     no role/tabIndex/onKeyDown (the core what-if toggle of step 5);
 *   - rb-ik-scene.tsx / rb-ik-scene-mobile.tsx  branch toggles declare
 *     role="button" + aria-label but no tabIndex and no Enter/Space handler,
 *     so they are announced yet unreachable and inert for keyboard users;
 *   - py-variables-scene{,-mobile}.tsx  ±1/±5 steppers: onClick circles,
 *     nothing else.
 * The correct house pattern already exists in marks.tsx BitCell and
 * ports-scene.tsx: role="button" + tabIndex={0} + Enter/Space + name.
 *
 * The law (source level, TypeScript AST — no regex fragility):
 *   1. In every scene component under src/components/animations (all .tsx), an
 *      intrinsic element that carries onClick must either be a native
 *      interactive element (button/a/input/textarea/select) or declare ALL of:
 *      role="button" (or an equivalent ARIA widget role), tabIndex, an
 *      onKeyDown handler, and an accessible name (aria-label / aria-
 *      labelledby / aria-pressed state label).
 *   2. DEBT RATCHET (R16.3 — ratchets only tighten): violations may exist
 *      ONLY inside files whose owning lane is ACTIVE (declared below with
 *      the coordination message that carries the exact fix). A violation in
 *      any other file fails. The debt total may only shrink; when an owner
 *      lands the fix they delete their row and lower DEBT_RATCHET.
 *      w7 does not edit those files — own-files-only law.
 *
 *   Run: bun tests/ci/a11y-scene-keyboard.test.mjs   (pure node, < 60 s)
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import ts from "typescript";
import { ok, strictEq, failures } from "./assert.mjs";

const ROOT = join(import.meta.dir, "..", "..");
const ANIM = join(ROOT, "src", "components", "animations");

/* Debt: file → which active lane owns the fix (msg ref). Locked total below.
 * When the owner lands the fix, they delete the row and lower the ratchet. */
const DEBT = {
  "src/components/animations/python/py-variables-scene.tsx":
    "w1 D14-py phone-scene lane — msgs/ (exact diff sent 2026-10-30)",
  "src/components/animations/python/py-variables-scene-mobile.tsx":
    "w1 D14-py phone-scene lane — msgs/ (exact diff sent 2026-10-30)",
};
const DEBT_RATCHET = 2; // current debt sites; may only shrink

const NATIVE = new Set(["button", "a", "input", "textarea", "select", "option"]);
const WIDGET_ROLES = new Set([
  "button", "switch", "checkbox", "radio", "tab", "option", "menuitem", "slider",
]);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (name.endsWith(".tsx")) yield p;
    else try { yield* walk(p); } catch { /* not a dir */ }
  }
}

/* intrinsic tag behind motion.* wrappers (motion.g renders <g>) */
const intrinsicOf = (tag) => (tag.startsWith("motion.") ? tag.slice(7) : tag);

function attr(node, name) {
  return node.attributes.properties.find(
    (p) => ts.isJsxAttribute(p) && p.name.escapedText === name
  );
}
const staticString = (a) =>
  a && a.initializer && ts.isStringLiteral(a.initializer)
    ? a.initializer.text
    : null;
/* an attribute counts as present when it is spelled with any real
   initializer — the house pattern gates role/tabIndex/onKeyDown on an
   `interactive` flag (marks.tsx BitCell): `interactive ? X : undefined`.
   A literal `role={undefined}` still counts as absent. */
const present = (a) => {
  if (!a) return false;
  const init = a.initializer;
  if (!init) return true; // boolean shorthand
  if (ts.isIdentifier(init) && init.escapedText === "undefined") return false;
  return true;
};

function scanFile(file) {
  const rel = relative(ROOT, file).split(sep).join("/");
  const src = readFileSync(file, "utf8");
  const sf = ts.createSourceFile(rel, src, ts.ScriptTarget.Latest, true, ts.TSX);
  const found = [];
  const visit = (node) => {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const rawTag = node.tagName.getText(sf);
      const tag = intrinsicOf(rawTag);
      const onClick = attr(node, "onClick");
      if (onClick && !NATIVE.has(tag.toLowerCase())) {
        const role = staticString(attr(node, "role"));
        const hasRole = (role !== null && WIDGET_ROLES.has(role)) || (role === null && present(attr(node, "role")));
        const hasTabIndex = present(attr(node, "tabIndex"));
        const hasKey =
          present(attr(node, "onKeyDown")) ||
          present(attr(node, "onKeyUp")) ||
          present(attr(node, "onKeyPress"));
        const named =
          present(attr(node, "aria-label")) ||
          present(attr(node, "aria-labelledby")) ||
          present(attr(node, "aria-pressed"));
        if (!hasRole || !hasTabIndex || !hasKey || !named) {
          found.push({
            file: rel,
            line: sf.getLineAndCharacterOfPosition(node.getStart()).line + 1,
            tag: rawTag,
            missing: [
              !hasRole ? "role" : null,
              !hasTabIndex ? "tabIndex" : null,
              !hasKey ? "onKeyDown" : null,
              !named ? "name" : null,
            ].filter(Boolean),
          });
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return found;
}

let violations = [];
for (const file of walk(ANIM)) {
  violations = violations.concat(scanFile(file));
}

const unknown = violations.filter((v) => !(v.file in DEBT));
const debt = violations.filter((v) => v.file in DEBT);

ok("every scene onClick element is keyboard-operable outside declared debt", unknown.length === 0);
if (unknown.length) {
  for (const v of unknown) {
    console.log(`   ✗ ${v.file}:${v.line} <${v.tag}> missing ${v.missing.join(", ")}`);
  }
}
strictEq(
  "debt ratchet: violation sites ≤ locked count (R16.3 — may only shrink)",
  debt.length <= DEBT_RATCHET,
  true
);
console.log(`   debt sites: ${debt.length} (ratchet ${DEBT_RATCHET})`);
for (const v of debt) {
  console.log(`   · ${v.file}:${v.line} <${v.tag}> missing ${v.missing.join(", ")} — owner row in DEBT`);
}

process.exit(failures() === 0 ? 0 : 1);
