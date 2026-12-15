// Bellows sealed valves: one record per model for the new list and product pages
// (15 Dec 2026). Built only from the data already on the old pages: standard,
// type and features. Sizes, pressure ratings and body materials are not in our
// data yet, so they read "on request" (supplier question logged in the report).
import type { VProduct } from "../industrial-valves/_pv/types";
import { BELLOWS_VALVE_DATA } from "./globe-valves/products/hooks/bellowsValveData";

export const SEALED_BASE = "/valves/sealed-valves";
const BRAND = "Valvenok";
const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/sealed-valves";

// Specs common to every bellows sealed model
const COMMON = (standard: string): [string, string][] => [
  ["Standard", standard],
  ["Stem seal", "Welded metal bellows + packing backup"],
  ["Stem leakage", "Zero (bellows barrier)"],
  ["Sizes", "On request"],
  ["Pressure rating", "On request"],
  ["Body material", "On request"],
  ["Certificates", "On request"],
];

const GLOBE_NAME: Record<string, string> = {
  "din-plus": "DIN Bellows Sealed Globe Valve (Plus)",
  "din-extend": "DIN Bellows Sealed Globe Valve (Extend)",
  "din-super": "DIN Bellows Sealed Globe Valve (Super)",
  "din-check": "DIN Bellows Seal Globe Check Valve",
  "ansi-standard": "ANSI Bellows Sealed Globe Valve",
  "ansi-high-pressure": "ANSI High Pressure Bellows Sealed Globe Valve",
  "jis-standard": "JIS Bellows Sealed Globe Valve",
  "y-type": "Y-Type Bellows Sealed Globe Valve",
  "angle-type": "Angle Type Bellows Sealed Globe Valve",
  "din-gland": "DIN Gland Packing Globe Valve",
  "bellows-seal": "Bellows Seal Globe Valve",
};
const PATTERN: Record<string, string> = { "y-type": "Y-type (straight flow)", "angle-type": "Angle (90°)", "din-check": "Globe check (non-return)" };

export const SEALED_GLOBE: VProduct[] = BELLOWS_VALVE_DATA.map((v) => {
  const gland = v.type === "Gland Packing";
  const standard = ["DIN", "ANSI", "JIS"].includes(v.standard) ? v.standard : "On request";
  const specs = COMMON(standard).map(([k, val]) =>
    gland && k === "Stem seal" ? [k, "Gland packing (no bellows)"] as [string, string] : gland && k === "Stem leakage" ? [k, "Packing seal"] as [string, string] : [k, val] as [string, string],
  );
  specs.splice(1, 0, ["Pattern", PATTERN[v.id] ?? "Straight globe"]);
  return {
    id: v.id,
    href: `${SEALED_BASE}/globe-valves/products/${v.id}`,
    name: GLOBE_NAME[v.id] ?? v.name,
    code: standard === "On request" ? v.standard : standard,
    brand: BRAND,
    image: v.imageUrl,
    category: "Bellows Sealed Globe Valves",
    categoryId: "sealed-valves",
    summary: gland
      ? `${GLOBE_NAME[v.id] ?? v.name} with a packed stem, for general service. ${v.features[0]}`
      : `${GLOBE_NAME[v.id] ?? v.name} with a welded metal bellows and packing backup for zero stem leakage. ${v.features[0]}`,
    badge: gland ? "Gland packing" : "Zero stem leakage",
    specs,
    benefits: v.features,
    facets: { Standard: v.standard, Type: v.type },
  };
});

export const SEALED_GATE: VProduct[] = [
  {
    id: "din-gate",
    name: "DIN Bellows Sealed Gate Valve",
    standard: "DIN",
    image: `${IMG}/din-standard-bellow-sealed-gate-valve.jpg`,
    features: [
      "Metal bellows lower end automatically welded to the valve stem assembly, upper end to the connecting plate: a complete metal barrier between fluid and atmosphere.",
      "Zero stem leakage from the auto-welded bellows construction.",
    ],
  },
  {
    id: "ansi-gate",
    name: "ANSI Bellows Sealed Gate Valve",
    standard: "ANSI",
    image: `${IMG}/ansi-standard-bellows-sealed-gate-valve.jpg`,
    features: [
      "Metal bellows lower end automatically welded to the valve stem assembly, upper end to the connecting plate: a complete metal barrier between fluid and atmosphere.",
      "Double seal design with bellows and packing for dual safety.",
    ],
  },
].map((v) => ({
  id: v.id,
  href: `${SEALED_BASE}/gate-valves/products/${v.id}`,
  name: v.name,
  code: v.standard,
  brand: BRAND,
  image: v.image,
  category: "Bellows Sealed Gate Valves",
  categoryId: "sealed-valves",
  summary: `${v.standard} standard bellows sealed gate valve for on/off isolation. ${v.features[0]}`,
  badge: "Zero stem leakage",
  specs: [["Standard", v.standard], ["Pattern", "Gate (full bore isolation)"], ...COMMON(v.standard).slice(1)] as [string, string][],
  benefits: v.features,
  facets: { Standard: v.standard },
}));

export const SEALED_CHECK: VProduct[] = [
  {
    id: "din-lift-check-valve",
    href: `${SEALED_BASE}/check-valves/products/din-lift-check-valve`,
    name: "DIN Bellows Sealed Lift Check Valve",
    code: "DIN",
    brand: BRAND,
    image: `${IMG}/din-standard-lift-check-valve-300x300.jpg`,
    category: "Bellows Sealed Check Valves",
    categoryId: "sealed-valves",
    summary: "DIN standard bellows sealed lift check valve: a lift disc stops reverse flow and a welded metal bellows seals the stem, for process, chemical and power plant lines.",
    badge: "Zero stem leakage",
    specs: [["Standard", "DIN"], ["Pattern", "Lift check (non-return)"], ...COMMON("DIN").slice(1)],
    benefits: [
      "Metal bellows seal between the fluid and atmosphere",
      "Lift check disc stops backflow without an operator",
      "Built to DIN for European pipeline specifications",
      "Suits lines where fugitive emissions must be controlled",
    ],
    facets: { Standard: "DIN" },
  },
];

export const SEALED_ALL = [...SEALED_GLOBE, ...SEALED_GATE, ...SEALED_CHECK];
