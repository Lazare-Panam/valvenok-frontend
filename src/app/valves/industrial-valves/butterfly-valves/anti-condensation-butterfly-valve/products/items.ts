// VF-9A anti-condensation (jacket option) models, from data.ts (VF-9A catalogue).
import { makeItem, dnRange, dnLabel, clean } from "../../_bfv/helpers";
import { DATA, IMAGE } from "./data";

export const PRODUCTS = "/valves/industrial-valves/butterfly-valves/anti-condensation-butterfly-valve/products";
export const KIND = "Anti-Condensation Butterfly Valve";
const seatShort = (s: string) => (s.startsWith("Soft") ? "Soft seat" : s.startsWith("Fire") ? "Fire safe metal + PTFE" : "Full metal seat");

export const ITEMS = DATA.map((m, i) =>
  makeItem({
    model: m.model, slug: m.id, name: `${m.model} ${KIND}`, image: IMAGE, products: PRODUCTS,
    sub: `${m.connectionType} · ${seatShort(m.seatType)}`, subCategory: "Anti-Condensation", sizeRange: m.sizeRange,
    description: `Value Valves ${m.model} double eccentric butterfly valve with anti-condensation jacket option: ${m.pressureClass}, ${m.connectionType.toLowerCase()}, ${clean(m.seatType).toLowerCase()}, ${m.sizeRange}, ${m.tempRange}.`,
    cells: [{ text: m.connectionType, pill: "grey" }, seatShort(m.seatType), { text: dnLabel(m.sizeRange), pill: "green" }, m.tempRange],
    facets: { end: m.connectionType, seat: seatShort(m.seatType) },
    sort: { model: i, size: dnRange(m.sizeRange)[1], temp: m.tempRange },
    specs: [
      ["Model", m.model], ["Pressure class", m.pressureClass], ["End connection", m.connectionType], ["Seat", m.seatType],
      ["Size range", m.sizeRange], ["Temperature", m.tempRange], ["Flange standard", m.flangeStandard], ["Certifications", m.certifications.join(" · ")],
      ["Jacket", "Anti-condensation jacket option (code J)"],
    ],
    points: m.features,
  }),
);
