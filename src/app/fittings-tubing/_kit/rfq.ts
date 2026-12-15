// Quote-request and cart shapes for a fittings model.
import type { ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import type { CartItem } from "@/src/app/cart/hooks/useCartStore";
import type { FamilyConf, FitModel } from "./types";

export function toRFQ(conf: FamilyConf, m: FitModel): ProductForRFQ {
  return {
    id: m.pn,
    name: `${m.kind} ${m.pn}`,
    brand: conf.brand,
    category: conf.name,
    categoryId: conf.key,
    subCategory: m.kind,
    thumbnail: m.img,
    description: `${conf.brand} ${m.summary}.`,
    keySpecs: [{ label: "Part number", value: m.pn }, ...m.specs.slice(0, 7).map(([label, value]) => ({ label, value }))],
    variantInfo: { count: 1, sizeRange: Object.values(m.facets).filter((v) => v && v !== "–").slice(1, 3).join(" · ") },
  };
}

export function toCart(conf: FamilyConf, m: FitModel): CartItem {
  return {
    id: m.pn,
    name: `${m.kind} — ${m.pn}`,
    description: m.summary,
    partNumber: m.pn,
    price: m.price ?? 0,
    quantity: 1,
    cloudinaryId: m.img,
  };
}
