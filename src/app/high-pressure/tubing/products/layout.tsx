import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "High Pressure Tubing Models, Panam & Hiflux",
  description: "Seamless high pressure tubing from Panam (12 materials) and Hiflux (STS 316, up to 10,342 bar / 150,000 psi). Filter by OD and wall; each tube has its own page.",
  path: "/high-pressure/tubing/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/tubing-2.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
