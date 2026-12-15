import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import ButterflyHub from "./_bfv/ButterflyHub";

// Butterfly valves type page (Valves & Manifolds › Industrial valves › Butterfly valves).
// Families and figures: ./_bfv/families.ts. Old ProcessValvesGrid version retired 15 Dec 2026.
export const metadata: Metadata = pageMetadata({
  title: "Butterfly Valves: Centric & Triple Offset | Valvenok",
  description:
    "Industrial butterfly valves from Value Valves, Mars Valves and Pietro Fiorentini: centric, double and triple offset, AWWA, lined, cryogenic and marine designs.",
  path: "/valves/industrial-valves/butterfly-valves",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/butter-val.jpg",
});

export default function ButterflyValvesIndexPage() {
  return <ButterflyHub />;
}
