// Check valve product data (moved out of page.tsx for the new design, 15 Dec 2026).
import type { FeaturedValve } from "../../featured";
import type { VProduct } from "../../_pv/types";

export const CHECK_VALVES: FeaturedValve[] = [
  {
    id: "velan-swing-check",
    name: "Cast Steel Swing Check Valve",
    category: "Check Valves",
    categoryId: "check-valves",
    brand: "Velan",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/velan-logo.png",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/API-594-cast-steel-swing-check.png",
    specs: [
      { label: "Size Range", value: "NPS 2–48 | DN 50–1200" },
      { label: "Pressure Class", value: "ASME Class 150–1500" },
      { label: "Pressure Rating", value: "High-pressure up to Class 1500" },
      { label: "Body Material", value: "Cast Steel" },
      { label: "Standard", value: "API 594" },
      { label: "Flow Path", value: "Full Bore" },
    ],
  },
  {
    id: "ag-fasani-check",
    name: "Bolted Bonnet Check Valve",
    category: "Check Valves",
    categoryId: "check-valves",
    brand: "Anderson Greenwood",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/anderson-greewood-logo.jpg",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/bolted-bonnet-check-valves.png",
    specs: [
      { label: "Size Range", value: "NPS 2–6+ | DN 50–150+" },
      { label: "Pressure Class", value: "ASME CL150–CL2500" },
      { label: "Temperature", value: "Up to 204°C+ (400°F+)" },
      { label: "Bonnet Type", value: "Bolted Bonnet" },
      { label: "Service", value: "High-Integrity Non-Return" },
      { label: "Body Material", value: "Carbon & Alloy Steel" },
    ],
  },
  {
    id: "dual-plate-check-valve",
    name: "CV-125 Dual Plate Check Valve",
    category: "Check Valves",
    categoryId: "check-valves",
    brand: "Value Valves",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/logo.svg",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/check-value.webp",
    specs: [
      { label: "Size Range", value: '1.5"–48" (DN40–DN1200)' },
      { label: "Pressure Rating", value: "ANSI 150LB" },
      { label: "Temp. Range", value: "-20°C to +120°C (-4°F to +248°F)" },
      { label: "Design", value: "Dual Plate — Independent Spring-Loaded" },
      { label: "Closure", value: "Fast, Non-Slam Shutoff" },
      { label: "Cracking Pressure", value: "Low — Energy Efficient Opening" },
      { label: "Flow Path", value: "Streamlined, Minimal Head Loss" },
      {
        label: "Applications",
        value: "Water Treatment, Energy, Petrochemical, Marine, HVAC",
      },
    ],
  },
];

/* ── New design: one product page per model ── */
export const CHECK_BASE = "/valves/industrial-valves/check-valves";

const INFO: Record<string, { code: string; badge: string; summary: string; benefits?: string[] }> = {
  "velan-swing-check": {
    code: "Swing Check",
    badge: "ASME Class 150–1500",
    summary: "Velan cast steel swing check valve to API 594 for non-return service, NPS 2–48 (DN 50–1200), ASME Class 150–1500, with a full bore flow path.",
  },
  "ag-fasani-check": {
    code: "Bolted Bonnet",
    badge: "ASME CL150–CL2500",
    summary: "Anderson Greenwood Fasani bolted bonnet check valve for high-integrity non-return service, NPS 2–6+ (DN 50–150+), ASME CL150–CL2500, in carbon and alloy steel.",
  },
  "dual-plate-check-valve": {
    code: "CV-125",
    badge: "ANSI 150LB",
    summary: "Value Valves CV-125 dual plate check valve, 1.5\"–48\" (DN40–DN1200), ANSI 150LB, -20°C to +120°C, with independent spring-loaded plates for fast, non-slam closing.",
    benefits: [
      "Lightweight dual plates, each with its own spring",
      "Resilient long-life seat",
      "Low cracking pressure and minimal head loss",
      "Compact face-to-face for a short, light installation",
    ],
  },
};

export const CHECK_PRODUCTS: VProduct[] = CHECK_VALVES.map((v) => ({
  id: v.id,
  href: `${CHECK_BASE}/${v.id}`,
  name: v.name,
  code: INFO[v.id]?.code,
  brand: v.brand,
  brandLogo: v.brandLogo,
  image: v.thumbnail,
  category: "Check Valves",
  categoryId: "check-valves",
  summary: INFO[v.id]?.summary ?? `${v.brand} ${v.name} for non-return service.`,
  badge: INFO[v.id]?.badge,
  specs: v.specs.map((s) => [s.label, s.value] as [string, string]),
  benefits: INFO[v.id]?.benefits,
}));
