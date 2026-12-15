import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "HP Cone & Threaded Nipples, SS 316, MP & HP",
  description:
    "Panam SS 316 cone & threaded nipples: MP 1,379 bar (20,000 psi) and HP 4,137 bar (60,000 psi), 1/4\" to 1\" OD, 2.75\" to 12\" long. Each part has its own page.",
  path: "/high-pressure/cone-threaded-nipples",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure/hp-cone.png",
});

export default function HighPressureConeThreadedNipplesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
