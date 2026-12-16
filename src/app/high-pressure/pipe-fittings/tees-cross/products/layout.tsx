import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "All High Pressure Tee & Cross Models",
  description: "Every Panam SS 316 male, female and swivel tee and female cross in one table, 1/8\" to 1 1/4\". Filter by type, size, thread and pressure.",
  path: "/high-pressure/pipe-fittings/tees-cross/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/female-tee.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
