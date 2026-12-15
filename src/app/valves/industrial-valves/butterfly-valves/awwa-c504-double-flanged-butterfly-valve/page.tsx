"use client";

// Series page in the shared butterfly series design (_bfv/series).
// Catalogue spec and features: ./content.ts. Models: ./products/items.ts. Metadata: layout.tsx.
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import WavesOutlinedIcon from "@mui/icons-material/WavesOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import ButterflySeries, { type SeriesSrc } from "../_bfv/series";
import { dnRange } from "../_bfv/helpers";
import { TECH_SPECS, FEATURES } from "./content";
import { ITEMS, PRODUCTS } from "./products/items";
import { IMAGE } from "./products/data";

const S: SeriesSrc = {
  key: "awwa",
  kicker: "Value Valves VF-264",
  h1: ["VF-264 AWWA double flanged", "butterfly valves"],
  lead: "Large-bore double flanged butterfly valves to AWWA C504 and C516, DN350–DN2600, in classes 25B, 75B and 150B. Double eccentric disc, bi-directional tight shutoff.",
  overview: [
    "The VF-264 is Value Valves' double flanged butterfly valve for water works. It is built to AWWA C504 from 14\" to 72\" and to the AWWA C516 short type from 78\" to 104\", so the face to face matches AWWA pipework.",
    "The AWWA class is the working pressure in psi: class 25B is 1.7 bar (25 psi), 75B is 5.2 bar (75 psi) and 150B is 10.3 bar (150 psi). The double eccentric disc seals all the way round and leaves the seat as soon as it opens. Bodies come in cast iron, ductile iron or stainless steel, with NBR, EPDM, neoprene or FKM seats from -20°C to +120°C. Hard rubber lining of body and disc is available for seawater, and from DN750 (30\") the seat ring can be replaced without taking the valve out of the line. Uses include water treatment, seawater, exhaust and power plant condensate.",
  ],
  heroSpecs: [["Sizes", "DN350–DN2600"], ["Standard", "AWWA C504 / C516"], ["Classes", "25B · 75B · 150B"], ["Temperature", "-20°C to +120°C"], ["Ends", "Double flanged"], ["Lining", "Hard rubber option"]],
  techSpecs: TECH_SPECS,
  features: FEATURES,
  image: IMAGE,
  imageAlt: "Value Valves VF-264 AWWA double flanged butterfly valve",
  catalog: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/AWWA__Butterfly_Valve.pdf",
  productsHref: PRODUCTS,
  items: ITEMS,
  ladder: {
    title: "The three AWWA classes",
    lead: "Every class covers DN350 to DN2600. Pick a class for its working pressure, materials and seat options.",
    dn: (i) => dnRange(i.rfq.variantInfo?.sizeRange ?? ""), range: (i) => i.rfq.variantInfo?.sizeRange ?? "", side: (i) => i.specs.find(([k]) => k === "Working pressure")?.[1] ?? "", chips: () => ["Double flanged", "AWWA C504"],
  },
  faq: [
    { q: "What do AWWA classes 25B, 75B and 150B mean?", a: "The number is the working pressure in psi: 25B is 1.7 bar (25 psi), 75B is 5.2 bar (75 psi) and 150B is 10.3 bar (150 psi).", icon: SpeedOutlinedIcon },
    { q: "C504 or C516?", a: "The VF-264 is built to AWWA C504 from 14\" to 72\" and to the AWWA C516 short type from 78\" to 104\".", icon: GavelOutlinedIcon },
    { q: "Can it be used on seawater?", a: "Yes. Body and disc can be hard rubber lined on request, holiday tested at 20,000V DC, and Monel K500 or Monel 400 shafts are available.", icon: WavesOutlinedIcon },
    { q: "Can the seat be replaced in line?", a: "From DN750 (30\") up, the seat ring can be replaced without removing the valve from the pipeline.", icon: BuildOutlinedIcon },
  ],
  cta: { title: "Need an AWWA butterfly valve?", body: "Send the size, AWWA class, body material, seat and operator, and we’ll quote the VF-264." },
  guides: [{ label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" }],
};

export default function AWWAButterflyValvePage() {
  return <ButterflySeries s={S} />;
}
