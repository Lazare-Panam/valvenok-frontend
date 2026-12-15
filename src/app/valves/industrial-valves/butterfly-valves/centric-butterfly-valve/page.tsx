"use client";

// Series page in the shared butterfly series design (_bfv/series).
// Catalogue spec and features: ./content.ts. Models: ./products/items.ts. Metadata: layout.tsx.
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import DirectionsBoatOutlinedIcon from "@mui/icons-material/DirectionsBoatOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ButterflySeries, { type SeriesSrc } from "../_bfv/series";
import { inchToDn } from "../_bfv/helpers";
import { TECH_SPECS, FEATURES } from "./content";
import { ITEMS, PRODUCTS } from "./products/items";
import { IMAGE } from "./products/image";

const S: SeriesSrc = {
  key: "centric",
  kicker: "Value Valves VF-7",
  h1: ["VF-7 centric", "butterfly valves"],
  lead: "Soft-seated concentric butterfly valves in wafer, lug and flanged bodies, DN40–DN1800. 10 bar standard, 16 bar option, NSF61 and NSF 372, ATEX and ABS certified.",
  overview: [
    "The VF-7 is Value Valves' centric (concentric) butterfly valve: the shaft runs through the centre of the disc, and a resilient seat lines the body. It is the simple, compact choice for water, HVAC and general service, with bi-directional bubble tight shutoff.",
    "Three body styles cover DN40 to DN1800: VF-730 wafer, VF-733 lug and VF-737 flanged for the large bores, DN350 to DN1800. The standard rating is 10 bar (150 psi), with 16 bar (230 psi) on request from DN40 to DN600. Seats come in NBR, EPDM, EPT, white EPT, neoprene, silicon and FKM, covering -20°C to +204°C. The range is designed to API 609 and ASME B16.34, certified to NSF61 and NSF 372, ATEX approved and ABS assessed for shipbuilding. The VF-730A wafer valve, 2\" to 24\", has list prices online.",
  ],
  heroSpecs: [["Sizes", "DN40–DN1800"], ["Rating", "10 bar, 16 bar option"], ["Temperature", "-20°C to +204°C"], ["Bodies", "Wafer · Lug · Flanged"], ["Water", "NSF61 / NSF 372"], ["Marine", "ABS"]],
  techSpecs: TECH_SPECS,
  features: FEATURES,
  image: IMAGE,
  imageAlt: "Value Valves VF-7 centric butterfly valve",
  catalog: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/VF-7_A.pdf",
  productsHref: PRODUCTS,
  items: ITEMS,
  ladder: {
    title: "VF-730A sizes with list prices",
    lead: "The VF-730A wafer valve for PN10/PN16 flanges: cast iron body, CF8M disc, EPDM seat, one model per size. Pick a size for its figures, its price and the basket.",
    dn: (i) => [40, inchToDn(i.facets.size)], range: (i) => i.rfq.variantInfo?.sizeRange ?? "", side: (i) => (i.price ? `£${i.price.toFixed(2)}` : ""), chips: (i) => [i.facets.end, "EPDM seat"],
  },
  faq: [
    { q: "Centric or double eccentric?", a: "A centric valve is simpler and lighter, with a rubber seat for water, HVAC and general service up to 16 bar. Choose a double eccentric (VF-9A) or triple offset (VF-8A) valve for ANSI class process service, metal seats or higher temperatures.", icon: CompareArrowsOutlinedIcon },
    { q: "Is the VF-7 approved for drinking water?", a: "The VF-7 is certified by Underwriters Laboratories to NSF61 and NSF 372, which covers potable water and lead content.", icon: WaterDropOutlinedIcon },
    { q: "Can I use it on ships?", a: "Yes. The VF-7 is ABS (American Bureau of Shipping) design and manufacture assessed. For JIS 10K flanged ship-side valves, see the VF-265A ship-building range.", icon: DirectionsBoatOutlinedIcon },
    { q: "Can I buy online?", a: "The VF-730A wafer sizes from 2\" to 24\" have list prices and can be added to the basket. Lug, flanged and other seat options are quoted.", icon: ShoppingCartOutlinedIcon },
  ],
  cta: { title: "Need a centric butterfly valve?", body: "Send the size, body style, flange drilling, seat and media, and we’ll confirm the VF-7 model and quote it." },
  guides: [{ label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" }, { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" }],
};

export default function CentricButterflyValvePage() {
  return <ButterflySeries s={S} />;
}
