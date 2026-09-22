"use client";

/* S303 BROKEN fixture — two more defects planted:
   1. the claim references an UNDECLARED idea (nope) — unknown-idea
   2. the claim sits on a plain <rect> that NEVER MOVES — tombstone */
import React from "react";
import { motion } from "framer-motion";

export function FixAScene() {
  return (
    <svg viewBox="0 0 960 540">
      <motion.g data-motion-map="x:nope" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <rect x={100} y={100} width={80} height={40} rx={8} />
      </motion.g>
      <rect data-motion-map="tombstone:alpha" x={300} y={300} width={60} height={20} rx={4} />
    </svg>
  );
}
