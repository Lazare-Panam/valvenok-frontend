import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "Standard Seamless Tubing in 12 Materials",
  description: "Panam standard seamless tubing for instrument and process lines: 316 stainless, duplex, nickel alloys, 6Mo and copper, 1/16 to 2 inch and 3 to 12 mm OD.",
  path: "/fittings-tubing/tubing/standard",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/tubing/tubing-1.jpg",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
