/* ============================================================
   S304 — the cross-concept motion-idea vocabulary (the registry's
   data side). These ids are CANONICAL: any concept whose motion
   visualizes one of these ideas declares an idea with the SAME id
   in its own motionIdeas — that is what makes "show every concept
   visualizing a handshake" a query instead of a hunt (W7 consumes
   this file: the contract assistant drafts clauses from maps).

   The four seeds are the course's recurring physical metaphors.
   Concept-local ideas (py-oop's class-stamp, dr-battery's
   c-rate-tradeoff…) stay in the concept's content file — only
   genuinely cross-concept ideas belong here.
   ============================================================ */

export interface CanonicalMotionIdea {
  id: string;
  ar: string;
  en: string;
}

export const MOTION_VOCABULARY: CanonicalMotionIdea[] = [
  {
    id: "syn-handshake",
    ar: "المصافحة ثلاثية الاتجاهات: SYN ثم SYN-ACK ثم ACK",
    en: "the three-way handshake — SYN, SYN-ACK, ACK — two parties agreeing to talk before any payload moves",
  },
  {
    id: "packet-travel",
    ar: "الحزمة تسلك السلك من مصدر إلى وجهة عبر وسيط",
    en: "a packet rides the wire from source to destination through some mediating node",
  },
  {
    id: "current-flow",
    ar: "التيار يسري في دائرة مغلقة من المصب إلى المصدر",
    en: "current flowing around a closed loop, from supply through the load and back",
  },
  {
    id: "drain",
    ar: "التفريغ: مخزن يفرغ مشحونه عبر مسار مضلّع المقاومة",
    en: "the drain — a store emptying its charge through a resistance-gated path",
  },
];
