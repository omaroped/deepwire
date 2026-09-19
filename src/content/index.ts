/* ============================================================
   M76 — Server-safe content index (data-only, no React).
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
import { rbOrigins } from "@/content/robotics/rb-origins";
import { rbIndustrial } from "@/content/robotics/rb-industrial";
import { rbLaws } from "@/content/robotics/rb-laws";
import { rbTimeline } from "@/content/robotics/rb-timeline";
import { rbService } from "@/content/robotics/rb-service";
import { rbQuestions } from "@/content/robotics/rb-questions";
import { rbSeeThinkAct } from "@/content/robotics/rb-see-think-act";
import { rbPerception } from "@/content/robotics/rb-perception";
import { rbLocalization } from "@/content/robotics/rb-localization";
import { rbCognition } from "@/content/robotics/rb-cognition";
import { rbMiddleware } from "@/content/robotics/rb-middleware";
import { rbDistributed } from "@/content/robotics/rb-distributed";
import { rbTransparency } from "@/content/robotics/rb-transparency";
import { rbScaling } from "@/content/robotics/rb-scaling";
import { rbArchitectures } from "@/content/robotics/rb-architectures";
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
import { drAnatomy } from "@/content/drones/dr-anatomy";
import { drTypes } from "@/content/drones/dr-types";
import { drQuadDynamics } from "@/content/drones/dr-quad-dynamics";
import { drFourForces } from "@/content/drones/dr-four-forces";
import { drSkyConditions } from "@/content/drones/dr-sky-conditions";
import { drBrushless } from "@/content/drones/dr-brushless";
import { drEscPwm } from "@/content/drones/dr-esc-pwm";
import { drPropulsionChoice } from "@/content/drones/dr-propulsion-choice";
import { drBattery } from "@/content/drones/dr-battery";
import { drFlightTime } from "@/content/drones/dr-flight-time";
import { drPowerGrid } from "@/content/drones/dr-power-grid";
import { drFlightController } from "@/content/drones/dr-flight-controller";
import { drRcChain } from "@/content/drones/dr-rc-chain";
import { drControlModes } from "@/content/drones/dr-control-modes";
import { drRadioLink } from "@/content/drones/dr-radio-link";
import { drGcs } from "@/content/drones/dr-gcs";
import { drBuildToFly } from "@/content/drones/dr-build-to-fly";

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
  "rb-origins": rbOrigins,
  "rb-laws": rbLaws,
  "rb-industrial": rbIndustrial,
  "rb-timeline": rbTimeline,
  "rb-service": rbService,
  "rb-questions": rbQuestions,
  "rb-see-think-act": rbSeeThinkAct,
  "rb-perception": rbPerception,
  "rb-localization": rbLocalization,
  "rb-cognition": rbCognition,
  "rb-middleware": rbMiddleware,
  "rb-distributed": rbDistributed,
  "rb-transparency": rbTransparency,
  "rb-scaling": rbScaling,
  "rb-architectures": rbArchitectures,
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
  "dr-anatomy": drAnatomy,
  "dr-types": drTypes,
  "dr-quad-dynamics": drQuadDynamics,
  "dr-four-forces": drFourForces,
  "dr-sky-conditions": drSkyConditions,
  "dr-brushless": drBrushless,
  "dr-esc-pwm": drEscPwm,
  "dr-propulsion-choice": drPropulsionChoice,
  "dr-battery": drBattery,
  "dr-flight-time": drFlightTime,
  "dr-power-grid": drPowerGrid,
  "dr-flight-controller": drFlightController,
  "dr-rc-chain": drRcChain,
  "dr-control-modes": drControlModes,
  "dr-radio-link": drRadioLink,
  "dr-gcs": drGcs,
  "dr-build-to-fly": drBuildToFly,
};

export function getContentRecord(conceptId: string): BilingualConcept | undefined {
  return CONTENT[conceptId];
}

export const CONTENT_CONCEPT_IDS = Object.keys(CONTENT);
