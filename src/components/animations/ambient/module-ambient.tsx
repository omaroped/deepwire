"use client";

/* ============================================================
   Module ambient loops — the module-themed loops shown in the
   hero and on concept cards whose bespoke loop ships later.
   Each scene tells one true story, pure SMIL, zero JS per frame:
   - networking: request → router → server → response round trip
     (module-ambient-net.tsx)
   - robotics:  IK-solved pick-and-place arm, conveyor → bin
     (module-ambient-rb.tsx)
   - python:    a 5-line program executing with live variables
     (module-ambient-py.tsx)
   Titles and node labels follow the page language.
   ============================================================ */

import React from "react";
export { PYTHON_AMBIENT_LABELS } from "./module-ambient-texts";
export { ROBOTICS_AMBIENT_LABELS } from "./module-ambient-texts";
export { NETWORKING_AMBIENT_LABELS } from "./module-ambient-texts";
import type { AmbientSceneProps } from "../registry";
import {
  NETWORKING_AMBIENT_LABELS,
  ROBOTICS_AMBIENT_LABELS,
  PYTHON_AMBIENT_LABELS,
  NET_NODE_LABELS,
  MODULE_AMBIENT_T1,
  MODULE_AMBIENT_T4,
  MODULE_AMBIENT_T5,
} from "./module-ambient-texts";
import { NetworkingAmbientScene } from "./module-ambient-net";
import { RoboticsAmbientScene } from "./module-ambient-rb";
import { PythonAmbientScene } from "./module-ambient-py";

export function NetworkingAmbient({ lang }: AmbientSceneProps) {
  const ar = lang === "ar";
  const n = ar ? NET_NODE_LABELS.ar : NET_NODE_LABELS.en;
  return (
    <NetworkingAmbientScene
      title={ar ? MODULE_AMBIENT_T1 : NETWORKING_AMBIENT_LABELS.en}
      device={n.device}
      router={n.router}
      server={n.server}
    />
  );
}

export function RoboticsAmbient({ lang }: AmbientSceneProps) {
  return <RoboticsAmbientScene title={lang === "ar" ? MODULE_AMBIENT_T4 : ROBOTICS_AMBIENT_LABELS.en} />;
}

export function PythonAmbient({ lang }: AmbientSceneProps) {
  return <PythonAmbientScene title={lang === "ar" ? MODULE_AMBIENT_T5 : PYTHON_AMBIENT_LABELS.en} />;
}
