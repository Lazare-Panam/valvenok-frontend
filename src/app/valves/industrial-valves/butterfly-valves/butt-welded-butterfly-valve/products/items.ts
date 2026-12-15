// Cryogenic butt-welded / lugged / flanged models (data.ts, from the butt-welded catalogue).
import { makeItem, dnRange, dnLabel } from "../../_bfv/helpers";
import { DATA, IMAGE } from "./data";

export const PRODUCTS = "/valves/industrial-valves/butterfly-valves/butt-welded-butterfly-valve/products";
export const KIND = "Cryogenic Butterfly Valve";

export const ITEMS = DATA.map((m, i) =>
  makeItem({
    model: m.model, slug: m.id, name: `${m.model} ${KIND}`, image: IMAGE, products: PRODUCTS,
    sub: `${m.type} · ${m.connectionType}`, subCategory: "Cryogenic", sizeRange: m.sizeRange,
    description: `Value Valves ${m.model} ${m.type.toLowerCase()} cryogenic butterfly valve, ANSI 150LB, ${m.connectionType.toLowerCase()} ends, ${m.sizeRange}, ${m.tempRange}, tested to BS 6364.`,
    cells: [{ text: m.type, pill: "grey" }, m.connectionType, { text: dnLabel(m.sizeRange), pill: "green" }, m.tempRange],
    facets: { design: m.type, end: m.connectionType },
    sort: { model: i, size: dnRange(m.sizeRange)[1] },
    specs: [
      ["Model", m.model], ["Design", m.type], ["End connection", m.connectionType], ["Pressure class", "ANSI 150LB"], ["Seat", m.seatType],
      ["Size range", m.sizeRange], ["Temperature", m.tempRange], ["Cryogenic standard", "BS 6364"], ["Certifications", m.certifications.join(" · ")],
    ],
    points: m.features,
  }),
);
