// Globe valve product data (moved out of page.tsx for the new design, 15 Dec 2026).
import type { FeaturedValve } from "../../featured";
import type { VProduct } from "../../_pv/types";

export const GLOBE_VALVES: FeaturedValve[] = [
  {
    id: "fisher-rss-lined",
    name: "Fisher™ RSS Lined Globe Valve",
    category: "Globe Valves",
    categoryId: "globe-valves",
    brand: "Fisher",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/fisher-logo.jpg",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/fisher-rss.png",
    specs: [
      { label: "Size Range", value: "NPS 1, 1-1/2, 2, 3, 4" },
      { label: "Pressure Class", value: "CL 150 & CL 300" },
      { label: "Construction", value: "Lined" },
      { label: "Service", value: "Corrosive & Aggressive Media" },
      { label: "Function", value: "Precise Flow Regulation" },
      { label: "Standard", value: "Fisher Engineered" },
    ],
  },
  {
    id: "bonney-forge-welded-bonnet",
    name: "Globe Valve — Welded Bonnet",
    category: "Globe Valves",
    categoryId: "globe-valves",
    brand: "Bonney Forge",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/bf-logo.jpg",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/globe-valve.png",
    specs: [
      { label: "Size Range", value: 'NPS 1/4"–2" | DN 6–50' },
      { label: "Pressure Class", value: "Class 4500 LTD" },
      { label: "Max Pressure", value: "Up to 776 bar (11,250 psig)" },
      { label: "Bonnet Type", value: "Welded Bonnet" },
      { label: "Service", value: "High-Pressure Critical Isolation" },
      { label: "Body Material", value: "Carbon & Alloy Steel" },
    ],
  },
  {
    id: "utam-bolted-bonnet-globe-valve",
    name: "Globe Valve — Bolted Bonnet",
    category: "Globe Valves",
    categoryId: "globe-valves",
    brand: "UTAM Syncercon",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/utam-logo.png",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/globe-bonnet-valve.png",
    specs: [
      { label: "Size Range", value: '½"–24" (DN15–DN600)' },
      { label: "Pressure Class", value: "ASME Class 150 / 300" },
      { label: "Bonnet Type", value: "Bolted Bonnet" },
      { label: "Stem Type", value: "Outside Screw & Yoke, Rising Stem" },
      { label: "Operation", value: "Handwheel & Gearbox Operated" },
      {
        label: "Body Material",
        value: "Bronze, Nickel Aluminium Bronze, Duplex Stainless",
      },
    ],
  },
  {
    id: "utam-union-bonnet-globe-valve",
    name: "Globe Valve — Union Bonnet",
    category: "Globe Valves",
    categoryId: "globe-valves",
    brand: "UTAM Syncercon",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/utam-logo.png",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/bolted-bonnet-valve.png",
    specs: [
      { label: "Size Range", value: '½"–4" (DN15–DN100)' },
      { label: "Pressure Class", value: "ASME Class 150 / 300 & PN32" },
      { label: "Bonnet Type", value: "Union Bonnet" },
      { label: "Stem Type", value: "Inside Screw, Rising Stem" },
      { label: "Operation", value: "Handwheel Operated" },
      {
        label: "Body Material",
        value: "Bronze, Nickel Aluminium Bronze, Duplex Stainless",
      },
    ],
  },
];

/* ── New design: one product page per model ── */
export const GLOBE_BASE = "/valves/industrial-valves/globe-valve";

const INFO: Record<string, { code: string; badge: string; summary: string; hidden?: boolean }> = {
  "fisher-rss-lined": {
    code: "RSS",
    badge: "CL 150 & CL 300",
    summary: "Fisher RSS lined globe valve for flow regulation in corrosive and aggressive media, NPS 1 to 4, CL 150 and CL 300.",
  },
  "bonney-forge-welded-bonnet": {
    code: "Welded Bonnet",
    badge: "Class 4500 LTD",
    summary: "Bonney Forge welded bonnet globe valve for high-pressure service up to 776 bar (11,250 psig), Class 4500 LTD, NPS 1/4\"–2\" (DN 6–50).",
  },
  // UTAM is a parked brand (hidden 15 Dec 2026): pages stay live, not listed
  "utam-bolted-bonnet-globe-valve": { code: "Bolted Bonnet", badge: "ASME Class 150 / 300", summary: "UTAM Syncercon bolted bonnet globe valve, ½\"–24\" (DN15–DN600), ASME Class 150 / 300, outside screw & yoke with rising stem.", hidden: true },
  "utam-union-bonnet-globe-valve": { code: "Union Bonnet", badge: "ASME Class 150 / 300", summary: "UTAM Syncercon union bonnet globe valve, ½\"–4\" (DN15–DN100), ASME Class 150 / 300 and PN32, inside screw with rising stem.", hidden: true },
};

const NAME: Record<string, string> = {
  "bonney-forge-welded-bonnet": "Welded Bonnet Globe Valve",
  "utam-bolted-bonnet-globe-valve": "Bolted Bonnet Globe Valve",
  "utam-union-bonnet-globe-valve": "Union Bonnet Globe Valve",
};

export const GLOBE_PRODUCTS: VProduct[] = GLOBE_VALVES.map((v) => ({
  id: v.id,
  href: `${GLOBE_BASE}/${v.id}`,
  name: NAME[v.id] ?? v.name.replace("™", ""),
  code: INFO[v.id]?.code,
  brand: v.brand,
  brandLogo: v.brandLogo,
  image: v.thumbnail,
  category: "Globe Valves",
  categoryId: "globe-valves",
  summary: INFO[v.id]?.summary ?? `${v.brand} ${v.name} for flow regulation.`,
  badge: INFO[v.id]?.badge,
  specs: v.specs.map((s) => [s.label, s.value] as [string, string]),
  hidden: INFO[v.id]?.hidden,
}));
