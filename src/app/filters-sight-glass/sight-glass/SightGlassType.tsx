"use client";

// Flanged sight glasses type page with the model list built in (this route has no
// /products page). Facts from ./sightGlasses (the catalogue rows and the old page).
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import RangeType, { type TypeConfig } from "@/src/app/instrumentation/_range/RangeType";
import RangeModels from "@/src/app/instrumentation/_range/RangeModels";
import { SIGHT, SIGHT_GLASSES } from "./sightGlasses";
import { FLANGED_SIGHT_GLASS_DATA } from "./flangedSightGlassData";

const P = SIGHT.productBase;
const PARTS = FLANGED_SIGHT_GLASS_DATA.length;

const CONFIG: TypeConfig = {
  kicker: "Flow visibility",
  h1: ["Flanged", "sight glasses"],
  lead: `BAG-FL double glass flanged sight glasses in PN16 and PN40, DN15 to DN150, with cast iron GG25 bodies, borosilicate glass and PTFE seals. ${PARTS} part numbers with catalogue prices and Add to cart.`,
  facts: [["Ratings", "PN16, PN40"], ["Sizes", "DN15 – DN150"], ["Body", "Cast iron GG25"], ["Glass", "Borosilicate"], ["Seals", "PTFE"], ["Standards", "EN 558 / EN 1092-1/2"]],
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/sight-glass/sight-glass-no-bg.png",
  imageAlt: "BAG-FL double glass flanged sight glass",
  primary: { label: "See both ratings", href: `${SIGHT.overview}#models` },

  intro: {
    kicker: "Overview",
    h2: "See the flow without opening the line",
    paras: [
      "A sight glass puts a window in the pipeline, so operators can check that liquid is flowing, see its colour and clarity, or spot gas and air in the line without breaking a joint. The BAG-FL is a double glass design, with a window on each side of the body so light passes through the flow.",
      `Two ratings are listed. The PN16 version, for 16 bar (232 psi), and the PN40 version, for 40 bar (580 psi), each come in eleven sizes from DN15 to DN150 (1/2" to 6"). Both have a cast iron GG25 body, borosilicate glass and PTFE seals, with face-to-face lengths to EN 558 and flanges to EN 1092-1/2. They suit water, food, chemicals, air and other gases. Each rating has its own page with every size, part number and catalogue price.`,
    ],
  },

  which: {
    h2: "Which sight glass for which job",
    lead: "Match the sight glass to the flange rating of the line. Each line opens the product page.",
    rows: [
      { job: "Lines with PN16 flanges, up to 16 bar (232 psi)", pick: "BAG-FL PN16, DN15 – DN150", href: `${P}/bag-fl-pn16` },
      { job: "Lines with PN40 flanges, up to 40 bar (580 psi)", pick: "BAG-FL PN40, DN15 – DN150", href: `${P}/bag-fl-pn40` },
      { job: "Protecting a pump or meter downstream", pick: "Add a suction strainer or filter from the filtration range", href: "/filters-sight-glass/filtration" },
    ],
  },

  cards: {
    kicker: "Models",
    h2: "Two pressure ratings",
    lead: "Each card opens the product page with every size and part number.",
    items: SIGHT_GLASSES.map((s) => ({ title: s.code, note: s.summary, img: s.image, href: `${P}/${s.slug}`, badge: s.badge, chips: ["DN15 – DN150", "GG25", "PTFE"], count: `${s.variants?.rows.length} sizes` })),
  },

  faq: {
    h2: "Sight glass questions",
    items: [
      { icon: CompareArrowsOutlinedIcon, q: "PN16 or PN40?", a: "Choose the rating that matches the flanges and design pressure of your line: PN16 is for 16 bar (232 psi) and PN40 for 40 bar (580 psi). Both come in DN15 to DN150." },
      { icon: VisibilityOutlinedIcon, q: "What is a double glass sight glass?", a: "It has a glass window on each side of the body, so light passes straight through the flow. That makes it easier to see the colour, clarity and movement of the liquid than with a single window." },
      { icon: WaterDropOutlinedIcon, q: "Which media can it be used with?", a: "The BAG-FL is listed for water, food, chemicals, air and other gases. Tell us the media and temperature with your enquiry and we will confirm that the GG25 body, borosilicate glass and PTFE seals suit it." },
      { icon: StraightenOutlinedIcon, q: "Will it fit between my existing flanges?", a: "Face-to-face lengths follow EN 558 and the flanges follow EN 1092-1/2, so the sight glass fits lines built to those standards. Ask us for the dimension drawing for your size." },
      { icon: ShoppingCartOutlinedIcon, q: "Can I order online?", a: "Yes. Each product page lists every size with its part number, catalogue price ex. VAT and an Add to cart button. For a quote with lead time, use the quote button." },
    ],
  },

  guides: [
    { label: "Stainless steel vs cast iron", href: "/news/stainless-steel-vs-cast-iron" },
    { label: "Hydraulic filters and strainers", href: "/filters-sight-glass/filtration" },
    { label: "Sight glasses and filtration overview", href: "/filters-sight-glass" },
  ],

  cta: {
    title: "Need a different size or rating?",
    text: "Send the line size, flange rating, media and temperature, and we’ll confirm the sight glass and quote it with the lead time.",
  },
};

export default function SightGlassType() {
  return (
    <RangeType
      config={CONFIG}
      list={<RangeModels def={SIGHT} items={SIGHT_GLASSES} heading={{ level: "h2", title: "Both sight glass ratings", intro: "Open a rating for every DN size with its part number, price and Add to cart." }} />}
    />
  );
}
