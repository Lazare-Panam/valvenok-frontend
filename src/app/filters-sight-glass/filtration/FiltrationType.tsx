"use client";

// Hydraulic filtration type page with the full model list built in (this route has
// no /products page). Facts from ./filters (the catalogue rows in ./hpFilterData).
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import SyncAltOutlinedIcon from "@mui/icons-material/SyncAltOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import RangeType, { type TypeConfig, type TypeCard } from "@/src/app/instrumentation/_range/RangeType";
import RangeModels from "@/src/app/instrumentation/_range/RangeModels";
import { FILTRATION, FILTERS } from "./filters";
import { HP_FILTER_DATA } from "./hpFilterData";

const BASE = FILTRATION.overview;
const PARTS = HP_FILTER_DATA.length;
const at = (cat: string) => `${BASE}?cat=${encodeURIComponent(cat)}#models`;
const modelsIn = (cat: string) => FILTERS.filter((f) => f.facets.cat === cat);

const CATS: { cat: string; note: string; badge?: string }[] = [
  { cat: "High Pressure Filters", note: "Pressure line filters after the pump, in 3/4\", 1\" and modular housings with one to four lengths.", badge: "Up to 350 bar (5,076 psi)" },
  { cat: "Aluminium Filters", note: "Aluminium body pressure filters from 1/2\" to 2\", in one to three housing lengths.", badge: "Up to 250 bar (3,626 psi)" },
  { cat: "Return Line Filters", note: "Low pressure filters on the line back to the tank, BSP, PT and NPT ports from 1/2\" to 1 1/2\".", badge: "6.8 – 25 bar (99 – 363 psi)" },
  { cat: "Duplex Filters", note: "Two filter chambers in one assembly, 1 1/2\", for systems that run continuously.", badge: "1 1/2\" ports" },
  { cat: "Suction Strainers", note: "Strainers for the pump inlet, threaded 1 1/4\" and 1 1/2\" or flanged 1 1/4\" to 4\".", badge: "160 – 820 L/min" },
  { cat: "Clogging Indicators", note: "Visual or electrical (DIN) indicators that show when the filter element needs changing.", badge: "Set 3.5 bar (51 psi)" },
];

const CARDS: TypeCard[] = CATS.map((c) => {
  const ms = modelsIn(c.cat);
  return { title: c.cat, note: c.note, img: ms.find((m) => m.image)?.image ?? null, href: at(c.cat), badge: c.badge ?? `${ms.length} models`, chips: ms.map((m) => m.code), count: `${ms.length} models` };
});

