// Hiflux fitting, accessory and manifold block lines: config for the list and the one-page-per-line routes.
import type { FamilyCfg, FamilyRow } from "@/src/app/high-pressure/fittings/_shared/familyPart";
import { HIFLUX_FITTING_LINES } from "./products/hifluxFittingsData";

export const FIT_ROWS: FamilyRow[] = HIFLUX_FITTING_LINES;
export const FIT_CFG: FamilyCfg = {
  base: "/hydrogen-cryogenic/fittings/products",
  category: "High Pressure Fittings & Accessories",
  categoryId: "hiflux-fittings",
  listLabel: "All Hiflux fitting lines",
  guide: { k: "Choosing a fitting?", t: "Hydrogen fittings guide", d: "Pressure classes, cone & thread connections, manifold blocks and accessories.", cta: "Fittings overview", href: "/hydrogen-cryogenic/fittings" },
  canonical: "https://www.hiflux.uk.com/products/high-pressure-fittings",
};
