// Hiflux tube & tooling lines: config for the list and the one-page-per-line routes.
import type { FamilyCfg, FamilyRow } from "@/src/app/high-pressure/fittings/_shared/familyPart";
import { HIFLUX_TUBE_LINES } from "./tubeData";

export const TUBE_ROWS: FamilyRow[] = HIFLUX_TUBE_LINES;
export const TUBE_CFG: FamilyCfg = {
  base: "/hydrogen-cryogenic/tube/products",
  category: "High Pressure Tubing & Tooling",
  categoryId: "hiflux-tube",
  listLabel: "All Hiflux tube & tooling lines",
  guide: { k: "Planning a line?", t: "Tubing & tooling guide", d: "Tube sizes and bend radii, nipples by pressure class and the coning and threading tools.", cta: "Tubing & tooling overview", href: "/hydrogen-cryogenic/tube" },
  canonical: "https://www.hiflux.uk.com/products/high-pressure-tubing",
};
