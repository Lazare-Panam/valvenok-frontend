// VF-264 AWWA double flanged models: one per AWWA class (data.ts, from the VF-264 catalogue).
import { makeItem, dnLabel } from "../../_bfv/helpers";
import { DATA, IMAGE } from "./data";

export const PRODUCTS = "/valves/industrial-valves/butterfly-valves/awwa-c504-double-flanged-butterfly-valve/products";
export const KIND = "AWWA Butterfly Valve";
// AWWA class = working pressure in psi; bar first (1 psi = 0.0689 bar)
const BAR: Record<string, string> = { "25": "1.7 bar (25 psi)", "75": "5.2 bar (75 psi)", "150": "10.3 bar (150 psi)" };
const psiOf = (c: string) => c.match(/(\d+)B/)?.[1] ?? "";

export const ITEMS = DATA.map((m, i) => {
  const cls = m.pressureClass.replace("AWWA Class ", "");
  const model = `VF-264 ${cls}`;
  const wp = BAR[psiOf(cls)];
  return makeItem({
    model, slug: m.id, name: `VF-264 AWWA Class ${cls} Double Flanged Butterfly Valve`, image: m.imageUrl ?? IMAGE, products: PRODUCTS,
    sub: `${m.pressureClass} · double flanged`, subCategory: "AWWA C504", sizeRange: m.sizeRange,
    description: `Value Valves VF-264 double flanged butterfly valve to AWWA C504 / C516, ${m.pressureClass}: working pressure ${wp}, ${m.sizeRange}, double eccentric disc, bi-directional tight shutoff.`,
    cells: [{ text: m.pressureClass, pill: "grey" }, wp, { text: dnLabel(m.sizeRange), pill: "green" }, m.seatOptions],
    facets: { class: m.pressureClass },
    sort: { model: i, pressure: Number(psiOf(cls)) },
    specs: [
      ["Model", model], ["AWWA class", m.pressureClass], ["Working pressure", wp], ["Standard", m.awwaStandard], ["Size range", m.sizeRange],
      ["End connection", "Double flanged (short type)"], ["Temperature", "-20°C to +120°C"], ["Body", m.bodyMaterials], ["Disc", m.discMaterials],
      ["Seat options", m.seatOptions], ["Mounting flange", "ISO 5211"],
    ],
    points: m.features.map((f) => f.replace(/rated to (\d+) psi/, (_, p) => `rated to ${BAR[p] ?? `${p} psi`}`)),
  });
});
