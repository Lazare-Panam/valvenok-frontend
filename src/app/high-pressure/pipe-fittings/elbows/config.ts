// Model list + part pages for elbows (see ../../fittings/_shared/fittingRoutes.tsx)
import type { FittingListCfg } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { PIPE_ELBOW_DATA } from "./hooks/pipeFittingsElbowData";

export const CFG: FittingListCfg = {
  base: "/high-pressure/pipe-fittings/elbows",
  data: PIPE_ELBOW_DATA,
  noun: "Pipe Elbow",
  category: "High Pressure Pipe Fittings",
  categoryId: "hp-pipe-fittings",
  title: "Pipe elbow models",
  intro: 'Panam high pressure elbows in SS 316: male, female, street, swivel male and swivel union elbows with NPT or ISO parallel (BSPP) threads. 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 1 1/2". Request a quote from our UK team.',
  overview: { href: "/high-pressure/pipe-fittings/elbows", label: "Back To The Overview" },
  guide: { k: "Choosing a pipe fitting?", t: "High pressure pipe fittings guide", d: "Every Panam pipe fitting type side by side: adapters, elbows, tees, couplings, nipples, plugs and caps.", cta: "Pipe fittings overview", href: "/high-pressure/pipe-fittings" },
};
