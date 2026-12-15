"use client";

// Series page in the shared butterfly series design (_bfv/series).
// Catalogue spec and features: ./content.ts. Models: ./products/items.ts. Metadata: layout.tsx.
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ButterflySeries, { type SeriesSrc } from "../_bfv/series";
import { inchToDn } from "../_bfv/helpers";
import { TECH_SPECS, FEATURES } from "./content";
import { ITEMS, PRODUCTS } from "./products/items";
import { IMAGE } from "./products/image";

const S: SeriesSrc = {
  key: "double-eccentric",
  kicker: "Value Valves VF-9A",
  h1: ["VF-9A double eccentric", "butterfly valves"],
  lead: "High performance double eccentric butterfly valves in ANSI 150LB and 300LB, DN50–DN1200. Soft seat, fire safe metal seat or full metal seat, SIL 2 and API 607.",
  overview: [
    "The VF-9A is Value Valves' high performance double eccentric butterfly valve. The shaft sits behind the seat line and off the pipe centre, so the disc lifts clear of the seat soon after opening. That cuts seat wear and operating torque compared with a centric valve, and gives bubble tight shutoff in both directions.",
    "Six series cover two classes and three seats: VF-91A and VF-94A with a soft seat, VF-92A and VF-95A with a fire safe metal seat plus PTFE, and VF-93A and VF-96A with a full metal seat. ANSI 150LB runs from DN50 to DN1200 and 300LB from DN50 to DN600, across -100°C to +500°C. The range is SIL 2 certified by TÜV Rheinland, fire safe to API 607, ATEX approved and PED Module H certified. The VF-910A wafer valve, 2\" to 12\", has list prices online.",
  ],
  heroSpecs: [["Classes", "ANSI 150LB / 300LB"], ["Sizes", "DN50–DN1200"], ["Temperature", "-100°C to +500°C"], ["Seats", "Soft · Metal + PTFE · Metal"], ["Fire safe", "API 607"], ["Safety", "SIL 2"]],
  techSpecs: TECH_SPECS,
  features: FEATURES,
  image: IMAGE,
  imageAlt: "Value Valves VF-9A double eccentric butterfly valve",
  catalog: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/High-Performance__VF-9A.pdf",
  productsHref: PRODUCTS,
  items: ITEMS,
  ladder: {
    title: "VF-910A sizes with list prices",
    lead: "The VF-910A wafer valve with CF8M body and disc and PTFE seat, PN16, one model per size. Pick a size for its full figures, its price and the basket.",
    dn: (i) => [50, inchToDn(i.facets.size)], range: (i) => i.rfq.variantInfo?.sizeRange ?? "", side: (i) => (i.price ? `£${i.price.toFixed(2)}` : ""), chips: (i) => [i.facets.end, "PTFE seat"],
  },
  faq: [
    { q: "Double eccentric or centric?", a: "A centric (VF-7) valve has the shaft through the middle of the disc and a rubber seat, for water and general service to +204°C. A double eccentric (VF-9A) valve lifts the disc off the seat as it opens, takes PTFE or metal seats and suits ANSI 150LB and 300LB process service up to +500°C.", icon: CompareArrowsOutlinedIcon },
    { q: "Which seat should I choose?", a: "Soft seat (VF-91A/94A) for bubble tight shutoff in clean service, metal seat plus PTFE (VF-92A/95A) when you need fire safe, and full metal seat (VF-93A/96A) for high temperature service up to +500°C.", icon: LayersOutlinedIcon },
    { q: "Is the VF-9A fire safe?", a: "The fire safe metal seat versions are approved to API 607 and ISO 10497: the soft seal holds in normal service and the metal seat seals after a fire.", icon: LocalFireDepartmentOutlinedIcon },
    { q: "Can I buy online?", a: "The VF-910A wafer sizes from 2\" to 12\" have list prices and can be added to the basket. Other series, classes and sizes are quoted: send the size, class, seat and end connection.", icon: ShoppingCartOutlinedIcon },
  ],
  cta: { title: "Need a double eccentric valve?", body: "Send the size, class, seat, end connection and media, and we’ll confirm the VF-9A series and quote it." },
  guides: [{ label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" }, { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" }],
};

export default function DoubleEccentricButterflyValvePage() {
  return <ButterflySeries s={S} />;
}
