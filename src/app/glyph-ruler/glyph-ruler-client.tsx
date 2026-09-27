"use client";

/* ============================================================
   S102 — The glyph-ruler client (TEST-ONLY ROUTE; gated by page.tsx per Q1.8)

   A tiny fixed page that renders fixed strings at fixed sizes in
   every font the app ships, so the glyph-ruler harness
   (scripts/glyph-ruler.mjs) can bitmap-hash them. The renderer
   verifies its own determinism: two independent browser runs must
   produce identical hashes, and the committed expected-hash file
   must match — a font substitution, a system-font leak, a Chromium
   text-stack change or a next/font build change all FAIL here,
   before they can poison a single golden.

   Determinism requirements honored by this page:
     - zero client JS beyond the mount marker (no animation, no state)
     - fixed container width, fixed sizes, black-on-white
     - dir/isolation set per row (the RTL/LTR mix is part of the law)
     - fonts load ONLY through the app's self-hosted @font-face
       (next/font) — never the system
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { BLOCKS } from "./glyph-ruler-client-texts";

/* font-family stacks mirroring the app's utilities (font-sans etc.) */
const STYLES = `
  body { margin: 0; background: #ffffff; }
  #glyph-ruler-root { width: 900px; padding: 24px; background: #ffffff; color: #000000; }
  .gr-block { border: 1px solid #000; margin: 0 0 16px 0; padding: 12px; }
  .gr-row { white-space: nowrap; line-height: 1.6; margin: 0 0 8px 0; }
  .gr-ar  { font-family: var(--font-arabic), sans-serif; }
  .gr-arh { font-family: var(--font-arabic-serif), sans-serif; }
  .gr-lat { font-family: var(--font-latin), sans-serif; }
  .gr-mono { font-family: var(--font-mono-latin), monospace; }
`;

export default function GlyphRulerPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  /* the harness waits for window.__GLYPH_RULER_READY */
  useEffect(() => {
    if (ready && rootRef.current) {
      (window as unknown as { __GLYPH_RULER_READY?: boolean }).__GLYPH_RULER_READY = true;
    }
  }, [ready]);

  return (
    <div ref={rootRef} id="glyph-ruler-root" data-glyph-ruler-root>
      <style>{STYLES}</style>
      {BLOCKS.map((b) => (
        <section key={b.id} className="gr-block" data-gr-block={b.id}>
          {b.rows.map((r, i) => (
            <p
              key={i}
              className={`gr-row ${r.cls}`}
              dir={r.dir as "rtl" | "ltr"}
              style={{ fontSize: r.size, isolation: "isolate" }}
            >
              {r.text}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
