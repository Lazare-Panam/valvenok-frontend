import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "All High Pressure Size Adapter Models",
  description: "Every Panam SS 316 high pressure size adapter in one table: NPT or ISO parallel, 1/8\" to 1\", 690 to 1,034 bar. Filter by size, thread and pressure.",
  path: "/high-pressure/pipe-fittings/adapters/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/adapters.jpg",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
