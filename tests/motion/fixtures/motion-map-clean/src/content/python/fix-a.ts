/* S303 fixture content — deliberately minimal; NOT compiled (the
   fixture trees are excluded from tsconfig/eslint: they prove gate
   behavior, not types). Declares the idea vocabulary the scenes claim. */
export const concept = {
  loop: { ar: "وصف الحلقة", en: "loop description" },
  motionIdeas: [
    { id: "alpha", ar: "الفكرة أ", en: "idea alpha — the mover travels", steps: [1] },
    { id: "beta", ar: "الفكرة ب", en: "idea beta — the convoy flows", steps: [2] },
  ],
};
