import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "Flange to Flange DBB Valves, Class 150–2500",
  description: "Panam PDBB flange to flange double block & bleed valves in 316 stainless steel, Class 150 to 2500 and PN6 to PN250, RF, RTJ or BS faces. Specs and quotes.",
  path: "/dbb-manifolds/double-block-and-bleed-valves/flange-to-flange",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxf.webp",
});

export default function DbbManifoldsDoubleBlockAndBleedValvesFlangeToFlangeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
