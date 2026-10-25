/* (ADR-0015 D4 + D5) loop texts — AR truth + EN mirror, picked once
   per mount. Grounded in courses/robotics/concepts/rb-frames/
   content.yaml (loop: + frames narrations). D5 rebuild: the rover
   laps a CLOSED path carrying the base + camera frames; P never
   moves — the world chip's numbers never change while the riding
   rover chip's change (the contrast IS the lesson). One caption per
   beat, all in the single centred lane (D4 lesson: caption lanes),
   AR first. */
type LoopTexts = {
  ariaTitle: string;
  /** the frame name on the constant chip near P */
  worldFrame: string;
  /** the frame name on the riding chip */
  roverFrame: string;
  /** the metre unit word (R4: coordinates stay in metres) */
  unit: string;
  capBeat1: string;
  capBeat2: string;
  capBeat3: string;
};

export const RB_FRAMES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "مركبة تلف حول حلقة مغلقة داخل الغرفة حاملة إطارَي القاعدة والكاميرا، بينما النقطة P ثابتة: أرقام إطار العالم لا تتغير أبدًا وأرقام إطار المركبة تتغير كل لحظة",
    worldFrame: "العالم",
    roverFrame: "المركبة",
    unit: "م",
    capBeat1: "النقطة P ثابتة، وإطار العالم لا يغيّر أرقامها أبدًا",
    capBeat2: "إطار المركبة يندفع معها، وأرقام P عنده تتغير كل لحظة",
    capBeat3: "لفة كاملة: نفس الوضعية ونفس الأرقام — الحلقة مغلقة بلا نقلة",
  },
  en: {
    ariaTitle:
      "A rover laps a closed path inside the room carrying the base and camera frames, while the point P stays fixed: the world frame's numbers never change and the rover frame's change every moment",
    worldFrame: "world",
    roverFrame: "rover",
    unit: "m",
    capBeat1: "P never moves — the world frame's numbers never change",
    capBeat2: "the rover's frame rides along — its numbers for P change every moment",
    capBeat3: "one full lap: same pose, same numbers — the loop closes without a jump",
  },
};

export const RB_FRAMES_LOOP_LABELS = {
  ar: "مركبة تلف حول حلقة مغلقة حاملة إطارَي القاعدة والكاميرا، والنقطة P ثابتة — أرقام إطار العالم لا تتغير بينما تتغير أرقام إطار المركبة مع كل خطوة",
  en: "A rover laps a closed path carrying the base and camera frames; the point P stays fixed — the world frame's numbers never change while the rover frame's change at every step",
};
