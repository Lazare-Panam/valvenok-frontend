"use client";

// Check valves type page (new design, 15 Dec 2026). Figures from ./[id]/data.ts.

import SwapVertOutlinedIcon from "@mui/icons-material/SwapVertOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import WavesOutlinedIcon from "@mui/icons-material/WavesOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import type { TypeConfig } from "../_pv/TypeView";
import ValveTypePage from "../_pv/ValveTypePage";
import RangeTable from "../_pv/RangeTable";
import { CHECK_PRODUCTS } from "./[id]/data";

const P = Object.fromEntries(CHECK_PRODUCTS.map((p) => [p.id, p]));
const SEALED_IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/sealed-valves/din-standard-lift-check-valve-300x300.jpg";

const CONFIG: TypeConfig = {
  kicker: "Process valves",
  h1: ["Industrial", "Check Valves"],
  lead: "Non-return valves that stop reverse flow: Velan cast steel swing check valves to API 594, Anderson Greenwood bolted bonnet check valves to ASME CL2500 and Value Valves CV-125 dual plate check valves up to 48\".",
  heroImg: P["velan-swing-check"].image,
  heroAlt: "Velan API 594 cast steel swing check valve",
  tags: ["#swing-check", "#dual-plate", "#API-594", "#non-return", "#bellows-sealed"],
  stats: [
    { value: "3 designs", label: "Swing, bolted bonnet and dual plate" },
    { value: "CL2500", label: "Highest class: Anderson Greenwood bolted bonnet" },
    { value: "NPS 48", label: "Largest size: Velan swing and CV-125 dual plate" },
    { value: "API 594", label: "Velan cast steel swing check valves" },
  ],
  intro: {
    h2: "Stop reverse flow without an operator",
    text: (
      <>
        A check valve opens with forward flow and closes on its own when the flow stops or reverses, protecting pumps, compressors and lines from backflow. A <strong>swing check</strong>{" "}has a hinged disc and a full bore flow path, and suits steady flow in larger lines: the Velan cast steel range covers NPS 2–48 to ASME Class 1500 and API 594. A <strong>dual plate</strong>{" "}check valve uses two spring-loaded half plates in a short wafer body, so it is light, closes fast without slamming and opens at a low cracking pressure: the Value Valves CV-125 runs from 1.5&quot; to 48&quot; at ANSI 150LB. For high-pressure, high-temperature service the Anderson Greenwood Fasani bolted bonnet check valve is rated to ASME CL2500. Where the stem must not leak, see our bellows sealed lift check valves.
      </>
    ),
  },
  series: {
    title: "Check valve ranges",
    lead: "Each card opens the product page with full specs and a quote.",
    items: [
      { key: "velan", title: "Cast Steel Swing Check Valve", sub: "Velan · API 594", text: "Hinged disc and full bore flow path for reliable non-return service on oil & gas, power and refining lines.", tags: ["NPS 2–48", "ASME 150–1500", "Cast steel"], img: P["velan-swing-check"].image, href: P["velan-swing-check"].href, brand: "Velan", brandLogo: P["velan-swing-check"].brandLogo, badge: "API 594" },
      { key: "ag", title: "Bolted Bonnet Check Valve", sub: "Anderson Greenwood Fasani · high integrity", text: "Bolted bonnet check valve for high-pressure and high-temperature non-return service, in carbon and alloy steel.", tags: ["NPS 2–6+", "ASME CL150–CL2500", "Up to 204°C+"], img: P["ag-fasani-check"].image, href: P["ag-fasani-check"].href, brand: "Anderson Greenwood", brandLogo: P["ag-fasani-check"].brandLogo },
      { key: "cv125", title: "CV-125 Dual Plate Check Valve", sub: "Value Valves · compact wafer", text: "Two spring-loaded plates for fast, non-slam closing, low cracking pressure and minimal head loss in a short body.", tags: ["1.5\"–48\"", "ANSI 150LB", "-20°C to +120°C"], img: P["dual-plate-check-valve"].image, href: P["dual-plate-check-valve"].href, brand: "Value Valves", brandLogo: P["dual-plate-check-valve"].brandLogo },
      { key: "sealed", title: "Bellows Sealed Lift Check Valve", sub: "DIN · zero stem leakage", text: "Lift check valves with a welded metal bellows on the stem, for hazardous or costly media.", tags: ["DIN", "Bellows sealed", "Lift check"], img: SEALED_IMG, href: "/valves/sealed-valves/check-valves", brand: "Sealed valves", cta: "View sealed check valves" },
    ],
  },
  table: {
    title: "Check valves compared",
    head: ["Valve", "Brand", "Design", "Size", "Rating", "Temperature"],
    rows: [
      [{ text: "Swing check", href: P["velan-swing-check"].href }, "Velan", "Cast steel swing check, API 594", "NPS 2–48 (DN 50–1200)", "ASME Class 150–1500", "On request"],
      [{ text: "Bolted bonnet", href: P["ag-fasani-check"].href }, "Anderson Greenwood", "Bolted bonnet check", "NPS 2–6+ (DN 50–150+)", "ASME CL150–CL2500", "Up to 204°C+ (400°F+)"],
      [{ text: "CV-125 dual plate", href: P["dual-plate-check-valve"].href }, "Value Valves", "Dual plate, spring-loaded", "1.5\"–48\" (DN40–DN1200)", "ANSI 150LB", "-20°C to +120°C"],
    ],
  },
  which: {
    title: "Which check valve for which job",
    rows: [
      { need: "Large oil & gas or refinery line, steady flow", pick: "Velan cast steel swing check valve, API 594, NPS 2–48", href: P["velan-swing-check"].href },
      { need: "High pressure and temperature, small bore", pick: "Anderson Greenwood bolted bonnet check valve, ASME CL2500", href: P["ag-fasani-check"].href },
      { need: "Pump discharge where slam and water hammer matter", pick: "Value Valves CV-125 dual plate check valve", href: P["dual-plate-check-valve"].href },
      { need: "Short face-to-face and low weight on water or HVAC lines", pick: "Value Valves CV-125 dual plate check valve", href: P["dual-plate-check-valve"].href },
      { need: "Hazardous media where the stem must not leak", pick: "Bellows sealed lift check valve (DIN)", href: "/valves/sealed-valves/check-valves" },
    ],
  },
  notes: {
    title: "What to check before you order",
    items: [
      { heading: "Size and class", text: "Line size (NPS or DN) and the ASME class or PN rating of the line." },
      { heading: "Flow and orientation", text: "Normal flow rate and whether the valve sits in a horizontal or vertical line. Swing checks and dual plate checks have different installation limits." },
      { heading: "Media and temperature", text: "What flows through the valve and the design temperature: these decide the body, disc, seat and spring materials." },
      { heading: "Ends and standards", text: "Flanged, wafer or other ends, and any standard such as API 594 your specification calls for. Certification varies by model." },
    ],
  },
  brands: {
    title: "The brands behind the range",
    items: [
      { name: "Velan", logo: P["velan-swing-check"].brandLogo, text: "Cast steel swing check valves", href: P["velan-swing-check"].href },
      { name: "Anderson Greenwood", logo: P["ag-fasani-check"].brandLogo, text: "Bolted bonnet check valves", href: P["ag-fasani-check"].href },
      { name: "Value Valves", logo: P["dual-plate-check-valve"].brandLogo, text: "Dual plate check valves", href: "/brands/value-valves" },
    ],
  },
  faq: {
    title: "Check valve questions",
    items: [
      { icon: CompareArrowsOutlinedIcon, q: "Swing check or dual plate check valve?", a: "A swing check has a full bore and suits steady flow in larger lines. A dual plate check is much shorter and lighter, closes faster on its springs and is less prone to slam, which suits pump discharges." },
      { icon: WavesOutlinedIcon, q: "What causes check valve slam?", a: "When flow reverses before the disc has closed, the disc slams onto the seat and can cause water hammer. Spring-assisted designs such as the CV-125 dual plate close before the flow reverses." },
      { icon: SwapVertOutlinedIcon, q: "Can a check valve go in a vertical line?", a: "Many can, with flow upwards, but the limits depend on the design and size. Tell us the orientation and we’ll confirm the right valve." },
      { icon: VerifiedOutlinedIcon, q: "What is API 594?", a: "API 594 covers check valves with flanged, lug, wafer and butt-weld ends, including swing and dual plate types. The Velan cast steel swing check valves are built to it." },
      { icon: WaterDropOutlinedIcon, q: "When do I need a bellows sealed check valve?", a: "When nothing may escape along the stem, for example on toxic, hazardous or costly media. A welded metal bellows seals the stem; see our bellows sealed lift check valves." },
    ],
  },
  guides: [
    { label: "Bellows sealed check valves", href: "/valves/sealed-valves/check-valves" },
    { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
    { label: "All process valves", href: "/valves/industrial-valves" },
  ],
  cta: {
    title: "Need help choosing a check valve?",
    text: "Send us the line size, class, media, temperature and orientation, and we’ll recommend a check valve and quote it.",
  },
};

export default function CheckValvesView() {
  return (
    <ValveTypePage c={CONFIG} models="/valves/industrial-valves/check-valves/products" total={CONFIG.table!.rows.length} modelsLabel={`Compare all ${CONFIG.table!.rows.length} ranges`}
      specs={[["Designs", "Swing · Bolted bonnet · Dual plate"], ["Highest class", "ASME CL2500"], ["Sizes", "Up to NPS 48"], ["Standard", "API 594 (Velan)"], ["Operation", "Self-acting"], ["Also", "Bellows sealed lift check"]]} />
  );
}

/** The table page at ./products: same rows, one source */
export function CheckValvesTable() {
  return <RangeTable table={CONFIG.table!} title="Industrial check valve ranges" back={{ href: "/valves/industrial-valves/check-valves", label: "Check valves overview" }} />;
}
