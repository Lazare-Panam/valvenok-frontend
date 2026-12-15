"use client";

// Series page in the shared butterfly series design (_bfv/series).
// Catalogue spec and features: ./content.ts. Models: ./products/items.ts. Metadata: layout.tsx.
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import PlumbingOutlinedIcon from "@mui/icons-material/PlumbingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ButterflySeries, { type SeriesSrc } from "../_bfv/series";
import { dnRange } from "../_bfv/helpers";
import { TECH_SPECS, FEATURES } from "./content";
import { ITEMS, PRODUCTS } from "./products/items";
import { IMAGE } from "./products/data";

const S: SeriesSrc = {
  key: "butt-welded",
  kicker: "Value Valves cryogenic",
  h1: ["Cryogenic butt-welded", "butterfly valves"],
  lead: "Double eccentric and triple offset butterfly valves for LNG, LPG and liquid gases, tested to BS 6364 at -196°C. Butt welding, lugged and flanged ends, ANSI 150LB.",
  overview: [
    "Liquid gases need a valve that seals at -196°C and does not freeze its own gland. Value Valves' cryogenic butterfly valves are tested to BS 6364 down to -196°C and have an extended bonnet that keeps the packing and actuator away from the cold.",
    "There are two designs. The double eccentric VF-923AL (lugged), VF-925AL (butt weld) and VF-926AL (flanged) take a PCTFE soft seat or an SS316 / Inconel 625 metal seat, -196°C to +160°C, with a patented floating retainer for bubble tight shutoff both ways. The triple offset VF-875L (butt weld) and VF-876L (short flanged) have a weld overlay hard faced metal seat with Class V shutoff, -196°C to +760°C. Butt welding ends to ASME B16.25 take out the flanged joint. All are ANSI 150LB, API 609 Monogram, API 607 fire safe, SIL2 / SIL3 capable, PED(H) and ATEX certified.",
  ],
  heroSpecs: [["Min temperature", "-196°C"], ["Max temperature", "+760°C"], ["Class", "ANSI 150LB"], ["Test", "BS 6364"], ["Ends", "Butt weld · Lug · Flange"], ["Safety", "SIL2 / SIL3"]],
  techSpecs: TECH_SPECS,
  features: FEATURES,
  image: IMAGE,
  imageAlt: "Value Valves cryogenic butt-welded butterfly valve",
  catalog: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/ButtWelded_Butterfly_Valve.pdf",
  productsHref: PRODUCTS,
  items: ITEMS,
  ladder: {
    title: "Every cryogenic model",
    lead: "Five models across two designs. Bars show each model's size range. Pick one for its full figures.",
    tabKey: "design", tabs: ["Double Eccentric", "Triple Offset"],
    dn: (i) => dnRange(i.rfq.variantInfo?.sizeRange ?? ""), range: (i) => i.rfq.variantInfo?.sizeRange ?? "", side: (i) => i.specs.find(([k]) => k === "Temperature")?.[1] ?? "", chips: (i) => [i.facets.end],
  },
  faq: [
    { q: "Are these valves rated for LNG and liquid nitrogen?", a: "Yes. Every model is cryogenic tested to BS 6364 at -196°C, which covers LNG (-162°C) and liquid nitrogen (-196°C), as well as LPG and liquid oxygen service.", icon: AcUnitOutlinedIcon },
    { q: "Double eccentric or triple offset?", a: "The double eccentric models (VF-923AL, VF-925AL, VF-926AL) take a PCTFE soft seat or metal seat up to +160°C. The triple offset models (VF-875L, VF-876L) are metal seated, Class V, up to +760°C.", icon: CompareArrowsOutlinedIcon },
    { q: "Why butt welding ends?", a: "Welding the valve into the line (ASME B16.25 ends on the VF-925AL and VF-875L) removes the flanged joint and its gasket, which is a leak path in extreme cold and heat.", icon: PlumbingOutlinedIcon },
    { q: "What approvals do they carry?", a: "API 609 Monogram, API 607 fire safe, ISO 15848 fugitive emission, TUV PED(H), ATEX, and LR, ABS and CR marine approvals, by model.", icon: VerifiedOutlinedIcon },
  ],
  cta: { title: "Need a cryogenic butterfly valve?", body: "Send the size, end connection, media and temperature, and we’ll confirm the model and quote it." },
  guides: [{ label: "Cryogenic valves", href: "/cryogenic-valves" }, { label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" }],
};

export default function ButtWeldedButterflyValvePage() {
  return <ButterflySeries s={S} />;
}
