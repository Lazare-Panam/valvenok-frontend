// Model list + part pages for HP seals & glands (see ../fittings/_shared/fittingRoutes.tsx)
import type { FittingListCfg } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { HP_SEAL_DATA } from "./hooks/hpSealData";

export const CFG: FittingListCfg = {
  base: "/high-pressure/seals-glands",
  data: HP_SEAL_DATA,
  noun: "Gland & Collar",
  category: "High Pressure Glands & Collars",
  categoryId: "hp-seals-glands",
  title: "Gland, collar & anti-vibration gland models",
  intro: 'Panam SS 316 glands, collars and anti-vibration glands for cone & thread tube connections: medium pressure at 1,379 bar (20,000 psi) and high pressure at 4,137 bar (60,000 psi), 1/4" to 1". Request a quote from our UK team.',
  overview: { href: "/high-pressure/fittings", label: "High pressure fittings overview" },
  guide: { k: "Matching fittings", t: "High pressure fittings", d: "Elbows, tees, crosses, adapters and nipples for the same cone & thread connections.", cta: "Fittings overview", href: "/high-pressure/fittings" },
};
