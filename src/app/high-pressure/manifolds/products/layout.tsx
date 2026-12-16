import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "All 2-Valve Manifold Models, High Pressure",
  description: "Every Panam high pressure 2-valve manifold in one table: 1,034 bar (15,000 psi) NPT and 1,379 bar (20,000 psi) MP cone & thread, 1/4\" to 1/2\".",
  path: "/high-pressure/manifolds/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/cover-needle.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