const CONFIG: TypeConfig = {
  kicker: "Machinery filtration",
  h1: ["Hydraulic filters", "& strainers"],
  lead: `Pressure line, return line and duplex filters, suction strainers and clogging indicators for hydraulic machinery. ${FILTERS.length} models and ${PARTS} part numbers, with catalogue prices and Add to cart.`,
  facts: [["Models", `${FILTERS.length}`], ["Part numbers", `${PARTS}`], ["High pressure", "Up to 350 bar (5,076 psi)"], ["Aluminium", "Up to 250 bar (3,626 psi)"], ["Ports", "1/2\" to 2\", flanged to 4\""], ["Prices", "Shown, ex. VAT"]],
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/filters/DFM_Mega_Flow_Rate_Filter.png",
  imageAlt: "DFM duplex hydraulic filter",
  primary: { label: `See all ${FILTERS.length} models`, href: `${BASE}#models` },

  intro: {
    kicker: "Overview",
    h2: "Clean oil at every point in the circuit",
    paras: [
      "A hydraulic system needs filtration in three places. A suction strainer at the pump inlet stops coarse debris reaching the pump. A pressure filter after the pump protects valves and actuators, and has to hold the full system pressure: our high pressure filters are rated up to 350 bar (5,076 psi) and the aluminium filters up to 250 bar (3,626 psi). A return line filter cleans the oil on its way back to the tank, at low pressure.",
      `The range covers ${FILTERS.length} models in six groups, with ${PARTS} part numbers listed. Pressure filters come in one to four housing lengths; duplex filters put two chambers in one assembly for systems that run continuously; and visual or electrical clogging indicators, set at 3.5 bar (51 psi), show when an element needs changing. Every model has its own page with its part numbers, ratings and catalogue prices.`,
    ],
  },

  which: {
    h2: "Which filter for which job",
    lead: "Start from where the filter sits in the circuit. Each line opens the model list filtered to that group.",
    rows: [
      { job: "Pressure line after the pump, high system pressure", pick: "High pressure filters HP-06, HP-08, HP-10 and HPM, up to 350 bar (5,076 psi)", href: at("High Pressure Filters") },
      { job: "Pressure line where a lighter body is wanted", pick: "Aluminium filters DHP and DHHP, up to 250 bar (3,626 psi)", href: at("Aluminium Filters") },
      { job: "Oil returning to the tank", pick: "Return line filters RFTD, RF, RFT, FPA, FPF, SPR, PR and BPR", href: at("Return Line Filters") },
      { job: "A system that cannot stop for an element change", pick: "Duplex filters DFM-12 and DMPH-12", href: at("Duplex Filters") },
      { job: "Pump inlet", pick: "Suction strainers KSS (threaded) and FSS (flanged), 160 – 820 L/min", href: at("Suction Strainers") },
      { job: "Knowing when to change the element", pick: "Clogging indicators D1, D2, DP and VP, visual or electrical", href: at("Clogging Indicators") },
    ],
  },

  cards: {
    kicker: "Range",
    h2: "Six groups of filters",
    lead: "Each card opens the model list below, filtered to that group.",
    items: CARDS,
  },

  faq: {
    h2: "Hydraulic filter questions",
    items: [
      { icon: CompareArrowsOutlinedIcon, q: "Pressure, return or suction filter?", a: "A suction strainer protects the pump from coarse debris at its inlet. A pressure filter sits after the pump and must be rated for the full system pressure. A return line filter cleans the oil on its way back to the tank, at low pressure. Many systems use all three." },
      { icon: StraightenOutlinedIcon, q: "What does the housing length number mean?", a: "On the high pressure and aluminium filters the last digit of the part number (1 to 4) is the housing length. A longer housing takes a longer element with more filter area. Tell us the flow and we will confirm the length." },
      { icon: NotificationsActiveOutlinedIcon, q: "Visual or electrical clogging indicator?", a: "A visual indicator shows at the filter when the element is blocked, which suits machines that are checked by hand. An electrical indicator with a DIN connector sends a signal to the control system. Both types here are set at 3.5 bar (51 psi), with BSP 1/2\" or Parker cavity mounting." },
      { icon: SyncAltOutlinedIcon, q: "Why choose a duplex filter?", a: "A duplex filter has two filter chambers in one assembly, so flow can be switched to one chamber while the element in the other is changed. It suits systems that run continuously." },
      { icon: ShoppingCartOutlinedIcon, q: "Can I order online?", a: "Yes. Each model page lists its part numbers with catalogue prices ex. VAT and an Add to cart button. For a quote with lead time, or help choosing, use the quote button or send us the duty." },
    ],
  },

  guides: [
    { label: "Flanged sight glasses", href: "/filters-sight-glass/sight-glass" },
    { label: "Sight glasses and filtration overview", href: "/filters-sight-glass" },
    { label: "Delivery information", href: "/delivery" },
  ],

  cta: {
    title: "Not sure which filter?",
    text: "Send the line (pressure, return or suction), port size, flow and working pressure, and we’ll recommend a model and quote it with the lead time.",
  },
};

export default function FiltrationType() {
  return (
    <RangeType
      config={CONFIG}
      list={<RangeModels def={FILTRATION} items={FILTERS} heading={{ level: "h2", title: `All ${FILTERS.length} filter models`, intro: "Every model with its connection, rating and number of part numbers. Open a model for its part numbers, prices and Add to cart." }} />}
    />
  );
}
