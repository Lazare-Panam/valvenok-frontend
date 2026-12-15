import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "DBB Valves & Instrument Manifolds",
  description: "Panam double block & bleed valves from Class 150 to 2500 and 2, 3 and 5-valve manifolds to 689 bar (10,000 psi), in 316 stainless steel. Get a quote.",
  path: "/dbb-manifolds",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxf.webp",
});

export default function DbbManifoldsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
