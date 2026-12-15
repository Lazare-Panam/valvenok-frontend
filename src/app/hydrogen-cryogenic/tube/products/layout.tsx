import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Section C (Option C, 30 Nov 2026): hiflux.uk.com owns Hiflux product searches, so this
// model list stays live for ordering but points Google at the matching hiflux.uk.com page.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Hiflux HP Tubes, Nipples & Tools — Models",
    description:
      "Hiflux high pressure tubes, nipples, tube supports and coning and threading tools for cone and thread systems, up to 6,895 bar (100,000 psi).",
    path: "/hydrogen-cryogenic/tube/products",
    image: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube.png",
  }),
  alternates: { canonical: "https://www.hiflux.uk.com/products/high-pressure-tubing" },
};

export default function HydrogenCryogenicTubeProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
