// Model list + part pages for hex-nipples (see ../../fittings/_shared/fittingRoutes.tsx)
import type { FittingListCfg } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { PIPE_NIPPLE_DATA } from "./hooks/pipeFittingsNippleData";

export const CFG: FittingListCfg = {
  base: "/high-pressure/pipe-fittings/hex-nipples",
  data: PIPE_NIPPLE_DATA,
  noun: "Hex Nipple",
  category: "High Pressure Pipe Fittings",
  categoryId: "hp-pipe-fittings",
  title: "Hex nipple models",
  intro: 'Panam high pressure hex nipples in SS 316: equal, reducing and swivel, including thread changers between NPT, ISO parallel (BSPP) and 37° JIC. 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 2". Request a quote from our UK team.',
  overview: { href: "/high-pressure/pipe-fittings/hex-nipples", label: "Back To The Overview" },
  guide: { k: "Choosing a pipe fitting?", t: "High pressure pipe fittings guide", d: "Every Panam pipe fitting type side by side: adapters, elbows, tees, couplings, nipples, plugs and caps.", cta: "Pipe fittings overview", href: "/high-pressure/pipe-fittings" },
};
