"use client";

/* S303 clean fixture — the framer mover claims its idea. */
import React from "react";
import { motion } from "framer-motion";

export function FixAScene() {
  return (
    <svg viewBox="0 0 960 540">
      <motion.g data-motion-map="step1-enter:alpha" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <rect x={100} y={100} width={80} height={40} rx={8} />
      </motion.g>
    </svg>
  );
}
