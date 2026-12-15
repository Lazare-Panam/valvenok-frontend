"use client";

// VF-8A triple offset series page in the shared series design (_bfv/series).
// Catalogue spec and features: ./content.ts. Models: ./products/items.ts. Metadata: layout.tsx.
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ButterflySeries, { type SeriesSrc } from "../_bfv/series";
import { dnRange } from "../_bfv/helpers";
import { TECH_SPECS, FEATURES } from "./content";
import { ITEMS, PRODUCTS } from "./products/items";
import { IMAGE } from "./products/data";

const S: SeriesSrc = {
  key: "triple-offset",
  kicker: "Value Valves VF-8A",
  h1: ["VF-8A triple offset", "butterfly valves"],
  lead: "High performance triple offset butterfly valves in ANSI 150LB, 300LB and 600LB, DN100–DN1200. Metal or laminated seat, Class V shutoff, API 607 fire safe and SIL 3 capable.",
  overview: [
    "The VF-8A is Value Valves' triple offset butterfly valve. Three offsets in the shaft and the cone-shaped seat mean the sealing faces only touch in the final closed position, so the seat does not rub as the valve opens and closes. Shutoff is ANSI FCI 70-2 Class V / ISO 5208 Rate A in both flow directions.",
    "There are fifteen models: ANSI 150LB from DN100 to DN1200, 300LB to DN900 and 600LB to DN600, each with wafer, lug and short, long or gate pattern flanged ends. Laminated seats run from -75°C to +550°C and metal seats from -100°C to +760°C. The range is designed to ASME B16.34 and API 609, fire tested to API 607 / ISO 10497 and approved for fugitive emissions to ISO 15848 and TA LUFT. For LNG or liquid nitrogen, use the butt-welded cryogenic range, rated to -196°C.",
  ],
  heroSpecs: [["Classes", "ANSI 150 / 300 / 600LB"], ["Sizes", "DN100–DN1200"], ["Temperature", "-100°C to +760°C"], ["Leakage", "Class V"], ["Fire safe", "API 607"], ["Safety", "SIL 3 capable"]],
  techSpecs: TECH_SPECS,
  features: FEATURES,
  image: IMAGE,
  imageAlt: "Value Valves VF-8A triple offset butterfly valve",
  catalog: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/VF-8A.pdf",
  productsHref: PRODUCTS,
  items: ITEMS,
  ladder: {
    title: "Every VF-8A model",
    lead: "Fifteen models: three pressure classes, each with five end connections. Bars show the size range, DN25 to DN1200. Pick a model for its full figures.",
    tabKey: "class", tabs: ["ANSI 150LB", "ANSI 300LB", "ANSI 600LB"],
    dn: (i) => dnRange(i.rfq.variantInfo?.sizeRange ?? ""), range: (i) => i.rfq.variantInfo?.sizeRange ?? "", side: (i) => i.specs.find(([k]) => k === "Rating at ambient")?.[1] ?? "", chips: (i) => [i.facets.end],
  },
  faq: [
    { q: "Triple offset or double eccentric?", a: "A triple offset valve has a metal or laminated cone seat that only touches in the closed position, so it suits high temperature, high pressure and fire safe duty up to ANSI 600LB. A double eccentric (VF-9A) valve has a soft or metal seat for ANSI 150LB and 300LB service up to +500°C.", icon: CompareArrowsOutlinedIcon },
    { q: "Is the VF-8A fire safe?", a: "Yes. The VF-8A is fire tested to API 607 and ISO 10497, and approved for fugitive emissions to ISO 15848, TA LUFT and ANSI/ISA-SP-93.", icon: LocalFireDepartmentOutlinedIcon },
    { q: "Can I use it for LNG or liquid nitrogen?", a: "No. The cryogenic VF-8A variant to BS 6364 goes down to -100°C. For LNG (-162°C) or liquid nitrogen (-196°C), use the butt-welded cryogenic butterfly valves, rated to -196°C.", icon: AcUnitOutlinedIcon },
    { q: "What pressure does each class hold?", a: "At ambient temperature, ANSI 150LB is rated to 19.6 bar, 300LB to 51.1 bar and 600LB to 102.1 bar. Shutoff is ANSI FCI 70-2 Class V in both directions.", icon: VerifiedOutlinedIcon },
  ],
  cta: { title: "Need a triple offset valve?", body: "Send the size, class, end connection, temperature and media, and we’ll confirm the VF-8A model and quote it." },
  guides: [{ label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" }, { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" }, { label: "Cryogenic valves", href: "/cryogenic-valves" }],
};

export default function TripleOffsetButterflyValvePage() {
  return <ButterflySeries s={S} />;
}
