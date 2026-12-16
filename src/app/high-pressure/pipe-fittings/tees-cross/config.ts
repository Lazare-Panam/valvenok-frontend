// Model list + part pages for tees-cross (see ../../fittings/_shared/fittingRoutes.tsx)
import type { FittingListCfg } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { PIPE_TEE_CROSS_DATA } from "./hooks/pipeFittingsTeeCrossData";

export const CFG: FittingListCfg = {
  base: "/high-pressure/pipe-fittings/tees-cross",
  data: PIPE_TEE_CROSS_DATA,
  noun: "Tee & Cross",
  category: "High Pressure Pipe Fittings",
  categoryId: "hp-pipe-fittings",
  title: "Tee and cross models",
  intro: 'Panam high pressure female tees, male tees, swivel union tees and female crosses in SS 316, NPT and ISO parallel threads. 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 1 1/4". Request a quote from our UK team.',
  overview: { href: "/high-pressure/pipe-fittings/tees-cross", label: "Back To The Overview" },
  guide: { k: "Choosing a pipe fitting?", t: "High pressure pipe fittings guide", d: "Every Panam pipe fitting type side by side: adapters, elbows, tees, couplings, nipples, plugs and caps.", cta: "Pipe fittings overview", href: "/high-pressure/pipe-fittings" },
};
