// Model list + part pages for adapters (see ../../fittings/_shared/fittingRoutes.tsx)
import type { FittingListCfg } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { PIPE_ADAPTER_DATA } from "./hooks/pipeFittingsAdapterData";

export const CFG: FittingListCfg = {
  base: "/high-pressure/pipe-fittings/adapters",
  data: PIPE_ADAPTER_DATA,
  noun: "Pipe Adapter",
  category: "High Pressure Pipe Fittings",
  categoryId: "hp-pipe-fittings",
  title: "Size adapter models",
  intro: 'Panam high pressure size adapters in SS 316. Each one changes size only, with the same thread at both ends: NPT to NPT, or ISO parallel (BSPP) to ISO parallel. 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 1". Request a quote from our UK team.',
  overview: { href: "/high-pressure/pipe-fittings/adapters", label: "Back To The Overview" },
  guide: { k: "Choosing a pipe fitting?", t: "High pressure pipe fittings guide", d: "Every Panam pipe fitting type side by side: adapters, elbows, tees, couplings, nipples, plugs and caps.", cta: "Pipe fittings overview", href: "/high-pressure/pipe-fittings" },
};
