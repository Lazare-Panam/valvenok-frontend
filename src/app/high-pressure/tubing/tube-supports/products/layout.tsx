import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "All Hiflux Tube Support Models",
  description: "Every Hiflux STS 316 tube support in one table: 1, 2 and 3-line models for 1/4, 3/8 and 9/16 inch OD high pressure tube, each with its own page.",
  path: "/high-pressure/tubing/tube-supports/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube-support.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
