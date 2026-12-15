// Industrial gas cylinder valves: rows + config for the one-page-per-model routes.
import type { GasCfg, GasRow } from "@/src/app/high-pressure/fittings/_shared/gasPart";
import { IG_VALVES } from "./igData";

export const IG_ROWS: GasRow[] = IG_VALVES.map((v) => ({ ...v, group: v.category }));
export const IG_CFG: GasCfg = {
  base: "/hydrogen-cryogenic/industrial-gas/products",
  noun: "industrial gas valve",
  groupLabel: "Catalogue group",
  category: "Industrial Gas Cylinder Valves",
  categoryId: "industrial-gas-valves",
  listLabel: "All industrial gas valve models",
  guide: { k: "Choosing a valve?", t: "Industrial gas valves guide", d: "Tapered and unified inlets, non-return, acetylene, chlorine / ammonia and tube-trailer valves compared.", cta: "Industrial gas overview", href: "/hydrogen-cryogenic/industrial-gas" },
};
