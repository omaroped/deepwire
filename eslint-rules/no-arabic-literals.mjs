/* ============================================================
   ADR-0015 / Q5.4 — eslint local rule: no-arabic-literals

   The literals law, second half: a .tsx component or scene must
   not carry Arabic-script string text at all. Arabic lives in
   the i18n catalog (src/lib/i18n/catalog), in typed labels/text
   trees (.ts companions consumed through the registry — the 55
   *-labels.ts pattern), or in content schema (src/content, ADR
   D3). Components render by reference; they never own prose.

   Flags, in .tsx files outside the allowlist:
   1. Literal with a string value containing Arabic-script chars
      (incl. JSX attribute values and string-literal positions).
   2. TemplateLiteral whose static quasis contain Arabic-script
      chars (interpolated templates included — the Arabic may
      live in the cooked quasis).
   3. JSXText containing Arabic-script chars (raw text children
      are text the same way literals are).

   Exempt (non-negotiable, ADR-0015 D3/D4):
     src/lib/i18n/catalog/**   — the AR truth + EN mirror
     src/content/**            — content schema, own review flow

   Scope: .tsx only (labels trees and catalogs are .ts by design;
   the registry/labels layer is the sanctioned string home). The
   Q2 visual-truth bidi detector stays as the runtime net for
   content and catalog strings, which lint cannot see.
   ============================================================ */

const ARABIC_CHAR =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

/** posix-normalized path → allowlist decision (ADR-0015 D3/D4) */
export function isAllowlisted(filename) {
  let p = String(filename).replace(/\\/g, "/");
  // collapse ./ and ../ segments so traversal (catalog/../header.tsx)
  // cannot smuggle a file under the exemption
  const out = [];
  for (const seg of p.split("/")) {
    if (seg === "." || seg === "") continue;
    if (seg === "..") out.pop();
    else out.push(seg);
  }
  p = out.join("/");
  return (
    p.startsWith("src/lib/i18n/catalog/") ||
    p.startsWith("src/content/") ||
    /* Q7.2 — machine-owned generated registry data (manifest carries the
     * bilingual titles/taglines emitted verbatim from courses/**; the
     * source of truth lives in the packages, never edited by hand) */
    p.startsWith("src/generated/")
  );
}

/** text nodes whose cooked value is user-visible source text */
function arabicTextOf(node) {
  if (node.type === "Literal" && typeof node.value === "string") {
    return node.value;
  }
  if (node.type === "TemplateLiteral") {
    const static_ = node.quasis
      .map((q) => q.value.cooked ?? q.value.raw)
      .join("{}");
    if (ARABIC_CHAR.test(static_)) return static_;
  }
  if (node.type === "JSXText") {
    return node.value;
  }
  return null;
}

const rule = {
  meta: {
    type: "problem",
    docs: {
      description:
        "no Arabic-script string text in .tsx — prose lives in the catalog, typed labels trees, or content schema (ADR-0015 D4, Q5.4)",
    },
    schema: [],
    messages: {
      arabicLiteral:
        "Arabic-script text in .tsx — move it into the i18n catalog (src/lib/i18n/catalog, ui.*) or the concept's typed labels/texts .ts tree; components must render by reference, not own prose (ADR-0015 D4)",
    },
  },

  create(context) {
    const filename = context.filename ?? context.getFilename();
    if (isAllowlisted(filename)) return {};

    function check(node) {
      const text = arabicTextOf(node);
      if (text !== null && ARABIC_CHAR.test(text)) {
        context.report({ node, messageId: "arabicLiteral" });
      }
    }
    return {
      Literal: check,
      TemplateLiteral: check,
      JSXText: check,
    };
  },
};

export default rule;
