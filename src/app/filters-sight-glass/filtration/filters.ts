// Hydraulic filters and strainers, grouped from ./hpFilterData (one product page per
// model, its part numbers as the orderable rows). Figures and prices as listed there;
// bar values shown with psi in brackets (1 bar = 14.5038 psi). The old Cloudinary
// photos no longer load (account disabled), so these products show "No image".
import type { RangeDef, RangeItem, Variant } from "@/src/app/instrumentation/_range/types";
import { HP_FILTER_DATA, type HPFilterItem } from "./hpFilterData";

export const FILTRATION: RangeDef = {
  name: "Hydraulic filters",
  noun: "hydraulic filter",
  overview: "/filters-sight-glass/filtration",
  list: "/filters-sight-glass/filtration/products",
  productBase: "/filters-sight-glass/filtration",
  category: "Machinery Filtration",
  categoryId: "machinery-filtration",
  columns: ["Category", "Connection", "Rating", "Part numbers"],
  facets: [{ key: "cat", title: "Category" }],
  guide: { t: "Which filter where?", d: "Pressure line, return line, suction and duplex filters compared, with the common questions.", cta: "Filtration guide", href: "/filters-sight-glass/filtration" },
  help: "Send the line (pressure, return or suction), port size, flow and working pressure and we’ll confirm the model, or call +44 7368 137917.",
  shop: true,
};

// Category-level ratings from the filters & sight glass hub copy
const CAT_RATING: Record<string, string> = {
  "High Pressure Filters": "Up to 350 bar (5,076 psi)",
  "Aluminium Filters": "Up to 250 bar (3,626 psi)",
};
const CAT_NOTE: Record<string, string> = {
  "High Pressure Filters": "pressure line filter for hydraulic systems",
  "Aluminium Filters": "aluminium body pressure filter for hydraulic systems",
  "Return Line Filters": "return line filter for hydraulic systems",
  "Duplex Filters": "duplex filter for hydraulic systems",
  "Suction Strainers": "suction strainer for hydraulic pump inlets",
  "Clogging Indicators": "filter clogging indicator",
};
const SINGULAR: Record<string, string> = {
  "High Pressure Filters": "High pressure filter",
  "Aluminium Filters": "Aluminium filter",
  "Return Line Filters": "Return line filter",
  "Duplex Filters": "Duplex filter",
  "Suction Strainers": "Suction strainer",
  "Clogging Indicators": "Clogging indicator",
};

const psi = (bar: number) => Math.round(bar * 14.5038).toLocaleString("en-GB");
const barPsi = (v?: string) => {
  if (!v) return undefined;
  const n = parseFloat(v);
  return Number.isNaN(n) ? v : `${n} bar (${psi(n)} psi)`;
};
const conn = (v: string) => (v === "PLACEHOLDER" ? "On request" : v);
const uniq = (a: (string | undefined)[]) => Array.from(new Set(a.filter(Boolean) as string[]));
const slugOf = (model: string) => model.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function cartOf(r: HPFilterItem): Variant["cart"] {
  return {
    id: r.partNumber,
    name: `${r.subCategory} — ${r.partNumber}`,
    description: [`Model: ${r.model}`, `Thread: ${r.threadConnection}`, r.maxPressure ? `Max Pressure: ${r.maxPressure}` : null, r.flow ? `Flow: ${r.flow} l/min` : null].filter(Boolean).join(", "),
    partNumber: r.partNumber,
    price: r.price,
    quantity: 1,
    cloudinaryId: "",
  };
}

const models = uniq(HP_FILTER_DATA.map((r) => r.model));

