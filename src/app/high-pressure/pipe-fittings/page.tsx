import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";
import PipeFittingsSection from "./PipeFittingsSection";
import { CFG as ADAPTERS } from "./adapters/config";
import { CFG as ELBOWS } from "./elbows/config";
import { CFG as ENDS } from "./end-connections/config";
import { CFG as COUPLINGS } from "./hex-coupling/config";
import { CFG as NIPPLES } from "./hex-nipples/config";
import { CFG as TEES } from "./tees-cross/config";

// HP pipe fittings section page (menu: Hydrogen & High Pressure › Fittings › Pipe Fittings).
export const metadata: Metadata = metaWithImage({
  title: "High Pressure Pipe Fittings, SS 316 to 1,034 bar",
  description:
    "Panam SS 316 high pressure pipe fittings, 690 to 1,034 bar (10,000 to 15,000 psi): hex nipples, couplings, adapters, elbows, tees, crosses, plugs and caps.",
  path: "/high-pressure/pipe-fittings",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/hex-nipples.jpg",
});

export default function HighPressurePipeFittingsPage() {
  const counts = {
    adapters: ADAPTERS.data.length, elbows: ELBOWS.data.length, "end-connections": ENDS.data.length,
    "hex-coupling": COUPLINGS.data.length, "hex-nipples": NIPPLES.data.length, "tees-cross": TEES.data.length,
  };
  return <PipeFittingsSection counts={counts} />;
}
