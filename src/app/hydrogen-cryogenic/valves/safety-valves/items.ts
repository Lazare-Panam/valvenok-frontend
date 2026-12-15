// Hiflux high pressure safety valves, rupture discs and safety heads, shared by the
// overview (/hydrogen-cryogenic/valves/safety-valves), the model list (./products)
// and the per-model product pages (./products/<slug>). Figures are from the Hiflux
// model list on /hydrogen-cryogenic/valves/products. Materials and hydrogen
// suitability are not confirmed per model, so they are not stated. Pressures are
// shown bar first (psi in brackets); rupture discs are "rated up to", because the
// burst pressure and tolerance are specified per order.
import type { Item } from "@/src/app/actuators/pneumatic/_series/modelTypes";

export const HIFLUX_CATALOG = "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf";
export const SAFETY_OVERVIEW = "/hydrogen-cryogenic/valves/safety-valves";
export const SAFETY_PRODUCTS = `${SAFETY_OVERVIEW}/products`;
const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux";

export type Raw = {
  slug: string; // URL slug: kept as published, even where the name has changed
  name: string;
  short: string; // name used in product titles, e.g. "Gas Relief Valve"
  type: "Relief valve" | "Gas relief valve" | "Rupture disc" | "Safety head";
  lo?: number; // psi
  hi: number; // psi
  service: string;
  how: string;
};

/** Gas relief valves are supplied with Korean KC certification. UK / EU conformity is not confirmed. */
export const KC_NOTE = "Supplied with KC (Korean) certification. UK or EU conformity (UKCA / CE) on request: ask before you order.";
/** Rupture discs are ordered to a burst pressure, not picked from a fixed list. */
export const BURST_NOTE = "Burst pressure and tolerance specified per order, at a stated temperature.";
export const CONNECTION = "Cone and thread (UNF)";

export const RAW: Raw[] = [
  { slug: "relief-valve-proportional-15000-psi", name: "Relief Valve, Proportional Type", short: "Proportional Relief Valve", type: "Relief valve", lo: 1000, hi: 15000, service: "Water", how: "Proportional type: opens in proportion to the overpressure." },
  { slug: "relief-valve-proportional-20000-psi", name: "Relief Valve, Proportional Type", short: "Proportional Relief Valve", type: "Relief valve", lo: 1000, hi: 20000, service: "Water", how: "Proportional type: opens in proportion to the overpressure." },
  { slug: "relief-valve-field-adjustable-10000-psi", name: "Relief Valve, Field Adjustable", short: "Adjustable Relief Valve", type: "Relief valve", lo: 1000, hi: 10000, service: "Liquid", how: "Field adjustable: the set pressure can be reset on site within the range." },
  { slug: "relief-valve-field-adjustable-20000-psi", name: "Relief Valve, Field Adjustable", short: "Adjustable Relief Valve", type: "Relief valve", lo: 10000, hi: 20000, service: "Liquid", how: "Field adjustable: the set pressure can be reset on site within the range." },
  { slug: "relief-valve-factory-set-60000-psi", name: "Relief Valve, Factory Set", short: "Factory Set Relief Valve", type: "Relief valve", lo: 3000, hi: 60000, service: "Liquid", how: "Factory set to the pressure you specify within the range." },
  { slug: "kc-gas-relief-valve-18000-psi", name: "Proportional Gas Relief Valve", short: "Gas Relief Valve", type: "Gas relief valve", lo: 1000, hi: 18000, service: "Gas", how: "Proportional relief valve for gas service." },
  { slug: "kc-gas-relief-valve-29000-psi", name: "Proportional Gas Relief Valve", short: "Gas Relief Valve", type: "Gas relief valve", lo: 1000, hi: 29000, service: "Gas", how: "Proportional relief valve for gas service." },
  { slug: "rupture-disc-low-pressure", name: "Rupture Disc, Low Pressure", short: "Rupture Disc", type: "Rupture disc", hi: 11500, service: "Liquid and gas", how: "Non-reclosing: bursts at its specified pressure and must then be replaced." },
  { slug: "rupture-disc-medium-pressure", name: "Rupture Disc, Medium Pressure", short: "Rupture Disc", type: "Rupture disc", hi: 20000, service: "Liquid and gas", how: "Non-reclosing: bursts at its specified pressure and must then be replaced." },
  { slug: "rupture-disc-high-pressure", name: "Rupture Disc, High Pressure", short: "Rupture Disc", type: "Rupture disc", hi: 60000, service: "Liquid and gas", how: "Non-reclosing: bursts at its specified pressure and must then be replaced." },
  { slug: "safety-head-low-pressure", name: "Safety Head, Low Pressure", short: "Rupture Disc Safety Head", type: "Safety head", hi: 15000, service: "Liquid and gas", how: "Holds the rupture disc in the line." },
  { slug: "safety-head-medium-pressure", name: "Safety Head, Medium Pressure", short: "Rupture Disc Safety Head", type: "Safety head", hi: 20000, service: "Liquid and gas", how: "Holds the rupture disc in the line." },
  { slug: "safety-head-high-pressure", name: "Safety Head, High Pressure", short: "Rupture Disc Safety Head", type: "Safety head", hi: 60000, service: "Liquid and gas", how: "Holds the rupture disc in the line." },
];

