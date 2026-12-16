// BAG-FL flanged sight glasses, grouped from ./flangedSightGlassData: one product page
// per pressure rating, its DN sizes as the orderable rows. Figures as listed there and
// on the old page (cast iron GG25 body, borosilicate glass, PTFE seals, EN 558 /
// EN 1092-1/2). PN16 = 16 bar (232 psi), PN40 = 40 bar (580 psi).
import type { RangeDef, RangeItem, Variant } from "@/src/app/instrumentation/_range/types";
import { FLANGED_SIGHT_GLASS_DATA, type FlangedSightGlassItem } from "./flangedSightGlassData";

const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/sight-glass/sight-glass-no-bg.png";

export const SIGHT: RangeDef = {
  name: "Flanged sight glasses",
  noun: "flanged sight glass",
  overview: "/filters-sight-glass/sight-glass",
  list: "/filters-sight-glass/sight-glass/products",
  productBase: "/filters-sight-glass/sight-glass",
  category: "Sight Glass",
  categoryId: "sight-glass",
  columns: ["Rating", "Sizes", "Body", "Flanges", "Part numbers"],
  facets: [{ key: "pn", title: "Rating" }],
  guide: { t: "PN16 or PN40?", d: "How the two ratings compare, the size range and the common questions.", cta: "Sight glass guide", href: "/filters-sight-glass/sight-glass" },
  help: "Send the line size, flange rating, media and temperature and we’ll confirm the sight glass, or call +44 7368 137917.",
  shop: true,
};

const BAR: Record<string, string> = { PN16: "16 bar (232 psi)", PN40: "40 bar (580 psi)" };
const COMMON: [string, string][] = [
  ["Type", "Double glass flanged sight glass"],
  ["Body", "Cast iron GG25"],
  ["Glass", "Borosilicate (Tem Glass)"],
  ["Seal", "PTFE"],
  ["Connection", "Flanged"],
  ["Standards", "EN 558 / EN 1092-1/2"],
  ["Media", "Water, food, chemicals, air and other gases"],
];

const cartOf = (r: FlangedSightGlassItem): Variant["cart"] => ({
  id: r.partNumber,
  name: `Flanged Sight Glass ${r.size} ${r.pressureRating}`,
  description: `Size: ${r.size} (${r.inchSize}), Rating: ${r.pressureRating}, Body: Cast Iron GG25`,
  partNumber: r.partNumber,
  price: r.price,
  quantity: 1,
  cloudinaryId: r.imageUrl,
});

export const SIGHT_GLASSES: RangeItem[] = (["PN16", "PN40"] as const).map((pn) => {
  const rows = FLANGED_SIGHT_GLASS_DATA.filter((r) => r.pressureRating === pn);
  const sizes = `${rows[0].size} – ${rows[rows.length - 1].size} (${rows[0].inchSize} – ${rows[rows.length - 1].inchSize})`;
  const from = Math.min(...rows.map((r) => r.price));
  return {
    slug: `bag-fl-${pn.toLowerCase()}`,
    code: `BAG-FL ${pn}`,
    name: `BAG-FL double glass flanged sight glass, ${pn}`,
    group: "Flanged sight glass",
    image: IMG,
    badge: `${pn}, ${BAR[pn]}`,
    summary: `Double glass flanged sight glass rated ${pn}, ${BAR[pn]}, in ${rows.length} sizes from ${rows[0].size} to ${rows[rows.length - 1].size}. Cast iron GG25 body, borosilicate glass and PTFE seals, for a visual check of flow in the line.`,
    cells: [`${pn}, ${BAR[pn]}`, `${rows[0].size} – ${rows[rows.length - 1].size}`, "Cast iron GG25", "EN 1092-1/2", `${rows.length}`],
    facets: { pn },
    facts: [["Rating", `${pn}, ${BAR[pn]}`], ["Sizes", `${rows[0].size} – ${rows[rows.length - 1].size}`], ["Body", "Cast iron GG25"], ["Glass", "Borosilicate"]],
    specs: [["Model", `BAG-FL ${pn}`], ["Pressure rating", `${pn}, ${BAR[pn]}`], ["Sizes", sizes], ...COMMON],
    variants: {
      title: `BAG-FL ${pn} sizes and part numbers`,
      head: ["Size", "Inch size", "Rating"],
      rows: rows.map((r) => ({ code: r.partNumber, cells: [r.size, r.inchSize, r.pressureRating], price: r.price, cart: cartOf(r) })),
    },
    priceFrom: from,
    search: `BAG-FL ${pn} flanged sight glass ${rows.map((r) => `${r.size} ${r.inchSize} ${r.partNumber}`).join(" ")}`,
  };
});
