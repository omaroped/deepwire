/* ============================================================
   The terms version + hash — the single source of truth for the
   acceptance record (P0 fix, ORDERS 17:25, L24).

   WHY A SEPARATE SERVER-SAFE FILE: the values used to live in
   terms-banner.tsx, a "use client" module. The [locale] layout
   (a server component) reads them to build the pre-paint bootstrap
   script — through the client boundary that import yields the
   client-reference STUBS, so production served
   terms.version === "function(){throw Error("Attempted to call
   TERMS_VERSION() from the server…")}" and every page threw a
   SyntaxError on load. This file has NO directive: both the
   server layout and the client banner import the real strings.

   OPEN ITEM FOR OMAR (director ORDERS 17:25): TERMS_HASH is
   literally "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1" — a
   placeholder ("placeholder-dot-not-ship-before-counsel") that
   ships while counsel reviews the terms text. Left as-is by
   order; bump with the published TERMS_TEXT version.
   ============================================================ */

export const TERMS_VERSION = "beta-1";
export const TERMS_HASH = "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1";
