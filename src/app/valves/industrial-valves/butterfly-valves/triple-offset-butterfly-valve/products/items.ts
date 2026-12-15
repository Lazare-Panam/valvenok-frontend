// VF-8A triple offset models: one row per class and end connection (data.ts, from the VF-8A catalogue).
import { makeItem, dnRange, dnLabel } from "../../_bfv/helpers";
import { DATA, FEATURES_BASE, IMAGE } from "./data";

export const PRODUCTS = "/valves/industrial-valves/butterfly-valves/triple-offset-butterfly-valve/products";
export const KIND = "Triple Offset Butterfly Valve";
const BAR: Record<string, string> = { "150LB": "19.6 bar", "300LB": "51.1 bar", "600LB": "102.1 bar" };

export const ITEMS = DATA.map((m, i) => {
  const end = m.endConnection;
  return makeItem({
    model: m.modelCode, slug: m.id, name: `${m.modelCode} ${KIND}`, image: m.imageUrl ?? IMAGE, products: PRODUCTS,
    sub: `ANSI ${m.pressureClass} · ${end}`, subCategory: "Triple Offset", sizeRange: m.sizeRange,
    description: `Value Valves ${m.modelCode} triple offset butterfly valve, ANSI ${m.pressureClass} with ${end.toLowerCase()} ends, ${m.sizeRange}. Rated to ${BAR[m.pressureClass]} at ambient, API 607 fire safe, Class V shutoff.`,
    cells: [{ text: `ANSI ${m.pressureClass}`, pill: "grey" }, end, { text: dnLabel(m.sizeRange), pill: "green" }, BAR[m.pressureClass]],
    facets: { class: `ANSI ${m.pressureClass}`, end },
    sort: { model: i, size: dnRange(m.sizeRange)[1], class: m.pressureClass },
    specs: [
      ["Model", m.modelCode], ["Pressure class", `ANSI ${m.pressureClass}`], ["Rating at ambient", BAR[m.pressureClass]], ["End connection", end],
      ["Size range", m.sizeRange], ["Temperature, laminated seat", "-75°C to +550°C"], ["Temperature, metal seat", "-100°C to +760°C"],
      ["Leakage class", "ANSI FCI 70-2 Class V / ISO 5208 Rate A"], ["Fire safe", "API 607 / ISO 10497"], ["Fugitive emission", "ISO 15848 / TA LUFT / ANSI/ISA-SP-93"],
      ["Valve design", "ASME B16.34 / API 609"], ["Pressure testing", "API 598 / ISO 5208"], ["SIL rating", "SIL 2 (low demand) / SIL 3 (redundant architecture)"],
    ],
    points: m.features.length ? m.features : FEATURES_BASE,
  });
});
