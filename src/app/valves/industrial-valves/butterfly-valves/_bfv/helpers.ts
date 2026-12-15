// Small helpers shared by the butterfly valve model data (items.ts in each series).
import type { BItem, Cell } from "./types";

const INCH_DN: Record<string, number> = {
  "1.5": 40, "2": 50, "2.5": 65, "3": 80, "4": 100, "5": 125, "6": 150, "8": 200, "10": 250, "12": 300, "14": 350,
  "16": 400, "18": 450, "20": 500, "24": 600, "26": 650, "28": 700, "30": 750, "32": 800, "36": 900, "40": 1000,
  "42": 1050, "48": 1200, "56": 1400, "72": 1800, "96": 2400, "104": 2600,
};

/** "DN50–DN1200 (2"–48")" or '14"–96"' → [50, 1200] / [350, 2400] (DN, for the range bars) */
export function dnRange(s: string): [number, number] {
  const dn = s.match(/DN\s?(\d+)\s*[–-]\s*DN\s?(\d+)/);
  if (dn) return [Number(dn[1]), Number(dn[2])];
  const inch = s.match(/([\d.]+)"\s*[–-]\s*([\d.]+)"/);
  if (inch) return [INCH_DN[inch[1]] ?? Number(inch[1]) * 25, INCH_DN[inch[2]] ?? Number(inch[2]) * 25];
  return [0, 0];
}

/** One size in inches ('2.5"') → DN number */
export const inchToDn = (s: string) => INCH_DN[s.replace(/"/g, "")] ?? 0;

/** The supplier's catalogue text carries Chinese terms in brackets, e.g. "Wafer (對夾式)": drop them for the UK site */
export const clean = (s: string) => s.replace(/\s*[（(][^()（）]*[㐀-鿿][^()（）]*[)）]/g, "").replace(/\s{2,}/g, " ").trim();

/** "DN50–DN1200 (2"–48")" → 'DN50–DN1200' for the photo badge */
export const dnLabel = (s: string) => s.replace(/\s*\(.*\)\s*/, "").trim();

type Make = {
  model: string; // shown as the H1 and in the list
  slug: string;
  name: string; // full product name for the quote, e.g. "VF-873A Triple Offset Butterfly Valve"
  sub: string;
  image: string;
  brand?: string;
  subCategory: string;
  description: string;
  cells: Cell[];
  facets: Record<string, string>;
  sort: Record<string, number | string>;
  specs: [string, string][];
  points?: string[];
  products: string; // model list URL
  price?: number;
  cartText?: string;
  sizeRange: string;
  tag?: string;
};

export function makeItem(o: Make): BItem {
  const specs = o.specs.filter(([, v]) => v && v.trim());
  return {
    id: o.slug,
    model: o.model,
    sub: o.sub,
    image: o.image,
    cells: o.cells,
    facets: o.facets,
    sort: o.sort,
    search: `${o.model} ${o.name} ${Object.values(o.facets).join(" ")} ${o.sub}`,
    specs,
    points: o.points?.map(clean),
    tag: o.tag,
    price: o.price,
    cartText: o.cartText,
    rfq: {
      id: o.slug,
      name: o.name,
      brand: o.brand ?? "Value Valves",
      category: "Butterfly Valves",
      categoryId: "butterfly-valves",
      subCategory: o.subCategory,
      thumbnail: o.image,
      description: o.description,
      keySpecs: specs.slice(0, 5).map(([label, value]) => ({ label, value })),
      variantInfo: { count: 1, sizeRange: o.sizeRange },
    },
    slug: o.slug,
    href: `${o.products}/${o.slug}`,
  };
}
