"use client";

// Valves & Manifolds hub: the umbrella page for the "Valves & Manifolds" menu tab,
// built on the shared CategoryHub layout. Figures come from our own category and
// series pages (ball, butterfly, globe, check, control, instrumentation,
// /dbb-manifolds, sealed, safety & relief).

import * as React from "react";
import PlumbingOutlinedIcon from "@mui/icons-material/PlumbingOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import EngineeringOutlinedIcon from "@mui/icons-material/EngineeringOutlined";
import SettingsInputComponentOutlinedIcon from "@mui/icons-material/SettingsInputComponentOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import CategoryHub, { type HubConfig } from "@/src/app/Common/CategoryHub/CategoryHub";
import { L } from "@/src/app/Common/LightMotion";

const B = "https://pblol2.blob.core.windows.net";

const CONFIG: HubConfig = {
  name: "Valves & Manifolds",
  icon: PlumbingOutlinedIcon,
  h1: ["Valves &", "Manifolds"],
  lead: "Ball, butterfly, globe, check and control valves for the process line, plus instrumentation valves, double block & bleed valves, manifolds, bellows sealed and safety relief valves. One UK supplier from the pipeline to the instrument.",
  tags: ["#ball-valves", "#butterfly-valves", "#control-valves", "#instrumentation", "#double-block-bleed", "#bellows-sealed"],
  brandType: "valves",

  cats: [
    {
      key: "ball",
      title: "Ball valves",
      text: "Floating and trunnion mounted ball valves for quarter-turn isolation and control: 2-piece, flanged and actuated designs from Mars, Cameron WKM, Pietro Fiorentini, Value Valves and Bettis.",
      tag: "ASME class 150–2500",
      sub: "5 ranges",
      img: `${B}/mars-valves/ball-valves/series90D.jpg`,
      href: "/valves/industrial-valves/ball-valves",
      tint: L.mint,
    },
    {
      key: "butterfly",
      title: "Butterfly valves",
      text: "Centric, double eccentric and triple offset butterfly valves, plus lined, cryogenic, AWWA, damper and shipbuilding designs, with wafer, lug, flanged and butt weld ends.",
      tag: "DN40–DN2600",
      sub: "12 series",
      img: `${B}/valvenok-images/compressed-images/butterfly-valve.webp`,
      href: "/valves/industrial-valves/butterfly-valves",
      tint: "#EAF4FF",
    },
    {
      key: "globe",
      title: "Globe valves",
      text: "Globe valves for throttling and flow regulation: Fisher RSS lined globe valves for corrosive media and Bonney Forge welded bonnet valves for high pressure service.",
      tag: "Up to class 4500",
      sub: "2 series",
      img: `${B}/valvenok-images/products/valves/globe-bonnet-valve.png`,
      href: "/valves/industrial-valves/globe-valve",
      tint: "#FFF7DD",
    },
    {
      key: "check",
      title: "Check valves",
      text: "Non-return valves that stop reverse flow: Velan cast steel swing check, Anderson Greenwood bolted bonnet and Value Valves dual plate designs.",
      tag: "ASME class 150–2500",
      sub: "3 series",
      img: `${B}/valvenok-images/products/featured/API-594-cast-steel-swing-check.png`,
      href: "/valves/industrial-valves/check-valves",
      tint: "#F3EEFF",
    },
    {
      key: "control",
      title: "Control valves",
      text: "VSI Atlas severe service control valves for high pressure drop, with low noise and wide rangeability, in 2\", 3\" and 4\" bodies.",
      tag: "Cv up to 300",
      sub: "3 models",
      img: `${B}/valvenok-images/products/valves/Atlas-21.png`,
      href: "/valves/industrial-valves/control-valves",
      tint: "#E6F6FA",
    },
    {
      key: "instrument",
      title: "Instrumentation valves",
      text: "SS316 needle, ball, check and relief valves for instrument, gauge and sampling lines, with NPT, BSPT and BSPP ends.",
      tag: "Up to 20,000 psi",
      sub: "4 types",
      img: `${B}/panam-images/products/needle-valves/hp-no-bg.png`,
      href: "/valves/instrumentation-valves",
      tint: L.mint,
    },
    {
      key: "dbb",
      title: "Isolation & manifold valves",
      text: "Double block & bleed valves in flange-to-flange, flange-to-pipe and pipe-to-pipe forms, and 2-, 3- and 5-valve manifolds for transmitters and gauges.",
      tag: "ANSI 150–2500",
      sub: "6 types",
      img: `${B}/valvenok-images/compressed-images/dbb-fxf.webp`,
      href: "/dbb-manifolds",
      tint: "#EAF4FF",
    },
    {
      key: "sealed",
      title: "Bellows sealed valves",
      text: "Bellows sealed globe, gate and check valves, with a welded bellows and packing backup for zero stem leakage. DIN, ANSI and JIS.",
      tag: "Zero stem leakage",
      sub: "3 types",
      img: `${B}/valvenok-images/products/sealed-valves/din-standard-bellows-sealed-globe-valve-plus.jpg`,
      href: "/valves/sealed-valves",
      tint: "#FFF7DD",
    },
    {
      key: "safety",
      title: "Safety & relief valves",
      text: "Instrumentation relief valves, high-pressure safety and relief valves, rupture discs and thermal relief, to protect lines and vessels from overpressure.",
      tag: "50 – 60,000 psi",
      sub: "5 ranges",
      img: `${B}/valvenok-images/products/hiflux/relief-valve.png`,
      href: "/valves/safety-relief-valves",
      tint: "#F3EEFF",
    },
  ],

  stats: [
    { value: "9", unit: "categories", label: "Process, control, instrumentation, isolation, sealed and safety valves" },
    { value: "Class 4500", label: "Highest pressure class, on welded bonnet globe valves" },
    { value: "DN2600", label: "Largest butterfly valve size (104\"), AWWA double flanged" },
    { value: "60,000", unit: "psi", label: "Highest set pressure in the safety & relief range" },
  ],

  intro: {
    kicker: "Overview",
    h2: ["From the pipeline", "to the instrument"],
    text: (
      <>
        Valvenok supplies valves for the whole line, from the process pipe to the instrument tapping: <strong>ball, butterfly, globe, check and control valves</strong> up to ASME class 4500, SS316 instrumentation valves, <strong>double block & bleed valves</strong> and manifolds, bellows sealed valves and a safety & relief range. Each category page lists its series with sizes, ratings and brands. Not sure which fits? Send us the duty and we’ll suggest one.
      </>
    ),
    img: `${B}/valvenok-images/compressed-images/industiral-hero.webp`,
    imgAlt: "Offshore platform and process plant at dusk",
    guide: { label: "Read: butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
  },

  categories: {
    title: "Every valve type we supply",
    lead: "Pick a category to see its series, sizes and ratings, with a quote on each.",
  },

  why: {
    title: "One supplier, line to instrument",
    circles: [
      ["9 categories", "One supplier"],
      ["Class 150–4500", "Process valves"],
      ["SS316", "Instrument valves"],
      ["UK", "Support & delivery"],
    ],
    benefits: [
      { icon: <Inventory2OutlinedIcon />, title: "One enquiry, whole package", text: "Line valves, DBB valves, manifolds and instrument valves quoted together." },
      { icon: <VerifiedOutlinedIcon />, title: "Standards on the page", text: "API, ASME and ISO references are listed on each series page. Certification varies by model." },
      { icon: <EngineeringOutlinedIcon />, title: "Help with selection", text: "Send the media, size, pressure and temperature and we’ll suggest the valve type and series." },
      { icon: <SettingsInputComponentOutlinedIcon />, title: "Ready to automate", text: "Pair the valve with a pneumatic or electric actuator from our actuator range." },
    ],
  },

  chart: {
    title: "Pressure class by family",
    note: "Highest ASME / ANSI class listed on each category page (log scale)",
    unit: "",
    min: 100,
    max: 10000,
    ticks: ["100", "1,000", "10,000"],
    rows: [
      { name: "Globe valves", note: "Class 150 – 4500", from: 150, to: 4500, color: "#F4C95D" },
      { name: "Ball valves", note: "Class 150 – 2500", from: 150, to: 2500, color: "#8FD47C" },
      { name: "Check valves", note: "Class 150 – 2500", from: 150, to: 2500, color: "#7CB9F0" },
      { name: "Double block & bleed valves", note: "Class 150 – 2500", from: 150, to: 2500, color: "#B7A6F0" },
      { name: "Butterfly valves", note: "Class 150 – 1500", from: 150, to: 1500, color: "#7FD1D8" },
    ],
  },

  which: [
    { app: "Tight quarter-turn isolation on a process line", pick: "Ball valves: floating or trunnion mounted, ASME class 150–2500", key: "ball" },
    { app: "Large line size, low weight and a short face-to-face", pick: "Butterfly valves: centric, double eccentric or triple offset, up to DN2600", key: "butterfly" },
    { app: "Throttling or regulating flow by hand", pick: "Globe valves, lined or welded bonnet", key: "globe" },
    { app: "High pressure drop, noise or erosion in a control loop", pick: "VSI Atlas severe service control valves", key: "control" },
    { app: "Fine metering on an instrument or sampling line", pick: "SS316 needle valves from the instrumentation range", key: "instrument" },
    { app: "Isolating a pressure gauge or transmitter", pick: "A double block & bleed valve, or a 2-, 3- or 5-valve manifold", key: "dbb" },
    { app: "Hazardous or costly media where the stem must not leak", pick: "Bellows sealed globe, gate or check valves", key: "sealed" },
  ],

  checks: {
    lead: "Include these six points to get an accurate quote. If you’re unsure of any, send what you have and we’ll help.",
    items: [
      ["Valve type and duty", "On/off isolation, throttling, non-return or control, and how often the valve operates."],
      ["Size and end connections", "Nominal size (NPS or DN) and the ends: flanged with the face type (RF, RTJ), threaded (NPT, BSPT, BSPP), wafer, lug or butt weld."],
      ["Pressure and temperature", "Design pressure and temperature, or the ASME class or PN rating the line is built to."],
      ["Media", "What flows through the valve, including any sour gas, solids or chlorides. It drives the body, trim and seal materials; NACE MR-0175 options are available on DBB valves and manifolds."],
      ["Operation", "Lever, handwheel, gear operator or actuator. For automated valves, give the air or power supply and the fail-safe position."],
      ["Standards and paperwork", "Any standards your specification calls for, such as API 6D or API 607, and the certificates you need. Certification varies by model."],
    ],
  },

  standards: {
    lead: "Certification varies by model, so check the series page or ask us for the certificate.",
    items: [
      ["API 6D", "Pipeline and piping valves: design, manufacture and testing of ball, gate, plug and check valves.", "Selected trunnion mounted ball valves"],
      ["API 594", "Check valves with flanged, lug, wafer and butt-weld ends, including swing and dual plate types.", "Selected check valves"],
      ["API 607", "Fire test for quarter-turn valves and valves with non-metallic seats.", "Selected ball and butterfly valves"],
      ["API 609", "Butterfly valves: double flanged, lug and wafer types.", "Selected butterfly valves"],
      ["ASME B16.34", "Pressure–temperature ratings, wall thickness and materials for flanged, threaded and welding-end valves.", "Varies by model"],
      ["API 598 / ISO 5208", "Pressure testing of industrial valves: shell and seat tests and allowable leakage.", "Selected butterfly valves"],
    ],
  },

  brands: { title: "The brands behind the range" },

  faq: {
    title: "Valve questions",
    items: [
      { icon: CompareArrowsOutlinedIcon, q: "Ball, butterfly or globe valve?", a: "Ball valves give tight quarter-turn isolation. Butterfly valves are lighter and shorter, especially in large sizes. Globe valves are the choice when you need to throttle or regulate flow by hand." },
      { icon: SpeedOutlinedIcon, q: "When do I need a control valve rather than a manual valve?", a: "When the valve has to position itself from a control signal to hold a flow, pressure or level. Severe service designs such as the VSI Atlas series are for high pressure drop, where noise and erosion wear out standard trims." },
      { icon: LockOutlinedIcon, q: "What is a double block and bleed valve?", a: "Two isolation valves with a bleed valve between them in one body. Close both and open the bleed to prove the isolation before working on an instrument, in far less space than three separate valves." },
      { icon: HubOutlinedIcon, q: "2-, 3- or 5-valve manifold?", a: "A 2-valve manifold isolates and vents a gauge or single pressure transmitter. A 3-valve manifold serves a differential pressure transmitter, with an equalising valve. A 5-valve manifold adds separate vent or test valves for calibration in place." },
      { icon: WaterDropOutlinedIcon, q: "Why choose a bellows sealed valve?", a: "A welded metal bellows seals the stem, with the packing as a backup, so nothing escapes along the stem. It suits hazardous, toxic or costly media where stem leakage isn’t acceptable." },
      { icon: VerifiedOutlinedIcon, q: "Do the valves come with API or fire-safe certification?", a: "Selected models do, for example API 607 fire-tested ball and butterfly valves and API 594 check valves. Certification varies by model, so check the series page or ask us for the certificates." },
    ],
  },

  cta: {
    title: "Need help choosing?",
    text: "Send us the media, line size, pressure and temperature, and how the valve is operated, and we’ll recommend a valve and quote it, with the actuator if you need one.",
  },
};

export default function ValvesHub() {
  return <CategoryHub config={CONFIG} />;
}