export const n = (v: number) => v.toLocaleString("en-GB");
export const bar = (psi: number) => n(Math.round(psi * 0.0689476));
/** Bar first, psi in brackets: "69 – 1,034 bar (1,000 – 15,000 psi)" or "Up to 793 bar (11,500 psi)". */
export const rating = (i: Raw) =>
  i.lo ? `${bar(i.lo)} – ${bar(i.hi)} bar (${n(i.lo)} – ${n(i.hi)} psi)` : `Up to ${bar(i.hi)} bar (${n(i.hi)} psi)`;
export const psiRange = (i: Raw) => (i.lo ? `${n(i.lo)} – ${n(i.hi)} psi` : `Up to ${n(i.hi)} psi`);
export const barRange = (i: Raw) => (i.lo ? `${bar(i.lo)} – ${bar(i.hi)} bar` : `Up to ${bar(i.hi)} bar`);
/** Product page title (without "| Valvenok"): "Hiflux Gas Relief Valve to 1,999 bar (29,000 psi)". */
export const titleOf = (i: Raw) => `Hiflux ${i.short} to ${bar(i.hi)} bar (${n(i.hi)} psi)`;
export const imgOf = (i: Raw) =>
  i.type === "Rupture disc" ? `${IMG}/rupture-disc.png` : i.type === "Safety head" ? `${IMG}/safety-head.png` : `${IMG}/relief-valve.png`;
export const pressureLabel = (i: Raw) => (i.type === "Rupture disc" ? "Burst pressure" : i.type === "Safety head" ? "Pressure class" : "Set pressure range");
const band = (hi: number) => (hi <= 15000 ? "Up to 1,034 bar (15,000 psi)" : hi <= 30000 ? "1,034 – 2,068 bar (15,000 – 30,000 psi)" : "Up to 4,137 bar (60,000 psi)");
export const BANDS = ["Up to 1,034 bar (15,000 psi)", "1,034 – 2,068 bar (15,000 – 30,000 psi)", "Up to 4,137 bar (60,000 psi)"];
const pressureText = (r: Raw) => (r.type === "Rupture disc" ? `Rated up to ${bar(r.hi)} bar (${n(r.hi)} psi). ${BURST_NOTE}` : rating(r));
const certOf = (r: Raw) => (r.type === "Gas relief valve" ? KC_NOTE : "By model, ask us. UK or EU conformity confirmed per order.");

export const ITEMS: Item[] = RAW.map((r, k) => ({
  id: r.slug,
  model: r.name,
  sub: barRange(r),
  image: imgOf(r),
  cells: [{ text: r.type, pill: "grey" }, { text: barRange(r), pill: "green" }, psiRange(r), r.service, CONNECTION],
  facets: { type: r.type, service: r.service, band: band(r.hi) },
  sort: { model: k, pressure: r.hi },
  search: `${r.name} ${r.type} ${barRange(r)} ${psiRange(r)} ${r.service} hiflux high pressure safety relief rupture burst disc safety head cone and thread UNF HP`,
  brief: [
    [pressureLabel(r), pressureText(r)],
    ["Service", r.service],
    ["Connection", CONNECTION],
  ],
  specs: [
    ["Brand", "Hiflux"],
    ["Type", r.type],
    [pressureLabel(r), pressureText(r)],
    ["Service", r.service],
    ["Connection", `${CONNECTION}, high pressure`],
    ["Operation", r.how],
    ["Certification", certOf(r)],
  ],
  note: r.type === "Rupture disc"
    ? "Tell us the burst pressure, the tolerance you need and the temperature it applies at, plus the media and connection, and we will confirm the right Hiflux disc and safety head before you order."
    : "Tell us your set or burst pressure, media, connection, temperature and design code, and we will confirm the right Hiflux model before you order.",
  tag: r.type,
  slug: r.slug,
  href: `${SAFETY_PRODUCTS}/${r.slug}`,
  rfq: {
    id: `hiflux-${r.slug}`,
    name: titleOf(r),
    brand: "Hiflux",
    category: "High Pressure Valves",
    categoryId: "high-pressure",
    subCategory: "Safety Valves & Rupture Discs",
    thumbnail: imgOf(r),
    description: `Hiflux high pressure ${r.type.toLowerCase()}, ${r.lo ? rating(r) : `rated ${rating(r).replace("Up to", "up to")}`}${r.type === "Rupture disc" ? ", burst pressure specified per order" : ""}, ${r.service.toLowerCase()} service, cone and thread (UNF) connection.`,
    keySpecs: [
      { label: pressureLabel(r), value: rating(r) },
      { label: "Service", value: r.service },
      { label: "Connection", value: CONNECTION },
    ],
    variantInfo: { count: 1, sizeRange: rating(r) },
  },
}));
