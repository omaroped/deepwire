"use client";

/* ============================================================
   M85 — useReveal: IntersectionObserver scroll reveal
   Replaces framer-motion's useInView on the landing shell so
   the initial route ships without the motion library.
   Fires once (matching the old `once: true` semantics).
   ============================================================ */

import { useEffect, useRef, useState } from "react";

export function useReveal<T extends HTMLElement>(margin = "-40px"): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (seen) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);

  return [ref, seen];
}
