import type { ProductForRFQ } from "../../Common/RFQCard/RequestForQuoteCard";

// Shared shape of the process valve product records (ball, globe, check and the
// parked butterfly / gate / control ranges). Moved out of page.tsx on 15 Dec 2026.
export interface FeaturedValve {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  brand: string;
  brandLogo: string;
  thumbnail: string;
  catalogUrl?: string;
  specs: { label: string; value: string }[];
}

// Old hub cards, still used by the [id] fallback route (left as is for clean-up)
export const VALVES: FeaturedValve[] = [
  {
    id: "ball-valves",
    name: "Ball Valves",
    category: "Ball Valves",
    categoryId: "ball-valves",
    brand: "Mars Valves",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/mars.png",
    thumbnail:
      "https://pblol2.blob.core.windows.net/mars-valves/ball-valves/series90D.jpg",
    specs: [
      { label: "Series", value: "11 Ball Valve Series" },
      { label: "Material", value: "Stainless Steel 316 (CF8M)" },
      { label: "Size Range", value: '1/8" – 12"' },
      { label: "Pressure Rating", value: "Up to 2000 PSI" },
      { label: "Certification", value: "API 607 Fire Safe" },
      { label: "Connections", value: "ANSI · PN · JIS Flanged" },
    ],
  },
 {
  id: "globe-valve",
  name: "Globe Valves",
  category: "Globe Valves",
  categoryId: "globe-valves",
  brand: "Fisher · Bonney Forge",
  brandLogo:
    "https://pblol2.blob.core.windows.net/valvenok-images/brands/fisher-logo.jpg",
  thumbnail:
    "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/globe-bonnet-valve.png",
  specs: [
    { label: "Pressure Class", value: "Up to Class 4500" },
    { label: "Bonnet Types", value: "Lined & Welded Bonnet" },
  ],
},

  {
    id: "check-valves",
    name: "Check Valves",
    category: "Check Valves",
    categoryId: "check-valves",
    brand: "Velan",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/velan-logo.png",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/API-594-cast-steel-swing-check.png",
    specs: [
      { label: "Size Range", value: "NPS 2–48 | DN 50–1200" },
      { label: "Pressure Class", value: "ASME 150–1500" },
      { label: "Pressure Rating", value: "High-pressure up to Class 1500" },
    ],
  },

  {
    id: "butterfly-valves",
    name: "Butterfly Valves",
    category: "Butterfly Valves",
    categoryId: "butterfly-valves",
    brand: "Velan",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/mars.png",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/butterfly-valve.webp",
    specs: [
      { label: "Size Range", value: "NPS 2–48 | DN 50–1200" },
      { label: "Pressure Class", value: "ASME 150–1500" },
      { label: "Pressure Rating", value: "High-pressure up to Class 1500" },
    ],
  },
];

export const DUMMY_RFQ_PRODUCTS: ProductForRFQ[] = VALVES.map((valve) => ({
  id: valve.id,
  name: valve.name,
  brand: valve.brand,
  category: valve.category,
  categoryId: valve.categoryId,
  subCategory: valve.category,
  thumbnail: valve.thumbnail,
  description: `${valve.name} by ${valve.brand} — engineered for industrial flow control applications.`,
  keySpecs: valve.specs,
  variantInfo: {
    count: 1,
    sizeRange:
      valve.specs.find((s) => s.label === "Size Range" || s.label === "NPS")
        ?.value ?? "Contact for details",
  },
}));

