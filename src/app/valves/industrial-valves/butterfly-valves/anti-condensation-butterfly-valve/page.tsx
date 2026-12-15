"use client";

// Series page in the shared butterfly series design (_bfv/series).
// Catalogue spec and features: ./content.ts. Models: ./products/items.ts. Metadata: layout.tsx.
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import ButterflySeries, { type SeriesSrc } from "../_bfv/series";
import { dnRange } from "../_bfv/helpers";
import { TECH_SPECS, FEATURES } from "./content";
import { ITEMS, PRODUCTS } from "./products/items";
import { IMAGE } from "./products/data";

const S: SeriesSrc = {
  key: "anti-condensation",
  kicker: "Value Valves VF-9A",
  h1: ["Anti-condensation", "butterfly valves"],
  lead: "VF-9A double eccentric butterfly valves with a jacket option that carries a heating or cooling medium round the body. Soft, fire safe or full metal seat, SIL2, TUV PED(H) and ATEX.",
  overview: [
    "When the line runs colder or hotter than the air around it, moisture can condense on the valve, or the media can freeze or set inside it. The VF-9A anti-condensation option (code J) adds a jacket round the body for a heating or cooling medium, keeping the valve at process temperature.",
    "The valve itself is the VF-9A high performance double eccentric butterfly valve, with a floating seat retainer for bubble tight shutoff in both directions and a splined, blow-out proof shaft. Twelve ANSI 150LB models are listed here, DN50 to DN1200: wafer, lugged and flanged bodies, each with a soft seat (PTFE, RTFE or TFM, to +260°C), a fire safe metal seat plus PTFE, or a full metal seat to +500°C. The range is SIL2 certified to IEC 61508, PED Module H and ATEX approved, and fire tested to API 607.",
  ],
  heroSpecs: [["Jacket", "Option code J"], ["Sizes", "DN50–DN1200"], ["Class", "ANSI 150LB"], ["Temperature", "-100°C to +500°C"], ["Safety", "SIL2"], ["Approvals", "TUV PED(H) · ATEX"]],
  techSpecs: TECH_SPECS,
  features: FEATURES,
  image: IMAGE,
  imageAlt: "Value Valves VF-9A anti-condensation butterfly valve",
  catalog: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/Anti_Condensation_Butterfly_Valves.pdf",
  productsHref: PRODUCTS,
  items: ITEMS,
  ladder: {
    title: "Every anti-condensation model",
    lead: "Twelve ANSI 150LB models by body and seat, all DN50 to DN1200. Pick a model for its full figures.",
    tabKey: "end", tabs: ["Wafer", "Lugged", "Flanged"],
    dn: (i) => dnRange(i.rfq.variantInfo?.sizeRange ?? ""), range: (i) => i.rfq.variantInfo?.sizeRange ?? "", side: (i) => i.specs.find(([k]) => k === "Temperature")?.[1] ?? "", chips: (i) => [i.facets.seat],
  },
  faq: [
    { q: "What does the anti-condensation jacket do?", a: "The jacket (option code J) carries a heating or cooling medium round the valve body, so the valve stays at process temperature. That stops condensation outside and freezing or solidifying media inside.", icon: AcUnitOutlinedIcon },
    { q: "Which seat should I choose?", a: "Soft seat (PTFE, RTFE or TFM) for bubble tight shutoff to +260°C, the fire safe metal seat plus PTFE where fire safe is required, and the full metal seat (Inconel 718 / SS316) up to +500°C.", icon: LayersOutlinedIcon },
    { q: "Is it the same valve as the standard VF-9A?", a: "Yes. It is the VF-9A double eccentric valve with the jacket option added, so the classes, seats and approvals are the same as the standard VF-9A series.", icon: CompareArrowsOutlinedIcon },
    { q: "What approvals does it carry?", a: "SIL2 to IEC 61508, TUV PED(H) 2014/68/EU, ATEX 2014/34/EU, API 607 fire safe, and ABS, LR and CR marine approvals.", icon: VerifiedOutlinedIcon },
  ],
  cta: { title: "Need a jacketed butterfly valve?", body: "Send the size, body, seat, process and jacket media and temperatures, and we’ll confirm the model and quote it." },
  guides: [{ label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" }, { label: "VF-9A double eccentric valves", href: "/valves/industrial-valves/butterfly-valves/double-eccentric-butterfly-valve" }],
};

export default function AntiCondensationButterflyValvePage() {
  return <ButterflySeries s={S} />;
}
