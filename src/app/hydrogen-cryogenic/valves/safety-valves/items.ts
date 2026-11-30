// Hiflux high pressure safety valves, rupture discs and safety heads, shared by the
// overview (/hydrogen-cryogenic/valves/safety-valves), the model list (./products)
// and the per-model product pages (./products/<slug>). Figures are from the Hiflux
// model list on /hydrogen-cryogenic/valves/products. Materials and hydrogen
// suitability are not confirmed per model, so they are not stated.
import type { Item } from "@/src/app/actuators/pneumatic/_series/modelTypes";

export const HIFLUX_CATALOG = "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf";
export const SAFETY_OVERVIEW = "/hydrogen-cryogenic/valves/safety-valves";
export const SAFETY_PRODUCTS = `${SAFETY_OVERVIEW}/products`;
const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux";

export type Raw = {
  slug: string;
  name: string;
  type: "Relief valve" | "Gas relief valve" | "Rupture disc" | "Safety head";
  lo?: number;
  hi: number;
  approx?: boolean;
  service: string;
  how: string;
};

export const RAW: Raw[] = [
  { slug: "relief-valve-proportional-15000-psi", name: "Relief Valve, Proportional Type", type: "Relief valve", lo: 1000, hi: 15000, service: "Water", how: "Proportional type: opens in proportion to the overpressure." },
  { slug: "relief-valve-proportional-20000-psi", name: "Relief Valve, Proportional Type", type: "Relief valve", lo: 1000, hi: 20000, service: "Water", how: "Proportional type: opens in proportion to the overpressure." },
  { slug: "relief-valve-field-adjustable-10000-psi", name: "Relief Valve, Field Adjustable", type: "Relief valve", lo: 1000, hi: 10000, service: "Liquid", how: "Field adjustable: the set pressure can be reset on site within the range." },
  { slug: "relief-valve-field-adjustable-20000-psi", name: "Relief Valve, Field Adjustable", type: "Relief valve", lo: 10000, hi: 20000, service: "Liquid", how: "Field adjustable: the set pressure can be reset on site within the range." },
  { slug: "relief-valve-factory-set-60000-psi", name: "Relief Valve, Factory Set", type: "Relief valve", lo: 3000, hi: 60000, service: "Liquid", how: "Factory set to the pressure you specify within the range." },
  { slug: "kc-gas-relief-valve-18000-psi", name: "KC Certified Proportional Gas Relief Valve", type: "Gas relief valve", lo: 1000, hi: 18000, service: "Gas", how: "Proportional gas relief valve with KC certification." },
  { slug: "kc-gas-relief-valve-29000-psi", name: "KC Certified Proportional Gas Relief Valve", type: "Gas relief valve", lo: 1000, hi: 29000, service: "Gas", how: "Proportional gas relief valve with KC certification." },
  { slug: "rupture-disc-low-pressure", name: "Rupture Disc, Low Pressure", type: "Rupture disc", hi: 11500, approx: true, service: "Liquid and gas", how: "Non-reclosing: bursts at its rated pressure and must be replaced." },
  { slug: "rupture-disc-medium-pressure", name: "Rupture Disc, Medium Pressure", type: "Rupture disc", hi: 20000, approx: true, service: "Liquid and gas", how: "Non-reclosing: bursts at its rated pressure and must be replaced." },
  { slug: "rupture-disc-high-pressure", name: "Rupture Disc, High Pressure", type: "Rupture disc", hi: 60000, approx: true, service: "Liquid and gas", how: "Non-reclosing: bursts at its rated pressure and must be replaced." },
  { slug: "safety-head-low-pressure", name: "Safety Head, Low Pressure", type: "Safety head", hi: 15000, approx: true, service: "Holds the rupture disc", how: "Holds the rupture disc in the line." },
  { slug: "safety-head-medium-pressure", name: "Safety Head, Medium Pressure", type: "Safety head", hi: 20000, approx: true, service: "Holds the rupture disc", how: "Holds the rupture disc in the line." },
  { slug: "safety-head-high-pressure", name: "Safety Head, High Pressure", type: "Safety head", hi: 60000, approx: true, service: "Holds the rupture disc", how: "Holds the rupture disc in the line." },
];

const n = (v: number) => v.toLocaleString("en-GB");
const bar = (psi: number) => n(Math.round(psi * 0.0689476));
export const psiRange = (i: Raw) => (i.lo ? `${n(i.lo)} – ${n(i.hi)} psi` : `${i.approx ? "~" : ""}${n(i.hi)} psi`);
export const barRange = (i: Raw) => (i.lo ? `${bar(i.lo)} – ${bar(i.hi)} bar` : `${i.approx ? "~" : ""}${bar(i.hi)} bar`);
export const imgOf = (i: Raw) =>
  i.type === "Rupture disc" ? `${IMG}/rupture-disc.png` : i.type === "Safety head" ? `${IMG}/safety-head.png` : `${IMG}/relief-valve.png`;
const pressureLabel = (i: Raw) => (i.type === "Rupture disc" ? "Burst pressure" : i.type === "Safety head" ? "Pressure class" : "Set pressure range");
const band = (hi: number) => (hi <= 15000 ? "Up to 15,000 psi" : hi <= 30000 ? "15,000 – 30,000 psi" : "Up to 60,000 psi");

export const ITEMS: Item[] = RAW.map((r, k) => ({
  id: r.slug,
  model: r.name,
  sub: psiRange(r),
  image: imgOf(r),
  cells: [{ text: r.type, pill: "grey" }, { text: psiRange(r), pill: "green" }, barRange(r), r.service, "UNF"],
  facets: { type: r.type, service: r.service, band: band(r.hi) },
  sort: { model: k, pressure: r.hi },
  search: `${r.name} ${r.type} ${psiRange(r)} ${r.service} hiflux high pressure safety relief rupture burst disc safety head UNF`,
  brief: [
    [pressureLabel(r), `${psiRange(r)} (${barRange(r)})`],
    ["Service", r.service],
    ["Connection", "UNF"],
  ],
  specs: [
    ["Brand", "Hiflux"],
    ["Type", r.type],
    [pressureLabel(r), psiRange(r)],
    [`${pressureLabel(r)} (bar)`, barRange(r)],
    ["Service", r.service],
    ["Connection", "UNF high pressure"],
    ["Operation", r.how],
    ["Certification", r.type === "Gas relief valve" ? "KC" : "By model, ask us"],
  ],
  note: "Tell us your set or burst pressure, media, connection and temperature, and we will confirm the right Hiflux model before you order.",
  tag: r.type,
  slug: r.slug,
  href: `${SAFETY_PRODUCTS}/${r.slug}`,
  rfq: {
    id: `hiflux-${r.slug}`,
    name: `Hiflux ${r.name} (${psiRange(r)})`,
    brand: "Hiflux",
    category: "High Pressure Valves",
    categoryId: "high-pressure",
    subCategory: "Safety Valves & Rupture Discs",
    thumbnail: imgOf(r),
    description: `Hiflux high pressure ${r.type.toLowerCase()}, ${psiRange(r)}, ${r.service.toLowerCase()} service, UNF connection.`,
    keySpecs: [
      { label: pressureLabel(r), value: psiRange(r) },
      { label: "Service", value: r.service },
      { label: "Connection", value: "UNF" },
    ],
    variantInfo: { count: 1, sizeRange: psiRange(r) },
  },
}));
