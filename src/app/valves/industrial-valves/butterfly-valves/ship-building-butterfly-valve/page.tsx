"use client";

// Series page in the shared butterfly series design (_bfv/series).
// Catalogue spec and features: ./content.ts. Models: ./products/items.ts. Metadata: layout.tsx.
import DirectionsBoatOutlinedIcon from "@mui/icons-material/DirectionsBoatOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ButterflySeries, { type SeriesSrc } from "../_bfv/series";
import { dnRange } from "../_bfv/helpers";
import { TECH_SPECS, FEATURES } from "./content";
import { ITEMS, PRODUCTS } from "./products/items";
import { IMAGE } from "./products/data";

const S: SeriesSrc = {
  key: "ship-building",
  kicker: "Value Valves VF-265A",
  h1: ["VF-265A marine", "butterfly valves"],
  lead: "Flanged JIS 10K marine butterfly valves, DN50–DN600, in a 10 bar and a 16 bar series. Approved by ABS, LR, BV, DNV, CR Classification Society and CCS.",
  overview: [
    "The VF-265A is Value Valves' ship-side butterfly valve. Value Valves reports it has been in service on more than 1,000 ships since 1980. The body is flanged to JIS 10K, flat or raised face, with face to face to JIS F 7480 and ISO 5752, and it is designed to API 609 and ASME B16.34.",
    "There are two pressure series: the 0 series rated 10 bar and the 6 series rated 16 bar (230 psi), both DN50 to DN600 (2\" to 24\"). Every valve is closure tested at 18 bar (260 psi) and shell tested at 24 bar (340 psi) to ISO 5208. Seats come in NBR, EPDM, neoprene, silicon and FKM, so the temperature depends on the seat, from -20°C to +204°C. Disc and shaft are pin-free below 24\", the top is ISO 5211 for actuators, and a manual hydraulic pump actuator is available. For 26\" to 48\", see the VF-737 flanged centric valve.",
  ],
  heroSpecs: [["Sizes", "DN50–DN600"], ["Rating", "10 bar / 16 bar"], ["Flange", "JIS 10K"], ["Design", "API 609"], ["Closure test", "18 bar"], ["Class", "ABS · LR · DNV"]],
  techSpecs: TECH_SPECS,
  features: FEATURES,
  image: IMAGE,
  imageAlt: "Value Valves VF-265A ship-building butterfly valve",
  catalog: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/Ship-Building_VF-265A.pdf",
  productsHref: PRODUCTS,
  items: ITEMS,
  ladder: {
    title: "The two VF-265A series",
    lead: "Both series cover DN50 to DN600 with the same flange and seat options. Pick one for its full figures.",
    dn: (i) => dnRange(i.rfq.variantInfo?.sizeRange ?? ""), range: (i) => i.rfq.variantInfo?.sizeRange ?? "", side: (i) => i.facets.rating, chips: () => ["JIS 10K", "ISO 5211"],
  },
  faq: [
    { q: "Which class societies approve the VF-265A?", a: "ABS, Lloyd's Register (LR), Bureau Veritas (BV), DNV, CR Classification Society (CR) and China Classification Society (CCS).", icon: VerifiedOutlinedIcon },
    { q: "10 bar or 16 bar series?", a: "The 0 series is rated 10 bar and the 6 series 16 bar (230 psi). Both are closure tested at 18 bar and shell tested at 24 bar to ISO 5208.", icon: DirectionsBoatOutlinedIcon },
    { q: "What temperature can it take?", a: "It depends on the seat: NBR -10°C to +90°C, EPDM -20°C to +120°C, neoprene 0°C to +80°C, silicon -20°C to +180°C and FKM -18°C to +204°C.", icon: ThermostatOutlinedIcon },
    { q: "What about sizes above 24\"?", a: "The VF-265A covers DN50 to DN600 (2\" to 24\"). For 26\" to 48\" (DN650 to DN1200), use the VF-737 flanged centric valve.", icon: StraightenOutlinedIcon },
  ],
  cta: { title: "Need a marine butterfly valve?", body: "Send the size, pressure series, seat, class society and operator, and we’ll quote the VF-265A." },
  guides: [{ label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" }, { label: "Centric butterfly valves (VF-737)", href: "/valves/industrial-valves/butterfly-valves/centric-butterfly-valve" }],
};

export default function ShipBuildingButterflyValvePage() {
  return <ButterflySeries s={S} />;
}
