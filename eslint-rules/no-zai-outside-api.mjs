/* ============================================================
   Q9.4 — eslint local rule: no-zai-outside-api

   Client-graph isolation law: z-ai-web-dev-sdk is a node-only,
   credentialed SDK. It must never appear in a client chunk, and
   the only sanctioned seam between the app graph and the SDK is
   the tutor API route src/app/api/** (today: api/explain — the
   adapter documented in docs/plan/tutor-provider.md).

   Flags, in any linted file outside the allowlist, any static
   import, re-export, dynamic import(), or require() whose
   module source is "z-ai-web-dev-sdk" (or a subpath of it).

   Exempt (non-negotiable):
     src/app/api/**            — the server-only seam
     scripts/vlm-review.mjs    — node-side tooling (defensive
     scripts/visual-sequence.mjs  require, never bundled by
                                Next; allowlist is
                                shrinking-only, see the doc)

   Proof the invariant holds at build time lives in
   docs/plan/tutor-provider.md (chunks rg proof); this rule
   keeps it true at authoring time.
   ============================================================ */

const SDK_SOURCE = /^z-ai-web-dev-sdk(\/.+)?$/;
const ALLOWED_PREFIX = "src/app/api/";
/** tooling-only exceptions — node scripts run by CI/reviewers, never imported by app code; shrinking-only */
const TOOLING_ALLOWLIST = new Set([
  "scripts/vlm-review.mjs",
  "scripts/visual-sequence.mjs",
]);

/** any filename → repo-relative posix path. Flat config hands the rule
 *  ABSOLUTE filenames, so strip the process.cwd() prefix (case-insensitive
 *  for portability), then collapse ./ and ../ segments (same traversal
 *  hardening as no-arabic-literals: "src/app/api/../../x.ts" cannot
 *  smuggle a file into the seam). */
export function toRepoRel(filename) {
  let p = String(filename).replace(/\\/g, "/");
  const cwd = String(process.cwd()).replace(/\\/g, "/").replace(/\/+$/, "");
  if (cwd && p.toLowerCase().startsWith(`${cwd.toLowerCase()}/`)) {
    p = p.slice(cwd.length + 1);
  }
  const out = [];
  for (const seg of p.split("/")) {
    if (seg === "." || seg === "") continue;
    if (seg === "..") out.pop();
    else out.push(seg);
  }
  return out.join("/");
}

/** repo-relative posix path → allowlist decision */
export function isAllowlisted(repoRel) {
  return String(repoRel).startsWith(ALLOWED_PREFIX) || TOOLING_ALLOWLIST.has(String(repoRel));
}

/** the module specifier node, if it names the SDK (Literal only —
 *  a computed/templated specifier is flagged by review, not here) */
function sdkSourceOf(source) {
  if (!source || source.type !== "Literal" || typeof source.value !== "string") return null;
  return SDK_SOURCE.test(source.value) ? source : null;
}

const rule = {
  meta: {
    type: "problem",
    docs: {
      description:
        "z-ai-web-dev-sdk is server-only: it may be imported only inside src/app/api/** (the tutor seam, Q9.4)",
    },
    schema: [],
    messages: {
      zaiOutsideApi:
        "z-ai-web-dev-sdk is server-only (node-only SDK, credentialed) — import it only inside src/app/api/** (today: api/explain, the tutor seam); client code must cross the HTTP boundary instead. Tooling exceptions (never bundled): scripts/vlm-review.mjs, scripts/visual-sequence.mjs. See docs/plan/tutor-provider.md",
    },
  },

  create(context) {
    const rel = toRepoRel(context.filename ?? context.getFilename());
    if (isAllowlisted(rel)) return {};

    function checkSource(source) {
      const node = sdkSourceOf(source);
      if (node) context.report({ node, messageId: "zaiOutsideApi" });
    }
    return {
      ImportDeclaration: (n) => checkSource(n.source),
      ExportNamedDeclaration: (n) => checkSource(n.source),
      ExportAllDeclaration: (n) => checkSource(n.source),
      ImportExpression: (n) => checkSource(n.source),
      CallExpression: (n) => {
        /* covers CJS require() (incl. createRequire-bound calls that
         * keep the conventional name) and require.resolve-ish first args */
        if (n.callee.type !== "Identifier" || n.callee.name !== "require") return;
        checkSource(n.arguments[0]);
      },
    };
  },
};

export default rule;
