import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gas Cylinder & Cryogenic Valves | Valvenok",
  description:
    "Youngdo cylinder valves for hydrogen, LPG and industrial gases, and Value Valves cryogenic butterfly valves. Pick the gas, then compare every model.",
  path: "/hydrogen-cryogenic/gas-valves",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HE-700.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
