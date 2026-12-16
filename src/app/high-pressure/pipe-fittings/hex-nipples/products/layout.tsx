import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "All High Pressure Hex Nipple Models",
  description: "Every Panam SS 316 equal, reducing and swivel hex nipple in one table, 1/8\" to 2\", 690 to 1,034 bar. Filter by type, size, thread and pressure.",
  path: "/high-pressure/pipe-fittings/hex-nipples/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/hex-nipples.jpg",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
