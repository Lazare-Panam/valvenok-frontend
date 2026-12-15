// LPG cylinder valves: rows + config for the one-page-per-model routes.
import type { GasCfg, GasRow } from "@/src/app/high-pressure/fittings/_shared/gasPart";
import { LPG_VALVES } from "./lpgData";

export const LPG_ROWS: GasRow[] = LPG_VALVES.map((v) => ({ ...v, group: v.category }));
export const LPG_CFG: GasCfg = {
  base: "/hydrogen-cryogenic/lpg/products",
  noun: "LPG valve",
  groupLabel: "Category",
  category: "LPG Cylinder Valves",
  categoryId: "lpg-valves",
  listLabel: "All LPG valve models",
  guide: { k: "Choosing a valve?", t: "LPG cylinder valves guide", d: "Cylinder, overfilling prevention and piping valves compared, with outlet threads by market.", cta: "LPG valves overview", href: "/hydrogen-cryogenic/lpg" },
};
