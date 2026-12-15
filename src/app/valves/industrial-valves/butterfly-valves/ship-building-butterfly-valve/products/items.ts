// VF-265A marine models: 0 series (10 bar) and 6 series (16 bar), from data.ts (VF-265A catalogue).
import { makeItem, dnLabel } from "../../_bfv/helpers";
import { DATA, IMAGE } from "./data";

export const PRODUCTS = "/valves/industrial-valves/butterfly-valves/ship-building-butterfly-valve/products";
export const KIND = "Marine Butterfly Valve";

export const ITEMS = DATA.map((m, i) => {
  const bar = m.pressureRating.replace("Bar", "bar");
  return makeItem({
    model: m.model.replace("Bar", "bar"), slug: m.id, name: `VF-265A ${bar} Ship-Building Butterfly Valve`, image: m.imageUrl ?? IMAGE, products: PRODUCTS,
    sub: `${m.pressureCode} series · ${bar}`, subCategory: "Ship-Building", sizeRange: m.sizeRange,
    description: `Value Valves VF-265A flanged marine butterfly valve, ${m.pressureCode} series rated ${bar}, ${m.sizeRange}, JIS 10K, approved by ABS, LR, BV, DNV, CR and CCS.`,
    cells: [{ text: `${m.pressureCode} series`, pill: "grey" }, bar, { text: dnLabel(m.sizeRange), pill: "green" }, m.certifications.join(" · ")],
    facets: { rating: bar },
    sort: { model: i },
    specs: [
      ["Model", "VF-265A"], ["Pressure rating", `${bar} (${m.pressureCode} series)`], ["Size range", m.sizeRange], ["Flange standard", m.flangeStandard],
      ["Seat options", m.seatOptions], ["Temperature", "-20°C to +204°C depending on seat"], ["Design standard", "API 609, ASME B16.34"],
      ["Closure test", "18 bar (260 psi) per ISO 5208"], ["Shell test", "24 bar (340 psi) per ISO 5208"], ["Class approvals", m.certifications.join(" · ")],
    ],
    points: m.features,
  });
});
