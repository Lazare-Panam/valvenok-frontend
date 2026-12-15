"use client";

// Filters & sight glass overview: flanged sight glasses and hydraulic filtration, on
// the shared range type page. Facts from ./sight-glass/sightGlasses and
// ./filtration/filters; claims the catalogue doesn't back (Y-type and basket
// strainers, rotor indicators, SS304/316 bodies) were left out in the redesign.
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import RangeType, { type TypeConfig } from "@/src/app/instrumentation/_range/RangeType";
import { FILTERS } from "./filtration/filters";
import { HP_FILTER_DATA } from "./filtration/hpFilterData";
import { FLANGED_SIGHT_GLASS_DATA } from "./sight-glass/flangedSightGlassData";

const SG = "/filters-sight-glass/sight-glass";
const FI = "/filters-sight-glass/filtration";
const at = (cat: string) => `${FI}?cat=${encodeURIComponent(cat)}#models`;

const CONFIG: TypeConfig = {
  kicker: "Flow visibility & filtration",
  h1: ["Sight glasses", "& filtration"],
  lead: `Flanged sight glasses for a visual check of flow in the line, and hydraulic filters, strainers and clogging indicators for machinery. ${FLANGED_SIGHT_GLASS_DATA.length + HP_FILTER_DATA.length} part numbers with catalogue prices and Add to cart.`,
  facts: [["Sight glasses", "PN16, PN40, DN15 – DN150"], ["Filter models", `${FILTERS.length}`], ["High pressure filters", "Up to 350 bar (5,076 psi)"], ["Sight glass body", "Cast iron GG25"], ["Strainers", "160 – 820 L/min"], ["Prices", "Shown, ex. VAT"]],
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/sight-glass/sight-glass-no-bg.png",
  imageAlt: "BAG-FL double glass flanged sight glass",
  primary: { label: "Browse sight glasses", href: SG },

  intro: {
    kicker: "Overview",
    h2: "See the flow, keep it clean",
    paras: [
      "Two kinds of equipment sit in this part of the range. A sight glass is a window in the pipeline: operators can check that liquid is flowing and see its colour and clarity without opening the line. Our BAG-FL double glass flanged sight glasses come in PN16, 16 bar (232 psi), and PN40, 40 bar (580 psi), from DN15 to DN150, with cast iron GG25 bodies, borosilicate glass, PTFE seals and EN 1092-1/2 flanges.",
      `Filtration protects pumps, valves and actuators in hydraulic machinery. The range has ${FILTERS.length} models: high pressure filters up to 350 bar (5,076 psi), aluminium filters up to 250 bar (3,626 psi), return line and duplex filters, suction strainers for the pump inlet and visual or electrical clogging indicators. Every model and size has its own page with part numbers and catalogue prices.`,
    ],
  },

  which: {
    h2: "Which product for which job",
    lead: "Each line opens the page or filtered list for that product.",
    rows: [
      { job: "Checking flow, colour or clarity in a PN16 line", pick: "BAG-FL PN16 flanged sight glass, DN15 – DN150", href: `${SG}/bag-fl-pn16` },
      { job: "Checking flow in a PN40 line", pick: "BAG-FL PN40 flanged sight glass, DN15 – DN150", href: `${SG}/bag-fl-pn40` },
      { job: "Pressure line after a hydraulic pump", pick: "High pressure filters up to 350 bar (5,076 psi), or aluminium filters up to 250 bar (3,626 psi)", href: at("High Pressure Filters") },
      { job: "Oil returning to the tank", pick: "Return line filters", href: at("Return Line Filters") },
      { job: "Pump inlet", pick: "Suction strainers, threaded or flanged", href: at("Suction Strainers") },
      { job: "A system that cannot stop for an element change", pick: "Duplex filters DFM-12 and DMPH-12", href: at("Duplex Filters") },
    ],
  },

  cards: {
    kicker: "Range",
    h2: "Sight glasses and filtration",
    lead: "Each card opens the range page with every model, size and price.",
    items: [
      { title: "Flanged sight glasses", note: "BAG-FL double glass sight glasses, PN16 and PN40, DN15 to DN150. Cast iron GG25 body, borosilicate glass, PTFE seals, to EN 558 / EN 1092-1/2.", img: "https://pblol2.blob.core.windows.net/valvenok-images/products/sight-glass/sight-glass-no-bg.png", href: SG, badge: "PN16 · PN40", chips: ["DN15 – DN150", "GG25", "Borosilicate"], count: `${FLANGED_SIGHT_GLASS_DATA.length} part numbers` },
      { title: "Hydraulic filters & strainers", note: "High pressure, aluminium, return line and duplex filters, suction strainers and clogging indicators for hydraulic machinery.", img: "https://pblol2.blob.core.windows.net/valvenok-images/products/filters/DFM_Mega_Flow_Rate_Filter.png", href: FI, badge: "Up to 350 bar (5,076 psi)", chips: ["Pressure", "Return", "Duplex", "Suction", "Indicators"], count: `${FILTERS.length} models` },
    ],
  },

  faq: {
    h2: "Sight glass and filter questions",
    items: [
      { icon: VisibilityOutlinedIcon, q: "What is a sight glass used for?", a: "It lets operators see inside a pipeline: that liquid is flowing, its colour and clarity, or air and gas in the line, without breaking a joint. The BAG-FL has a window on each side so light passes through the flow." },
      { icon: SpeedOutlinedIcon, q: "Which pressure rating do I need?", a: "Match the sight glass to the flange rating of the line: PN16 for 16 bar (232 psi), PN40 for 40 bar (580 psi). For filters, a pressure line filter must be rated for the full system pressure; return line filters run at low pressure." },
      { icon: FilterAltOutlinedIcon, q: "Where do hydraulic filters go?", a: "A suction strainer at the pump inlet, a pressure filter after the pump and a return line filter on the way back to the tank. A clogging indicator on the filter shows when the element needs changing." },
      { icon: ShoppingCartOutlinedIcon, q: "Can I buy online?", a: "Yes. Sight glass and filter pages list catalogue prices ex. VAT with an Add to cart button for each part number. For a quote with lead time, use the quote button on any product page." },
      { icon: VerifiedOutlinedIcon, q: "Can I get certificates?", a: "Ask for the certificates you need with your quote and we will confirm what is available for that product." },
    ],
  },

  guides: [
    { label: "Stainless steel vs cast iron", href: "/news/stainless-steel-vs-cast-iron" },
    { label: "Instrumentation range", href: "/instrumentation" },
    { label: "Delivery information", href: "/delivery" },
  ],

  cta: {
    title: "Need help choosing?",
    text: "Send the line size and rating for a sight glass, or the line, port size, flow and pressure for a filter, and we’ll recommend the product and quote it.",
  },
};

export default function FiltersSightGlassHub() {
  return <RangeType config={CONFIG} />;
}
