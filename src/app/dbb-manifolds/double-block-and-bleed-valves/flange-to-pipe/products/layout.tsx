import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All Flange To Pipe DBB Valve Models",
  description: "Every Panam PDBB flange to pipe double block & bleed valve in one table. Filter by arrangement, class, face, bore, inlet size and option.",
  path: "/dbb-manifolds/double-block-and-bleed-valves/flange-to-pipe/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxp.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
