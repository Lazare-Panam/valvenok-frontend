// VF-3 damper models listed on the site (data.ts; the other VF-3 rows are commented out there).
import { makeItem, dnRange } from "../../_bfv/helpers";
import { DATA, IMAGE } from "./data";

export const PRODUCTS = "/valves/industrial-valves/butterfly-valves/damper-butterfly-valve/products";
export const KIND = "Butterfly Damper Valve";

export const ITEMS = DATA.map((m, i) =>
  makeItem({
    model: m.model, slug: m.id, name: `${m.model} ${KIND}`, image: IMAGE, products: PRODUCTS,
    sub: `${m.valveType} · ${m.connectionType}`, subCategory: "Damper", sizeRange: m.sizeRange,
    description: `Value Valves ${m.model} ${m.valveType.toLowerCase()} butterfly damper valve, ${m.connectionType.toLowerCase()}, ${m.seatType.toLowerCase()}, ${m.sizeRange}, ${m.tempRange}, max shutoff pressure 1 bar.`,
    cells: [{ text: m.valveType, pill: "grey" }, m.connectionType, { text: m.sizeRange, pill: "green" }, m.leakage],
    facets: { design: m.valveType, end: m.connectionType },
    sort: { model: i, size: dnRange(m.sizeRange)[1] },
    specs: [
      ["Model", m.model], ["Design", m.valveType], ["End connection", m.connectionType], ["Seat", m.seatType], ["Leakage", m.leakage],
      ["Size range", m.sizeRange], ["Temperature", m.tempRange], ["Max shutoff pressure", "1 bar (15 psi)"], ["Actuator mounting", "ISO 5211"],
    ],
    points: m.features,
  }),
);
