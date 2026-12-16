import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "All Cone & Threaded Nipple Models",
  description: "Every Panam SS 316 cone & threaded nipple in one table: 1,379 and 4,137 bar, 1/4\" to 1\" OD, 2.75\" to 12\" long. Filter by size and length.",
  path: "/high-pressure/cone-threaded-nipples/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure/hp-cone.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
