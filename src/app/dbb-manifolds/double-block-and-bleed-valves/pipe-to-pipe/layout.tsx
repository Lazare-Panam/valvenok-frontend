import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "Pipe to Pipe DBB Valves, Threaded Ends",
  description: "Panam PDBB pipe to pipe double block & bleed valves in 316 stainless steel with NPT, BSPP or BSPT ends, ball and needle arrangements. Specs and quotes.",
  path: "/dbb-manifolds/double-block-and-bleed-valves/pipe-to-pipe",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-pxp.webp",
});

export default function DbbManifoldsDoubleBlockAndBleedValvesPipeToPipeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
