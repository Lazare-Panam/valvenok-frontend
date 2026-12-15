import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "HP Glands, Collars & Anti-Vibration Glands",
  description:
    "Panam SS 316 high pressure glands, collars and anti-vibration glands: MP 1,379 bar (20,000 psi) and HP 4,137 bar (60,000 psi), 1/4\" to 1\". Each has its own page.",
  path: "/high-pressure/seals-glands",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-fittings/hp-avg.png",
});

export default function HighPressureSealsGlandsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
