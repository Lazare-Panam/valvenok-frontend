"use client";

// Process (industrial) valves hub, /valves/industrial-valves, on the shared
// CategoryHub layout (new design, 15 Dec 2026). Figures from our own type and
// product pages. UTAM gate valves and VSI control valves are parked (hidden).

import PlumbingOutlinedIcon from "@mui/icons-material/PlumbingOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import EngineeringOutlinedIcon from "@mui/icons-material/EngineeringOutlined";
import SettingsInputComponentOutlinedIcon from "@mui/icons-material/SettingsInputComponentOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import SwapVertOutlinedIcon from "@mui/icons-material/SwapVertOutlined";
import CategoryHub, { type HubConfig } from "@/src/app/Common/CategoryHub/CategoryHub";
import { L } from "@/src/app/Common/LightMotion";

const B = "https://pblol2.blob.core.windows.net";

const CONFIG: HubConfig = {
  name: "Process Valves",
  icon: PlumbingOutlinedIcon,
  h1: ["Industrial", "Process Valves"],
  lead: "Ball, butterfly, globe and check valves for the process line, plus 17 MARS ball valve series, bellows sealed valves and marine valves. ASME class 150 to 4500, from 1/4\" to DN2600.",
  tags: ["#ball-valves", "#butterfly-valves", "#globe-valves", "#check-valves", "#bellows-sealed", "#API-6D"],
  brandType: "valves",

  cats: [
    { key: "ball", title: "Ball valves", text: "Floating and trunnion mounted ball valves: Pietro Fiorentini Deltaflux, Cameron WKM 370D, Value Valves 2-piece and Bettis RPX actuated.", tag: "ASME class 150–2500", sub: "5 ranges", img: `${B}/valvenok-images/products/valves/ball-valves/deltaflux.jpg`, href: "/valves/industrial-valves/ball-valves", tint: L.mint },
    { key: "mars", title: "MARS ball valves", text: "17 MARS series: 1-, 2- and 3-piece, 3/4/5-way, sanitary, wafer and API 607 fire safe flanged ball valves in CF8M, CF3M and WCB.", tag: "1/4\"–12\"", sub: "17 series", img: `${B}/mars-valves/ball-valves/series90D.jpg`, href: "/valves/mars-valves", tint: "#EAF4FF" },
    { key: "butterfly", title: "Butterfly valves", text: "Centric, double eccentric and triple offset butterfly valves, plus lined, cryogenic, AWWA, damper and shipbuilding designs.", tag: "DN40–DN2600", sub: "12 series", img: `${B}/valvenok-images/compressed-images/butterfly-valve.webp`, href: "/valves/industrial-valves/butterfly-valves", tint: "#FFF7DD" },
    { key: "globe", title: "Globe valves", text: "Fisher RSS lined globe valves for corrosive media and Bonney Forge welded bonnet globe valves to Class 4500 LTD.", tag: "Up to class 4500", sub: "2 ranges", img: `${B}/valvenok-images/products/featured/globe-valve.png`, href: "/valves/industrial-valves/globe-valve", tint: "#F3EEFF" },
    { key: "check", title: "Check valves", text: "Velan cast steel swing check, Anderson Greenwood bolted bonnet and Value Valves CV-125 dual plate check valves.", tag: "ASME class 150–2500", sub: "3 ranges", img: `${B}/valvenok-images/products/featured/API-594-cast-steel-swing-check.png`, href: "/valves/industrial-valves/check-valves", tint: "#E6F6FA" },
    { key: "sealed", title: "Bellows sealed valves", text: "Bellows sealed globe, gate and check valves with a welded bellows and packing backup for zero stem leakage. DIN, ANSI and JIS.", tag: "Zero stem leakage", sub: "14 models", img: `${B}/valvenok-images/products/sealed-valves/din-standard-bellows-sealed-globe-valve-plus.jpg`, href: "/valves/sealed-valves", tint: L.mint },
    { key: "marine", title: "Marine valves", text: "Valves for ship and offshore service, including a cast steel OS&Y gate valve and shipbuilding butterfly valves.", tag: "Ship & offshore", sub: "2 ranges", img: `${B}/valvenok-images/products/valves/apollo-valves-88a10a01.webp`, href: "/valves/marine-valves", tint: "#EAF4FF" },
  ],

  stats: [
    { value: "7", unit: "categories", label: "Ball, MARS, butterfly, globe, check, sealed and marine valves" },
    { value: "Class 4500", label: "Highest pressure class, on welded bonnet globe valves" },
    { value: "DN2600", label: "Largest butterfly valve size (104\")" },
    { value: "17", unit: "series", label: "MARS ball valves, each with its own page" },
  ],

  intro: {
    kicker: "Overview",
    h2: ["Valves for", "the process line"],
    text: (
      <>
        Process valves isolate, regulate and protect the main lines of a plant. Valvenok supplies <strong>ball valves</strong> for quarter-turn isolation and control up to ASME class 2500, <strong>butterfly valves</strong> for large, light installations up to DN2600, <strong>globe valves</strong> for throttling up to class 4500, <strong>check valves</strong> to stop reverse flow, and <strong>bellows sealed valves</strong> where nothing may escape along the stem. Each type page lists its ranges with sizes, ratings and brands, and every product has its own page with specs and a quote. Not sure which fits? Send us the duty and we’ll suggest one.
      </>
    ),
    img: `${B}/valvenok-images/compressed-images/industiral-hero.webp`,
    imgAlt: "Offshore platform and process plant at dusk",
    guide: { label: "Read: butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
  },

  categories: { title: "Every process valve type we supply", lead: "Pick a type to see its ranges, sizes and ratings, with a quote on each product." },

  why: {
    title: "One supplier for the process line",
    circles: [["7 categories", "One supplier"], ["Class 150–4500", "Process valves"], ["1/4\"–DN2600", "Size range"], ["UK", "Support & delivery"]],
    benefits: [
      { icon: <Inventory2OutlinedIcon />, title: "One enquiry, whole package", text: "Ball, butterfly, globe, check and sealed valves quoted together." },
      { icon: <VerifiedOutlinedIcon />, title: "Standards on the page", text: "API, ASME and ISO references are listed on each product page. Certification varies by model." },
      { icon: <EngineeringOutlinedIcon />, title: "Help with selection", text: "Send the media, size, pressure and temperature and we’ll suggest the valve type and range." },
      { icon: <SettingsInputComponentOutlinedIcon />, title: "Ready to automate", text: "Pair the valve with a pneumatic or electric actuator from our actuator range." },
    ],
  },

  chart: {
    title: "Pressure class by type",
    note: "Highest ASME / ANSI class listed on each type page (log scale)",
    unit: "",
    min: 100,
    max: 10000,
    ticks: ["100", "1,000", "10,000"],
    rows: [
      { name: "Globe valves", note: "Class 150 – 4500", from: 150, to: 4500, color: "#F4C95D" },
      { name: "Ball valves", note: "Class 150 – 2500", from: 150, to: 2500, color: "#8FD47C" },
      { name: "Check valves", note: "Class 150 – 2500", from: 150, to: 2500, color: "#7CB9F0" },
      { name: "Butterfly valves", note: "Class 150 – 1500", from: 150, to: 1500, color: "#7FD1D8" },
    ],
  },

  which: [
    { app: "Tight quarter-turn isolation on a process line", pick: "Ball valves: floating or trunnion mounted, ASME class 150–2500", key: "ball" },
    { app: "Small-bore stainless isolation, 3-way or sanitary", pick: "MARS ball valves, 17 series from 1/4\"", key: "mars" },
    { app: "Large line size, low weight and a short face-to-face", pick: "Butterfly valves: centric, double eccentric or triple offset", key: "butterfly" },
    { app: "Throttling or regulating flow by hand", pick: "Globe valves, lined or welded bonnet", key: "globe" },
    { app: "Stop reverse flow from pumps and compressors", pick: "Swing, bolted bonnet or dual plate check valves", key: "check" },
    { app: "Hazardous or costly media where the stem must not leak", pick: "Bellows sealed globe, gate or check valves", key: "sealed" },
  ],

  checks: {
    lead: "Include these points to get an accurate quote. If you’re unsure of any, send what you have and we’ll help.",
    items: [
      ["Valve type and duty", "On/off isolation, throttling or non-return, and how often the valve operates."],
      ["Size and end connections", "Nominal size (NPS or DN) and the ends: flanged with the face type (RF, RTJ), threaded, wafer, lug or butt weld."],
      ["Pressure and temperature", "Design pressure and temperature, or the ASME class or PN rating the line is built to."],
      ["Media", "What flows through the valve, including any sour gas, solids or chlorides. It drives the body, trim and seal materials."],
      ["Operation", "Lever, handwheel, gear operator or actuator, with the air or power supply and fail-safe position for automated valves."],
      ["Standards and paperwork", "Standards your specification calls for, such as API 6D, API 594 or API 607, and the certificates you need."],
    ],
  },

  standards: {
    lead: "Certification varies by model, so check the product page or ask us for the certificate.",
    items: [
      ["API 6D", "Pipeline and piping valves: design, manufacture and testing of ball, gate, plug and check valves.", "Deltaflux trunnion mounted ball valves"],
      ["API 594", "Check valves with flanged, lug, wafer and butt-weld ends, including swing and dual plate types.", "Velan swing check valves"],
      ["API 607", "Fire test for quarter-turn valves and valves with non-metallic seats.", "Value Valves 2-piece, MARS fire safe series"],
      ["API 609", "Butterfly valves: double flanged, lug and wafer types.", "Selected butterfly valves"],
      ["ASME B16.34", "Pressure–temperature ratings, wall thickness and materials for flanged, threaded and welding-end valves.", "Varies by model"],
      ["ISO 5211", "Actuator mounting interface for part-turn valves.", "Selected ball valves"],
    ],
  },

  brands: { title: "The brands behind the range" },

  faq: {
    title: "Process valve questions",
    items: [
      { icon: CompareArrowsOutlinedIcon, q: "Ball, butterfly or globe valve?", a: "Ball valves give tight quarter-turn isolation. Butterfly valves are lighter and shorter, especially in large sizes. Globe valves are the choice when you need to throttle or regulate flow by hand." },
      { icon: SwapVertOutlinedIcon, q: "Which check valve should I use?", a: "A swing check suits steady flow in larger lines. A dual plate check is shorter, lighter and closes faster, which suits pump discharges. For high class and temperature in small bores, use a bolted bonnet check." },
      { icon: TuneOutlinedIcon, q: "Can a ball valve be used for control?", a: "Standard ball valves are for on/off. For control, use a characterised design such as a MARS V-port series or the Pietro Fiorentini Deltaflux control ball valve." },
      { icon: WaterDropOutlinedIcon, q: "Why choose a bellows sealed valve?", a: "A welded metal bellows seals the stem, with the packing as a backup, so nothing escapes along the stem. It suits hazardous, toxic or costly media." },
      { icon: LocalFireDepartmentOutlinedIcon, q: "Do the valves come with API or fire-safe certification?", a: "Selected models do, for example API 607 fire safe ball valves and API 594 check valves. Certification varies by model, so check the product page or ask us for the certificates." },
    ],
  },

  cta: {
    title: "Need help choosing?",
    text: "Send us the media, line size, pressure and temperature, and how the valve is operated, and we’ll recommend a valve and quote it, with the actuator if you need one.",
  },
};

export default function ProcessHub() {
  return <CategoryHub config={CONFIG} />;
}
