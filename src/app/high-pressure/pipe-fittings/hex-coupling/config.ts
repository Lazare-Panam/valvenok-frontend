// Model list + part pages for hex-coupling (see ../../fittings/_shared/fittingRoutes.tsx)
import type { FittingListCfg } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { PIPE_COUPLING_DATA } from "./hooks/pipeFittingsCouplingData";

export const CFG: FittingListCfg = {
  base: "/high-pressure/pipe-fittings/hex-coupling",
  data: PIPE_COUPLING_DATA,
  noun: "Hex Coupling",
  category: "High Pressure Pipe Fittings",
  categoryId: "hp-pipe-fittings",
  title: "Hex coupling models",
  intro: 'Panam high pressure hex couplings and reducing hex couplings in SS 316, NPT and ISO parallel threads. 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 1". Request a quote from our UK team.',
  overview: { href: "/high-pressure/pipe-fittings/hex-coupling", label: "Back To The Overview" },
  guide: { k: "Choosing a pipe fitting?", t: "High pressure pipe fittings guide", d: "Every Panam pipe fitting type side by side: adapters, elbows, tees, couplings, nipples, plugs and caps.", cta: "Pipe fittings overview", href: "/high-pressure/pipe-fittings" },
};
