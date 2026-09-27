/* ============================================================
   ADR-0015 / Q5.3 — eslint local rule: no-inline-bilingual

   The literals law, first half: a component or scene must never
   *pick between bilingual string literals inline*. Strings live
   in the i18n catalog (ui.*) or in typed labels trees consumed
   through the registry; content keeps its own bilingual schema
   (src/content, ADR D3) and is accessed by reference, never by
   re-stating literals at the call site.

   Flags:
   1. ConditionalExpression whose test compares (== / ===) any
      expression against the string literal "ar" or "en" (either
      operand order) when at least one of these holds:
        a. a string literal deep inside the consequent or the
           alternate contains Arabic-script characters;
        b. both branches are bare string literals (or expression-
           free template literals) — unless BOTH values belong to
           the closed exempt set below (pure lang/dir tokens and
           content-schema field names, i.e. selector ternaries,
           not prose picks).
   2. CallExpression to `ambText` (the deleted M71.1 helper — its
      last call site and the helper itself were removed in Q5.3;
      the rule keeps the grave sealed).
   3. CallExpression to the content accessor `pick` with a string
      literal argument — the accessor takes content REFERENCES,
      never literals (that would be ambText through the fence).

   Exempt branch-literal set (closed; document before extending):
     "ar" "en"       — lang attribute / toggle selectors
     "rtl" "ltr"     — dir attribute selectors
     "title" "titleEn" — content-schema field-name selectors

   Scope: all first-party src/** (.ts/.tsx). Infrastructural
   dispatch (getCatalog → identifier branches, reading-speed
   numeric constants) passes by construction.
   ============================================================ */

const ARABIC_CHAR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

const EXEMPT_BRANCH_LITERALS = new Set(["ar", "en", "rtl", "ltr", "title", "titleEn"]);

function isLangCompare(test) {
  // matches  X === "ar" | "ar" === X  (== and ===)
  if (!test || test.type !== "BinaryExpression") return false;
  if (!["===", "=="].includes(test.operator)) return false;
  const a = test.left;
  const b = test.right;
  const isArEnLiteral = (n) => n && n.type === "Literal" && (n.value === "ar" || n.value === "en");
  return isArEnLiteral(a) || isArEnLiteral(b);
}

/** bare string literal or an expression-free template literal */
function bareString(node) {
  if (!node) return null;
  if (node.type === "Literal" && typeof node.value === "string") return node.value;
  if (
    node.type === "TemplateLiteral" &&
    node.expressions.length === 0 &&
    node.quasis.length === 1
  ) {
    return node.quasis[0].value.cooked ?? node.quasis[0].value.raw;
  }
  return null;
}

/** deep walk: does this subtree contain a string literal with Arabic script? */
function hasArabicLiteral(node, seen = new Set()) {
  if (!node || typeof node.type !== "string" || seen.has(node)) return false;
  seen.add(node);
  const s = bareString(node);
  if (s !== null && ARABIC_CHAR.test(s)) return true;
  // interpolated template literals: Arabic may live in the static quasis
  if (node.type === "TemplateLiteral") {
    for (const q of node.quasis) {
      const text = q.value.cooked ?? q.value.raw;
      if (text && ARABIC_CHAR.test(text)) return true;
    }
  }
  for (const key of Object.keys(node)) {
    if (key === "parent") continue;
    const child = node[key];
    if (Array.isArray(child)) {
      for (const c of child) if (hasArabicLiteral(c, seen)) return true;
    } else if (child && typeof child === "object" && typeof child.type === "string") {
      if (hasArabicLiteral(child, seen)) return true;
    }
  }
  return false;
}

const rule = {
  meta: {
    type: "problem",
    docs: {
      description: "no bilingual string picks inline — strings live in the catalog or typed labels trees (ADR-0015 D4, Q5.3)",
    },
    schema: [],
    messages: {
      bilingualPick:
        "inline bilingual pick — move both strings into the i18n catalog (src/lib/i18n/catalog, ui.*) or the scene's typed labels tree; components must not branch on lang for literals (ADR-0015 D4)",
      ambText:
        "ambText was deleted in Q5.3 — move the strings into the catalog / labels tree and consume the per-lang slice (ADR-0015 D4)",
      pickLiteral:
        "content accessor `pick` takes content references, not string literals — inline literals defeat the catalog law (ADR-0015 D3/D4)",
    },
  },

  create(context) {
    return {
      ConditionalExpression(node) {
        if (!isLangCompare(node.test)) return;
        const con = node.consequent;
        const alt = node.alternate;

        // (a) Arabic script anywhere in either branch — always a violation
        if (hasArabicLiteral(con) || hasArabicLiteral(alt)) {
          context.report({ node, messageId: "bilingualPick" });
          return;
        }

        // (b) both branches bare string literals → selector or prose pick;
        //     pass only when BOTH values are closed-set selectors
        const conStr = bareString(con);
        const altStr = bareString(alt);
        if (conStr !== null && altStr !== null) {
          if (!EXEMPT_BRANCH_LITERALS.has(conStr) || !EXEMPT_BRANCH_LITERALS.has(altStr)) {
            context.report({ node, messageId: "bilingualPick" });
          }
        }
      },

      CallExpression(node) {
        const callee = node.callee;
        if (callee.type === "Identifier" && callee.name === "ambText") {
          context.report({ node, messageId: "ambText" });
          return;
        }
        if (
          callee.type === "Identifier" &&
          (callee.name === "pick" || callee.name === "bi") &&
          node.arguments.some((a) => bareString(a) !== null)
        ) {
          context.report({ node, messageId: "pickLiteral" });
        }
      },
    };
  },
};

export default rule;
