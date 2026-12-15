import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "High Pressure Tubing, Tooling & Tube Supports",
  description: "Seamless high pressure tube from Panam and Hiflux up to 10,342 bar (150,000 psi), with coning and threading tools, nipples and Hiflux tube supports.",
  path: "/high-pressure/tubing",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/tubing-2.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
