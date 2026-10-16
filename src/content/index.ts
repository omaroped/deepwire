/* ============================================================
   Server-safe content index (data-only, no React).
   The /api/explain tutor route imports concept content from
   here — never from the client-scene registry — so the API
   route stays a pure server module.
   ============================================================ */

import type { BilingualConcept } from "@/content/types";
import { ipAddress } from "@/content/networking/ip-address";
import { dns } from "@/content/networking/dns";
import { tcpUdp } from "@/content/networking/tcp-udp";
import { ports } from "@/content/networking/ports";
import { macAddress } from "@/content/networking/mac-address";
import { packets } from "@/content/networking/packets";
import { nat } from "@/content/networking/nat";
import { dhcp } from "@/content/networking/dhcp";
import { osi } from "@/content/networking/osi";
import { subnetting } from "@/content/networking/subnetting";
import { routerSwitch } from "@/content/networking/router-switch";
import { httpHttps } from "@/content/networking/http-https";
import { tls } from "@/content/networking/tls";
import { firewall } from "@/content/networking/firewall";
import { vpn } from "@/content/networking/vpn";
import { rbSeeThinkAct } from "@/content/robotics/rb-see-think-act";
import { rbLocalization } from "@/content/robotics/rb-localization";
import { rbActuators } from "@/content/robotics/rb-actuators";
import { rbAi } from "@/content/robotics/rb-ai";
import { rbFrames } from "@/content/robotics/rb-frames";
import { rbFsm } from "@/content/robotics/rb-fsm";
import { rbIk } from "@/content/robotics/rb-ik";
import { rbKinematics } from "@/content/robotics/rb-kinematics";
import { rbPid } from "@/content/robotics/rb-pid";
import { rbPlanning } from "@/content/robotics/rb-planning";
import { rbRos } from "@/content/robotics/rb-ros";
import { rbSafety } from "@/content/robotics/rb-safety";
import { rbSensors } from "@/content/robotics/rb-sensors";
import { rbSlam } from "@/content/robotics/rb-slam";
import { rbVision } from "@/content/robotics/rb-vision";
import { pyVariables } from "@/content/python/py-variables";
import { pyTypes } from "@/content/python/py-types";
import { pyOperators } from "@/content/python/py-operators";
import { pyConditions } from "@/content/python/py-conditions";
import { pyLoops } from "@/content/python/py-loops";
import { pyFunctions } from "@/content/python/py-functions";
import { pyLists } from "@/content/python/py-lists";
import { pyDicts } from "@/content/python/py-dicts";
import { pySets } from "@/content/python/py-sets";
import { pyTuples } from "@/content/python/py-tuples";
import { pyOop } from "@/content/python/py-oop";
import { pyModules } from "@/content/python/py-modules";
import { pyFiles } from "@/content/python/py-files";
import { pyExceptions } from "@/content/python/py-exceptions";
import { pyLibraries } from "@/content/python/py-libraries";

const CONTENT: Record<string, BilingualConcept> = {
  "ip-address": ipAddress,
  dns,
  ports,
  "mac-address": macAddress,
  packets,
  nat,
  dhcp,
  osi,
  subnetting,
  "router-switch": routerSwitch,
  "tcp-udp": tcpUdp,
  "http-https": httpHttps,
  tls,
  firewall,
  vpn,
  "rb-see-think-act": rbSeeThinkAct,
  "rb-localization": rbLocalization,
  "rb-actuators": rbActuators,
  "rb-ai": rbAi,
  "rb-frames": rbFrames,
  "rb-fsm": rbFsm,
  "rb-ik": rbIk,
  "rb-kinematics": rbKinematics,
  "rb-pid": rbPid,
  "rb-planning": rbPlanning,
  "rb-ros": rbRos,
  "rb-safety": rbSafety,
  "rb-sensors": rbSensors,
  "rb-slam": rbSlam,
  "rb-vision": rbVision,
  "py-variables": pyVariables,
  "py-types": pyTypes,
  "py-operators": pyOperators,
  "py-conditions": pyConditions,
  "py-loops": pyLoops,
  "py-functions": pyFunctions,
  "py-lists": pyLists,
  "py-dicts": pyDicts,
  "py-sets": pySets,
  "py-tuples": pyTuples,
  "py-oop": pyOop,
  "py-modules": pyModules,
  "py-files": pyFiles,
  "py-exceptions": pyExceptions,
  "py-libraries": pyLibraries,
};

export function getContentRecord(conceptId: string): BilingualConcept | undefined {
  return CONTENT[conceptId];
}

export const CONTENT_CONCEPT_IDS = Object.keys(CONTENT);
