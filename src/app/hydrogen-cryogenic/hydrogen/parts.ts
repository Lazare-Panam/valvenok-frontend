// Hydrogen cylinder valves: rows + config for the one-page-per-model routes.
import type { GasCfg, GasRow } from "@/src/app/high-pressure/fittings/_shared/gasPart";
import { HYDROGEN_VALVES } from "./hydrogenData";

export const H2_ROWS: GasRow[] = HYDROGEN_VALVES.map((v) => ({ ...v, group: `${v.series} series` }));
export const H2_CFG: GasCfg = {
  base: "/hydrogen-cryogenic/hydrogen/products",
  noun: "hydrogen cylinder valve",
  groupLabel: "Series",
  category: "Hydrogen Cylinder Valves",
  categoryId: "hydrogen-cylinder-valves",
  listLabel: "All hydrogen cylinder valve models",
  guide: { k: "Choosing a valve?", t: "Hydrogen cylinder valves guide", d: "Every Youngdo series compared: pressure, threads, thermal relief and listed approvals.", cta: "Hydrogen valves overview", href: "/hydrogen-cryogenic/hydrogen" },
};
