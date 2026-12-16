import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "All Gland, Collar & Anti-Vibration Models",
  description: "Every Panam SS 316 gland, collar and anti-vibration gland in one table: 1,379 and 4,137 bar, 1/4\" to 1\". Filter by type, size and pressure.",
  path: "/high-pressure/seals-glands/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-fittings/hp-glands.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
