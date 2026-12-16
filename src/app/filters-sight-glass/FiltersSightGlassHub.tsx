"use client";

// Filters (menu: Instrumentation › Filters): category page in the shared CategoryPage layout, for flanged
// sight glasses and hydraulic filtration. Facts from ./sight-glass and ./filtration; claims the catalogue
// doesn't back (Y-type and basket strainers, rotor indicators, SS304/316 bodies) stay out.
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import CategoryPage, { type Category } from "@/src/app/_category/CategoryPage";
import { FilterDrawing } from "@/src/app/_category/drawings";
import { FILTERS } from "./filtration/filters";
import { HP_FILTER_DATA } from "./filtration/hpFilterData";
import { FLANGED_SIGHT_GLASS_DATA } from "./sight-glass/flangedSightGlassData";

const SG = "/filters-sight-glass/sight-glass";
const FI = "/filters-sight-glass/filtration";
const at = (cat: string) => `${FI}/products?cat=${encodeURIComponent(cat)}`;
const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products";
const GROUPS = ["High Pressure Filters", "Aluminium Filters", "Return Line Filters", "Duplex Filters", "Suction Strainers", "Clogging Indicators"];

const CATS: Category[] = [
  { key: "sight", title: "Sight Glass", does: "A window in the line, to check flow, colour and clarity", text: "BAG-FL double glass sight glasses, PN16 and PN40, DN15 to DN150. Cast iron GG25 body, borosilicate glass, PTFE seals, to EN 558 / EN 1092-1/2.", products: ["PN16", "PN40", "DN15 – DN150"], sub: [`${FLANGED_SIGHT_GLASS_DATA.length} part numbers`, "PN16, PN40"], tag: "PN16 · PN40", img: `${IMG}/sight-glass/sight-glass-no-bg.png`, href: SG },
  { key: "filter", title: "Filtration", does: "Keeps dirt out of pumps, valves and actuators", text: "High pressure, aluminium, return line and duplex filters, suction strainers and clogging indicators for hydraulic machinery.", products: ["Pressure", "Return line", "Duplex", "Suction", "Indicators"], sub: [`${FILTERS.length} models`, "to 350 bar"], tag: "Up to 350 bar (5,076 psi)", img: `${IMG}/filters/DFM_Mega_Flow_Rate_Filter.png`, href: FI },
];

export default function FiltersSightGlassHub() {
  return (
    <CategoryPage config={{
      kicker: "Instrumentation", h1: ["Sight glasses", "& filtration"],
      lead: `Flanged sight glasses for a visual check of flow in the line, and hydraulic filters, strainers and clogging indicators for machinery. ${FLANGED_SIGHT_GLASS_DATA.length + HP_FILTER_DATA.length} part numbers with catalogue prices and Add to cart.`,
      brands: [], cats: CATS,
      stats: [
        { value: String(FILTERS.length), unit: "filters", label: "Filter, strainer and indicator models" },
        { value: "350", unit: "bar", label: "Highest filter rating (5,076 psi)" },
        { value: "DN15–150", label: "Sight glass sizes, in PN16 and PN40" },
        { value: String(FLANGED_SIGHT_GLASS_DATA.length + HP_FILTER_DATA.length), unit: "parts", label: "With prices shown, ex. VAT" },
      ],
      finder: {
        kicker: "Product finder", title: "Not sure what you need?", lead: "Pick the job and we’ll show which product does it.", ask: "What do you need to do?", need: "You’ll need",
        jobs: [
          { label: "See flow, colour or clarity", parts: "A flanged sight glass in the rating of the line: PN16 or PN40.", picks: ["sight"] },
          { label: "Filter the line after a pump", parts: "A high pressure filter up to 350 bar (5,076 psi), or an aluminium filter up to 250 bar (3,626 psi).", picks: ["filter"] },
          { label: "Clean oil returning to the tank", parts: "A return line filter.", picks: ["filter"] },
          { label: "Protect the pump inlet", parts: "A suction strainer, threaded or flanged.", picks: ["filter"] },
          { label: "Change an element without stopping", parts: "A duplex filter, DFM-12 or DMPH-12.", picks: ["filter"] },
        ],
      },
      types: { title: "Sight glasses and filtration", lead: "Two categories. Each one opens its own page, with every model, size and price." },
      how: {
        title: "How a line filter works",
        steps: [["Oil", "enters the housing and passes through the filter element."], ["Dirt", "stays on the element, and clean oil leaves."], ["A clogging indicator", "shows when the element needs changing."]],
        drawing: <FilterDrawing />,
      },
      quality: {
        kicker: "Choosing", title: "Match the rating to the line", lead: "A sight glass follows the flange rating. A filter follows where it sits in the hydraulic circuit.",
        list: {
          title: "Before you order",
          items: [
            { icon: StraightenOutlinedIcon, title: "Sight glass", text: "line size (DN) and flange rating, PN16 or PN40" },
            { icon: SpeedOutlinedIcon, title: "Pressure line filter", text: "rated for the full system pressure" },
            { icon: FilterAltOutlinedIcon, title: "Return or suction", text: "port size and flow; these run at low pressure" },
            { icon: ShoppingCartOutlinedIcon, title: "Buy online or ask for a quote", text: "prices are shown for each part number" },
          ],
        },
        panel: {
          title: "Ratings",
          figures: [{ value: "350", unit: "bar", label: "High pressure filters (5,076 psi)" }, { value: "250", unit: "bar", label: "Aluminium filters (3,626 psi)" }, { value: "16 / 40", unit: "bar", label: "PN16 and PN40 sight glasses (232 and 580 psi)" }],
          chipsTitle: "Filters by group", chips: GROUPS.map((g) => ({ label: g, href: at(g), count: FILTERS.filter((f) => f.facets.cat === g).length })),
        },
      },
      uses: { title: "Guides and related pages", links: [["Stainless steel vs cast iron", "/news/stainless-steel-vs-cast-iron"], ["Instrumentation range", "/instrumentation"], ["Hydraulic actuators", "/actuators/hydraulic"], ["Delivery information", "/delivery"]] },
      faq: { title: "Sight glass and filter questions", items: [
      { icon: VisibilityOutlinedIcon, q: "What is a sight glass used for?", a: "It lets operators see inside a pipeline: that liquid is flowing, its colour and clarity, or air and gas in the line, without breaking a joint. The BAG-FL has a window on each side so light passes through the flow." },
      { icon: SpeedOutlinedIcon, q: "Which pressure rating do I need?", a: "Match the sight glass to the flange rating of the line: PN16 for 16 bar (232 psi), PN40 for 40 bar (580 psi). For filters, a pressure line filter must be rated for the full system pressure; return line filters run at low pressure." },
      { icon: FilterAltOutlinedIcon, q: "Where do hydraulic filters go?", a: "A suction strainer at the pump inlet, a pressure filter after the pump and a return line filter on the way back to the tank. A clogging indicator on the filter shows when the element needs changing." },
      { icon: ShoppingCartOutlinedIcon, q: "Can I buy online?", a: "Yes. Sight glass and filter pages list catalogue prices ex. VAT with an Add to cart button for each part number. For a quote with lead time, use the quote button on any product page." },
      { icon: VerifiedOutlinedIcon, q: "Can I get certificates?", a: "Ask for the certificates you need with your quote and we will confirm what is available for that product." },
      ] },
      cta: { title: "Need help choosing?", text: "Send the line size and rating for a sight glass, or the line, port size, flow and pressure for a filter, and we’ll recommend the product and quote it." },
    }} />
  );
}
