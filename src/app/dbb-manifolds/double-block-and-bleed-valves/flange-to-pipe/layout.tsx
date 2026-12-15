import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "Flange to Pipe DBB Valves, Class 150–2500",
  description: "Panam PDBB flange to pipe double block & bleed valves in 316 stainless steel: flanged inlet from Class 150 to 2500, threaded or tube outlet. Specs and quotes.",
  path: "/dbb-manifolds/double-block-and-bleed-valves/flange-to-pipe",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxp.webp",
});

export default function DbbManifoldsDoubleBlockAndBleedValvesFlangeToPipeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
