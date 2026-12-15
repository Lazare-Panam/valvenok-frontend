"use client";

// Series page in the shared butterfly series design (_bfv/series).
// Catalogue spec and features: ./content.ts. Models: ./products/items.ts. Metadata: layout.tsx.
import AirOutlinedIcon from "@mui/icons-material/AirOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import ButterflySeries, { type SeriesSrc } from "../_bfv/series";
import { dnRange } from "../_bfv/helpers";
import { TECH_SPECS, FEATURES } from "./content";
import { ITEMS, PRODUCTS } from "./products/items";
import { IMAGE } from "./products/data";

const S: SeriesSrc = {
  key: "damper",
  kicker: "Value Valves VF-3",
  h1: ["VF-3 butterfly", "damper valves"],
  lead: "Butterfly dampers for air, flue gas and process gas ducts, in centric, double eccentric and triple eccentric designs. Metal, PTFE or rubber seats, up to 1093°C.",
  overview: [
    "A damper controls or shuts off low pressure air and gas in ducts, chimneys and furnaces, where size and temperature matter more than pressure. The VF-3 range is built for that: maximum shutoff pressure is 1 bar (15 psi), but sizes run to 96\" and metal seated designs take -46°C to +1093°C.",
    "The catalogue offers five seats, from stepping and angle metal seats for low-leakage control, through a Class IV metal seat, to PTFE (bubble tight to +210°C) and rubber (bubble tight to +120°C). Three models are listed for quotation: the double eccentric VF-387 with PTFE seat and long body flange, 14\" to 48\", and the triple eccentric VF-396 (short body) and VF-397 (long body) with Class IV metal seat, 14\" to 96\". Bodies and discs are stainless F316 or F304 or carbon steel, flange drilling is made to order, the top is ISO 5211 and an extended neck is available.",
  ],
  heroSpecs: [["Listed sizes", '14"–96"'], ["Max shutoff", "1 bar"], ["Temperature", "Up to +1093°C"], ["Leakage", "Class IV metal seat"], ["Seats", "Metal · PTFE · Rubber"], ["Top", "ISO 5211"]],
  techSpecs: TECH_SPECS,
  features: FEATURES,
  image: IMAGE,
  imageAlt: "Value Valves VF-3 butterfly damper valve",
  catalog: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/Damper_Valve_VF-3.pdf",
  productsHref: PRODUCTS,
  items: ITEMS,
  ladder: {
    title: "VF-3 models listed",
    lead: "Three damper models are listed for quotation. Other VF-3 designs in the catalogue are quoted on request.",
    dn: (i) => dnRange(i.rfq.variantInfo?.sizeRange ?? ""), range: (i) => i.rfq.variantInfo?.sizeRange ?? "", side: (i) => i.specs.find(([k]) => k === "Temperature")?.[1] ?? "", chips: (i) => [i.facets.end],
  },
  faq: [
    { q: "Damper or isolation butterfly valve?", a: "A damper is for low pressure air and gas ducts: the VF-3 shuts off up to 1 bar (15 psi) but comes in much larger sizes and higher temperatures than a process butterfly valve. For liquid or higher pressure lines, use the VF-7, VF-9A or VF-8A ranges.", icon: AirOutlinedIcon },
    { q: "How hot can it run?", a: "Metal seated designs are rated from -46°C to +1093°C. PTFE seats are bubble tight to +210°C and rubber seats to +120°C.", icon: LocalFireDepartmentOutlinedIcon },
    { q: "How tight does it shut?", a: "It depends on the seat: stepping metal seat 3% maximum leakage, angle metal seat 1%, metal seat Class IV, and PTFE or rubber seats bubble tight.", icon: LayersOutlinedIcon },
    { q: "What pressure can it hold?", a: "Maximum shutoff pressure is 1 bar (15 psi) across the VF-3 range.", icon: SpeedOutlinedIcon },
  ],
  cta: { title: "Need a damper valve?", body: "Send the duct size, gas, temperature, leakage needed and operator, and we’ll confirm the VF-3 design and quote it." },
  guides: [{ label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" }, { label: "Electric actuators", href: "/actuators/electric" }],
};

export default function DamperButterflyValvePage() {
  return <ButterflySeries s={S} />;
}
