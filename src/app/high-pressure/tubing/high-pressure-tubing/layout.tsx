import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "High Pressure Seamless Tube, Panam & Hiflux",
  description: "Choose high pressure tube by pressure and material: Hiflux STS 316 from 689 to 10,342 bar (10,000 to 150,000 psi) and Panam tube in 12 materials.",
  path: "/high-pressure/tubing/high-pressure-tubing",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/tubing-2.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
