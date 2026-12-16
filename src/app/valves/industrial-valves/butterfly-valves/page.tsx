import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import ButterflyHub from "./_bfv/ButterflyHub";
import { BFV_MODELS } from "./_bfv/allModels";

// Butterfly valves type page (Valves & Manifolds › Industrial valves › Butterfly valves).
// Families and figures: ./_bfv/families.ts. Models table: ./products.
export const metadata: Metadata = pageMetadata({
  title: "Butterfly Valves: Centric & Triple Offset | Valvenok",
  description:
    "Industrial butterfly valves from Value Valves, Mars Valves and Pietro Fiorentini: centric, double and triple offset, AWWA, lined, cryogenic and marine designs.",
  path: "/valves/industrial-valves/butterfly-valves",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/butter-val.jpg",
});

export default function ButterflyValvesIndexPage() {
  return <ButterflyHub total={BFV_MODELS.length} />;
}
