// VF-75 PTFE / PFA lined models (data.ts, from the lined butterfly catalogue).
import { makeItem, dnLabel } from "../../_bfv/helpers";
import { DATA, IMAGE } from "./data";

export const PRODUCTS = "/valves/industrial-valves/butterfly-valves/ptfe-lined-butterfly-valve/products";
export const KIND = "PTFE Lined Butterfly Valve";

export const ITEMS = DATA.map((m, i) =>
  makeItem({
    model: m.model, slug: m.id, name: `${m.model} ${KIND}`, image: IMAGE, products: PRODUCTS,
    sub: `${m.connectionType} · ${m.lining}`, subCategory: "PTFE Lined", sizeRange: m.sizeRange,
    description: `Value Valves ${m.model} PTFE / PFA lined butterfly valve, ${m.connectionType.toLowerCase()}, ${m.sizeRange}, up to 16 bar (DN50–DN300), ${m.tempRange}.`,
    cells: [{ text: m.connectionType, pill: "grey" }, m.lining, { text: dnLabel(m.sizeRange), pill: "green" }, m.tempRange],
    facets: { end: m.connectionType },
    sort: { model: i },
    specs: [
      ["Model", m.model], ["End connection", m.connectionType], ["Lining", m.lining], ["Size range", m.sizeRange], ["Max working pressure", m.pressure],
      ["Temperature", m.tempRange], ["Flange drilling", m.flangeOptions], ["Standards", m.certifications.join(" · ")],
    ],
    points: m.features,
  }),
);
