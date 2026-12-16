// Every butterfly valve model in one list, for the type page count and the ./products table.
import type { RangeDef, RangeItem } from "@/src/app/instrumentation/_range/types";
import { FAMILIES } from "./families";
import type { BItem } from "./types";
import { ITEMS as CENTRIC } from "../centric-butterfly-valve/products/items";
import { ITEMS as DOUBLE } from "../double-eccentric-butterfly-valve/products/items";
import { ITEMS as TRIPLE } from "../triple-offset-butterfly-valve/products/items";
import { ITEMS as AWWA } from "../awwa-c504-double-flanged-butterfly-valve/products/items";
import { ITEMS as SHIP } from "../ship-building-butterfly-valve/products/items";
import { ITEMS as ANTI } from "../anti-condensation-butterfly-valve/products/items";
import { ITEMS as BUTT } from "../butt-welded-butterfly-valve/products/items";
import { ITEMS as PTFE } from "../ptfe-lined-butterfly-valve/products/items";
import { ITEMS as DAMPER } from "../damper-butterfly-valve/products/items";

const BASE = "/valves/industrial-valves/butterfly-valves";
export const BFV: RangeDef = {
  name: "Butterfly valves", noun: "butterfly valve", overview: BASE, list: `${BASE}/products`, productBase: BASE, category: "Butterfly Valves", categoryId: "butterfly-valves",
  columns: ["Family", "Sizes", "Details"], facets: [{ key: "family", title: "Family" }, { key: "brand", title: "Brand" }],
  guide: { t: "", d: "", cta: "", href: BASE }, help: "",
};
const LISTS: { key: string; name: string; items: BItem[] }[] = [
  { key: "centric", name: "Centric", items: CENTRIC },
  { key: "double-eccentric", name: "Double eccentric", items: DOUBLE },
  { key: "triple-offset", name: "Triple offset", items: TRIPLE },
  { key: "awwa", name: "AWWA double flanged", items: AWWA },
  { key: "ship-building", name: "Ship-building", items: SHIP },
  { key: "anti-condensation", name: "Anti-condensation", items: ANTI },
  { key: "butt-welded", name: "Cryogenic butt-welded", items: BUTT },
  { key: "ptfe-lined", name: "PTFE lined", items: PTFE },
  { key: "damper", name: "Damper", items: DAMPER },
];
const row = (slug: string, code: string, family: string, brand: string, image: string, size: string, details: string): RangeItem => ({
  slug, code, name: `${brand} ${code} butterfly valve`, group: brand, image, badge: size, summary: "", cells: [family, size, details], facets: { family, brand }, facts: [], specs: [], search: `${code} ${family} ${brand} ${size} ${details}`,
});
export const BFV_MODELS: RangeItem[] = [
  ...LISTS.flatMap((l) => {
    const f = FAMILIES.find((x) => x.key === l.key)!;
    return l.items.map((i) => row((i.href ?? `${f.href}/products/${i.slug ?? i.id}`).slice(BASE.length + 1), i.model, l.name, f.brand, i.image, i.rfq.variantInfo?.sizeRange ?? f.size, i.sub));
  }),
  // Single-product families: the family page is the product page
  ...FAMILIES.filter((f) => !LISTS.some((l) => l.key === f.key)).map((f) => row(f.href.slice(BASE.length + 1), f.code, f.brand, f.brand, f.img, f.size, f.rating)),
];
