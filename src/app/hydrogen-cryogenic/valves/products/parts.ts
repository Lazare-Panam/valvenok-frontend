// Hiflux high pressure valve lines: config for the one-page-per-line routes, same as the Hiflux fitting lines.
// Safety valves, rupture discs and safety heads already have a page each under ../safety-valves/products,
// so their rows link there and get no second page here (one product, one page).
import type { FamilyCfg, FamilyRow } from "@/src/app/high-pressure/fittings/_shared/familyPart";
import { partSlug } from "@/src/app/_parts/slug";
import { RAW, SAFETY_PRODUCTS, type Raw } from "../safety-valves/items";
import { HIFLUX_VALVES, type HifluxProduct } from "./hifluxValves";

/** Readable URL from the full line name, e.g. high-pressure-control-valve-low-pressure-7500-psi */
const slug = (v: HifluxProduct) => partSlug(v.name.replace(/(\d),(\d)/g, "$1$2"));
const LINES = HIFLUX_VALVES.filter((v) => v.type !== "Safety Valve");
// The pressure is shown after the name on the page, so "(7,500 psi)" in the name would repeat it
export const VALVE_ROWS: FamilyRow[] = LINES.map((v) => ({ ...v, id: slug(v), name: v.name.replace(/\s*\([\d,]+ psi\)/i, "") }));
export const VALVE_CFG: FamilyCfg = {
  base: "/hydrogen-cryogenic/valves/products",
  category: "Hiflux High Pressure Valves",
  categoryId: "hiflux-hp-valves",
  listLabel: "All Hiflux valve lines",
  guide: { k: "Choosing a valve?", t: "Hydrogen valves guide", d: "Needle, ball, check and air operated valves compared by pressure and connection.", cta: "Valves overview", href: "/high-pressure/valves" },
  // Option C, 30 Nov 2026: hiflux.uk.com owns Hiflux product searches (same as this list and the fitting lines)
  canonical: "https://www.hiflux.uk.com/products/high-pressure-valves",
};

const KIND: [RegExp, (r: Raw) => boolean][] = [
  [/^KC Certified/, (r) => r.type === "Gas relief valve"],
  [/Proportional/, (r) => r.slug.startsWith("relief-valve-proportional")],
  [/Field Adjustable/, (r) => r.slug.startsWith("relief-valve-field")],
  [/Factory Set/, (r) => r.slug.startsWith("relief-valve-factory")],
  [/Rupture Disc/, (r) => r.type === "Rupture disc"],
  [/Safety Head/, (r) => r.type === "Safety head"],
];
const safetyPage = (v: HifluxProduct) => {
  const kind = KIND.find(([re]) => re.test(v.name))?.[1];
  return RAW.find((r) => kind?.(r) && r.hi === v.pressurePsi)?.slug;
};
/** Table row id -> product page */
export const VALVE_LINKS: Record<string, string> = Object.fromEntries(
  HIFLUX_VALVES.map((v) => [v.id, v.type === "Safety Valve" ? `${SAFETY_PRODUCTS}/${safetyPage(v)}` : `${VALVE_CFG.base}/${slug(v)}`]),
);
