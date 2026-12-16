// Model list + part pages for end-connections (see ../../fittings/_shared/fittingRoutes.tsx)
import type { FittingListCfg } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { PIPE_END_DATA } from "./hooks/pipeFittingsEndData";

export const CFG: FittingListCfg = {
  base: "/high-pressure/pipe-fittings/end-connections",
  data: PIPE_END_DATA,
  noun: "Plug & Cap",
  category: "High Pressure Pipe Fittings",
  categoryId: "hp-pipe-fittings",
  title: "Plug and cap models",
  intro: 'Panam high pressure hex plugs, tube plugs and pipe caps in SS 316, with NPT, ISO parallel or 37° JIC threads. 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 2". Request a quote from our UK team.',
  overview: { href: "/high-pressure/pipe-fittings/end-connections", label: "Back To The Overview" },
  guide: { k: "Choosing a pipe fitting?", t: "High pressure pipe fittings guide", d: "Every Panam pipe fitting type side by side: adapters, elbows, tees, couplings, nipples, plugs and caps.", cta: "Pipe fittings overview", href: "/high-pressure/pipe-fittings" },
};
