"use client";

// Value Valves brand page (Susin brand-page format). Same nine series and figures
// as before the redesign, now as cards, with each series' catalogue PDF.

import PrecisionManufacturingOutlinedIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import WaterOutlinedIcon from "@mui/icons-material/WaterOutlined";
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import DirectionsBoatOutlinedIcon from "@mui/icons-material/DirectionsBoatOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import BrandView, { type BrandConfig } from "../_shared/BrandView";

const BF = "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves";
const PDF = "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves";
const P = "/valves/industrial-valves/butterfly-valves";

const CARDS: BrandConfig["cards"] = [
  { key: "vf-8a", code: "VF-8A", name: "Triple Offset Butterfly Valve", kind: "High Performance", cat: "performance", tag: "DN 100–1200 · ANSI 150 / 300 / 600", text: "Metal-seated triple offset design with Class V bubble-tight shut-off, API 607 fire safe and SIL 3 capable, from −100 °C to +760 °C. For petrochemical, refinery, power and steel mills.", img: `${BF}/butter-val.jpg`, href: `${P}/triple-offset-butterfly-valve` },
  { key: "vf-9a", code: "VF-9A", name: "Double Eccentric Butterfly Valve", kind: "High Performance", cat: "performance", tag: "DN 50–1200 · ANSI 150 / 300", text: "Soft, metal+PTFE or metal seats. API 607 fire safe, SIL 2 to IEC 61508 and ATEX 2014/34/EU. For petrochemical, refining, power, food and chemical plants.", img: `${BF}/Double-Offset__25C11bHDDc.jpg`, href: `${P}/double-eccentric-butterfly-valve` },
  { key: "vf-9a-ac", code: "VF-9A-AC", name: "Anti-Condensation Butterfly Valve", kind: "High Performance", cat: "performance", tag: "DN 50–1200 · ANSI 150 / 300", text: "Double eccentric valve with an anti-condensation jacket that stops condensation and icing on cold lines. SIL 2, TÜV PED (H), ATEX and API 607.", img: `${BF}/dpi-anti-condensation.jpg`, href: `${P}/anti-condensation-butterfly-valve` },
  { key: "vf-cryo", code: "CRYO", name: "Cryogenic Butt-Welded Butterfly Valve", kind: "Cryogenic", cat: "cryogenic", tag: "DN 50–900 · −196 °C to +760 °C", text: "Double eccentric and triple offset designs in butt weld, lugged or short flanged ends, ANSI 150. API 609 monogram, API 607, SIL 2 / SIL 3. For LNG, LPG and petrochemical service.", img: `${BF}/butterfly-weld.jpg`, href: `${P}/butt-welded-butterfly-valve` },
  { key: "vf-7", code: "VF-7", name: "Centric Butterfly Valve", kind: "Resilient Seated", cat: "general", tag: "DN 40–1800 · 10 bar std / 16 bar opt", text: "Wafer, lug or flanged centric valve with NSF 61 and NSF 372, ATEX and ABS ship approval. For HVAC, shipbuilding, fire control, seawater and flue gas.", img: `${BF}/CENTRIC__25C11iulkk.jpg`, href: `${P}/centric-butterfly-valve` },
  { key: "vf-265a", code: "VF-265A", name: "Ship-Building Butterfly Valve", kind: "Marine", cat: "general", tag: "DN 50–600 · 10 & 16 bar", text: "JIS 10K flanged, soft-seated marine valve with an ISO 5211 top. Approvals by ABS, LR, BV, DNV, CR and CCS. For shipbuilding and naval vessels.", img: `${BF}/vf-265-ship-building.jpg`, href: `${P}/ship-building-butterfly-valve` },
  { key: "vf-75", code: "VF-75", name: "PTFE & PFA Lined Butterfly Valve", kind: "Lined", cat: "general", tag: "DN 50–600 · up to 16 bar", text: "PTFE or PFA lined for corrosive media, −35 °C to +200 °C, in wafer, lugged or flanged ends to EN 593 and API 609. For chemical, water, food and mining.", img: `${BF}/ptfe_lined_butterfly.png`, href: `${P}/ptfe-lined-butterfly-valve` },
  { key: "vf-264", code: "VF-264", name: "AWWA C504 Double Flanged Butterfly Valve", kind: "Water", cat: "water", tag: "DN 350–2600 · Class 25B / 75B / 150B", text: "Double eccentric, double flanged valve to AWWA C504 and C516 with bi-directional tight shut-off and a hard rubber lining option. For water works, seawater and power plant condensate.", img: `${BF}/awwaa.jpg`, href: `${P}/awwa-c504-double-flanged-butterfly-valve` },
  { key: "vf-3", code: "VF-3", name: "Damper Butterfly Valve", kind: "Damper", cat: "water", tag: "2\"–96\" · −46 °C to +1093 °C", text: "Centric, double and triple eccentric dampers with metal, rubber or PTFE seats, Class IV shut-off and ISO 5211 mounting. For HVAC, flue gas, combustion air and chimneys.", img: `${BF}/damper-valve.jpg`, href: `${P}/damper-butterfly-valve` },
];

