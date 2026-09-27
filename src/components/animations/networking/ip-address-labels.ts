/* Q5.4 (ADR-0015 D4): extracted from ip-address-scene.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
import type { Device } from "../shared";

/* ---------- scene labels (bilingual) ---------- */

export interface SceneLabels {
  title: string;
  yourDevice: string;
  router: string;
  whatHint: string;
  addressCard: string;
  uniqueIdentity: string;
  octet: string;
  octetHint: string;
  sumHint: string;
  networkPortion: string;
  hostPortion: string;
  networkAddress: string;
  hostAddress: string;
  deviceAddress: string;
  tryHint: string;
}

export const IP_ADDRESS_SCENE_LABELS: Record<"ar" | "en", SceneLabels> = {
  ar: {
    title: "عنوان IP — 192.168.1.10",
    yourDevice: "حاسوبكم",
    router: "الموجِّه",
    whatHint: "كل جهاز متصل يحمل عنوانًا فريدًا",
    addressCard: "بطاقة العنوان",
    uniqueIdentity: "هوية فريدة لا تتكرر على الشبكة",
    octet: "ثُمانية",
    octetHint: "أربع ثُمانيات · كل واحدة من 0 إلى 255",
    sumHint: "البِتات المضاءة تجمع لتكوِّن 10",
    networkPortion: "جزء الشبكة",
    hostPortion: "جزء المضيف",
    networkAddress: "عنوان الشبكة",
    hostAddress: "المضيف",
    deviceAddress: "عنوان الجهاز",
    tryHint: "انقروا على أي بت وشاهدوا الفرق بين جزء الشبكة وجزء المضيف",
  },
  en: {
    title: "IP Address — 192.168.1.10",
    yourDevice: "Your device",
    router: "Router",
    whatHint: "Every connected device carries a unique address",
    addressCard: "Address card",
    uniqueIdentity: "A unique identity, never repeated on the network",
    octet: "Octet",
    octetHint: "Four octets · each ranging 0–255",
    sumHint: "Lit bits sum up to 10",
    networkPortion: "Network portion",
    hostPortion: "Host portion",
    networkAddress: "Network address",
    hostAddress: "Host",
    deviceAddress: "Device address",
    tryHint: "Click any bit and watch the difference between network and host portions",
  },
};

