import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Section C (Option C, 30 Nov 2026): hiflux.uk.com owns Hiflux product searches, so this
// model list stays live for ordering but points Google at the matching hiflux.uk.com page.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Hiflux HP Tubes, Nipples & Tools — Models",
    description:
      "Compare Hiflux high pressure tube, nipple, tooling and tube support models from 20,000 to 100,000 psi and request a quote on any line.",
    path: "/hydrogen-cryogenic/tube/products",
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