export const FILTERS: RangeItem[] = models.map((model) => {
  const rows = HP_FILTER_DATA.filter((r) => r.model === model);
  const cat = rows[0].subCategory;
  const conns = uniq(rows.map((r) => conn(r.threadConnection)));
  const pressures = uniq(rows.map((r) => barPsi(r.maxPressure)));
  const lengths = uniq(rows.map((r) => r.housingLength));
  const flows = uniq(rows.map((r) => r.flow));
  const isInd = cat === "Clogging Indicators";
  const isStrainer = cat === "Suction Strainers";
  const rating = isInd
    ? `Set ${barPsi(rows[0].setPressure)}`
    : pressures.length ? (pressures.length === 1 ? pressures[0] : pressures.join(" / ")) : CAT_RATING[cat] ?? "On request";
  const connText = conns.join(", ");

  // Orderable rows: the columns that matter for this category
  const head = isInd ? ["Indicator", "Mounting", "Set pressure"]
    : isStrainer ? ["Connection", "Flow (L/min)", "Weight (kg)"]
    : lengths.length ? ["Connection", "Housing length"]
    : ["Connection", "Max pressure"];
  const variantRows: Variant[] = rows.map((r) => ({
    code: r.partNumber,
    cells: isInd ? [r.indicatorType ?? "", r.mounting ?? "", barPsi(r.setPressure) ?? ""]
      : isStrainer ? [r.threadConnection, r.flow ?? "", r.weight ?? ""]
      : lengths.length ? [conn(r.threadConnection), r.housingLength ? `Length ${r.housingLength}` : "—"]
      : [conn(r.threadConnection), barPsi(r.maxPressure) ?? "—"],
    price: r.price,
    cart: cartOf(r),
  }));

  const specs: [string, string][] = [
    ["Model", model],
    ["Category", cat],
    [isInd ? "Mounting" : "Connection", connText],
  ];
  if (!isInd && pressures.length) specs.push(["Max pressure", pressures.join(" / ")]);
  if (!isInd && !pressures.length && CAT_RATING[cat]) specs.push(["Pressure rating", `${CAT_RATING[cat]} across the ${cat.toLowerCase()} range; confirm for this model`]);
  if (lengths.length) specs.push(["Housing lengths", lengths.map((l) => `Length ${l}`).join(", ")]);
  if (flows.length) specs.push(["Max flow", `${flows.join(" / ")} L/min`]);
  if (isStrainer) specs.push(["Weight", `${uniq(rows.map((r) => r.weight)).join(" / ")} kg`]);
  if (isInd) {
    specs.push(["Indicator", rows[0].indicatorType ?? ""]);
    specs.push(["Set pressure", barPsi(rows[0].setPressure) ?? ""]);
  }
  specs.push(["Part numbers", rows.map((r) => r.partNumber).join(", ")]);

  const name = `${model} ${CAT_NOTE[cat]}`;
  const summary = isInd
    ? `${model} ${rows[0].indicatorType?.toLowerCase()} clogging indicator for hydraulic filters, ${rows[0].mounting} mounting, set at ${barPsi(rows[0].setPressure)}. Shows when the filter element needs changing.`
    : `${CAT_NOTE[cat].charAt(0).toUpperCase() + CAT_NOTE[cat].slice(1)} with ${connText} connection${conns.length > 1 ? "s" : ""}${pressures.length ? `, rated ${pressures.join(" / ")}` : ""}. ${rows.length} part number${rows.length > 1 ? "s" : ""} listed, from £${Math.min(...rows.map((r) => r.price)).toFixed(2)} ex. VAT.`;

  return {
    slug: slugOf(model),
    code: model,
    name: name.charAt(0).toUpperCase() + name.slice(1),
    group: SINGULAR[cat],
    kind: SINGULAR[cat],
    // The only working photo is the DFM filter's (used on the hub); the rest were on Cloudinary
    image: model === "DFM-12" ? "https://pblol2.blob.core.windows.net/valvenok-images/products/filters/DFM_Mega_Flow_Rate_Filter.png" : null,
    badge: rating,
    summary,
    cells: [cat, connText, rating, `${rows.length}`],
    facets: { cat },
    facts: isInd
      ? [["Indicator", rows[0].indicatorType ?? ""], ["Mounting", rows[0].mounting ?? ""], ["Set pressure", barPsi(rows[0].setPressure) ?? ""], ["Part numbers", `${rows.length}`]]
      : [["Connection", connText], [pressures.length ? "Max pressure" : "Rating", rating], [lengths.length ? "Housing lengths" : flows.length ? "Max flow" : "Category", lengths.length ? lengths.join(", ") : flows.length ? `${flows.join(" / ")} L/min` : SINGULAR[cat]], ["Part numbers", `${rows.length}`]],
    specs,
    variants: { title: `${model} part numbers`, head, rows: variantRows },
    priceFrom: Math.min(...rows.map((r) => r.price)),
    note: conns.includes("On request") ? "The port size for this model is still to be confirmed in our catalogue; we’ll confirm it on your quote." : undefined,
    search: `${model} ${cat} ${connText} ${rows.map((r) => r.partNumber).join(" ")} hydraulic filter strainer`,
  };
});
