"use client";

// Series page in the shared butterfly series design (_bfv/series).
// Catalogue spec and features: ./content.ts. Models: ./products/items.ts. Metadata: layout.tsx.
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import SettingsInputComponentOutlinedIcon from "@mui/icons-material/SettingsInputComponentOutlined";
import ButterflySeries, { type SeriesSrc } from "../_bfv/series";
import { dnRange } from "../_bfv/helpers";
import { TECH_SPECS, FEATURES } from "./content";
import { ITEMS, PRODUCTS } from "./products/items";
import { IMAGE } from "./products/data";

const S: SeriesSrc = {
  key: "ptfe-lined",
  kicker: "Value Valves VF-75",
  h1: ["VF-75 PTFE lined", "butterfly valves"],
  lead: "Centric butterfly valves with a PTFE or PFA lined disc and body seat, so the media never touches metal. DN50–DN600, up to 16 bar, -35°C to +200°C.",
  overview: [
    "Acids, alkalis and solvents attack bare metal. In the VF-75 the disc is encapsulated in 3 mm (1/8\") of virgin PTFE or PFA and the body seat is lined with the same, so the metal body and shaft stay out of the flow. A silicone energiser behind the curvature machined seat keeps the seal tight as the temperature cycles.",
    "There are three end connections: VF-750 wafer, VF-753 lugged for dead-end service and VF-757 flanged, all DN50 to DN600. Working pressure falls with size: 16 bar from DN50 to DN300, 10 bar from DN350 to DN450 and 6 bar from DN500 to DN600. The two-piece epoxy coated body comes in ductile iron, carbon steel WCB or CF8M stainless, drilled to ANSI 150LB, PN10, PN16, JIS 10K, JIS 16K or AS Table E, with an extended neck and an ISO 5211 top. It is designed to EN 593, API 609 and BS 5155.",
  ],
  heroSpecs: [["Lining", "PTFE / PFA"], ["Sizes", "DN50–DN600"], ["Pressure", "Up to 16 bar"], ["Temperature", "-35°C to +200°C"], ["Design", "EN 593 · API 609"], ["Top", "ISO 5211"]],
  techSpecs: TECH_SPECS,
  features: FEATURES,
  image: IMAGE,
  imageAlt: "Value Valves VF-75 PTFE lined butterfly valve",
  catalog: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/PFAPTFE_Lined_Butterfly_Valve_.pdf",
  productsHref: PRODUCTS,
  items: ITEMS,
  ladder: {
    title: "The three VF-75 models",
    lead: "Wafer, lugged and flanged, all DN50 to DN600. Pick one for its full figures.",
    dn: (i) => dnRange(i.rfq.variantInfo?.sizeRange ?? ""), range: (i) => i.rfq.variantInfo?.sizeRange ?? "", side: () => "Up to 16 bar", chips: (i) => [i.facets.end],
  },
  faq: [
    { q: "When do I need a PTFE lined butterfly valve?", a: "When the media would attack a metal or rubber seated valve: acids, alkalis, solvents and other aggressive chemicals. The PTFE or PFA lining keeps the media off the metal body, disc and shaft.", icon: ScienceOutlinedIcon },
    { q: "What pressure does it take?", a: "16 bar from DN50 to DN300, 10 bar from DN350 to DN450 and 6 bar from DN500 to DN600. The temperature range is -35°C to +200°C, depending on pressure, media and material.", icon: SpeedOutlinedIcon },
    { q: "PTFE or PFA?", a: "Both are available for the disc and seat. Tell us the media and temperature and we’ll confirm which lining suits it.", icon: CompareArrowsOutlinedIcon },
    { q: "Can it be automated?", a: "Yes. Every VF-75 has an ISO 5211 mounting flange and an extended neck, so pneumatic, electric, hydraulic or gearbox operators fit directly.", icon: SettingsInputComponentOutlinedIcon },
  ],
  cta: { title: "Need a lined butterfly valve?", body: "Send the size, end connection, media, pressure and temperature, and we’ll confirm the VF-75 model and quote it." },
  guides: [{ label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" }, { label: "Pneumatic actuators", href: "/actuators/pneumatic" }],
};

export default function PTFELinedButterflyValvePage() {
  return <ButterflySeries s={S} />;
}
