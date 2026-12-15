import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "High Pressure 2-Valve Manifolds — SS316",
  description:
    "Panam SS 316 2-valve manifolds for gauges and absolute pressure transmitters: 1,034 bar (15,000 psi) NPT female or 1,379 bar (20,000 psi) MP cone & thread.",
  path: "/high-pressure/manifolds",
  // Same photo as the data rows; a 2VM high pressure manifold photo is still needed from Panam
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/cover-needle.webp",
});

export default function HighPressureManifoldsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