const config: BrandConfig = {
  name: "Value Valves",
  logo: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/logo.svg",
  logoHeight: 48,
  h1: ["Value Valves", "Butterfly Valves"],
  heroText: "The Value Valves butterfly valve range on Valvenok: nine series from triple offset and double eccentric to centric, lined, cryogenic, marine, AWWA and damper valves, DN 40 to DN 2600, each with its catalogue.",
  categories: [
    { id: "performance", title: "High Performance", lead: "Triple offset, double eccentric and anti-condensation valves for process service.", icon: PrecisionManufacturingOutlinedIcon },
    { id: "cryogenic", title: "Cryogenic", lead: "Butt-welded valves down to −196 °C for LNG and LPG.", icon: AcUnitOutlinedIcon },
    { id: "general", title: "Centric, Lined & Marine", lead: "Resilient-seated, PTFE / PFA lined and ship-building valves.", icon: DirectionsBoatOutlinedIcon },
    { id: "water", title: "Water & Damper", lead: "AWWA water valves and damper valves for air and flue gas.", icon: WaterOutlinedIcon },
  ],
  cards: CARDS,
  stats: [
    { value: String(CARDS.length), unit: "series", label: "Value Valves series on Valvenok" },
    { value: "DN 40–2600", unit: "", label: "Size range across the series" },
    { value: "−196", unit: "°C", label: "Cryogenic series, up to +1093 °C on dampers" },
    { value: "API 607", unit: "", label: "Fire safe on selected series; SIL 2 / SIL 3" },
  ],
  intro: {
    title: "A Butterfly Valve For Most Process, Water And Marine Lines",
    paragraphs: [
      "Value Valves makes butterfly valves, and Valvenok supplies nine of its series in the UK. They cover the main butterfly valve designs, so you can choose by service rather than by brand.",
      "For process plant there are the VF-8A triple offset valve (metal seated, Class V shut-off, ANSI 150 to 600), the VF-9A double eccentric valve and the VF-9A-AC with an anti-condensation jacket. The butt-welded cryogenic series goes down to −196 °C for LNG and LPG. Fire-safe (API 607) and SIL-rated versions are available on these series.",
      "For general service there is the VF-7 centric valve, the VF-75 PTFE and PFA lined valve for corrosive media and the VF-265A ship-building valve with marine class approvals. Large water mains use the VF-264 AWWA C504 valve up to DN 2600, and air and flue gas ducts use the VF-3 damper valve. Each series page has the specifications and the catalogue.",
    ],
  },
  which: [
    { job: "Tight shut-off at high temperature or pressure", pick: "VF-8A triple offset", href: `${P}/triple-offset-butterfly-valve` },
    { job: "Process isolation with soft or metal seats", pick: "VF-9A double eccentric", href: `${P}/double-eccentric-butterfly-valve` },
    { job: "LNG, LPG and other cryogenic lines", pick: "Butt-welded cryogenic series", href: `${P}/butt-welded-butterfly-valve` },
    { job: "HVAC, fire water and general utility", pick: "VF-7 centric", href: `${P}/centric-butterfly-valve` },
    { job: "Acids, chemicals and other corrosive media", pick: "VF-75 PTFE / PFA lined", href: `${P}/ptfe-lined-butterfly-valve` },
    { job: "Ships and offshore vessels", pick: "VF-265A ship-building", href: `${P}/ship-building-butterfly-valve` },
    { job: "Large water mains", pick: "VF-264 AWWA C504", href: `${P}/awwa-c504-double-flanged-butterfly-valve` },
  ],
  docs: [
    { label: "VF-8A Triple Offset", href: `${PDF}/VF-8A.pdf` },
    { label: "VF-9A Double Eccentric", href: `${PDF}/High-Performance__VF-9A.pdf` },
    { label: "Anti-Condensation Butterfly Valves", href: `${PDF}/Anti_Condensation_Butterfly_Valves.pdf` },
    { label: "Butt-Welded Cryogenic Butterfly Valve", href: `${PDF}/ButtWelded_Butterfly_Valve.pdf` },
    { label: "VF-7 Centric", href: `${PDF}/VF-7_A.pdf` },
    { label: "VF-265A Ship-Building", href: `${PDF}/Ship-Building_VF-265A.pdf` },
    { label: "PTFE / PFA Lined Butterfly Valve", href: `${PDF}/PFAPTFE_Lined_Butterfly_Valve_.pdf` },
    { label: "AWWA C504 Butterfly Valve", href: `${PDF}/AWWA__Butterfly_Valve.pdf` },
    { label: "VF-3 Damper Valve", href: `${PDF}/Damper_Valve_VF-3.pdf` },
  ],
  guides: [
    { label: "Butterfly Valve Guide", href: "/news/butterfly-valve-guide" },
    { label: "Butterfly vs Ball vs Gate Valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
    { label: "Actuator Sizing & Torque Guide", href: "/news/valve-actuator-sizing-torque-guide" },
  ],
  faq: [
    { icon: CompareArrowsOutlinedIcon, q: "What is the difference between double eccentric and triple offset?", a: "A double eccentric (VF-9A) valve offsets the shaft twice so the disc lifts off the seat as it opens, which cuts wear on soft seats. A triple offset (VF-8A) adds a conical seat angle, so the metal disc and seat touch only at closing: it suits higher temperatures and Class V shut-off." },
    { icon: LocalFireDepartmentOutlinedIcon, q: "Which series are fire safe?", a: "API 607 fire-safe versions are listed for the VF-8A, VF-9A, VF-9A-AC and the butt-welded cryogenic series. Check the series page or catalogue for the exact build." },
    { icon: AcUnitOutlinedIcon, q: "Which valve should I use for LNG?", a: "The butt-welded cryogenic series, rated from −196 °C, in double eccentric or triple offset designs. The VF-8A cryogenic version to BS 6364 goes down to −100 °C." },
    { icon: ScienceOutlinedIcon, q: "Which valve handles corrosive media?", a: "The VF-75, lined with PTFE or PFA, for corrosive media, from −35 °C to +200 °C at up to 16 bar." },
    { icon: StraightenOutlinedIcon, q: "What is the largest size?", a: "The VF-264 AWWA C504 valve goes up to DN 2600 (104\"). The VF-7 centric valve goes up to DN 1800 and the VF-3 damper up to 96\"." },
  ],
  cta: {
    title: "Need A Value Valves Butterfly Valve?",
    text: "Send the size, pressure class, temperature, media and end connection, and we will pick the series and quote it, with an actuator if you need one.",
    allHref: "/valves/industrial-valves/butterfly-valves",
    allLabel: "All butterfly valves",
  },
  rangeTitle: "Value Valves Butterfly Valve Series",
};

export default function ValueValvesBrandView() {
  return <BrandView config={config} />;
}
