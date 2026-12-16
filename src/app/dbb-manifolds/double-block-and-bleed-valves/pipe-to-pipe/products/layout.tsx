import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All Pipe To Pipe DBB Valve Models",
  description: "Every Panam PDBB pipe to pipe double block & bleed valve in one table. Filter by arrangement, bore, inlet, outlet and option.",
  path: "/dbb-manifolds/double-block-and-bleed-valves/pipe-to-pipe/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-pxp.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
