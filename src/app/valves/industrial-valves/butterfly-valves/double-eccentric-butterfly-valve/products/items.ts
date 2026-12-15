// VF-910A double eccentric wafer models, one per size, with the list price from components/data.ts.
import { makeItem, inchToDn } from "../../_bfv/helpers";
import { VF9A_MODELS } from "./components/data";

export const PRODUCTS = "/valves/industrial-valves/butterfly-valves/double-eccentric-butterfly-valve/products";
export const KIND = "Double Eccentric Butterfly Valve";

export const ITEMS = VF9A_MODELS.map((m, i) => {
  const dn = inchToDn(m.sizeInches);
  const size = `${m.sizeInches} (DN${dn})`;
  return makeItem({
    model: m.modelCode, slug: m.modelCode.toLowerCase(), name: `${m.modelCode} ${KIND} ${m.sizeInches}`, image: m.imageUrl, products: PRODUCTS,
    sub: `${size} · ${m.endType} · ${m.seat} seat`, subCategory: "Double Eccentric", sizeRange: size,
    description: `Value Valves ${m.modelCode} double eccentric butterfly valve, ${size}, ${m.endType.toLowerCase()} for ${m.flange} flanges, ${m.ratingBar} bar, ${m.body} body and disc, ${m.seat} seat, ${m.operator.toLowerCase()}.`,
    cells: [{ text: size, pill: "green" }, m.endType, `${m.ratingBar} bar`, `${m.body} / ${m.seat}`, `£${m.priceGbp.toFixed(2)}`],
    facets: { size: m.sizeInches, end: m.endType },
    sort: { model: i, size: dn, price: m.priceGbp },
    specs: [
      ["Model", m.modelCode], ["Size", size], ["End connection", m.endType], ["Flange", m.flange], ["Rating", `${m.ratingBar} bar`],
      ["Body", m.body], ["Disc", m.disc], ["Stem", m.stem], ["Seat", m.seat], ["Yoke", m.yoke], ["Leakage rate", m.leakageRate], ["Operator", m.operator],
      ["Stock", m.stockStatus],
    ],
    price: m.priceGbp,
    cartText: `Double Offset Butterfly Valve - Size ${m.sizeInches} - ${m.endType} Ends - Flange ${m.flange} - Rating ${m.ratingBar} bar - Body ${m.body} / Disc ${m.disc} / Stem ${m.stem} / Seat ${m.seat} / Yoke ${m.yoke} - Leakage Rate ${m.leakageRate} - Operator ${m.operator}`,
  });
});
