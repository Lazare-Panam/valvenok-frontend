import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "High Pressure Manifold Blocks, Hiflux",
  description: "Hiflux high pressure manifold blocks, 1,034 to 4,137 bar (15,000 to 60,000 psi): split one supply to several outlets. Cone & thread, NPT or PT ports.",
  path: "/hydrogen-cryogenic/fittings/manifold-blocks",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/manifold-block.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
