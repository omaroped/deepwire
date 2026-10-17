# ADR-lite — bespoke guided scene + ambient loop for rb-kinematics

Decision: rb-kinematics carries a bespoke scene module (src/components/animations/robotics/rb-kinematics-scene.tsx) and a
bespoke ambient loop (src/components/animations/ambient/robotics/rb-kinematics-loop.tsx) instead of a Q7.5 scene
archetype.

Context: Omar's directive (2026-10-17) — rebuild the robotics visuals at
networking-section quality: precise concepts "written and drawn", animated
step choreography matching every narration beat, zero text overlap, and a
12 s ambient loop per concept (docs/plan/anim-specs/rb2-master-brief.md
§5.6). The archetype skeletons render bare ids without the choreography
the course narrations promise, so the Q7.5 door cannot serve this course.

Consequences: the archetype grandfather list stays frozen — this file is
the sanctioned escape hatch (docs/adding-a-concept.md). The scene and loop
live under the same laws as every bespoke module: ≤390 lines, framer-only
guided scenes (zero SMIL), engine-only SMIL loops phase-locked to 12 s,
AR-truth label modules, deterministic motion.
