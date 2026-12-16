// Joins the model lists of several series into one table (needle valves, DBB, manifolds):
// shared columns only, looked up by their header ("Pattern|Type" takes the first one filled), plus a first column that names the series.
import type { ListConfig, Model, Row } from "./types";

export type Part = { name: string; list: ListConfig; models: Model[] };

export function combineRows(parts: Part[], columns: string[], facets: string[]): Row[] {
  return parts.flatMap(({ name, list, models }) =>
    models.map((m) => ({
      partNumber: m.partNumber, href: m.href, img: m.image,
      cols: [name, ...columns.map((c) => c.split("|").map((h) => m.cols[list.columns.indexOf(h)]).find((v) => v && v !== "—") ?? "—")],
      filters: { series: name, ...Object.fromEntries(facets.map((f) => [f, m.filters[f]]).filter(([, v]) => v)) },
    })),
  );
}
