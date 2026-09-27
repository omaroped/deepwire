/* Q5.4 (ADR-0015 D4): extracted from router-switch-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
export const ROUTER_SWITCH_LOOP_LABELS = {
  ar: "إطار موجَّه يضيء منفذًا واحدًا، ثم رسالة بث تغرق كل المنافذ وترتد عند سياج الموجِّه",
  en: "A unicast frame lights one port; then a broadcast floods every port and dies at the router's fence",
};

export const ROUTER_SWITCH_LOOP_T1 = "إطار موجَّه يضيء جهازًا واحدًا، ثم بثّ يغرق الجميع ويتوقف عند سياج الموجِّه";

