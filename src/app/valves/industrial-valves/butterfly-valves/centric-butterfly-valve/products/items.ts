// VF-730A centric wafer models, one per size, with the list price from components/data.ts.
import { makeItem, inchToDn } from "../../_bfv/helpers";
import { VF7_MODELS } from "./components/data";

export const PRODUCTS = "/valves/industrial-valves/butterfly-valves/centric-butterfly-valve/products";
export const KIND = "Centric Butterfly Valve";

export const ITEMS = VF7_MODELS.map((m, i) => {
  const dn = inchToDn(m.sizeInches);
  const size = `${m.sizeInches} (DN${dn})`;
  return makeItem({
    model: m.modelCode, slug: m.modelCode.toLowerCase(), name: `${m.modelCode} ${KIND} ${m.sizeInches}`, image: m.imageUrl, products: PRODUCTS,
    sub: `${size} · ${m.endType} · ${m.seat} seat`, subCategory: "Centric", sizeRange: size,
    description: `Value Valves ${m.modelCode} centric butterfly valve, ${size}, ${m.endType.toLowerCase()} for ${m.flange} flanges, ${m.ratingBar} bar, ${m.body} body, ${m.disc} disc, ${m.seat} seat, ${m.operator.toLowerCase()}.`,
    cells: [{ text: size, pill: "green" }, m.endType, `${m.ratingBar} bar`, `${m.body} / ${m.disc} / ${m.seat}`, `£${m.priceGbp.toFixed(2)}`],
    facets: { size: m.sizeInches, end: m.endType },
    sort: { model: i, size: dn, price: m.priceGbp },
    specs: [
      ["Model", m.modelCode], ["Size", size], ["End connection", m.endType], ["Flange", m.flange], ["Rating", `${m.ratingBar} bar`],
      ["Body", m.body], ["Disc", m.disc], ["Stem", m.stem], ["Seat", m.seat], ["Leakage rate", m.leakageRate], ["Operator", m.operator],
    ],
    price: m.priceGbp,
    cartText: `Concentric Butterfly Valve - Size ${m.sizeInches} - ${m.endType} Ends - Flange ${m.flange} - Rating ${m.ratingBar} bar - Body ${m.body} / Disc ${m.disc} / Stem ${m.stem} / Seat ${m.seat} - Leakage Rate ${m.leakageRate} - Operator ${m.operator}`,
  });
});
