"use client";

// Globe valves type page (new design, 15 Dec 2026). Figures from ./[id]/data.ts.
// UTAM globe valves are a parked brand: their pages stay live but are not listed.

import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import type { TypeConfig } from "../_pv/TypeView";
import ValveTypePage from "../_pv/ValveTypePage";
import RangeTable from "../_pv/RangeTable";
import { GLOBE_PRODUCTS } from "./[id]/data";

const P = Object.fromEntries(GLOBE_PRODUCTS.map((p) => [p.id, p]));
const SEALED_IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/sealed-valves/din-standard-bellows-sealed-globe-valve-plus.jpg";

const CONFIG: TypeConfig = {
  kicker: "Process valves",
  h1: ["Industrial", "Globe Valves"],
  lead: "Globe valves for throttling and flow regulation: Fisher RSS lined globe valves for corrosive media, Bonney Forge welded bonnet globe valves to Class 4500 LTD and 776 bar (11,250 psig), and bellows sealed globe valves.",
  heroImg: P["bonney-forge-welded-bonnet"].image,
  heroAlt: "Bonney Forge welded bonnet globe valve",
  tags: ["#throttling", "#lined", "#welded-bonnet", "#class-4500", "#bellows-sealed"],
  stats: [
    { value: "Class 4500", label: "Highest class: Bonney Forge welded bonnet (LTD)" },
    { value: "776 bar", label: "Up to 11,250 psig on the welded bonnet range" },
    { value: "NPS 1–4", label: "Fisher RSS lined globe valve sizes" },
    { value: "11 models", label: "Bellows sealed globe valves, DIN, ANSI and JIS" },
  ],
  intro: {
    h2: "Throttle and regulate flow",
    text: (
      <>
        In a globe valve the disc moves straight onto a seat across the flow, so the opening changes in proportion to the stem travel. That makes the globe valve the usual choice for <strong>throttling and regulating</strong>{" "}flow by hand, and for frequent operation, at the cost of a higher pressure drop than a ball or gate valve. The <strong>Fisher RSS</strong>{" "}is a lined globe valve for corrosive and aggressive media in NPS 1 to 4, CL 150 and CL 300. The <strong>Bonney Forge welded bonnet</strong>{" "}globe valve has no body-bonnet gasket to leak and is rated Class 4500 LTD, up to 776 bar (11,250 psig), in NPS 1/4&quot; to 2&quot;. Where nothing may escape along the stem, choose a bellows sealed globe valve from our sealed valves range.
      </>
    ),
  },
  series: {
    title: "Globe valve ranges",
    lead: "Each card opens the product page with full specs and a quote.",
    items: [
      { key: "fisher", title: "RSS Lined Globe Valve", sub: "Fisher · corrosive media", text: "Lined globe valve for flow regulation in corrosive and aggressive media on chemical and process plants.", tags: ["NPS 1–4", "CL 150 & CL 300", "Lined"], img: P["fisher-rss-lined"].image, href: P["fisher-rss-lined"].href, brand: "Fisher", brandLogo: P["fisher-rss-lined"].brandLogo },
      { key: "bf", title: "Welded Bonnet Globe Valve", sub: "Bonney Forge · high pressure", text: "Welded bonnet globe valve for critical high-pressure isolation and flow control on oil & gas and refining service.", tags: ["NPS 1/4\"–2\"", "Class 4500 LTD", "Up to 776 bar"], img: P["bonney-forge-welded-bonnet"].image, href: P["bonney-forge-welded-bonnet"].href, brand: "Bonney Forge", brandLogo: P["bonney-forge-welded-bonnet"].brandLogo, badge: "Class 4500" },
      { key: "sealed", title: "Bellows Sealed Globe Valves", sub: "DIN · ANSI · JIS · 11 models", text: "Globe valves with a welded metal bellows and packing backup on the stem, including Y-type, angle and high pressure versions.", tags: ["DIN · ANSI · JIS", "Zero stem leakage"], img: SEALED_IMG, href: "/valves/sealed-valves/globe-valves", brand: "Sealed valves", cta: "View sealed globe valves" },
    ],
  },
  table: {
    title: "Globe valves compared",
    head: ["Valve", "Brand", "Design", "Size", "Rating", "Service"],
    rows: [
      [{ text: "RSS lined", href: P["fisher-rss-lined"].href }, "Fisher", "Lined globe valve", "NPS 1, 1-1/2, 2, 3, 4", "CL 150 & CL 300", "Corrosive & aggressive media"],
      [{ text: "Welded bonnet", href: P["bonney-forge-welded-bonnet"].href }, "Bonney Forge", "Welded bonnet globe valve", "NPS 1/4\"–2\" (DN 6–50)", "Class 4500 LTD, up to 776 bar (11,250 psig)", "High-pressure critical isolation"],
      [{ text: "Bellows sealed (11 models)", href: "/valves/sealed-valves/globe-valves/products" }, "Sealed valves", "Bellows + packing stem seal", "On request", "DIN, ANSI, JIS", "Hazardous or costly media"],
    ],
  },
  which: {
    title: "Which globe valve for which job",
    rows: [
      { need: "Acids, chlorides or other corrosive media", pick: "Fisher RSS lined globe valve, CL 150 / CL 300", href: P["fisher-rss-lined"].href },
      { need: "Very high pressure in small bore lines", pick: "Bonney Forge welded bonnet globe valve, Class 4500 LTD", href: P["bonney-forge-welded-bonnet"].href },
      { need: "Toxic or costly media where the stem must not leak", pick: "Bellows sealed globe valve (DIN, ANSI or JIS)", href: "/valves/sealed-valves/globe-valves" },
      { need: "Viscous or caking media, lower pressure loss", pick: "Y-type bellows sealed globe valve", href: "/valves/sealed-valves/globe-valves/products/y-type" },
    ],
  },
  notes: {
    title: "What to check before you order",
    items: [
      { heading: "Duty", text: "Throttling, regulating or isolation, and how often the valve is operated." },
      { heading: "Size and class", text: "Line size and the ASME class or PN rating. Welded bonnet valves suit small bores at very high class." },
      { heading: "Media", text: "Corrosive media may need a lined valve; toxic or costly media a bellows sealed stem." },
      { heading: "Ends and operation", text: "End connections and whether the valve is handwheel, gear or actuator operated." },
    ],
  },
  brands: {
    title: "The brands behind the range",
    items: [
      { name: "Fisher", logo: P["fisher-rss-lined"].brandLogo, text: "RSS lined globe valve", href: P["fisher-rss-lined"].href },
      { name: "Bonney Forge", logo: P["bonney-forge-welded-bonnet"].brandLogo, text: "Welded bonnet globe valves", href: P["bonney-forge-welded-bonnet"].href },
    ],
  },
  faq: {
    title: "Globe valve questions",
    items: [
      { icon: TuneOutlinedIcon, q: "Why use a globe valve for throttling?", a: "The disc moves straight onto the seat, so flow changes steadily with stem travel and the seat isn’t worn by partly open operation the way a gate valve’s is." },
      { icon: CompareArrowsOutlinedIcon, q: "Globe valve or ball valve?", a: "A ball valve gives quick quarter-turn isolation with little pressure drop. A globe valve has a higher pressure drop but regulates flow better and suits frequent operation." },
      { icon: ScienceOutlinedIcon, q: "When do I need a lined globe valve?", a: "When the media would attack a metal body, for example acids and other aggressive chemicals. The Fisher RSS is a lined globe valve for this service." },
      { icon: SpeedOutlinedIcon, q: "What does Class 4500 LTD mean?", a: "Limited class 4500 is a pressure–temperature rating for small-bore valves under ASME B16.34. The Bonney Forge welded bonnet globe valve is rated to it, up to 776 bar (11,250 psig)." },
      { icon: WaterDropOutlinedIcon, q: "What is a bellows sealed globe valve?", a: "A globe valve with a welded metal bellows sealing the stem and packing as a backup, so nothing escapes along the stem. See our sealed valves range." },
    ],
  },
  guides: [
    { label: "Globe valve sourcing & instrumentation support", href: "/globe-valve" },
    { label: "Bellows sealed globe valves", href: "/valves/sealed-valves/globe-valves" },
    { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
  ],
  cta: {
    title: "Need help choosing a globe valve?",
    text: "Send us the media, size, class, temperature and duty, and we’ll recommend a globe valve and quote it.",
  },
};

export default function GlobeValvesView() {
  return (
    <ValveTypePage c={CONFIG} models="/valves/industrial-valves/globe-valve/products" total={CONFIG.table!.rows.length} modelsLabel={`Compare all ${CONFIG.table!.rows.length} ranges`}
      specs={[["Ranges", "3"], ["Highest class", "Class 4500 LTD"], ["Pressure", "Up to 776 bar (11,250 psi)"], ["Fisher RSS", "NPS 1–4"], ["Welded bonnet", "NPS 1/4\"–2\""], ["Bellows sealed", "11 models"]]} />
  );
}

/** The table page at ./products: same rows, one source */
export function GlobeValvesTable() {
  return <RangeTable table={CONFIG.table!} title="Industrial globe valve ranges" back={{ href: "/valves/industrial-valves/globe-valve", label: "Globe valves overview" }} />;
}
